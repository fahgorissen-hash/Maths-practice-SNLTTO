/* Entry check: about 10 questions on what a chapter builds on, then a short list of skills to repair first.
   The questions, the marking and the screen are those of the practice site (ui.js is made from the shared page template);
   theory and practice of a skill are the knowledge web's own pages. How it works: _src/entry-check/README.md. */
(function () {
'use strict';
const $ = s => document.querySelector(s), S = window.EntryCheck, main = $('#main');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cname = c => c === '2VT' ? '2VTb' : c, LEVEL = ['Mild', 'Medium', 'Spicy', 'Extra spicy'], ASK = 1;   // ASK: the questions have level Medium
const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
let slug = '', C = null;
const skill = id => C.q.find(x => x.id === id), saved = () => S.get(slug);

/* ---------- questions ---------- */
const makers = {};
async function maker(item) {   // the question types of one skill; challenges and what test preparation leaves out only if there is nothing else
  const G = [], easy = [], hard = [];
  for (const [file, names] of item.g) {
    if (!(window.KWC || {})[file]) await load('../knowledge-web/ch/' + file + '.js');
    const d = window.KWC[file](), skip = (d.TEST || {}).skip || [];
    names.forEach(n => { for (const k in d.G) { const f = d.G[k].find(x => x.name === n); if (f) { (skip.includes(n) ? easy : G).push(f); return; } } for (const k in d.XG || {}) { const f = d.XG[k].find(x => x.name === n); if (f) { hard.push(f); return; } } });
  }
  const E = NX.engine({ key: 'entry-check', SECTIONS: [{ id: 'q', title: '', sub: '' }], LESSONS: [], G: { q: G.length ? G : easy.length ? easy : hard }, XG: {}, GOALS: [] }), seen = [];
  return () => { const q = E.make('q', ASK, seen); seen.push({ g: q.gen, f: q.fp }); q.skill = item.id; return q; };
}
/* A first round asks every skill once (some twice or more). After one mistake the same skill comes back once at the end.
   A second round asks only the skills to repair, two questions each. */
const times = (id, again) => again ? 2 : skill(id).n;
const wantsMore = (id, a, again) => !again && times(id) === 1 && a.length === 1 && a[0] === 0;   // a: 1 = right, 0 = wrong, -1 = "I don't know"
function state(a) { const wrong = a.filter(x => x === 0).length + 2 * a.filter(x => x < 0).length; return !wrong ? 'ok' : wrong === 1 ? 'check' : 'gap'; }
async function start(again) {
  const old = saved(), run = old && old.run || { again, a: {} }; again = run.again;
  const ids = again ? C.q.map(x => x.id).filter(id => old.res[id] !== 'ok') : C.q.map(x => x.id), qs = [], bar = [];
  const keep = done => { const o = saved() || { res: {}, done: false }; S.set(slug, done ? { res: Object.assign({}, o.res, done), done: true } : { res: o.res, done: o.done, date: o.done ? o.date : S.day(), run }); };
  main.innerHTML = '<p>Loading the questions …</p>';
  for (const id of ids) if (!makers[id]) makers[id] = await maker(skill(id));
  for (const id of ids) (run.a[id] || []).forEach(v => bar.push(v > 0 ? 'ok' : 'no'));   // answers from before the page was closed
  const before = bar.length, most = Math.max(...ids.map(id => times(id, again)));
  for (let r = 0; r < most; r++) for (const id of ids) if (r < times(id, again) && r >= (run.a[id] || []).length) qs.push(makers[id]());
  for (const id of ids) if (wantsMore(id, run.a[id] || [], again)) qs.push(makers[id]());
  if (!qs.length) return finish();
  const E = NX.engine({ key: 'entry-check', SECTIONS: [{ id: 'q', title: '', sub: '' }], LESSONS: [], G: { q: [] }, XG: {}, GOALS: [] }), grade = E.grade;
  E.makeTest = () => qs; E.grade = (q, u) => u === null ? false : grade(q, u); window.Ch3 = E;
  let dontKnow = false;
  function finish() { const r = {}; ids.forEach(id => { r[id] = state(run.a[id]); }); keep(r); result(true); }
  window.EC = {
    label: i => '<span class="badge l1">Entry check</span><span class="streak">Question ' + (before + i + 1) + ' of ' + (before + qs.length) + '</span><span class="steps" aria-hidden="true">' + Array.from({ length: before + qs.length }, (_, k) => '<i class="' + (bar[k] || (k === before + i ? 'now' : '')) + '"></i>').join('') + '</span>',
    shown() {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn alt'; b.id = 'dk'; b.textContent = "I don't know";
      b.onclick = () => { dontKnow = true; EC.unknown(); dontKnow = false; }; $('#main .btns').appendChild(b); scrollTo(0, 0);
    },
    answer(q, w) {
      (run.a[q.skill] = run.a[q.skill] || []).push(w ? 1 : dontKnow ? -1 : 0); bar.push(w ? 'ok' : 'no'); keep();
      if (wantsMore(q.skill, run.a[q.skill], again)) qs.push(makers[q.skill]());
    },
    after() { $('#dk').remove(); const m = $('.steps .now'); if (m) m.className = bar[bar.length - 1]; $('#nxt').textContent = bar.length === before + qs.length ? 'See my result' : 'Next question'; },
    finish
  };
  await load('ui.js?' + Date.now());   // the screen starts itself and calls EC
}

/* ---------- screens ---------- */
const shell = (sub, t) => { $('#sub').textContent = sub; document.title = (t ? t + ' - ' : '') + 'Entry check - maths practice'; const a = $('#tochap'); a.hidden = !C; if (C) { a.textContent = cname(C.cls) + ' chapter ' + C.n; a.href = '../' + slug + '/'; } };
function overview() {
  C = null; shell('Find out what to repair before you start a chapter.');
  let cls = ''; try { cls = (localStorage.getItem('mp-home-class') || '').slice(2).toUpperCase(); } catch (e) {}   // the class chosen on the home page
  const all = [...new Set(Object.values(ECD).map(c => c.cls))]; if (!all.includes(cls)) cls = all[0];
  const line = s => { const o = S.get(s), n = o ? Object.keys(o.res).length : 0, ok = o ? Object.values(o.res).filter(v => v === 'ok').length : 0; return !o ? 'Not done yet' : o.run ? 'Not finished: go on' : ok === n ? '✓ Ready' : (n - ok) + (n - ok === 1 ? ' skill' : ' skills') + ' to repair'; };
  const draw = () => { main.innerHTML = '<h2>Which chapter are you starting?</h2><p>Every chapter uses things you learned before. Ten questions show what you still know and what to repair first.</p><div class="tabs" role="group" aria-label="Class">' + all.map(c => '<button type="button" class="tab" data-c="' + c + '" aria-pressed="' + (c === cls) + '">' + cname(c) + '</button>').join('') + '</div><div class="chs">' + Object.keys(ECD).filter(s => ECD[s].cls === cls).map(s => '<a href="#' + s + '"><b>' + ECD[s].n + ' · ' + esc(ECD[s].t) + '</b><span>' + line(s) + '</span></a>').join('') + '</div>'; };
  draw(); main.onclick = e => { const b = e.target.closest('.tab'); if (!b) return; cls = b.dataset.c; try { localStorage.setItem('mp-home-class', 'c-' + cls.toLowerCase()); } catch (x) {} draw(); $('.tab[aria-pressed=true]').focus(); };
}
const heading = () => cname(C.cls) + ' · Chapter ' + C.n + ' · ' + C.t;
function intro() {
  const o = saved(), going = o && o.run, n = C.q.reduce((a, x) => a + x.n, 0);
  main.innerHTML = '<h2>Are you ready for chapter ' + C.n + '?</h2><p>This check has ' + n + ' questions. They are not about chapter ' + C.n + ' itself, but about what you need for it.</p><ul><li>You do not get a mark. Work alone, so that the result is about you.</li><li>If you make a mistake, you get one more question about the same skill at the end.</li><li>If you have no idea, choose “I don\'t know”. Do not guess.</li><li>Have pen and paper ready, and a calculator.</li></ul><div class="btns"><button class="btn" id="go" type="button">' + (going ? 'Go on where I stopped' : 'Start the check') + '</button>' + (going && o.done ? '<button class="btn alt" id="res" type="button">Back to my list</button>' : '') + '</div>';
  $('#go').onclick = () => run(false); if ($('#res')) $('#res').onclick = () => { S.set(slug, { res: o.res, done: true, date: o.date }); result(); };
}
const run = again => start(again).catch(e => { console.error(e); main.innerHTML = '<p>The questions could not load. Check your internet connection and open this page again.</p>'; });
function why(x) {
  if (!x.to.length) return x.why || 'Chapter ' + C.n + ' starts with this.';
  return 'You need it for <b>' + x.to.map(esc).join('</b> and <b>') + '</b>.' + (x.why ? ' ' + esc(x.why) : '');
}
function progress(id) {   // practice in the knowledge web or on the chapter pages
  const b = KWM.best(id, KWS[id].p.map(p => p.c)); return b ? '<p>' + (b.d ? '★ You have completed all levels of this skill.' : 'Your practice so far: ' + LEVEL[Math.min(3, b.l)] + '.') + '</p>' : '';
}
function result(fresh) {
  const o = saved(), ids = C.q.filter(x => o.res[x.id]), bad = ids.filter(x => o.res[x.id] !== 'ok').sort((a, b) => (o.res[a.id] === 'gap' ? 0 : 1) - (o.res[b.id] === 'gap' ? 0 : 1) || a.deep - b.deep), good = ids.filter(x => o.res[x.id] === 'ok');
  KWM.fresh();
  const li = (x, i) => '<li class="' + (i < 3 ? 'first' : '') + '"><b>' + (i + 1) + '. ' + esc(KWS[x.id].t) + '</b><span class="tag' + (o.res[x.id] === 'gap' ? '">Repair' : ' c">Practise a little') + '</span><p>' + why(x) + '</p>' + progress(x.id) + '<div class="btns"><button type="button" class="btn" data-k="' + x.id + '" data-v="theory">Theory</button><button type="button" class="btn alt" data-k="' + x.id + '" data-v="practice">Practice</button></div></li>';
  main.innerHTML = '<h2 tabindex="-1">' + (bad.length ? 'Repair ' + (bad.length === 1 ? 'this skill' : bad.length <= 3 ? 'these ' + bad.length + ' skills' : 'these skills') + ' first' : 'You are ready for chapter ' + C.n) + '</h2>'
    + '<div class="sum' + (bad.length ? '' : ' good') + '">You know <b>' + good.length + ' of the ' + ids.length + '</b> skills that chapter ' + C.n + ' builds on.</div>'
    + (bad.length ? '<p>Read the theory, then practise until you reach the level Spicy.' + (bad.length > 3 ? ' Start with the first three: the others often get easier after that.' : '') + '</p><ol class="fix">' + bad.map(li).join('') + '</ol>' : '')
    + '<div class="btns">' + (bad.length ? '<button type="button" class="btn" id="again">Check ' + (bad.length === 1 ? 'this skill' : 'these skills') + ' again</button>' : '') + '<a class="btn' + (bad.length ? ' alt' : '') + '" href="../' + slug + '/">Go to chapter ' + C.n + '</a></div>'
    + (good.length ? '<h3>What you know</h3><ul class="okl">' + good.map(x => '<li>' + esc(KWS[x.id].t) + '</li>').join('') + '</ul>' : '')
    + '<p class="mut">Checked on ' + o.date.split('-').reverse().join('-') + '. Your result is saved in this browser only. <button type="button" class="lk" id="new">Do the whole check again</button></p>';
  if ($('#again')) $('#again').onclick = () => run(true);
  $('#new').onclick = () => { S.set(slug, { res: o.res, done: true, date: o.date, run: { again: false, a: {} } }); run(false); };
  if (fresh) { scrollTo(0, 0); $('#main h2').focus({ preventScroll: true }); }
}
main.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { trail = []; open(b.dataset.k, b.dataset.v, skill(b.dataset.k).c); } });

/* ---------- theory and practice of one skill: the knowledge web's own page in a frame ---------- */
let sk = '', trail = [];
function frame(v, c) {
  const old = $('#skf iframe'); if (!c && old) try { c = old.contentWindow.name.split('|')[2]; } catch (e) {}   // keep the class that was chosen inside
  document.querySelectorAll('#skill [role=tab]').forEach(t => { const on = t.dataset.tab === v; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
  const f = document.createElement('iframe'); f.name = [sk, v, c, KWS[sk].n.map(n => n[0]).join()].join('|'); f.title = (v === 'theory' ? 'Theory: ' : 'Practice: ') + KWS[sk].t; f.src = '../knowledge-web/skill.html#' + [sk, v, c].join('.');
  $('#skf').setAttribute('aria-labelledby', 'tab-' + v); $('#skf').replaceChildren(f);
}
function open(id, v, c) { sk = id; $('#skt').textContent = KWS[id].t; const t = trail[trail.length - 1]; $('#skb').hidden = !t; $('#skb').textContent = t ? '← Back to ' + KWS[t.id].t : ''; frame(v, c); if (!$('#skill').open) $('#skill').showModal(); }
$('#skill').addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; if (t.dataset.tab) frame(t.dataset.tab); else if (t.id === 'skx') $('#skill').close(); else if (t.id === 'skb') { const b = trail.pop(); open(b.id, 'practice', b.c); } });
$('#skill').addEventListener('keydown', e => { if (e.target.getAttribute('role') === 'tab' && /^Arrow(Left|Right)$/.test(e.key)) { const t = $('#skill [role=tab][aria-selected=false]'); frame(t.dataset.tab); t.focus(); } });
$('#skill').addEventListener('close', () => { const id = trail.length ? trail[0].id : sk; trail = []; $('#skf').replaceChildren(); const y = scrollY; result(); scrollTo(0, y); const b = $('[data-k="' + id + '"]'); if (b) b.focus({ preventScroll: true }); });
addEventListener('message', e => {   // "Stuck? Practise this first" inside a skill
  const f = $('#skf iframe'), m = e.data; if (!f || e.source !== f.contentWindow || !m || m.kweb !== 'go' || !KWS[m.id] || !['theory', 'practice'].includes(m.view)) return;
  if (m.id === sk) return frame(m.view); trail.push({ id: sk, c: m.c }); open(m.id, m.view, m.c);
});

/* ---------- start: #2ht-chapter-6 opens that check ---------- */
function show() {
  if ($('#skill').open) $('#skill').close();
  main.onclick = null; slug = location.hash.slice(1); if (!ECD[slug]) { slug = ''; return overview(); }
  C = ECD[slug]; for (const k in makers) delete makers[k];
  shell(heading(), heading()); const o = saved(); if (o && o.done && !o.run) result(); else intro();
}
addEventListener('hashchange', show); show();
})();
