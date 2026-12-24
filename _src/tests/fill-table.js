/* Questions where the student fills in a table (fillTable in the chapter pages), every page and level:
   A  no request for steps or for the substitution, and only the answer counts at once, also in test preparation
   B  lines of the page's own solution typed in the answer box are read as steps, and never end the question as wrong
   C  a wrong answer does not count
   Run: NODE_PATH=$(npm root -g) node _src/tests/fill-table.js [samples] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..'), N = +process.argv[2] || 10;
const H = 'window.__T={fill:q=>fillTable(q),lines:q=>solLines(q),done:()=>done,set:q=>{q.warned=q.noWork=q.noSub=false;q.asked=0;cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];test=null;renderQ()},exam:()=>{test={qs:[cur],i:0,score:0,log:[]}},score:()=>test.score,get E(){return E}};\nfunction renderQ(){';
const scan = N => {
  const T = __T, E = T.E, $ = x => document.querySelector(x), out = [], names = {}; let n = 0;
  const fb = () => $('#fb').innerText.replace(/\s+/g, ' ');
  const go = a => { if (T.done()) return fb(); [].concat(a).forEach((v, i) => { $('#in' + i).value = String(v); }); $('#chk').click(); return fb(); };
  for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < N; i++) {
    let q; try { q = E.tidy(f(l)); } catch (e) { continue; } q.gen = f.name; q.sec = k; q.lvl = l; if (!T.fill(q)) continue; n++; names[f.name + '/' + q.type] = 1; T.set(q);
    const say = (w, u, r) => out.push([w, f.name, l, $('.q').innerText.replace(/\s+/g, ' ').slice(0, 150), u, String(r).slice(0, 200)]);
    if (document.querySelector('.stepnote, #sub0')) say('A asks for steps', '', $('#ans').innerText);
    let r = go(q.ans); if (!/^Correct/.test(r)) say('A answer', q.ans, r);
    T.set(q); T.exam(); r = go(q.ans); if (!T.done() || !T.score()) say('A answer in a test', q.ans, r);
    T.set(q); const w = [].concat(q.ans).map(a => a + 1); r = go(w); if (/^Correct/.test(r)) say('C wrong answer', w, r);
    if (q.type === 'num') { T.set(q); for (let u of T.lines(q)) { u = u.replace(/^(?=[-−\d]+: y)/, 'x = '); if (T.done()) break; r = go(u); if (!/✓|^Correct/.test(r)) say('B own line', u, r); } r = go(q.ans); if (!/^Correct/.test(r)) say('B then the answer', T.lines(q).join(' ;; '), r); }
    else if (T.lines(q).length === q.ans.length) { T.set(q); const L = f.name === 'fillTwoWay' ? q.ans.map((_, i) => T.lines(q)[i]) : T.lines(q); r = go(L); if (!/^Correct/.test(r)) say('B lines in the boxes', L.join(' | '), r); }
  }
  return { out, n, names: Object.keys(names) };
};
(async () => {
  const b = await chromium.launch(), ex = {}, names = new Set(); let bad = 0, n = 0;
  for (const f of fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f))) {
    const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', f, e.message); });
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(O, f, 'index.html'), 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/' + f + '/index.html'); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(scan, N); await p.close(); n += r.n; r.names.forEach(x => names.add(x));
    r.out.forEach(x => { bad++; const k = x[0] + ' | ' + x[1]; (ex[k] = ex[k] || []).push(f + ' ' + x.slice(2).join(' | ')); });
  }
  await b.close(); console.log(n, 'questions,', bad, 'problems;', [...names].join(' ')); Object.keys(ex).sort().forEach(k => console.log(k, ex[k].length, '\n    ' + ex[k][0])); process.exitCode = bad ? 1 : 0;
})();
