/* Writes test-countdown/data.js: the tests, and per chapter the paragraphs, learning goals and lesson dates.
     node _src/countdown/build.js
   Run it again after a change to a chapter page, a lesson date, tests.json or the knowledge web. Needs Playwright. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), PAGES = require('../pages.json');
global.window = {}; new Function('window', fs.readFileSync(ROOT + '/knowledge-web/links.js', 'utf8'))(global.window);
new Function('window', fs.readFileSync(ROOT + '/knowledge-web/skills.js', 'utf8'))(global.window);
const KWL = global.window.KWL, { tests, holidays, nodates } = require('./tests.json');

/* runs in the chapter page; the learning goal numbers (g0, g1, ...) are made in the same way as in the page itself (buildGoals) */
function read() {
  const E = window.Ch3, lists = [], GL = [], of = {}, ch = {};
  [E.G || {}, E.XG || {}].forEach(T => Object.keys(T).forEach(sec => T[sec].forEach(f => lists.push([sec, f.name]))));
  const present = new Set(lists.map(x => x[1]));
  (E.GOALS || []).forEach(g => { const gens = g[2].filter(n => present.has(n)); if (!gens.length) return; const o = { id: 'g' + GL.length, sec: g[0], t: g[1], gens }; GL.push(o); gens.forEach(n => { if (!(n in of)) of[n] = o; }); });
  lists.forEach(([sec, name]) => { if (name in of) return; let o = ch[sec]; if (!o) { o = ch[sec] = { id: 'g' + GL.length, sec, t: '', x: 1, gens: [] }; GL.push(o); } o.gens.push(name); of[name] = o; });
  return { key: E.KEY, secs: E.SECTIONS.map(s => ({ id: s.id, t: s.title.replace(/^[\d.]+\s*/, '').replace(/^\(VWO\)\s*/, ''), has: !!(E.G[s.id] || []).length, x: /extra: not in your study guide/.test(s.sub || '') })), goals: GL,
    lessons: (E.LESSONS || []).filter(l => l.date).map(l => ({ d: l.date, t: l.title, sub: l.sub, rev: !!l.rev, secs: [...new Set((l.gens || []).concat(l.xg || []).map(g => g[0]))] })) };
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), out = {};
  for (const slug of Object.keys(PAGES).sort()) {
    await p.goto('file://' + ROOT + '/' + slug + '/index.html');
    const d = await p.evaluate(read), cls = PAGES[slug].cls, n = +slug.split('-').pop();
    // a lesson belongs to the paragraphs in its title (3.1 A, or 7.1 + 7.2); a review question from another paragraph does not count
    d.lessons.forEach(l => { const s = [...new Set(l.t.match(/\b\d\.\d\b/g) || [])]; const m = /(\d\.\d)[–-](\d\.\d)/.exec(l.t);
      l.secs = m ? d.secs.map(x => x.id).filter(x => x >= m[1] && x <= m[2]) : s.length ? s : l.secs;
      l.rev = l.rev || /^(Test prep|Revision)/.test(l.t); l.t = l.t.replace(/^Lesson( \d+)? · /, ''); });
    const goals = d.goals.map(g => {
      const hit = Object.entries(KWL).map(([id, v]) => [id, Math.max(0, ...v.filter(e => e[0] === cls && e[1] === d.key).map(e => e[3].filter(x => g.gens.includes(x)).length))]).filter(e => e[1]).sort((a, b) => b[1] - a[1]);
      return Object.assign({ id: g.id, s: g.sec, t: g.t }, g.x ? { x: 1 } : {}, hit.length && !g.x ? { k: hit.slice(0, 3).map(e => e[0]) } : {}); });
    out[slug] = { cls, n, title: PAGES[slug].title, key: d.key, secs: d.secs.filter(s => s.has).map(s => Object.assign({ id: s.id, t: s.t }, s.x ? { x: 1 } : {})), goals, lessons: (nodates.includes(slug) ? [] : d.lessons).map(l => Object.assign({ d: l.d, t: l.t, sub: l.sub.replace(/^\w{3} \d+ \w{3}( · )?/, '').trim().replace(/^\+ /, ''), s: l.secs }, l.rev ? { rev: 1 } : {})) };
  }
  await b.close();
  for (const t of tests) for (const n of t.ch) { const c = out[t.cls.toLowerCase() + '-chapter-' + n]; if (!c) throw Error('no page for ' + t.id); for (const s of t.secs || []) if (!c.secs.some(x => x.id === s)) throw Error(t.id + ': no paragraph ' + s); }
  fs.writeFileSync(ROOT + '/test-countdown/data.js', '/* made by _src/countdown/build.js, do not edit */\nwindow.TCD=' + JSON.stringify({ tests, holidays, ch: out, skill: Object.fromEntries(Object.entries(global.window.KWS).map(([k, v]) => [k, v.t])) }) + ';\n');
  console.log(Object.keys(out).length, 'chapters,', tests.length, 'tests,', fs.statSync(ROOT + '/test-countdown/data.js').size, 'bytes');
})();
