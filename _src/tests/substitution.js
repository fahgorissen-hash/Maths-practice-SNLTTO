/* Every question type with a substitution (list SUBT in the chapter pages), every page and level:
   A  only the answer, four times                       -> never "Correct"
   B  the substitution line(s), then the solution and the answer -> "Correct"
   C  the same line in other forms (x or * for times, y = in front, the result behind it, sides swapped, no spaces) -> counts
   D  the line with one wrong number                    -> does not count
   E  the line that the page shows after three tries, typed over -> counts
   F  test preparation: a bare answer gets a warning, and does not count the second time
   G  test preparation: the substitution and then the answer -> counts
   Run: NODE_PATH=$(npm root -g) node _src/tests/substitution.js [first page] [last page] [samples] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..'), N = +process.argv[4] || 5;
const H = 'window.__T={need:q=>subNeed(q),ok:(q,l,s)=>subOK(q,l,s),get list(){return SUBT},ev:(t,o)=>subEv(t,o),lines:q=>subLines(q),sol:q=>solLines(q),done:()=>done,two:q=>twoOf(q),set:(q,t)=>{q.asked=0;q.gapOK=null;q.shown=null;q.warned=false;q.noWork=false;q.pyOk=q.trOk=false;if(q.sub0===undefined)q.sub0=q.subs||null;q.subs=q.sub0&&q.sub0.map(s=>({t:s.t,p:s.p,alt:s.alt}));q.noSub=false;cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];clicked=[];choiceSel=null;test=null;renderQ()},pick:a=>{clicked=a},exam:()=>{test={qs:[cur],i:0,score:0,log:[]}},score:()=>test.score,get E(){return E}};\nfunction renderQ(){';
const scan = N => {
  let s; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const T = __T, E = T.E, $ = x => document.querySelector(x), out = [], n = { questions: 0, forms: 0, wrong: 0 }, fb = () => $('#fb').innerText.replace(/\s+/g, ' ');
  const go = v => { if (T.done()) return fb(); if (v !== undefined) $($('#sub0') ? '#sub0' : '#in0').value = v; $('#chk').click(); return fb(); };
  const answer = q => { if (T.done()) return fb();
    if (q.type === 'num' || q.type === 'expr') $('#in0').value = String(q.ans) + (q.pct ? '%' : ''); else if (q.type === 'point') $('#in0').value = '(' + q.ans.join(', ') + ')'; else if (q.two) $('#in0').value = q.ans.map(a => 'x = ' + a).join(' or '); else if (q.type === 'multi') q.ans.forEach((a, i) => { $('#in' + i).value = a; });
    else if (q.type === 'choice') $('.choice[data-i="' + q.ans + '"]').click(); else T.pick(q.ans || q.targets); $('#chk').click(); return fb(); };
  for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) if (T.list[f.name.replace(/^X/, '')]) for (const l of [0, 1, 2]) for (let i = 0; i < N; i++) {
    s = i * 977 + l * 31 + 7; let q; try { q = E.tidy(f(l)); } catch (e) { continue; } q.gen = f.name; q.sec = k; q.lvl = l; T.set(q); const need = T.need(q).map(x => ({ p: x.p, t: x.t, alt: x.alt }));
    const say = (w, u, r) => out.push([w, f.name, l, q.type, $('.q').innerText.replace(/\s+/g, ' ').slice(0, 150), u, String(r).slice(0, 170)]);
    if (!need.length) { say('none', '', ''); continue; } n.questions++;
    for (let j = 0; j < 4; j++) { const r = answer(q); if (/^Correct|✓ That/.test(r) || T.done()) { say('A bare answer', q.ans, r); break; } }
    const shown = document.querySelectorAll('#fb i'); if (/This is the line/.test(fb()) && shown.length) { const c = shown[0].cloneNode(true); c.querySelectorAll('sup').forEach(e => e.replaceWith('^' + (/^[\d.]+$/.test(e.textContent) ? e.textContent : '(' + e.textContent + ')'))); const t = c.textContent, r = go(t); if (!/Good step|Correct/.test(r)) say('E shown line', t, r); }
    T.set(q); let r = ''; const S = T.need(q); for (const x of S) if (!x.ok && !T.done()) { r = go(x.p); if (!x.ok) say('B own line', x.p, r); }
    r = answer(q); if (/One step is missing|Show your/.test(r)) { for (const u of T.lines(q)) if (/=/.test(u) && !T.done()) { if (q.type === 'num' || q.type === 'expr') go(u); } r = answer(q); if (/One step is missing/.test(r)) r = answer(q); }
    if (/is missing|Show your/.test(r)) { for (const u of T.sol(q)) if (!T.done()) go(u); r = answer(q); }   /* other steps are needed too */
    if (!/^Correct/.test(r)) say('B not correct', S.map(x => x.p).join(' ;; '), r);
    T.set(q); T.exam(); r = answer(q); if (T.done()) say('F no warning', q.ans, r); else { r = answer(q); if (!T.done() || T.score()) say('F bare answer counts', q.ans, r); }
    T.set(q); T.exam(); for (const x of T.need(q)) if (!x.ok && !T.done()) r = go(x.p); if (T.sol(q).length > 1) for (const u of T.sol(q)) if (!T.done()) go(u); r = answer(q); if (!T.done() || !T.score()) say('G not counted', S.map(x => x.p).join(' ;; '), r);
    T.set(q); const X = T.need(q);
    for (const x of X) { const t = x.t.replace(/NN\s*=\s*/, ''), eq = /=/.test(t) && !/^\s*[A-Za-z]\s*=/.test(t), sd = t.split('='), v = eq ? NaN : T.ev(sd[sd.length - 1], 1), F = [t.replace(/\s/g, ''), t.replace(/\*/g, ' x ').replace(/x\s+-(\d+(?:\.\d+)?)/g, 'x (-$1)'), t.replace(/\*/g, '·').replace(/-/g, '−').replace(/\^2/g, '²')];
      if (!/[A-Za-z]/.test(t.replace(/sqrt/g, ''))) F.push('y = ' + t, 'f(2) = ' + t); if (isFinite(v) && !/[A-Za-z]/.test(sd[sd.length - 1])) F.push(t + ' = ' + +v.toFixed(6), (/=/.test(t) ? '' : 'y = ') + t + ' = ' + +v.toFixed(6)); if (eq) F.push(sd[1] + ' = ' + sd[0]);
      for (const u0 of F) { const u = u0.replace(/(?<![A-Za-z])([a-wyz])\s+x\s+(?=[\d(√])/g, '$1 · '); n.forms++; if (!T.ok(q, u, x)) say('C other form', u, x.t); }
      const m = [...t.matchAll(/\d+(?:\.\d+)?/g)]; m.forEach(y => { if (/\^$/.test(t.slice(0, y.index)) || /^1$|^0$/.test(y[0])) return; const u = t.slice(0, y.index) + (+y[0] + 1.5) + t.slice(y.index + y[0].length); n.wrong++; if (T.ok(q, u, x)) say('D wrong number', u, x.t); }); }
  }
  return { out, n };
};
(async () => {
  const b = await chromium.launch(), fl = fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).slice(+(process.argv[2] || 0), +(process.argv[3] || 99)), tot = {}, ex = {}; let bad = 0;
  for (const f of fl) {
    const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', f, e.message); });
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(O, f, 'index.html'), 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/' + f + '/index.html'); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(scan, N); await p.close(); for (const k in r.n) tot[k] = (tot[k] || 0) + r.n[k];
    r.out.forEach(x => { const k = x[0] + ' | ' + x[1]; (ex[k] = ex[k] || []).push(f + ' ' + x.slice(2).join(' | ')); if (x[0] !== 'none') bad++; });
  }
  await b.close(); console.log(JSON.stringify(tot)); Object.keys(ex).sort().forEach(k => console.log(k, ex[k].length, '\n    ' + ex[k][0])); process.exitCode = bad ? 1 : 0;
})();
