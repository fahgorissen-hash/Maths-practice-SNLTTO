/* Equations with two solutions, typed in one answer box, on every page and level:
   A  only the answer, four times          -> never "Correct" (unless the question needs no step)
   B  every line of the page's own solution -> "Good step"; then both solutions in one line, largest first -> "Correct"
   C  the line that the page shows to a student who is stuck, typed over, then the answer -> "Correct"
   D  a wrong line or a wrong answer        -> not accepted
   F  test preparation: a bare answer gets one warning and then does not count; with the steps it counts
   Run: NODE_PATH=$(npm root -g) node _src/tests/two-solutions.js [samples] [show] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..'), N = +process.argv[2] || 6;
const H = 'window.__T={two:q=>twoOf(q),need:q=>twoNeed(q),lines:q=>solLines(q),right:(q,t)=>twoRight(q,t),subs:q=>subNeed(q),done:()=>done,set:q=>{q.asked=0;q.gapOK=null;q.shown=null;q.warned=false;q.noWork=false;if(q.sub0===undefined)q.sub0=q.subs||null;q.subs=q.sub0&&q.sub0.map(s=>({t:s.t,p:s.p,alt:s.alt}));q.noSub=false;cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];test=null;renderQ()},exam:()=>{test={qs:[cur],i:0,score:0,log:[]}},score:()=>test.score,get E(){return E}};\nfunction renderQ(){';
const scan = N => {
  let s; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const T = __T, E = T.E, $ = x => document.querySelector(x), out = [], ex = []; let n = 0;
  const go = v => { if (!T.done()) { $('#in0').value = v; $('#chk').click(); } return $('#fb').innerText.replace(/\s+/g, ' '); };
  const shown = () => { const c = document.querySelector('#fb i'); if (!/This is the line/.test($('#fb').innerText) || !c) return ''; const d = c.cloneNode(true); d.querySelectorAll('sup').forEach(e => e.replaceWith('^' + e.textContent)); return d.textContent; };
  for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < N; i++) {
    s = i * 977 + l * 31 + 7; let q; try { q = E.tidy(f(l)); } catch (e) { continue; } q.gen = f.name; q.sec = k; q.lvl = l; if (!T.two(q)) continue; n++; T.set(q);
    const [a, b] = q.ans, A = 'x = ' + b + ' or x = ' + a, Q = $('.q').innerText.replace(/\s+/g, ' ').slice(0, 130), say = (w, u, r) => out.push([w, f.name, l, Q, u, String(r).slice(0, 200)]), nd = T.need(q), sub = () => T.subs(q).filter(x => !x.ok), bareOK = !nd && !T.subs(q).length;
    let r = ''; for (let j = 0; j < 4; j++) { r = go(A); if (/^Correct/.test(r)) { if (!bareOK) say('A bare answer', A, r); break; } }
    if (bareOK) { if (!/^Correct/.test(r)) say('A easy question refused', A, r); } else {
      for (let j = 0; j < 12 && !T.done(); j++) { const x = shown(); if (x) { r = go(x); if (T.done()) break; if (!/✓/.test(r)) { say('C shown line', x, r); break; } } r = go(A); }
      if (!/^Correct/.test(r)) say('C not correct', '', r); }
    T.set(q); const L = T.lines(q); for (const x of L) { if (T.done()) break; r = go(x); if (!/✓|the question itself|^Correct/.test(r)) say('B own line', x, r); }
    if (l < 2 && !i) ex.push(f.name + ' L' + l + ' need ' + (nd || '-') + ' subs ' + T.subs(q).length + ' | ' + Q + ' | ' + L.join(' ;; '));
    for (const x of sub()) go(x.p); if (!T.done()) r = go(A); if (!/^Correct/.test(r)) say('B not correct', L.join(' ;; '), r);
    T.set(q); for (const x of sub()) go(x.p); for (const x of L) if (!T.done()) go(x);
    if (!T.done()) { r = go('x = ' + (b + 1) + ' or x = ' + a); if (/^Correct/.test(r)) say('D wrong answer', '', r); }
    T.set(q); for (const x of ['(x - ' + (a + 1.5) + ')(x - ' + (b + 2) + ') = 0', '(x + 0.7)^2 = 19', 'x = 3x + 1', a ? 'x = ' + a : 'x = ' + b]) { r = go(x); if (/✓|^Correct/.test(r)) say('D wrong line', x, r); if (T.done()) say('D ended', x, r); }
    T.set(q); T.exam(); r = go(A); if (bareOK) { if (!T.done() || !T.score()) say('F easy', A, r); } else { if (T.done()) say('F no warning', A, r); else { r = go(A); if (!T.done()) r = go(A); if (!T.done() || T.score()) say('F bare counts', A, r); }
      T.set(q); T.exam(); for (const x of sub()) go(x.p); for (const x of L) if (!T.done()) go(x); if (!T.done()) r = go(A); if (!T.done() || !T.score()) say('F with steps', L.join(' ;; '), r); }
  }
  return { out, n, ex };
};
(async () => {
  const b = await chromium.launch(), tot = {}, ex = {}; let bad = 0, n = 0;
  await Promise.all([0, 1, 2, 3].map(async w => { for (const f of fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).filter((_, i) => i % 4 === w)) {
    const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', f, e.message); });
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(O, f, 'index.html'), 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/' + f + '/index.html'); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(scan, N); await p.close(); n += r.n; if (process.argv[3]) r.ex.forEach(x => console.log(f, x));
    r.out.forEach(x => { bad++; const k = x[0] + ' | ' + x[1]; (ex[k] = ex[k] || []).push(f + ' ' + x.slice(2).join(' | ')); }); } }));
  await b.close(); console.log(n, 'questions,', bad, 'problems'); Object.keys(ex).sort().forEach(k => console.log(k, ex[k].length, '\n    ' + ex[k][0])); process.exitCode = bad ? 1 : 0;
})();
