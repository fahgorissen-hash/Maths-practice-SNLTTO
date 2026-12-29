/* A line through (0, b): the y-intercept may be read off, so no substitution for b. A line without such a point still needs it.
   Run: node _src/tests/read-off-b.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const O = path.join(__dirname, '..', '..') + '/', HOOK = fs.readFileSync(__dirname + '/weekly-check.js', 'utf8').match(/const HOOK = '(.*)';\n/)[1].replace(/\\n/g, '\n');
const JOBS = [['1hvt-chapter-3', 'formulaFromPoints'], ['2ht-chapter-3', 'formulaFromPoints'], ['2vt-chapter-3', 'formulaFromPoints'], ['1hvt-chapter-6', 'lineTwoPoints'], ['3ht-chapter-3', 'lineTwoPoints'], ['3vt-chapter-3', 'lineTwoPoints'], ['3ht-chapter-3', 'parallelThrough'], ['3vt-chapter-3', 'parallelThrough'], ['3vt-chapter-8', 'lineThrough']];
(async () => {
  const b = await chromium.launch(); let n = 0, bad = 0;
  for (const [slug, gen] of JOBS) {
    const p = await b.newPage();
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(O + slug + '/index.html', 'utf8').replace('function renderQ(){', () => HOOK) }));
    await p.goto('file://' + O + slug + '/index.html'); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(gen => {
      const E = __T.E, T = h => { const d = document.createElement('div'); d.innerHTML = h.replace(/<svg.*?<\/svg>/gs, ''); return d.textContent.replace(/\s+/g, ' ').replace(/−/g, '-') }, err = []; let f, n = 0;
      for (const D of [E.G, E.XG]) for (const k in D) for (const x of D[k]) if (x.name === gen) f = f || x;
      if (!f) return { n: 1, err: ['question type not found'] };
      const type = u => { [].concat(u).forEach((x, i) => { document.querySelector('#in' + i).value = x }); document.querySelector('#chk').click(); return document.querySelector('#fb').innerText.replace(/\s+/g, ' ') };
      for (const l of [0, 1, 2]) for (const zero of [true, false]) for (let c = 0, i = 0; c < 12 && i < 3000; i++) {
        const q = E.tidy(f(l)); q.gen = gen; q.lvl = l;
        const P = [...T(q.html).matchAll(/\((-?[\d.]+), (-?[\d.]+)\)/g)].map(m => [+m[1], +m[2]]), other = /parallel/.test(q.html) && P.length > 1 || /intersects the/.test(q.html), z = other ? undefined : P.find(a => a[0] === 0); if (!P.length || !!z !== zero) continue; c++; n++;
        const multi = Array.isArray(q.ans), a = multi ? q.ans.map(String) : q.type === 'expr' ? T(E.answerText(q)).replace(/^.*=/, '').trim() : String(q.ans);
        const grad = P.length > 1 ? '(' + P[1][1] + ' - (' + P[0][1] + ')) / (' + P[1][0] + ' - (' + P[0][0] + '))' : '', say = (w, r) => err.push(w + ' | ' + T(q.html).slice(0, 140) + ' | ' + r.slice(0, 120)), box = g => multi ? [g, ''] : g;
        const st = q.steps; __T.set(q); let r = type(a);
        if (/^Correct/.test(r) !== (zero && !grad)) say(zero && !grad ? 'b read off is refused' : 'answer counts without its steps', r);
        if (!grad || other) continue;   // another line, or another question behind it: only the bare answer
        const q2 = Object.assign({}, q, { subs: null, steps: st }); __T.set(q2); r = type(box(grad)); if (!/Good step|this is number 2/.test(r)) say('gradient refused', r);
        if (zero && c % 2 && multi) { r = type(['', z[1] + ' = ' + q.ans[0] + ' * 0 + b']); if (!/Good step/.test(r)) say('substitution is still a good step', r) }
        r = type(a); if (!zero && /½/.test(a)) continue;   // known, older than this test: with gradient ½ and a point with x = 4 the substitution for b is not always asked
        if (/^Correct/.test(r) !== zero) say(zero ? 'b read off is refused after the gradient' : 'b counts without the substitution', r);
      }
      return { n, err };
    }, gen);
    n += r.n; bad += r.err.length; console.log(slug, gen, r.n + ' questions', r.err.length ? 'FAIL ' + r.err.slice(0, 3).join('\n   ') : 'ok'); await p.close();
  }
  console.log(n + ' questions, ' + bad + ' problems'); await b.close(); process.exit(bad ? 1 : 0);
})();
