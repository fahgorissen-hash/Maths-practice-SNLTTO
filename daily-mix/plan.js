/* Daily mix, the part without a screen: which five skills come today, and when does a skill come back.
   Mastery comes from knowledge-web/mastery.js (same browser storage). The mix never changes that progress, it only keeps its own dates.
   localStorage "daily-mix-v1" = {sk: {skill: {b: step, due: day number, last: day number, n: times seen}}, day: {d, round, items: [{id, c, l, w}]}, hist: {day number: [right first time, questions]}} */
window.DMP = (function () {
  'use strict';
  const KEY = 'daily-mix-v1', N = 5, MIN = 3;
  const STEP = [1, 3, 7, 14, 30, 60];   // days until a skill comes back; one step further after each right answer
  const PATH = { own: ['own'], '1HVT': ['1HVT', 'own'], '2HT': ['2HT', '1HVT', 'own'], '2VT': ['2VT', '1HVT', 'own'], '3HT': ['3HT', '2HT', '1HVT', 'own'], '3VT': ['3VT', '2VT', '1HVT', 'own'] };
  const today = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  function load() {
    let s = null; try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    s = s && typeof s === 'object' ? s : {}; s.sk = s.sk || {}; s.hist = s.hist || {}; return s;
  }
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  const before = k => KWS[k].n.map(n => n[0]);

  /* every skill the student may be asked: {id, c: class of the questions, own: practised it, full: mastered (or only almost)} */
  function pool() {
    KWM.fresh(); const known = KWM.known(before), out = [], close = [];
    for (const id in KWS) {
      const sets = KWS[id].p.map(p => p.c), own = KWM.best(id, sets), k = known[id];
      if (own && (own.d || own.p >= .5)) { out.push({ id, c: own.c, own: true, full: own.d || !!(k && !k.half) }); continue; }
      if (own) close.push({ id, c: own.c, p: own.p });
      if (!k) continue;
      /* known because of a later skill: questions from the class of that later skill, or from a year before it. Not the primary school skills, there are too many of them. */
      const via = KWM.best(k.via, KWS[k.via].p.map(p => p.c)), c = (PATH[via && via.c] || []).find(x => sets.includes(x));
      if (c && c !== 'own') out.push({ id, c, own: false, full: !k.half });
    }
    return { all: out, close: close.sort((a, b) => b.p - a.p).slice(0, 3) };
  }
  const place = x => { const g = KWS[x.id].p.find(p => p.c === x.c).g[0][0]; return g === 'own' ? 'own' : g; };

  /* only very easy question types (test preparation skips them too): asked only when there is nothing else */
  const easy = x => ((window.KWL || {})[x.id] || []).some(e => e[0] === x.c && e[4] === 2);

  /* five skills: mastered before almost mastered, due before not yet due, longest overdue first; when nothing is due, the longest not seen; not more than two from one chapter if there is a choice */
  function choose(all, sk, d, skip) {
    const rank = x => {
      const s = sk[x.id], due = !s || s.due <= d;
      return { x, a: (skip.has(x.id) ? 100 : 0) + (easy(x) ? 20 : 0) + (due ? (x.full ? 0 : 2) + (x.own ? 0 : 1) : 10), late: !s ? 1 : due ? (d - s.last) / STEP[s.b] : d - s.last, r: Math.random() };
    };
    const L = all.map(rank).sort((p, q) => p.a - q.a || q.late - p.late || p.r - q.r), out = [], per = {};
    for (const [a, max] of [[9, 2], [9, 99], [999, 99]]) for (const { x, a: b } of L) {   // first everything that is due, then the rest
      if (out.length >= N || b > a) break;
      if (out.includes(x) || (per[place(x)] || 0) >= max) continue;
      per[place(x)] = (per[place(x)] || 0) + 1; out.push(x);
    }
    for (let i = 0; out.length < N && out.length; i++) out.push(out[i]);   // three or four skills: some come twice
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    for (let i = 1; i < out.length; i++) if (out[i].id === out[i - 1].id) { const j = out.findIndex((y, n) => y.id !== out[i].id && (n === 0 || out[n - 1].id !== out[i].id) && (n === out.length - 1 || out[n + 1].id !== out[i].id)); if (j >= 0) [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }
  /* today's mix: the same five when you come back later on the same day */
  function start(s, more) {
    const d = today(), ok = s.day && s.day.d === d && s.day.items.length && s.day.items.every(i => KWS[i.id] && KWS[i.id].p.some(p => p.c === i.c));
    if (ok && !more) return s.day;
    const P = pool(); if (P.all.length < MIN) return { few: P };
    const seen = new Set(ok ? (s.day.seen || []).concat(s.day.items.map(i => i.id)) : []);
    const items = choose(P.all, s.sk, d, seen).map(x => ({ id: x.id, c: x.c, l: x.full && s.sk[x.id] && s.sk[x.id].b >= 2 ? 2 : 1, w: null }));   // Medium first, Spicy once a skill has come back right twice
    s.day = { d, round: ok ? s.day.round + 1 : 1, seen: [...seen], items }; save(s); return s.day;
  }
  /* w = 1 right first time, 0.75 second try, 0.5 with a hint, 0 not right */
  function answer(s, i, w) {
    const d = s.day.d, it = s.day.items[i]; it.w = w;
    const o = s.sk[it.id], n = o ? o.n + 1 : 1;
    let b = o ? o.b : 0, due = d + STEP[b];
    if (w === 0) { b = 0; due = d + STEP[0]; }
    else if (o && o.due > d) due = o.due;                                   // asked early: right answers do not move the date
    else if (w === 1) { b = Math.min(STEP.length - 1, o ? b + 1 : 1); due = d + STEP[b]; }
    s.sk[it.id] = { b, due, last: d, n };
    const h = s.hist[d] = s.hist[d] || [0, 0]; h[1]++; if (w === 1) h[0]++;
    save(s);
  }
  const done = day => day.items.every(i => i.w !== null);
  return { KEY, N, MIN, STEP, today, load, save, pool, choose, start, answer, done };
})();
