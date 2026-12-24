/* Angles in solids: Pythagoras and the trig step must both be shown, in any order; other right routes are accepted.
   Run: NODE_PATH=$(npm root -g) node _src/tests/solid-angles.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const H = 'window.__T={note:()=>($(".stepnote")||{}).innerText,mode:q=>stepMode(q),set:q=>{cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];test=null;renderQ()},tries:()=>tries,get E(){return E}};\nfunction renderQ(){';
const OK = '^✓', P = 'Pythagoras', C = 'Correct', T = 'sin, cos or tan', E = 'rounded too early', N = 'does not give|not right|not true|length squared';
/* a, b: sides of the base, c: height, D: a² + b², d: diagonal of the base (pyramid: half of it is d/2), A: the answer; [lines], what the page says after each line */
const angle = [
  ['answer only', v => [v.A], [P]],
  ['two steps', v => [`√(${v.a}²+${v.b}²)`, `tan(x) = ${v.c}/√${v.D}`, v.A], [OK, OK, C]],
  ['squares', v => [`${v.a}^2 + ${v.b}^2 = ${v.D}`, `tan(A) = ${v.c}/√(${v.D})`, v.A + '°'], [OK, OK, C]],
  ['letters', v => [`AC² = ${v.a}² + ${v.b}² = ${v.D}`, `AC = √${v.D} ≈ ${v.d.toFixed(3)}`, `x = tan⁻¹(${v.c}/${v.d.toFixed(3)})`, v.A], [OK, OK, OK, C]],
  ['one line', v => [`${v.a}² + ${v.b}² = ${v.D}, √${v.D} = ${v.d.toFixed(2)}`, `tan(α) = ${v.c} : ${v.d.toFixed(3)}`, v.A], [OK, OK, C]],
  ['Pythagoras only', v => [`√(${v.a}²+${v.b}²) = ${v.d.toFixed(2)}`, v.A], [OK, T]],
  ['trig first, decimal', v => [`tan(x) = ${v.c}/${v.d.toFixed(3)}`, v.A, `√(${v.a}²+${v.b}²)`, v.A], [P, P, OK, C]],
  ['root inside tan', v => [`tan(x) = ${v.c}/√(${v.a}²+${v.b}²)`, v.A], [OK, C]],
  ['all in one', v => [`x = tan⁻¹(${v.c}/√${v.D}) = ${v.A}`], [C]],
  ['all in one, decimal', v => [`tan⁻¹(${v.c}/${v.d.toFixed(3)}) = ${v.A}`], [P]],
  ['sin with space diagonal', v => [`√(${v.a}²+${v.b}²+${v.c}²)`, `sin(x) = ${v.c}/√${v.D + v.c * v.c}`, v.A], [OK, OK, C]],
  ['cos with space diagonal', v => [`cos(x) = √${v.D}/√${v.D + v.c * v.c}`, v.A], [OK, C]],
  ['length only', v => [`d = ${v.d.toFixed(2)}`], [P]], ['bare length', v => [v.d.toFixed(2)], [P]],
  ['wrong triangle', v => [`tan⁻¹(${v.c}/${v.a + v.b + 3})`], [N]], ['wrong Pythagoras', v => [`√(${v.a}+${v.b + 20})`], [N]], ['false =', v => [`${v.a}²+${v.b}² = ${v.D + 1}`], [N]], ['square as length', v => [`d = ${v.a}²+${v.b}²`], [N]],
];
const pyr = [
  ['answer only', v => [v.A], [P]], ['whole, then half', v => [`√(${v.a}²+${v.a}²)`, `tan(x) = ${v.c}/(√${v.D} : 2)`, v.A], [OK, OK, C]],
  ['half sides', v => [`√(${v.a / 2}²+${v.a / 2}²) = ${(v.d / 2).toFixed(2)}`, `tan(x) = ${v.c}/${(v.d / 2).toFixed(3)}`, v.A], [OK, OK, C]], ['half of the root', v => [`√${v.D}/2`, `tan⁻¹(${v.c}/${(v.d / 2).toFixed(3)})`, v.A], [OK, OK, C]],
  ['root 2', v => [`${v.a}√2 : 2`, `tan⁻¹(${v.c}/(${v.a}√2/2))`, v.A], [OK, OK, C]], ['lateral edge', v => [`√(${v.a / 2}²+${v.a / 2}²+${v.c}²)`, `sin(x) = ${v.c}/√${v.D / 4 + v.c * v.c}`, v.A], [OK, OK, C]], ['whole diagonal', v => [`tan⁻¹(${v.c}/√${v.D})`], [N]],
];
const cube = angle.slice(0, 8).concat([['edge cancels', v => ['tan(x) = 1/√2', v.A], [OK, C]], ['edge 1', v => ['√(1²+1²)', 'tan⁻¹(1/√2)', v.A], [OK, OK, C]]]);
const high = [
  ['answer only', v => [v.A], [P]], ['two steps', v => [`√(${v.a}²+${v.b}²)`, `tan(${v.al}°) = h/√${v.D}`, v.A], [OK, OK, C]], ['calculation', v => [`${v.a}²+${v.b}² = ${v.D}`, `√${v.D} · tan(${v.al}°)`, v.A], [OK, OK, C]],
  ['decimal, no Pythagoras', v => [`${v.d.toFixed(4)} × tan(${v.al})`, v.A], [P, P]], ['all in one', v => [`h = √${v.D} × tan(${v.al}°) = ${v.A}`], [C]], ['forgot the diagonal', v => [`${v.a} · tan(${v.al})`], [N]],
];
const SETS = [['3vt-chapter-2', 'cuboidDiag', 1, angle], ['3vt-chapter-2', 'pyramidAngle', 1, pyr], ['3vt-chapter-2', 'cubeAngle', 1, cube], ['3vt-chapter-8', 'diagonalAngle', 0, angle], ['3vt-chapter-8', 'diagonalAngle', 2, high]];
(async () => {
  const br = await chromium.launch(); let bad = 0, n = 0;
  for (const web of [0, 1]) for (const [page, gen, l, cases] of SETS) {
    const p = await br.newPage(); p.on('pageerror', e => { console.log('ERR', e.message); bad++; });
    const file = web ? 'knowledge-web/skill.html' : page + '/index.html', hook = web ? 'ui.js' : 'index.html';
    await p.route('**/' + hook, r => r.fulfill({ contentType: web ? 'text/javascript' : 'text/html', body: fs.readFileSync(path.join(O, web ? 'knowledge-web/ui.js' : file), 'utf8').replace('function renderQ(){', () => H) }));
    if (web) await p.addInitScript(() => { window.name = 'trigsolid|practice|3VT'; });
    await p.goto('file://' + O + '/' + file); await p.waitForFunction(() => window.__T);
    if (web && !await p.evaluate(g => (window.KWC || {})[g], page).catch(() => 0)) await p.addScriptTag({ url: 'ch/' + page + '.js' });
    for (let i = 0; i < 12; i++) {
      const v = await p.evaluate(([web, page, gen, l]) => {
        const d = web ? KWC[page]() : __T.E, f = [d.G, d.XG].flatMap(D => Object.values(D || {}).flat()).find(f => f.name === gen); window.__q = () => { const q = __T.E.tidy(f(l)); q.gen = gen; return q; }; window.__cur = __q(); __T.set(__cur);
        const m = document.querySelector('#main .q').innerText.match(/\d+/g).map(Number); return { m, A: __cur.ans, note: __T.note(), mode: __T.mode(__cur) };
      }, [web, page, gen, l]);
      const m = v.m, x = gen === 'pyramidAngle' ? { a: m[0], b: m[1], c: m[2] } : gen === 'cubeAngle' ? { a: m[0], b: m[0], c: m[0] } : l === 2 && page === '3vt-chapter-8' ? { a: m[0], b: m[1], al: m[2] } : { a: m[0], b: m[1], c: m[2] };
      x.D = x.a ** 2 + x.b ** 2; x.d = Math.sqrt(x.D); x.A = String(v.A);
      if (!/both steps/.test(v.note || '')) { bad++; console.log('FAIL note', gen, v.note); }
      for (const [name, mk, want] of cases) {
        const lines = mk(x), got = await p.evaluate(L => { __T.set(Object.assign({}, __cur)); return L.map(u => { const e = document.querySelector('#in0'); if (!e) return 'no box'; e.value = u; document.querySelector('#chk').click(); return document.querySelector('#fb').innerText.replace(/\s+/g, ' ') + (__T.tries() && !/Correct/.test(document.querySelector('#fb').innerText) ? ' [counted wrong]' : ''); }); }, lines); n++;
        want.forEach((w, k) => { if (!new RegExp(w).test(got[k]) || /counted wrong/.test(got[k])) { bad++; if (bad < 40) console.log('FAIL', web ? 'web' : page, gen, 'L' + l, name, JSON.stringify(x), '|', lines[k], '=>', got[k].slice(0, 170)); } });
      }
    }
    await p.close();
  }
  console.log(n, 'tries,', bad, 'problems'); await br.close(); process.exitCode = bad ? 1 : 0;
})();
