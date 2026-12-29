/* A question that says "calculate" must ask for a calculation. Every page and level: the bare answer, typed once, is not accepted.
   BARE: the kinds that may be answered at once: a sum where the question is the whole calculation, and equal angles, where there is nothing to calculate.
   Run: NODE_PATH=$(npm root -g) node _src/tests/calculate.js [samples] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..'), N = +process.argv[2] || 6;
const BARE = ('addInt subInt mulInt divInt evalPower negPower powersTwo squares niceRoot nthRootCalc nthRootPow nthRootDecimal rootSq likeAdd addLikeDen mulFrac divFrac fracDivInt fracTimesInt multFrac divByTerm numFracMulDiv mixedAsInteger ' +
  'parallel parallelTriangle crossing').split(' ');
const ASIDE = 'domainSide meaning whichRatio canCalc'.split(' ');   /* the word is in the text, but calculating is not the task */
const H = 'window.__T={fill:q=>fillTable(q),subs:q=>subNeed(q),two:q=>twoOf(q),done:()=>done,set:q=>{cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];clicked=[];choiceSel=null;test=null;renderQ()},get E(){return E}};\nfunction renderQ(){';
const scan = ([N, skip]) => {
  const T = __T, E = T.E, $ = x => document.querySelector(x), out = []; let n = 0;
  for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < N; i++) {
    let q; try { q = E.tidy(f(l)); } catch (e) { continue; } q.gen = f.name; q.sec = k; q.lvl = l; T.set(q);
    const t = $('.q').innerText.replace(/\s+/g, ' '); if (!/\bcalculate/i.test(t) || skip.includes(f.name.replace(/^X/, ''))) continue; n++;
    if (T.fill(q)) out.push([f.name, l, t.slice(0, 150), 'counts as filling in a table']);
    if (f.name === 'parallelThrough' && /passes through \(0,/.test(t)) continue;   // b may be read off
    if (q.type === 'num' || q.type === 'expr') { $('#in0').value = String(q.ans) + (q.pct ? '%' : ''); $('#chk').click(); if (/^Correct/.test($('#fb').innerText)) out.push([f.name, l, t.slice(0, 150), 'bare answer accepted']); }
    else if (!T.subs(q).length && !T.two(q)) out.push([f.name, l, t.slice(0, 150), q.type + ': asks for nothing']);
  }
  return { out, n };
};
(async () => {
  const b = await chromium.launch(), ex = {}; let bad = 0, n = 0;
  await Promise.all([0, 1, 2, 3].map(async w => { for (const f of fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).filter((_, i) => i % 4 === w)) {
    const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', f, e.message); });
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(O, f, 'index.html'), 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/' + f + '/index.html'); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(scan, [N, BARE.concat(ASIDE)]); await p.close(); n += r.n; r.out.forEach(x => { bad++; const k = x[0] + ' | ' + x[3]; (ex[k] = ex[k] || []).push(f + ' L' + x[1] + ' ' + x[2]); }); } }));
  await b.close(); console.log(n, 'questions,', bad, 'problems'); Object.keys(ex).sort().forEach(k => console.log(k, ex[k].length, '\n    ' + ex[k][0])); process.exitCode = bad ? 1 : 0;
})();
