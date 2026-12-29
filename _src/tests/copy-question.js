/* Copying the calculation of the question is not working: types the calculation that is in the question ("17 + 4 × 7 =", with and without the answer
   behind it) and then the answer, into every question type that asks for working. That must never end in "Correct".
   Exempt: a question whose solution is one single step, because there the calculation is all the working there is.
   Also checks "My recent answers": no garbled fractions, no roots or powers that got lost.
   Run: NODE_PATH=$(npm root -g) node _src/tests/copy-question.js */
/* these are not a copy of the whole question: the first step of the balance, a ratio, a number that is also in the solution */
/* name:level is a real first step, or a number that happens to be in the solution, at that level only */
const SKIP = new Set('missingOperand withFactor share csExtreme missingNumber:2 hcfLcmPrimes:2 rationalZero:2 exteriorAngle:0'.split(' '));
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const H = 'window.__T={mode:q=>stepMode(q),eqN:q=>eqN(q),asked:q=>askedCalc(q),log:h=>logTx(h),show:t=>logShow(t),set:q=>{q.asked=0;q.gapOK=null;q.shown=null;cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];test=null;renderQ()},get E(){return E}};\nfunction renderQ(){';
const scan = () => {
  let s = 5; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const $ = x => document.querySelector(x), out = [], logs = [];
  const text = h => { const d = document.createElement('div'); d.innerHTML = String(h).replace(/<\/p>|<br\s*\/?>/g, ' ; '); d.querySelectorAll('svg,table,.sm,small').forEach(e => e.remove()); d.querySelectorAll('.fr').forEach(e => { if (e.querySelector('.nu')) e.replaceWith(' ' + e.querySelector('.nu').textContent + '/' + e.querySelector('.de').textContent + ' '); }); d.querySelectorAll('sup').forEach(e => e.replaceWith('^' + e.textContent)); return d.textContent.replace(/\s+/g, ' '); };
  for (const D of [__T.E.G, __T.E.XG]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < 4; i++) {
    let q; try { q = __T.E.tidy(f(l)); } catch (e) { continue; } q.gen = f.name; q.sec = k; q.lvl = l;
    const g = __T.log(q.html), d = document.createElement('div'); d.innerHTML = __T.show(g);
    const n = d.cloneNode(true); n.querySelectorAll('.fr').forEach(e => e.remove());
    if (/\)\/\(|√\(\w+\)|[\uE000\uE001]/.test(n.textContent) || (g.match(/\(/g) || []).length !== (g.match(/\)/g) || []).length || (q.html.match(/class="rt/g) || []).length > (g.match(/√/g) || []).length + 3 * /table/.test(q.html)) logs.push(f.name + ' | ' + g + ' | ' + d.textContent);
    if (__T.mode(q) !== 'enforce' || !/num|expr/.test(q.type)) continue;
    const m = (text(q.html).match(/[(√−-]?\(?\d[\d.\s+−\-×·:÷\/()^√²³]*[\d)²³]/g) || []).map(x => x.trim()).filter(x => /\d\S*\s*[+−×·:÷]\s*\S*\d/.test(x)).sort((a, b) => b.length - a.length)[0]; if (!m) continue;
    { const t = text(q.html); if (/^\s*[a-z(](?![a-z]{2})/.test(t.slice(t.indexOf(m) + m.length))) continue; }   /* −5 + 5(x + 7): only a piece of the calculation */
    for (const c of [m + ' =', m, m + ' = ' + q.ans]) { __T.set(q); const r = [];
      for (const u of [c, String(q.ans)]) { const e = $('#in0'); if (!e || e.disabled) break; e.value = u; $('#chk').click(); r.push(u + ' => ' + $('#fb').innerText.replace(/\s+/g, ' ').slice(0, 90)); }
      if (/Correct/.test(r[r.length - 1])) out.push({ g: f.name, l, one: __T.eqN(q) < 2, own: !!q.own, t: text(q.html).slice(0, 150) + ' | ' + text(q.steps).slice(0, 120) + ' || ' + r.join(' >> ') }); }
  }
  return { out, logs };
};
(async () => {
  const b = await chromium.launch(), seen = {}, one = {}; let bad = 0;
  const add = (where, r) => { r.logs.forEach(x => { const k = 'LOG ' + x.split(' |')[0]; if (!seen[k]) { seen[k] = 1; bad++; console.log('LOG', where, x.slice(0, 400)); } }); r.out.forEach(x => { if (SKIP.has(x.g) || SKIP.has(x.g + ':' + x.l)) return; if (x.one) { one[x.g] = one[x.g] || x.t; return; } if (!seen[x.g]) { seen[x.g] = 1; bad++; console.log('COPY', where, x.g, 'L' + x.l, x.t); } }); };
  for (const f of fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f))) {
    const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', f, e.message); });
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(O, f, 'index.html'), 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/' + f + '/index.html'); await p.waitForFunction(() => window.__T); add(f, await p.evaluate(scan)); await p.close();
  }
  const K = JSON.parse(fs.readFileSync(O + '/knowledge-web/skills.js', 'utf8').trim().slice('window.KWS='.length).replace(/;$/, ''));
  for (const id in K) if (K[id].p.some(p => p.c === 'own')) {
    const p = await b.newPage(); await p.route('**/ui.js', r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(O + '/knowledge-web/ui.js', 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/knowledge-web/skill.html#' + id + '.practice.own'); await p.waitForFunction(() => window.__T); add('web/' + id, await p.evaluate(scan)); await p.close();
  }
  await b.close(); if (process.argv[2]) for (const g in one) console.log('ONE STEP', g, one[g]);
  console.log(bad ? bad + ' problems' : 'no problems', '(' + Object.keys(one).length + ' one-step types, where copying is allowed)'); process.exitCode = bad ? 1 : 0;
})();
