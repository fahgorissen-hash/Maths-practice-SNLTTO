/* Types answers into every question type that asks for working, on every chapter page and level:
   A  only the answer            -> must be refused ("Show your working first")
   B  the page's own solution, line by line, then the answer -> must end in "Correct"
   D  the page's own solution up to the line that finishes it, and then a wrong answer -> must not be "Correct"
   C  one line of the solution, then the answer (every line in turn) -> listed when it is accepted although the solution has more lines
   Run: NODE_PATH=$(npm root -g) node _src/tests/steps-screen.js [first page] [last page] [out.json] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const H = 'window.__T={mode:q=>stepMode(q),set:q=>{q.gaps=0;q.subs=null;q.noSub=false;cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];test=null;renderQ()},get E(){return E}};\nfunction renderQ(){';
const scan = () => {
  let s; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const out = [], $ = x => document.querySelector(x);
  const pl = h => {
    const d = document.createElement('div'); d.innerHTML = String(h).replace(/<br\s*\/?>|<\/p>|<\/div>/g, ' ; '); d.querySelectorAll('svg').forEach(e => e.remove()); d.querySelectorAll('table').forEach(e => e.replaceWith(' ; '));
    const S = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = t => /^\d+$/.test(t) ? [...t].map(c => S[c]).join('') : t === '−1' ? '⁻¹' : '^(' + t + ')';
    for (let e; (e = [...d.querySelectorAll('.rt,.fr,sup:not(.ix)')].find(x => !x.querySelector('.rt,.fr,sup:not(.ix)'))) || (e = d.querySelector('sup:not(.ix)'));) {
      if (e.matches('.rt')) { const ix = e.querySelector('.ix'); e.replaceWith((ix ? sup(ix.textContent) : '') + '√(' + e.querySelector('.ov').textContent + ')'); }
      else if (e.matches('.fr')) e.replaceWith('(' + e.querySelector('.nu').textContent + ')/(' + e.querySelector('.de').textContent + ')'); else e.replaceWith(sup(e.textContent));
    }
    return d.textContent.replace(/\s+/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/[.,:] (?=[A-Za-z])/g, ' ; ').replace(/\. (?=[\d(√])/g, ' ; ').replace(/→/g, ' ; ');
  };
  /* the lines of the solution as a student would type them: without the explanation in words */
  const calcs = h => pl(h).split(/;|, (?!\d)|\bso\b|\band\b|\bgives\b/).map(t => {
    t = t.replace(/\([^()]*[A-Za-z]{3,}[^()]*\)/g, ' ').replace(/\s*[.]\s*$/, '').replace(/≈/g, '=').trim();
    const i = t.indexOf('='); if (i < 0) return ''; if (/[A-Za-z]{4,}|[A-Za-z]{2,} [A-Za-z]/.test(t.slice(0, i))) t = t.slice(i + 1);
    t = t.replace(/^.*?\b(?!sin|cos|tan)[a-z]{3,}:?\s+(?=[\d√(])/, '').replace(/\s*(?:cm|mm|km|dm|m|g|kg|L|euros?|hours?|minutes?|students|people|°C)(?:[²³])?\s*$/, '').trim();
    return /[=]/.test(t) && !/[A-Za-z]{4,}/.test(t) || /^[\d.\s×·:÷+\-−√()²³½π\/]+$/.test(t) && /[×·:÷+√²³π\/]|\d\s*−/.test(t) ? t : ''; }).filter(Boolean);
  const type = L => { const r = []; for (const u of L) { const e = $('#in0'); if (!e) break; e.value = u; $('#chk').click(); r.push($('#fb').innerText.replace(/\s+/g, ' ').slice(0, 130)); } return r; };
  for (const [D, X] of [[__T.E.G, ''], [__T.E.XG, 'X']]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < 3; i++) {
    s = i * 977 + l * 31 + 7; let q; try { q = __T.E.tidy(f(l)); } catch (e) { continue; } q.gen = f.name; q.sec = k; q.lvl = l; const m = __T.mode(q);
    if (!/enforce|trig/.test(m) || !/num|expr/.test(q.type)) continue;
    const mx = /mixed fraction\b(?!s)/.test(q.html) && String(q.ans).match(/^(-?)(\d+)\/(\d+)$/), A = mx && +mx[2] > +mx[3] ? mx[1] + Math.floor(mx[2] / mx[3]) + ' ' + mx[2] % mx[3] + '/' + mx[3] : String(q.ans) + (q.pct ? '%' : ''), C = calcs(q.steps), run = L => { __T.set(q); return type(L); };
    const a = run([A]).pop(), b = run([...C, A]), W = q.type === 'num' ? String(+(q.ans + Math.max(1, Math.ceil(Math.abs(q.ans) / 20))).toFixed(6)) + (q.pct ? '%' : '') : '(' + q.ans + ')+1', fin = b.findIndex(x => /^Correct/.test(x)), d = run([...C.slice(0, fin < 0 ? C.length : fin), W]).pop() || '', c = C.length > 1 ? C.map(x => run([x, A])) : [];
    out.push({ g: X + f.name, l, t: q.type, m, q: pl(q.html).slice(0, 260), st: pl(q.steps).slice(0, 300), A, C, a, b, c, d, W });
  }
  return out;
};
(async () => {
  const b = await chromium.launch(), fl = fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).slice(+(process.argv[2] || 0), +(process.argv[3] || 99)), R = []; let bad = 0;
  for (const f of fl) {
    const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', f, e.message); });
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(path.join(O, f, 'index.html'), 'utf8').replace('function renderQ(){', () => H) }));
    await p.goto('file://' + O + '/' + f + '/index.html'); await p.waitForFunction(() => window.__T);
    (await p.evaluate(scan)).forEach(r => R.push(Object.assign({ f }, r))); await p.close();
  }
  await b.close();
  const n = {}, ex = {}, add = (k, r, t) => { n[k] = (n[k] || 0) + 1; const id = r.g; (ex[k] = ex[k] || {})[id] = ex[k][id] || r.f + ' L' + r.l + ' ' + t; };
  for (const r of R) {
    add('tried', r, ''); if (!/Show (?:your|the sub)|Pythagoras|sin, cos/.test(r.a)) add('A bare answer accepted', r, r.q + ' | ' + r.A + ' => ' + r.a);
    const e = r.b[r.b.length - 1] || ''; if (r.C.length && !/^Correct/.test(e)) add('B own solution not accepted', r, r.q + ' | ' + r.C.join(' ;; ') + ' ;; ' + r.A + ' => ' + r.b.join(' >> '));
    if (/^Correct/.test(r.d)) add('D wrong answer accepted', r, r.q + ' | ' + r.W);
    if (r.c.length && r.c.some(x => /^Correct/.test(x[x.length - 1]))) add('C one line was enough', r, r.C.join(' ;; '));
  }
  if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify(R));
  for (const k in n) console.log(k + ':', n[k], 'questions,', Object.keys(ex[k]).length, 'types');
  for (const id in ex['D wrong answer accepted'] || {}) console.log('D', id, ex['D wrong answer accepted'][id]);
  process.exitCode = bad || n['A bare answer accepted'] || n['D wrong answer accepted'] ? 1 : 0;
})();
