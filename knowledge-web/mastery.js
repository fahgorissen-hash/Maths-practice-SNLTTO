/* What a student knows, for the map and for the "Stuck?" box. Everything comes from this browser's own storage:
   - practice in the web: one entry per skill and class (kweb-p|skill|class);
   - practice on the practice site (only on the same website): st.gen = per question type and level [right in a row now, best row].
     A level counts when the questions of the skill were right three times at that level or a harder one.
     A learning goal that is mastered on the practice site gives half mastery. That also covers practice from before st.gen existed.
   - rule (Frank, 2026-12-24): one mastered later skill that really shows an earlier skill gives that skill half mastery, a second one gives full mastery.
     Which skills count is judged pair by pair in shows.py; the lines on the map do not matter here. */
window.KWM = (function () {
  'use strict';
  let box = {};   // parsed entries, for one look at the storage
  const read = k => { if (!(k in box)) { let o = null; try { o = JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) {} box[k] = o && typeof o === 'object' ? o : null; } return box[k]; };
  function web(id, c) {
    const o = read('kweb-p|' + id + '|' + c); if (!o || !o.prog) return null;
    const n = o.prog.q || 0, d = !!(o.done && o.done.q), l = Math.max(o.lvl && o.lvl.q || 0, o.best && o.best.q || 0);
    return n || l || d ? { c, n, l, d, p: d ? 1 : Math.max(.06, (l + Math.min(n, 9) / 20) / 4), src: 'web' } : null;
  }
  function site(id, c) {
    let out = null;
    for (const [cls, key, goals, gens, top] of (window.KWL || {})[id] || []) {
      const o = cls === c && read(key); if (!o) continue;
      const G = o.gen || {}, row = v => gens.reduce((a, g) => a + (G[g] && G[g][1] ? Math.max(0, ...G[g][1].slice(v)) : 0), 0);
      let l = 0; while (l <= top && row(l) >= 3) l++;
      const d = l > top, res = goals.map(g => (o.res || {})[g] || []), did = res.reduce((a, r) => a + r.length, 0) || gens.some(g => G[g]);
      const goal = res.every(r => r.length >= 3 && r.slice(-6).reduce((a, b) => a + b, 0) / Math.min(6, r.length) >= .8);
      if (!did) continue;
      const v = { c, l: Math.min(l, 3), n: 0, d, p: d ? 1 : Math.max(.06, l / 4, goal ? .5 : 0), src: 'site', goal: goal && l < 2 && !d };
      if (!out || v.p > out.p) out = v;
    }
    return out;
  }
  const one = (id, c) => { const a = web(id, c), b = site(id, c); return a && b ? (b.p > a.p ? b : a) : a || b; };
  const best = (id, cs) => cs.map(c => one(id, c)).filter(Boolean).sort((a, b) => b.p - a.p)[0] || null;
  /* Gives {id: {via: [skills], half}} for every skill that is known because later ones are mastered. KWS[id].s = what a mastered skill really shows (shows.py).
     Only the student's own mastery counts here: a skill that came for free never gives another one. */
  function known() {
    const out = {};
    for (const id in KWS) {
      if (!(KWS[id].s || []).length) continue;
      const b = best(id, KWS[id].p.map(p => p.c)); if (!b || !b.d) continue;
      KWS[id].s.forEach(a => { const o = out[a] = out[a] || { via: [], half: true }; o.via.push(id); o.half = o.via.length < 2; });
    }
    return out;
  }
  /* the state to show: own practice, or what follows from later skills, whichever is more */
  function merge(own, k) {
    if (!k || own && own.d) return own;
    if (!k.half) return Object.assign({ c: '', n: 0, l: 0 }, own, { d: true, p: 1, via: k.via });
    return own && own.p > .5 ? own : Object.assign({ c: '', n: 0, l: 0 }, own, { d: false, p: .5, half: true, via: k.via });
  }
  return { fresh() { box = {}; }, best, known, merge };
})();
