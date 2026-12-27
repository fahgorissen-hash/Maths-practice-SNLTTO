/* Working that a student types naturally, although the page's own solution goes another way, and the message for a wrong = sign.
   Found by practising by hand (25 Dec 2026).   Run: NODE_PATH=$(npm root -g) node _src/tests/natural-working.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const H = 'window.__T={set:q=>{cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];clicked=[];choiceSel=null;test=null;renderQ()},get E(){return E}};\nfunction renderQ(){';
const num = t => t.match(/\d+/g).map(Number);
/* [page, question type, level, text in the question, lines to type (from the question and the answer), what the messages must say] */
const CASES = [
  ['1hvt-chapter-7', 'triSum', 0, '', (t, a) => { const [x, y] = num(t); return [`${x}+${y}=${x + y}`, String(a)]; }, [/Good step/, /^Correct/]],
  ['1hvt-chapter-7', 'isoTri', 0, 'base angle', (t, a) => { const [x] = num(t); return [`${x}+${x}=${2 * x}`, String(a)]; }, [/Good step/, /^Correct/]],
  ['1hvt-chapter-7', 'isoTri', 0, 'base angle', (t, a) => { const [x] = num(t); return [`2*${x}=${2 * x}`, `180-${2 * x}=${a}`]; }, [/Good step/, /^Correct/]],
  ['1hvt-chapter-7', 'triSum', 0, '', (t, a) => { const [x] = num(t); return [String(a), `${x}+${x + 1}=${2 * x + 1}`]; }, [/180 − 35 − 75/, /does not lead/]],
  ['1hvt-chapter-4', 'roundContext', 0, 'cans', (t, a) => { const [m, , w] = num(t.replace('m²', 'm 0')); return [`${w}/${m}=${a}`, `${w}/${m}`, String(a)]; }, [/= sign is not true/, /Good step/, /^Correct/]],
  ['3ht-chapter-6', 'leg', 1, '', (t, a) => { const [, x, y] = num(t), h = Math.max(x, y), s = Math.min(x, y); return [`${h}^2-${s}^2`, String(h * h - s * s), String(a)]; }, [/Good step/, /square of the answer/, /^Correct/]],
  ['3ht-chapter-6', 'leg', 1, '', (t, a) => { const [, x, y] = num(t), h = Math.max(x, y), s = Math.min(x, y); return [`${h}^2-${s}^2`, String(h * h + s * s)]; }, [/Good step/, /^Not yet/]],
  ['3ht-chapter-5', 'abcRearrange', 0, '', (t, a, s) => { const [p, q, r] = s.match(/a = (−?\d+).*?b = (−?\d+).*?c = (−?\d+)/).slice(1).map(x => x.replace('−', '-')), f = g => `x=(-(${q})${g}√((${q})^2-4*(${p})*(${r})))/(2*(${p}))`; return [`${f('+')} or ${f('-')}`, `x=${a[0]} or x=${a[1]}`]; }, [/Good step/, /^Correct/]],
  /* 27 Dec 2026: a line of working in a question that asks for a point is never a wrong answer */
  ['3ht-chapter-3', 'sqrtStart', 0, '', (t, a) => ['x=' + a[0], `(${a[0]}, ${a[1]})`], [/Good step/, /^Correct/]],
  ['3ht-chapter-3', 'sqrtStart', 0, '', (t, a) => ['x=' + (a[0] + 41.5), 'no idea', `(${a[0] + 1}, ${a[1]})`], [/not a point/, /not a point/, /^Not yet/]],
  ['1hvt-chapter-6', 'intersect', 1, '', t0 => { const [p, q] = t0.replace(/−/g, '-').match(/y = ([^y]*?)(?= and |\.)/g).map(z => z.slice(4)); return [`${p}=${q}`, '99x=1']; }, [/Good step/, /^(?:Show the|That is not)/]],
  /* the formula can be read from the text: no working asked */
  ['1hvt-chapter-6', 'formulaFromText', 0, '', (t, a) => ['y=' + a], [/^Correct/]],
  ['1hvt-chapter-6', 'formulaFromText', 1, '', (t, a) => [a], [/^Correct/]],
  /* x before a minus sign is a times sign when that shows the substitution */
  ['1hvt-chapter-6', 'tableValue', 1, '= −', (t, a, s) => { const m = s.match(/y = (−?\d+) · \(−(\d+)\)(.*?) = /) || []; return [m[0] ? `${m[1]}x-${m[2]}${m[3]}=${a}` : String(a)]; }, [/^(?:Correct|Show the)/]],
  ['1hvt-chapter-6', 'oneStep', 0, '', (t, a) => [`x=${2 * a}:2=${a}`], [/^Correct/]],
  ['1hvt-chapter-6', 'patternEq', 0, '', (t, a) => ['100-4=96', 'f=' + a], [/That calculation is right/, /working first/]],
  ['2ht-chapter-4', 'coinWays', 0, '', (t, a) => ['HTT, THT, TTH', '5, 7, 9, 11', String(a)], [/a list/, /a list/, /^(?:Correct|Show)/]],
  ['2ht-chapter-4', 'arrangeCount', 1, 'Five runners', () => ['5x4=20', '20x3=60'], [/Good step/, /^Correct/]],
  ['2ht-chapter-4', 'areaProb', 1, '', (t, a, s) => { const [x, y] = s.match(/\d+(?=π\. )/g); return [`${x}pi/${y}pi = ${a}`]; }, [/^Correct/]],
  ['3ht-chapter-3', 'inverseFormula', 1, '', (t, a, s) => { const [x, y] = t.match(/= (\d+(?:\.\d+)?)/g).map(z => +z.slice(2)); return [`y=${+(x * y).toFixed(6)}/x`, `y=${+(x * y).toFixed(6) + 7}/x`]; }, [/Good step/, /not right/]],
  ['3ht-chapter-3', 'farValue', 1, '', (t, a, s) => { const [n, k, p, r] = num(s); return [`${n}:${p}=${k} remainder ${r}`, `${n}:${p}=${k} remainder ${r + 1}`]; }, [/Good step/, /not right/]]
];
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  for (const c of CASES) { const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', c[0], e.message); });
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(O, c[0], 'index.html'), 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/' + c[0] + '/index.html'); await p.waitForFunction(() => window.__T);
    for (let i = 0; i < 12; i++) {
      const [t, a, s] = await p.evaluate(([g, l, has]) => { const E = __T.E, tx = h => { const d = document.createElement('div'); d.innerHTML = String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<br>|<\/p>/g, ' ; '); return d.textContent; };
        for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) if (f.name === g) for (let j = 0; j < 500; j++) { const q = E.tidy(f(l)); if (!tx(q.html).includes(has) || q.ans === 90) continue; q.gen = g; q.sec = k; q.lvl = l; __T.set(q); return [tx(q.html), q.ans, tx(q.steps)]; } }, c.slice(1, 4));
      const L = c[4](t, a, s);
      for (let j = 0; j < L.length; j++) { n++; const r = await p.evaluate(u => { document.querySelector('#in0').value = u; document.querySelector('#chk').click(); return document.querySelector('#fb').innerText.replace(/\s+/g, ' '); }, L[j]);
        if (!c[5][j].test(r)) { bad++; console.log('FAIL', c[1], '|', t, '|', L[j], '=>', r.slice(0, 160)); break; } }
    } await p.close(); }
  await b.close(); console.log(n, 'lines typed,', bad, 'problems'); process.exitCode = bad ? 1 : 0;
})();
