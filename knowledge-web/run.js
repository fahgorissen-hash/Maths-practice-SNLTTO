/* One skill: a theory view or a practice view. The map opens this page in a frame whose name is "skill|view|class|skills you need first|mistakes" (the last part only to open My mistakes).
   Practice uses the practice site's own engine, screen and questions (ch/*.js), cut down to the questions of this skill. */
(function () {
'use strict';
const [id, view, want, pre, mode] = (window.name || location.hash.slice(1).replace(/[.]/g, '|') || 'coord|theory').split('|'), K = window.KWS[id], $ = s => document.querySelector(s), F = window.KWF.fmt;
const NAME = { own: 'Basics', '1HVT': '1HVT', '2HT': '2HT', '2VT': '2VTb', '3HT': '3HT', '3VT': '3VT' };
const sets = K.p, set = sets.find(p => p.c === want) || sets[0] || {};
document.title = K.t;
function load(src) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); }); }
/* "rootSides" and "exactSide" ask for the longest or for a shorter side: each Pythagoras skill keeps only its own kind */
const LEG = /you SUBTRACT/, sideOk = q => id === 'pyth' ? !LEG.test(q.hint) : LEG.test(q.hint);
function side(f) {
  if (!['pyth', 'leg'].includes(id) || !['rootSides', 'exactSide'].includes(f.name)) return f;
  const g = l => { let q, i = 0; if (id === 'leg') l = Math.max(l, 1); do q = f(l); while (!sideOk(q) && ++i < 60); return q; };
  return Object.defineProperty(g, 'name', { value: f.name });
}
/* collect the wanted questions from the chapter files */
async function def() {
  const G = [], X = [], book = {}, skip = [];
  for (const [file, names] of set.g) {
    if (!(window.KWC || {})[file]) await load('ch/' + file + '.js');
    const d = KWC[file]();
    names.forEach(n => { for (const [T, out] of [[d.G, G], [d.XG || {}, X]]) for (const k in T) { const f = T[k].find(x => x.name === n); if (f && !out.some(x => x.name === n)) { out.push(side(f)); return; } } });
    Object.assign(book, d.BOOK); (((d.TEST || {}).skip) || []).forEach(s => skip.push(s));
  }
  if (!G.length) X.splice(0).forEach(f => G.push(f));   // skills that only have challenge questions
  const s = 'q';
  return { key: 'kweb-p|' + id + '|' + set.c, SECTIONS: [{ id: s, title: K.t, sub: '' }], LESSONS: [], G: { [s]: G }, XG: { [s]: X }, GOALS: [[s, K.can, G.concat(X).map(f => f.name)]], BOOK: book, TEST: { skip }, defaultMode: 'para' };
}
function classes() {
  if (sets.length < 2) return; const c = $('#cl'); c.hidden = false;
  c.innerHTML = 'Questions from ' + sets.map(p => '<button type="button" data-c="' + p.c + '" aria-pressed="' + (p === set) + '">' + NAME[p.c] + '</button>').join('');
  c.onclick = e => { const b = e.target.closest('button'); if (b) { window.name = [id, view, b.dataset.c, pre || ''].join('|'); location.reload(); } };
}
const block = (b, i) => b.k === 'p' ? '<p>' + F(b.v) + '</p>' : b.k === '-' ? '<ul>' + b.v.map(v => '<li>' + F(v) + '</li>').join('') + '</ul>' : b.k === '!' ? '<p class="warn"><b>Watch out:</b> ' + F(b.v) + '</p>'
  : b.k === '~' ? b.v(KWF) : b.k === '|' ? '<div class="scroll"><table class="tbl">' + b.v.map(r => '<tr>' + r.map((c, j) => (j ? '<td>' : '<th>') + F(c) + (j ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table></div>' : '';
const example = (e, n) => '<div class="ex"><h3>Example ' + n + '</h3><p class="qq">' + F(e.q) + '</p>' + e.f.map(block).join('') + '<ol>' + e.s.map(s => '<li>' + F(s) + '</li>').join('') + '</ol><p class="an">Answer: ' + F(e.a) + '</p></div>';
async function theory() {
  const T = window.KWT[id];
  $('#main').innerHTML = '<div class="th"><p class="goal">' + KWF.esc(K.can) + '</p>' + T.t.map(block).join('') + '<h2>Worked examples</h2>' + T.e.map((e, i) => example(e, i + 1)).join('') + '<div id="more"></div><button class="btn alt" id="new" type="button">Show another example</button></div>';
  let E = null, n = T.e.length, lv = 0, rec = [];
  $('#new').onclick = async () => {
    const b = $('#new'); b.disabled = true;
    try {
      if (!E) E = NX.engine(await def());
      let q; for (let i = 0; i < 60; i++) { q = E.make('q', Math.min(2, lv), rec); if (q.steps && (q.type !== 'click' && q.type !== 'proto' || i > 30)) break; }
      rec.push({ g: q.gen, f: q.fp }); lv++; n++;
      const ops = q.type === 'choice' ? '<ul>' + q.opts.map(o => '<li>' + o + '</li>').join('') + '</ul>' : '';
      $('#more').insertAdjacentHTML('beforeend', '<div class="ex"><h3>Example ' + n + '</h3><div class="q">' + q.html + ops + '</div><div>' + (q.steps || '') + '</div><p class="an">Answer: ' + E.answerText(q) + '</p></div>');
    } catch (e) { $('#more').insertAdjacentHTML('beforeend', '<p>I could not load another example. Check your internet connection.</p>'); }
    b.disabled = false;
  };
}
/* Stuck: two failed questions (wrong twice, or the solution shown) among the last five, the last one included.
   Then the student is sent to a skill that this one needs: the one with the least progress first. */
let last = [];
const before = k => KWS[k].n.map(n => n[0]);
function needFirst() {
  const why = Object.fromEntries(K.n), ids = pre === undefined ? K.n.map(n => n[0]) : pre.split(',').filter(k => KWS[k]);   // the map leaves out connections that the teacher marked as wrong
  KWM.fresh(); const known = KWM.known();
  return ids.map(k => { const own = KWM.best(k, KWS[k].p.map(p => p.c)), m = KWM.merge(own, known[k]); return { k, t: KWS[k].t, why: why[k] || '', p: m ? m.p : 0, own: own ? own.p : 0 }; }).sort((a, b) => a.p - b.p || a.own - b.own);
}
function KWresult(w) {
  last.push(w); last = last.slice(-5);
  if (w || last.filter(v => !v).length < 2) return;
  last = []; const L = needFirst(), E = KWF.esc, go = (k, v, t, c) => '<button type="button" class="btn' + (c || '') + '" data-k="' + k + '" data-v="' + v + '">' + t + '</button>', box = document.createElement('section');
  box.className = 'stuck'; box.setAttribute('role', 'status');
  if (!L.length) box.innerHTML = '<h3>Stuck?</h3><p>Read the theory of this skill again and look at the examples.</p>' + go(id, 'theory', 'Go to the theory');
  else { const f = L[0], more = L.slice(1, 3);
    box.innerHTML = '<h3>Stuck? Practise this first</h3><p><b>' + E(f.t) + '</b>' + (f.why ? '<br>' + E(f.why) : '') + (f.own === 1 ? '<br>You completed it before, but repeating it can help.' : f.p === 1 ? '<br>It counts as mastered because of later skills, but there may still be a gap.' : '') + '</p><div class="btns">' + go(f.k, 'practice', 'Practise it') + go(f.k, 'theory', 'Theory', ' alt') + '</div>'
      + (more.length ? '<p class="also">You also need: ' + more.map(m => '<button type="button" data-k="' + m.k + '" data-v="practice">' + E(m.t) + '</button>').join(' ') + '</p>' : ''); }
  box.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return;
    if (parent !== window) parent.postMessage({ kweb: 'go', id: b.dataset.k, view: b.dataset.v, c: set.c }, '*'); else { window.name = [b.dataset.k, b.dataset.v, set.c].join('|'); location.reload(); } };
  const q = $('#main .btns'); (q || $('#main').lastElementChild).insertAdjacentElement('afterend', box);
}
window.KWresult = KWresult;
async function practice() {
  classes(); $('#nav').hidden = false;
  const d = await def(); window.Ch3 = NX.engine(d); window.Ch3.GOALS = d.GOALS;
  window.Ch3.missPage = { u: 'knowledge-web/#mistakes=' + id + '.' + set.c, t: K.t, start: mode === 'mistakes' };   // My mistakes: for the list on the home page
  await load('ui.js');
}
addEventListener('keydown', e => { if (e.key === 'Escape') try { parent.document.getElementById('skx').click(); } catch (x) {} });   // Esc also closes the skill when you are in the questions
if (set.s) $('#src').innerHTML = view === 'practice' ? 'These are the questions of the practice site. ' + set.s.map(s => '<a target="_blank" rel="noopener" href="' + s[1] + '">' + s[0] + ' on the practice site ↗</a>').join(' · ') : '';
(view === 'practice' ? practice() : theory()).catch(e => { console.error(e); $('#main').innerHTML = '<p>The questions could not load. Check your internet connection and open the skill again.</p>'; });
})();
