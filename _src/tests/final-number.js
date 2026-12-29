/* "That calculation is right. Now type the final number" must be followed by "Correct": types a calculation from the solution that has the value of the answer
   (also with the numbers of the question filled in: (20 : 2)² instead of 10²), and when the page then asks for the final number, types the answer.
   Run: NODE_PATH=$(npm root -g) node _src/tests/final-number.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const H = 'window.__T={need:q=>subNeed(q),segs:q=>subLines(q).flatMap(l=>subSd(l)).filter(t=>subIsN(t)&&subOp(t)),ev:t=>subEv(t,1),nums:q=>subNo(q),set:q=>{q.asked=0;q.gapOK=null;q.shown=null;q.warned=false;q.noWork=false;q.pyOk=q.trOk=false;(q.subs||[]).forEach(s=>{s.ok=false;s.ask=0});cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];test=null;renderQ()},get E(){return E}};\nfunction renderQ(){';
const scan = () => {
  let s = 3; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const $ = x => document.querySelector(x), out = [], n = { typed: 0, asked: 0, cases: 0 };
  const type = u => { const e = $('#in0'); if (!e || e.disabled) return ''; e.value = u; $('#chk').click(); return $('#fb').innerText.replace(/\s+/g, ' '); };
  for (const D of [__T.E.G, __T.E.XG]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < 3; i++) {
    let q; try { q = __T.E.tidy(f(l)); } catch (e) { continue; } if (q.type !== 'num' || q.pyth || q.two || typeof q.ans !== 'number') continue; q.gen = f.name; q.sec = k; q.lvl = l; __T.need(q);
    const S = [...new Set(__T.segs(q))], near = v => Math.abs(v - q.ans) <= Math.max(q.tol || 0, 1e-9), full = S.filter(t => near(__T.ev(t))), L = new Set(full);
    /* a number that comes from an earlier calculation: put that calculation in its place */
    full.forEach(t => S.forEach(c => { const v = String(+__T.ev(c).toFixed(6)); if (c !== t && !L.has(c)) { const r = t.replace(new RegExp('(?<![\\d.^])' + v.replace('.', '\\.') + '(?![\\d.])'), '(' + c + ')'); if (r !== t && near(__T.ev(r))) L.add(r); } }));
    for (const c of [...L].slice(0, 6)) { __T.set(q); n.typed++; const a = type(c.replace(/\*/g, ' × ')); if (!/final number/.test(a)) continue; n.asked++;
      const w = /e/.test(String(q.ans)) ? q.ans.toFixed(20).replace(/0+$/, '') : String(q.ans); let z = type(w); if (/% sign/.test(z)) z = type(w + '%'); if (!/Correct/.test(z)) out.push(f.name + ' | L' + l + ' ' + q.html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 170) + ' | subs ' + (q.subs || []).map(s => s.t).join(' ; ') + ' || ' + c + ' => ' + a.slice(0, 60) + ' >> ' + q.ans + ' => ' + z.slice(0, 160)); }
  }
  /* the cases of the playtest: right work that was refused. {a} = the answer, {n}, {m} = the numbers of the question, {k} = the third one, {h} = half of {n} */
  for (const [g, re, ...L] of CASES) for (const D of [__T.E.G, __T.E.XG]) for (const k in D) for (const f of D[k]) if (f.name === g) for (let i = 0, m = 0; i < 300 && m < 4; i++) {
    const q = __T.E.tidy(f(i % 3)), t = q.html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ''), h = t.match(new RegExp(re)); if (!h || q.type !== 'num') continue; m++; q.gen = g; q.sec = k; q.lvl = i % 3; __T.need(q);
    const v = { a: q.ans, n: h[1], m: h[2], k: h[3], h: +h[1] / 2 }; for (const c of L) { __T.set(q); const r = c.split(' ; ').map(x => type(x.replace(/\{(\w)\}/g, (y, z) => v[z]))); n.cases++; if (!/Correct/.test(r[r.length - 1])) out.push(g + ' ' + c + ' | ' + t.slice(0, 140) + ' | ' + r.join(' >> ')); } }
  return { out, n };
};
const CASES = [['circleArea', 'diameter (\\d+)', 'π × {h}² ; {a}', 'π × ({n} : 2)² ; {a}', '{n} : 2 = {h} ; π × {h}² ; {a}', 'π × {h}² ≈ {a}'],
  ['circleArea', 'radius (\\d+)', 'π × {n}² ; {a}', 'π × {n} × {n} ; {a}'],
  ['cubeVolume', 'edges of (\\d[\\d.]*) cm.*volume', '{n}³ ; {a}', 'V = {n}³ ; {a}', '{n} × {n} × {n} ; {a}', '{n}^3 = {a}'],
  ['squareArea', 's = (\\d+)', 'A = {n}² ; {a}', '{n}^2 ; {a}', '{n} × {n} ; {a}'],
  ['perimeterRect', 'perimeter (\\d[\\d.]*) cm. One side is (\\d[\\d.]*)', '({n} − 2 × {m}) : 2 ; {a}', '{n} : 2 − {m} ; {a}', '{n} : 2 − {m} = {a}'],
  ['circumference', 'diameter (?:of )?(\\d[\\d.]*)', 'π × {n} ; {a}', '2 × π × {h} ; {a}', 'π × {n} ≈ {a}'],
  ['circumference', 'radius (?:of )?(\\d[\\d.]*)(?!.*turns)', '2 × π × {n} ; {a}', 'π × 2 × {n} ; {a}'],
  ['surfaceArea', '(\\d+) cm by (\\d+) cm by (\\d+)', '2 × ({n}×{m} + {n}×{k} + {m}×{k}) ; {a}', '2×{n}×{m} + 2×{n}×{k} + 2×{m}×{k} ; {a} cm²', '2 × ({n}×{m} + {n}×{k} + {m}×{k}) = {a} cm^2']];
(async () => {
  const b = await chromium.launch(), seen = new Set(); let bad = 0; const N = { typed: 0, asked: 0, cases: 0 };
  const run = async (name, url, file, glob, type) => { const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', name, e.message); });
    await p.route(glob, r => r.fulfill({ contentType: type, body: fs.readFileSync(file, 'utf8').replace('function renderQ(){', () => H) })); await p.goto(url); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(new Function('CASES', 'return (' + scan + ')()'), CASES); N.typed += r.n.typed; N.asked += r.n.asked; N.cases += r.n.cases; r.out.forEach(x => { const k = x.split(' |')[0]; if (!seen.has(k)) { seen.add(k); bad++; console.log(name, x); } }); await p.close(); };
  const K = JSON.parse(fs.readFileSync(O + '/knowledge-web/skills.js', 'utf8').trim().slice('window.KWS='.length).replace(/;$/, ''));
  const jobs = fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).map(f => () => run(f, 'file://' + O + '/' + f + '/index.html', path.join(O, f, 'index.html'), '**/index.html', 'text/html'))
    .concat(Object.keys(K).filter(id => K[id].p.some(p => p.c === 'own')).map(id => () => run('web/' + id, 'file://' + O + '/knowledge-web/skill.html#' + id + '.practice.own', O + '/knowledge-web/ui.js', '**/ui.js', 'text/javascript')));
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()(); }));
  await b.close(); console.log(bad ? bad + ' problems' : 'no problems', '(' + N.typed + ' calculations typed, ' + N.asked + ' times asked for the final number, ' + N.cases + ' playtest cases)'); process.exitCode = bad ? 1 : 0;
})();
