/* The saved results of the entry checks, in this browser only. No dependencies, so other pages can use it too.
   localStorage "entry-check|<chapter page>" = {v: 1, date: 'YYYY-MM-DD', done: true/false, res: {skill id: 'ok' | 'check' | 'gap'}, run: {...}}
   ok = right, check = one mistake and then right, gap = wrong twice or "I don't know". Skill ids are those of the knowledge web.
   run holds the answers of a check that is not finished yet; done stays true during a second round. */
window.EntryCheck = (function () {
  'use strict';
  const KEY = 'entry-check|', RANK = { gap: 0, check: 1, ok: 2 };
  const day = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function get(slug) { try { const o = JSON.parse(localStorage.getItem(KEY + slug) || 'null'); return o && o.v === 1 && o.res ? o : null; } catch (e) { return null; } }
  function set(slug, o) { try { localStorage.setItem(KEY + slug, JSON.stringify(Object.assign({ v: 1, date: day() }, o))); } catch (e) {} }
  /* all('2HT') = the newest result of every skill that was asked: [{id, state, chapter, date}]; without a class: all classes */
  function all(cls) {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i); if (!k.startsWith(KEY)) continue;
      const slug = k.slice(KEY.length), o = get(slug); if (!o || cls && !slug.startsWith(cls.toLowerCase() + '-')) continue;
      for (const id in o.res) if (!out[id] || o.date > out[id].date || o.date === out[id].date && RANK[o.res[id]] < RANK[out[id].state]) out[id] = { id, state: o.res[id], chapter: slug, date: o.date };
    }
    return Object.values(out).sort((a, b) => RANK[a.state] - RANK[b.state]);
  }
  return { day, get, set, all, weak: cls => all(cls).filter(r => r.state !== 'ok') };
})();
