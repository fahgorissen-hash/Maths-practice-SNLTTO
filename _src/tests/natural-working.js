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
