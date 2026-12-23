/* Maths word trainer: word cards and practice. Words live in words-1.js and words-2.js, drawings in pics.js.
   A word has a level from 0 to 3: 0 → choose the word, 1 → choose the explanation, 2 → type the word, 3 = known.
   A right answer gives +1, a wrong answer −1. Saved in localStorage 'mp-words': {id: [level, time]}. */
(function () {
'use strict';
const CLS = [['1', '1HVT'], ['2h', '2HT'], ['2v', '2VT'], ['3h', '3HT'], ['3v', '3VT']], KEY = 'mp-words', ROUND = 10, DAY = 864e5;
const TITLES = {
  1: 'Numbers|Plane figures|Relations|Processing data|Geometric calculations|Equations|Geometric reasoning|Algebra',
  2: 'Numbers|Solid geometry|Relationships|Probability|Pythagoras’ theorem|Equations and inequalities|Geometric reasoning|Algebra',
  '3h': 'Numbers and variables|Geometric reasoning|Relations|Statistics|Equations and inequalities|Trigonometry|Exponential growth|Rate of change, counting, functions',
  '3v': 'Numbers|Trigonometry|Functions|Statistics|Equations and inequalities|Exponential growth|Geometric reasoning|Select topics'
};
/* Words that mean (nearly) the same or that fit each other's explanation: never offer them together. */
const CLASH = ['likefrac unlikefrac', 'average mean mct weighted', 'freqtable gft frequency tov absfreq', 'coordsys quadrant', 'linrel linfun linform gif', 'quadrel quadfun quadeq', 'expcurve growthcurve decaycurve', 'planefig regular quadri', 'rectangle squarefig rhombus parallelogram trapezium kite quadri',
  'multiplying product', 'dividing quotient', 'power raising squarenum', 'solution roots', 'simplexp collecting', 'expanding foil double', 'cube cuboid polyhedron solid prism', 'prism rightprism oblprism', 'cylinder rightcyl oblcyl', 'pyramid rsp', 'righttri acutetri obtusetri', 'equilateral isosceles', 'bisector pbisector', 'baseheight altitude',
  'curve graph hyperbola parabola linegraph', 'posgrad constposgrad incposgrad decposgrad neggrad incline', 'neggrad decline', 'dimensions length', 'percent percentage', 'scale scalemodel', 'integer natural rational real', 'relfreq percentage probability', 'treediag freqtree probtree ssd sspace listing network', 'divisor factornum primefactor hcf commonfactor', 'gradient riserun avggrad', 'multx stretched compressed transformation transvert transhor',
  'oddfun originsym', 'period transsym periodic', 'constant horline', 'inequality linineq quadineq', 'equation lineq quadeq expeq', 'similar aa sss ssr', 'corrsides corrangsim', 'constprop dirprop', 'constinv invprop', 'lnot connective', 'land connective', 'lor connective', 'premise proposition', 'radsign sqrt', 'nthroot cuberoot sqrt', 'growthfactor expgrowth multiplier', 'minimum maximum vertexpar', 'median quartile', 'withrep withoutrep urn', 'original mirrorimg reflecting', 'base basetri', 'laws power', 'volume litre dimensions', 'variable unknown indep dep', 'terminating decimal repeating', 'special sbp1 sbp2 sbp3', 'formula substitution', 'circle centre radius diameter circumference', 'side segment', 'cross plane', 'even divisible', 'odd remainder', 'famparab family parameter', 'powfun releqpow', 'reflexang fullcircle', 'point gridpoint', 'data quantdata dataset', 'deductive proof argument', 'spread range iqr', 'modalclass mode'].map(s => s.split(' '));
const $ = id => document.getElementById(id), fmt = window.KWF.fmt;
const byId = {}; WORDS.forEach(w => { byId[w.id] = w; w.at = []; w.places.split(' ').forEach(p => { const [c, q] = p.split(':'); (c === '2' ? ['2h', '2v'] : [c]).forEach(k => q.split(',').forEach(x => w.at.push(k + ':' + x))); }); });
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
let prog = load();
const lvl = w => (prog[w.id] || [0])[0], seen = w => (prog[w.id] || [0, 0])[1];
function mark(w, d) { prog = load(); prog[w.id] = [Math.max(0, Math.min(3, lvl(w) + d)), Date.now()]; try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch (e) {} }
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---- choice of class, chapter and paragraph; address: #3ht-4 or #3ht-4.2 ---- */
const st = { c: '1', n: 1, p: '', mode: 'list' };
const code = c => CLS.find(x => x[0] === c)[1].toLowerCase();
function fromHash() {
  const m = /^#?(\w+?)-(\d)(?:\.(\d))?$/.exec(location.hash.toLowerCase()), k = m && CLS.find(x => x[1].toLowerCase() === m[1]);
  if (k) { st.c = k[0]; st.n = +m[2]; st.p = m[3] ? m[2] + '.' + m[3] : ''; }
  else { let h; try { h = localStorage.getItem('mp-home-class'); } catch (e) {} const x = CLS.find(z => 'c-' + z[1].toLowerCase() === h); if (x) st.c = x[0]; }
  if (st.n < 1 || st.n > 8) st.n = 1;
  if (st.p && !words(st.p).length) st.p = '';
}
const words = p => WORDS.filter(w => w.at.some(a => p ? a === st.c + ':' + p : a.startsWith(st.c + ':' + st.n + '.'))).sort((a, b) => first(a) - first(b));
const first = w => Math.min(...w.at.filter(a => a.startsWith(st.c + ':' + st.n + '.')).map(a => +a.split(':')[1]));
const paras = () => [...new Set(WORDS.flatMap(w => w.at).filter(a => a.startsWith(st.c + ':' + st.n + '.')).map(a => a.split(':')[1]))].sort();
const title = () => (TITLES[st.c] || TITLES[st.c[0]]).split('|')[st.n - 1];
function go(ch) { Object.assign(st, ch); history.replaceState(null, '', '#' + code(st.c) + '-' + (st.p || st.n)); draw(); }
const pill = (t, on, f, cls, label) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'pill ' + (cls || ''); b.textContent = t; b.setAttribute('aria-pressed', !!on); if (label) b.setAttribute('aria-label', label); b.onclick = f; return b; };
function row(name, items, cls) { const d = document.createElement('div'); d.className = 'row ' + (cls || ''); d.setAttribute('role', 'group'); d.setAttribute('aria-label', name); const s = document.createElement('span'); s.textContent = name + ':'; d.append(s, ...items); return d; }
function draw() {
  const ps = paras();
  $('pick').replaceChildren(
    row('Class', CLS.map(([c, t]) => pill(t, c === st.c, () => { try { localStorage.setItem('mp-home-class', 'c-' + t.toLowerCase()); } catch (e) {} go({ c, p: '' }); }))),
    row('Chapter', [1, 2, 3, 4, 5, 6, 7, 8].map(n => pill(String(n), n === st.n, () => go({ n, p: '' }), '', 'Chapter ' + n)), 'ch'),
    row('Paragraph', [pill('All of ' + title(), !st.p, () => go({ p: '' }), 'par'), ...ps.map(p => pill(p, st.p === p, () => go({ p }), 'par', 'Paragraph ' + p))]));
  const a = $('chlink'); a.href = '../' + code(st.c) + '-chapter-' + st.n + '/' + (st.p ? '#' + st.p : ''); a.textContent = 'Practise ' + (st.p || 'chapter ' + st.n);
  $('mlist').setAttribute('aria-pressed', st.mode === 'list'); $('mprac').setAttribute('aria-pressed', st.mode === 'prac');
  if (st.mode === 'list') list(); else start();
}

/* ---- speech ---- */
let voice = null;
const synth = window.speechSynthesis, voices = () => { const v = synth ? synth.getVoices() : []; voice = v.find(x => /en[-_]GB/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; };
if (synth) { voices(); if (synth.addEventListener) synth.addEventListener('voiceschanged', voices); }
const spoken = w => w.word.replace(/ \(.*/, '');
function sayBtn(w) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'say'; b.setAttribute('aria-label', 'Listen to “' + spoken(w) + '”'); b.title = 'Listen';
  b.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
  b.onclick = () => { const u = new SpeechSynthesisUtterance(spoken(w)); u.lang = 'en-GB'; if (voice) u.voice = voice; u.rate = .85; synth.cancel(); synth.speak(u); };
  b.hidden = !synth; return b;
}

/* ---- word cards ---- */
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.innerHTML = h; return e; };
const dots = w => { const d = el('span', 'dots', [1, 2, 3].map(i => '<i' + (lvl(w) >= i ? ' class="on"' : '') + '></i>').join('')); d.setAttribute('role', 'img'); d.setAttribute('aria-label', lvl(w) === 3 ? 'You know this word' : lvl(w) + ' of 3 steps done'); return d; };
const place = w => [...new Set(w.at.filter(a => a.startsWith(st.c + ':')).map(a => a.split(':')[1]))].join(', ');
function card(w) {
  const d = el('article', 'w'), h = el('div', 'hd'); h.append(el('h2', '', fmt(w.word)), sayBtn(w));
  const f = el('div', 'foot'); f.append(el('span', '', place(w)), dots(w));
  d.append(h, el('div', 'pic', w.pic()), el('p', '', fmt(w.text)), el('p', 'eg', fmt(w.example)), f); return d;
}
function list() {
  const v = $('view'), bar = el('div', 'bar'), q = el('input'), info = el('span', 'known'), box = el('div', 'cards');
  q.type = 'search'; q.placeholder = 'Search in ' + CLS.find(x => x[0] === st.c)[1]; q.setAttribute('aria-label', q.placeholder); bar.append(q, info); v.replaceChildren(bar, box);
  const fill = () => {
    const t = q.value.trim().toLowerCase(), all = t ? WORDS.filter(w => w.at.some(a => a.startsWith(st.c + ':')) && [w.word, ...w.also].some(x => x.toLowerCase().includes(t))) : words(st.p);
    info.textContent = t ? all.length + (all.length === 1 ? ' word found' : ' words found') : 'You know ' + all.filter(w => lvl(w) === 3).length + ' of ' + all.length + ' words';
    box.replaceChildren(...all.map(card)); if (!all.length) box.append(el('p', 'empty', t ? 'No word found. Check the spelling.' : 'This chapter has no words yet.'));
  };
  q.oninput = fill; fill();
}

/* ---- practice ---- */
const norm = s => s.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9']+/g, ' ').replace(/^(a|an|the) /, '').trim();
const loose = s => norm(s).replace(/[ ']/g, '').replace(/isation/g, 'ization').replace(/ise/g, 'ize').replace(/ising/g, 'izing').replace(/ies$/, 'y').replace(/(?<=..[^s])s$/, '');
function edits(a, b) { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] !== b[j - 1])); p = t; } } return d[b.length]; }
const names = w => [w.word, spoken(w), ...w.also];
/* 'ok', 'near' (a small spelling mistake, and not another word of the list) or 'no' */
function judge(w, s) {
  const t = loose(s); if (!t) return 'empty';
  if (names(w).some(n => loose(n) === t)) return 'ok';
  if (WORDS.some(x => x !== w && names(x).some(n => loose(n) === t))) return 'no';
  return names(w).some(n => { const l = loose(n); return l.length > 3 && edits(l, t) <= (l.length > 8 ? 2 : 1); }) ? 'near' : 'no';
}
const clash = (a, b) => spoken(a) === spoken(b) || a.text === b.text || CLASH.some(g => g.includes(a.id) && g.includes(b.id));
function options(w) {
  const mine = WORDS.filter(x => x !== w && x.at.some(a => a.startsWith(st.c + ':')) && !clash(w, x)), par = new Set(w.at), near = x => x.at.some(a => par.has(a)) ? 0 : x.at.some(a => a.startsWith(st.c + ':' + st.n + '.')) ? 1 : 2;
  const pool = shuffle(mine).sort((a, b) => near(a) - near(b)), out = [w];
  for (const x of pool) { if (out.length === 4) break; if (!out.some(y => clash(x, y))) out.push(x); }
  return shuffle(out);
}
let run = null;
function start() {
  prog = load();
  const all = shuffle(words(st.p)), open = all.filter(w => lvl(w) < 3).sort((a, b) => lvl(b) - lvl(a)), old = all.filter(w => lvl(w) === 3).sort((a, b) => seen(a) - seen(b));
  const due = old.filter(w => Date.now() - seen(w) > 7 * DAY).slice(0, 3);
  const pick = [...due, ...open].slice(0, ROUND); for (const w of old) { if (pick.length >= Math.min(ROUND, all.length)) break; if (!pick.includes(w)) pick.push(w); }
  run = { q: shuffle(pick), n: pick.length, done: 0, right: 0, from: Object.fromEntries(pick.map(w => [w.id, lvl(w)])), tried: {} };
  if (!pick.length) { $('view').replaceChildren(el('p', 'empty', 'This chapter has no words yet.')); return; }
  next();
}
function next(focus) {
  if (!run.q.length) return finish();
  const w = run.q[0], kind = Math.min(2, lvl(w)), v = $('view'), box = el('section', 'quiz'), first = !run.tried[w.id]; run.tried[w.id] = 1;
  const bar = el('div', 'prog', '<i style="width:' + 100 * run.done / run.n + '%"></i>'); box.append(bar);
  let over = false;
  const end = (good, typed) => {
    over = true; if (good) { run.done++; if (first) { run.right++; mark(w, 1); } run.q.shift(); } else { if (first || lvl(w) > 0) mark(w, -1); run.q.push(run.q.shift()); }
    bar.firstChild.style.width = 100 * run.done / run.n + '%';
    const f = el('div', 'fb ' + (good ? 'ok' : 'no'), good ? '<b>Correct!</b>' : '<b>Not correct.</b> This word comes back later.'); f.append(el('p', '', '<b>' + fmt(w.word) + '</b>: ' + fmt(w.text)), el('p', '', fmt(w.example)));
    if (kind === 1 && !good) { const p = el('div', 'pic', w.pic()); f.append(p); }
    const a = el('div', 'after'), b = el('button', 'btn', run.q.length ? 'Next word' : 'See result'); b.type = 'button'; b.onclick = () => next(true); a.append(b, sayBtn(w)); box.append(f, a); b.focus({ preventScroll: true }); a.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  if (kind === 1) {
    const h = el('div', 'ask big', '<span>' + fmt(spoken(w)) + '</span>'); h.append(sayBtn(w)); box.append(el('p', 'lead', 'What does this word mean?'), h);
  } else box.append(el('p', 'lead', kind ? 'Type the word.' : 'Which word is it?'), el('p', 'ask', fmt(w.text)), el('div', 'pic', w.pic()));
  if (kind < 2) {
    const o = el('div', 'opts' + (kind ? ' long' : '')); options(w).forEach(x => { const b = el('button', 'opt', fmt(kind ? x.text : spoken(x))); b.type = 'button'; b.dataset.id = x.id; b.onclick = () => { if (over) return; o.querySelectorAll('button').forEach(c => { c.disabled = true; if (c.dataset.id === w.id) c.classList.add('good'); }); if (x !== w) b.classList.add('wrong'); end(x === w); }; o.append(b); }); box.append(o);
  } else {
    const f = el('form', 'type'), i = el('input'), b = el('button', 'btn', 'Check'), h = el('button', 'btn alt', 'Hint'), m = el('div'); i.type = 'text'; i.autocomplete = 'off'; i.spellcheck = false; i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off'); i.setAttribute('aria-label', 'Your word'); b.type = 'submit'; h.type = 'button';
    let near = false; f.append(i, b, h); box.append(f, m);
    const tip = t => { m.className = 'fb hint'; m.textContent = t; };
    h.onclick = () => { const s = spoken(w); tip(s.split(/([ -])/).map(p => p.length > 1 ? p[0] + ' _'.repeat(p.length - 1) : p === ' ' ? '\u00a0\u00a0\u00a0' : p).join('')); i.focus(); };
    f.onsubmit = e => { e.preventDefault(); if (over) return; const r = judge(w, i.value); if (r === 'empty') { tip('Type the word first.'); return; } if (r === 'near' && !near) { near = true; tip('Almost! Check your spelling and try again.'); return; } i.disabled = b.disabled = h.disabled = true; m.remove(); end(r === 'ok'); };
    if (focus && matchMedia('(hover:hover)').matches) setTimeout(() => i.focus({ preventScroll: true }));
  }
  v.replaceChildren(box); if (focus) box.scrollIntoView({ block: 'nearest' });
}
function finish() {
  const v = $('view'), box = el('section', 'quiz'), ws = Object.keys(run.from).map(i => byId[i]), all = words(st.p), k = all.filter(w => lvl(w) === 3).length;
  box.append(el('h2', '', run.right + ' of ' + run.n + ' right the first time'), el('p', '', k === all.length ? 'You know all ' + k + ' words here. Try the next paragraph or chapter.' : 'You know ' + k + ' of the ' + all.length + ' words here. A word is known after three steps: choose the word, choose the meaning, type the word.'));
  const u = el('ul', 'sum'); ws.forEach(w => { const l = el('li', '', '<span>' + fmt(w.word) + '</span>'); l.append(dots(w)); u.append(l); });
  const a = el('div', 'after'), b = el('button', 'btn', 'Next round'), c = el('button', 'btn alt', 'See the words'); b.type = c.type = 'button'; b.onclick = start; c.onclick = () => go({ mode: 'list' }); a.append(b, c); box.append(u, a); v.replaceChildren(box); b.focus({ preventScroll: true });
}
$('mlist').onclick = () => go({ mode: 'list' }); $('mprac').onclick = () => go({ mode: 'prac' });
addEventListener('hashchange', () => { fromHash(); draw(); });
window.TRAINER = { judge, options, words, st, clash, byId, get run() { return run; } };
fromHash(); draw();
})();
