/* Daily mix, the screen. The questions, the answer box and the checking are the practice site's own (knowledge-web/nx.js, ui.js and ch/*.js);
   this file only decides which question ui.js gets next. */
(function () {
'use strict';
const P = window.DMP, $ = s => document.querySelector(s), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const UI = 'daily-mix-ui';
const S = P.load(); let day, engines = [], at = 0, cur = null, ended = false;
const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
const cls = w => w === 1 ? 'ok' : w > 0 ? 'part' : 'no', sign = w => w === 1 ? '✓' : w > 0 ? '~' : '✗';
const says = w => w === 1 ? 'right first time' : w === .5 ? 'right with a hint' : w > 0 ? 'right on the second try' : 'not right';

/* an engine with only the questions of one skill */
async function engineFor(it) {
  const G = [], X = [], BOOK = {}, skip = [];
  for (const [file, names] of KWS[it.id].p.find(p => p.c === it.c).g) {
    if (!(window.KWC || {})[file]) await load('../knowledge-web/ch/' + file + '.js');
    const d = KWC[file](); Object.assign(BOOK, d.BOOK); skip.push(...((d.TEST || {}).skip || []));
    names.forEach(n => { for (const [T, out] of [[d.G, G], [d.XG || {}, X]]) for (const k in T) { const f = T[k].find(x => x.name === n); if (f) { if (!out.includes(f)) out.push(f); return; } } });
  }
  const real = G.filter(f => !skip.includes(f.name)), use = real.length ? real : G.length ? G : X;   // leave out the very easy types when there are others
  return NX.engine({ key: UI, SECTIONS: [{ id: 'q', title: '', sub: '' }], LESSONS: [], G: { q: use }, XG: { q: [] }, BOOK, defaultMode: 'para' });
}
P.engineFor = engineFor;   // for the test
function bar() {
  const b = $('#day'); b.hidden = false;
  b.innerHTML = '<span>' + (day.round > 1 ? 'Extra mix' : "Today's mix") + ': question ' + (at + 1) + ' of ' + day.items.length + '</span><ol>' + day.items.map((x, i) => '<li class="' + (x.w !== null ? cls(x.w) : i === at ? 'now' : '') + '"' + (i === at ? ' aria-current="step"' : '') + ' aria-label="Question ' + (i + 1) + (x.w !== null ? ', ' + says(x.w) : '') + '">' + (x.w !== null ? sign(x.w) : i + 1) + '</li>').join('') + '</ol>';
}
/* ui.js asks here for every next question. The same question comes back until it is answered. */
function make() {
  if (cur && day.items[at].w === null) return cur;
  const n = day.items.findIndex(i => i.w === null);
  if (n < 0) { if (!ended) { ended = true; setTimeout(end, 0); } return cur; }
  at = n; const it = day.items[at]; cur = engines[at].make('q', it.l, []); bar(); return cur;
}
/* a question that went wrong also goes on the My mistakes list of its skill in the knowledge web (same form as missed() in ui.js) */
function saveMistake(q, it) {
  try {
    const n = new Date(), t = n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0'), k = 'kweb-p|' + it.id + '|' + it.c;
    const o = JSON.parse(localStorage.getItem(k) || 'null') || {}; o.prog = o.prog || {};
    o.miss = (Array.isArray(o.miss) ? o.miss : []).filter(m => m.g !== q.gen).concat({ g: q.gen, l: q.lvl, n: 0, d: t, w: t }); localStorage.setItem(k, JSON.stringify(o));
    const I = JSON.parse(localStorage.getItem('mp-mistakes') || '{}') || {}; I[k] = { u: 'knowledge-web/#mistakes=' + it.id + '.' + it.c, t: KWS[it.id].t, d: o.miss.map(m => m.d) }; localStorage.setItem('mp-mistakes', JSON.stringify(I));
  } catch (e) {}
}
window.KWresult = w => {
  if (!cur || day.items[at].w !== null) return;
  P.answer(S, at, w); bar(); if (w === 0) saveMistake(cur, day.items[at]);
  if (P.done(day)) { const b = $('#nxt'); if (b) b.textContent = 'See my result'; }
};
const inDays = n => n <= 0 ? 'today' : n === 1 ? 'tomorrow' : 'in ' + n + ' days';
const link = (id, c) => '../knowledge-web/skill.html#' + id + '.practice.' + c;
function week() {
  const t = P.today(), mon = t - (t + 3) % 7, D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];   // day 0 was a Thursday
  return '<ul class="week">' + D.map((n, i) => { const h = S.hist[mon + i], d = h && h[1] >= P.N; return '<li class="' + (d ? 'd ' : '') + (mon + i === t ? 't' : '') + '"><i>' + (d ? '✓' : '') + '</i>' + n + (d ? '<span class="sr"> done</span>' : '') + '</li>'; }).join('') + '</ul>';
}
function end() {
  const T = P.today(), I = day.items, right = I.filter(i => i.w === 1).length, ids = [...new Set(I.map(i => i.id))]; $('#day').hidden = true;
  const rows = ids.map(id => { const x = I.filter(i => i.id === id), w = Math.min(...x.map(i => i.w)), o = S.sk[id];
    return '<li><span class="r ' + cls(w) + '" aria-hidden="true">' + sign(w) + '</span><div><b>' + esc(KWS[id].t) + '</b><small>' + says(w) + (o ? ' · can come back ' + inDays(o.due - T) : '') + '</small></div>' + (w < 1 ? '<a target="_blank" rel="noopener" href="' + link(id, x[0].c) + '">Practise</a>' : '') + '</li>'; }).join('');
  $('#main').innerHTML = '<div class="end"><h2>' + (right === I.length ? 'All ' + right + ' right first time!' : right + ' of ' + I.length + ' right first time') + '</h2><p>' + (day.round > 1 ? 'Your extra mix is done.' : 'Your mix for today is done. There is a new one tomorrow.') + '</p><ul class="sk">' + rows + '</ul><h3>This week</h3>' + week() + '<div class="btns"><button class="btn alt" id="more" type="button">Five more questions</button></div></div>';
  $('#more').onclick = () => { P.start(S, true); location.reload(); };
  scrollTo(0, 0);
}
function few(F) {
  const n = F.all.length;
  $('#main').innerHTML = '<div class="few"><h2>Master a few skills first</h2><p>The daily mix gives you five questions a day about skills you already know, so you do not forget them. It starts when you know ' + P.MIN + ' skills. You have ' + n + ' now.</p>'
    + (F.close.length ? '<h3>You are closest with these</h3><ul class="sk">' + F.close.map(x => '<li><div><b>' + esc(KWS[x.id].t) + '</b></div><a target="_blank" rel="noopener" href="' + link(x.id, x.c) + '">Practise</a></li>').join('') + '</ul>' : '')
    + '<div class="btns"><a class="btn" style="text-decoration:none" href="../">Choose a chapter</a><a class="btn alt" style="text-decoration:none" href="../knowledge-web/">Open the knowledge web</a></div></div>';
}
async function go() {
  day = P.start(S); if (day.few) return few(day.few);
  if (P.done(day)) return end();
  for (const it of day.items) engines.push(it.w === null ? await engineFor(it) : null);
  /* ui.js keeps its own small record. These values switch off its levels, badges and Master Mix, which belong to a chapter. */
  let old = {}; try { old = JSON.parse(localStorage.getItem(UI) || '{}') || {}; } catch (e) {}
  const badges = {}; ['first', 'row5', 'row10', 'up', 'spicy', 'mm', 'goal', 'test'].forEach(b => badges[b] = 1);
  try { localStorage.setItem(UI, JSON.stringify({ prog: { q: 0 }, lvl: { q: 3 }, badges, auto: old.auto })); } catch (e) {}
  window.Ch3 = Object.assign({}, engines.find(Boolean), { G: {}, XG: {}, make });
  await load('../knowledge-web/ui.js');
  const f = $('#main .pm[data-f="0"]'); if (f) f.click();   // free practice below the level: ui.js then never changes levels
}
go().catch(e => { console.error(e); $('#main').innerHTML = '<p>The questions could not load. Check your internet connection and open this page again.</p>'; });
})();
