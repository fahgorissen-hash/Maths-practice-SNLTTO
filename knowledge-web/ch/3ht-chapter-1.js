(window.KWC=window.KWC||{})["3ht-chapter-1"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"addLike": "1.3 ex. 49", "addLikeDen": "1.5 ex. 84", "addSimplify": "1.2 ex. 28", "addUnlike": "1.5 ex. 86", "bigSpecial": "1.4 ex. 73", "binomMul": "1.4 ex. 65", "binomialDen": "1.5 ex. 80", "calcNth": "1.2 ex. 36", "calcRoots": "1.2 ex. 26", "cancel": "1.5 ex. 80", "chainBrackets": "1.4 ex. 76", "classify": "1.1 ex. 6, 15", "countRational": "1.1 ex. 15", "differenceOfSquares2": "1.4 ex. 76", "divByTerm": "1.5 ex. 92c", "divFrac": "1.5 ex. 92", "divideRoots": "1.2 ex. 27", "divideTerms": "1.3 ex. 54", "divideToFraction": "1.3 ex. 54", "evalPower": "1.3 ex. 44", "expandBasic": "1.4 ex. 64", "findNumber": "1.4 ex. 74", "fracCoef": "1.3 ex. 46b", "fracPowers": "1.3 ex. 57c", "fracToDecimal": "1.1 ex. 18", "identifyForm": "1.4 ex. 70", "intDivFraction": "1.5 ex. 89f", "irrationalPick": "1.1 ex. 12, 16", "likeTermsPoly": "1.3 ex. 50", "longProduct": "1.3 ex. 57", "minusBracket": "1.4 ex. 66", "monoTimesBinom": "1.4 ex. 64", "mulDiv": "1.3 ex. 53, 54", "multFrac": "1.5 ex. 89", "multRoots": "1.2 ex. 27", "negativeSquare": "1.3 ex. 44", "nrDivisors": "1.1 ex. 17b", "nthMix": "1.2 ex. 35", "nthRootCalc": "1.2 ex. 30, 35", "nthRootDecimal": "1.2 ex. 35", "nthRootFraction": "1.2 ex. 35", "nthRootPow": "1.2 ex. 39", "nthUndefined": "1.2 ex. 34, 39", "numFracAdd": "1.5 ex. 83", "numFracMulDiv": "1.5 ex. 88, 91", "numberAndFraction": "1.5 ex. 86h", "powerOfFraction": "1.5 ex. 90", "powerOfPower": "1.3 ex. 56", "powerSpecial": "1.4 ex. 73", "primeFact": "1.1 ex. 10, 17a", "productOfNumbers": "1.1 ex. 10", "productPower": "1.3 ex. 46", "pythRoot": "1.2 ex. 29", "quotientPower": "1.3 ex. 57", "rationalSqrt": "1.1 ex. 16", "reverseSpecial": "1.4 ex. 74", "rootOfFraction": "1.2 ex. 27", "signs": "1.3 ex. 46, 56f", "simplifyBinom": "1.5 ex. 80", "simplifyRoot": "1.2 ex. 28", "smallestSquare": "1.1 ex. 17", "special": "1.4 ex. 71", "substitute": "1.3 ex. 47, 48", "sumDiff": "1.5 ex. 87", "sumOfPowers": "1.3 ex. 57f", "threeFactors": "1.4 ex. 69", "threeFracs": "1.5 ex. 93", "trueFalseSets": "1.1 ex. 15", "twoLetters": "1.4 ex. 73", "writeAsPower": "1.3 ex. 45"};
window.Ch3=NX.engine((/* 3HT Chapter 1: numbers and variables (book: H3-TTO ch 1). */
(function (NX, P) {
/* shared algebra helpers (prepended to 3HT content): canonical strings from rational functions */
const ALG = (function (NX) {
  const { Poly, gcd } = NX;
  const keyVars = k => { const m = {}; const re = /([^\d])(\d+)/g; let x; while ((x = re.exec(k))) m[x[1]] = +x[2]; return m; };
  const mkKey = m => Object.keys(m).filter(v => m[v] > 0).sort().map(v => v + m[v]).join('');
  const vstr = m => Object.keys(m).filter(v => m[v] > 0).sort().map(v => v + (m[v] > 1 ? '^' + m[v] : '')).join('');
  function polyStr(N) {
    const ks = Object.keys(N); if (!ks.length) return '0';
    const tdeg = k => Object.values(keyVars(k)).reduce((a, b) => a + b, 0);
    ks.sort((a, b) => tdeg(b) - tdeg(a) || (a < b ? -1 : 1));
    return ks.map((k, i) => { const c = N[k], ab = Math.abs(c), vs = vstr(keyVars(k)); let body = vs ? (ab === 1 ? '' : String(+ab.toFixed(8))) + vs : String(+ab.toFixed(8)); return (c < 0 ? '-' : i ? '+' : '') + body; }).join('');
  }
  function rfStr(rf) {
    let N = Object.assign({}, rf.N), D = Object.assign({}, rf.D); const dk = Object.keys(D); if (dk.length !== 1) throw new Error('den not monomial');
    if (!Object.keys(N).length) return '0';
    let dc = D[dk[0]]; let dv = keyVars(dk[0]);
    if (dc < 0) { dc = -dc; Object.keys(N).forEach(k => N[k] = -N[k]); }
    let g = Math.round(Math.abs(dc)); if (Number.isInteger(dc) && Object.values(N).every(Number.isInteger)) { Object.values(N).forEach(c => { g = gcd(g, c); }); } else g = 1;
    if (g > 1) { dc /= g; Object.keys(N).forEach(k => N[k] /= g); }
    for (const v of Object.keys(dv)) { let m = Infinity; Object.keys(N).forEach(k => { m = Math.min(m, keyVars(k)[v] || 0); }); const t = Math.min(m, dv[v]); if (t > 0) { dv[v] -= t; const N2 = {}; Object.keys(N).forEach(k => { const kv = keyVars(k); kv[v] -= t; N2[mkKey(kv)] = (N2[mkKey(kv)] || 0) + N[k]; }); N = N2; } }
    const ns = polyStr(N); const dvs = vstr(dv); const dstr = (dc === 1 ? '' : String(dc)) + dvs; const nTerms = Object.keys(N).length;
    if (dstr === '') return ns; const nn = nTerms > 1 ? '(' + ns + ')' : ns; const dd = (dc !== 1 && dvs) || /[\^]/.test(dstr) || dstr.length > 1 ? '(' + dstr + ')' : dstr; return nn + '/' + dd;
  }
  const canon = src => { const rf = NX.toRF(NX.parse(src)); if (!rf) throw new Error('canon ' + src); return rfStr(rf); };
  const terms = (arr) => arr.map((t, i) => (t[0] < 0 ? '-' : i ? '+' : '') + (Math.abs(t[0]) === 1 && t[1] ? '' : Math.abs(t[0])) + t[1]).join('');   // [[c,'x^2'],...] -> '3x^2-4'
  return { canon, rfStr, polyStr, terms, keyVars };
})(NX);

const { ri, pick, shuffle, nz, f, gcd, lcm, isPrime, primeFactors, sqrtSplit, M, fmtNum, ratText } = NX;
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const PL = (l, arr) => { const n = arr.length; if (l === undefined || l === 'mix') return pick(arr); l = Math.min(l, 2); const k = Math.max(2, Math.ceil(n * .6)); return pick(l === 0 ? arr.slice(0, k) : l === 1 ? arr.slice(Math.floor((n - k) / 2), Math.floor((n - k) / 2) + k + 1) : arr.slice(n - k)); };
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps }, extra || {}); };
const ex = (html, ans, form, hint, steps, extra) => Object.assign({ type: 'expr', html, ans, form, hint, steps }, extra || {});
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const p = x => '<p>' + x + '</p>';
const G = {}, XG = {};
const V = () => pick(['a', 'b', 'c', 'd', 'k', 'm', 'n', 'p', 'q', 'x', 'y', 'z']);
const V2 = () => { const a = V(); let b; do { b = V(); } while (b === a); return [a, b]; };
const pw = (v, e) => e === 1 ? v : v + '^' + e;
const radStr = (c, r) => (c === 1 && r > 1 ? '' : String(c)) + (r > 1 ? '√' + r : '');
const pf = n => { const c = {}; primeFactors(n).forEach(x => c[x] = (c[x] || 0) + 1); return Object.keys(c).map(Number).sort((a, b) => a - b).map(k => c[k] > 1 ? k + '^' + c[k] : String(k)).join('*'); };
const alg = (html, src, form, hint, extraSteps, extra) => { const ans = ALG.canon(src); return ex(html, ans, form, hint, M(src) + ' = ' + M(ans) + '.' + (extraSteps ? ' ' + extraSteps : ''), Object.assign({ negExp: false }, extra || {})); };
const sgn = (c, first) => c < 0 ? '-' : first ? '' : '+';
const coef = (c, v) => (Math.abs(c) === 1 && v ? '' : String(Math.abs(c))) + v;

/* ---------- 1.1 Types of numbers, prime factorisation ---------- */
const NUMS = [
  { s: '7', k: 'nat' }, { s: '0', k: 'nat' }, { s: '125', k: 'nat' }, { s: '√49', k: 'nat' }, { s: '√144', k: 'nat' }, { s: '∛27', k: 'nat' },
  { s: '-7', k: 'int' }, { s: '-15', k: 'int' }, { s: '-√16', k: 'int' }, { s: '∛-8', k: 'int' }, { s: '∛-125', k: 'int' }, { s: '-√81', k: 'int' },
  { s: '3/4', k: 'rat' }, { s: '-2/3', k: 'rat' }, { s: '0.25', k: 'rat' }, { s: '-1.5', k: 'rat' }, { s: '√(1/4)', k: 'rat' }, { s: '√0.09', k: 'rat' }, { s: '√(4/9)', k: 'rat' },
  { s: '√2', k: 'irr' }, { s: '√3', k: 'irr' }, { s: '√5', k: 'irr' }, { s: '√10', k: 'irr' }, { s: 'π', k: 'irr' }, { s: '-√7', k: 'irr' }, { s: '∛2', k: 'irr' }, { s: '√20', k: 'irr' }
];
const KN = { nat: 'a natural number', int: 'an integer, but not a natural number', rat: 'a rational number, but not an integer', irr: 'an irrational number' };
const DESC = { nat: 'natural number (0, 1, 2, 3, …)', int: 'integer', rat: 'rational number (a fraction of two integers)', irr: 'irrational number (it cannot be written as a fraction)' };
G['1.1'] = [
  function classify(l) {
    const pool = l === 0 ? NUMS.filter(n => /^[-]?\d+$|^\d\/\d$|^√(2|3|5)$|^π$/.test(n.s)) : NUMS; const n = pick(pool.length > 3 ? pool : NUMS);
    return ch(p('What is the <b>best description</b> of the number ' + M(n.s) + '?'), KN[n.k], Object.keys(KN).filter(k => k !== n.k).map(k => KN[k]), 'Work out the value first (roots!). Then go from small to large sets: natural numbers ⊂ integers ⊂ rational numbers ⊂ real numbers.', M(n.s) + ' is ' + KN[n.k] + '.');
  },
  function trueFalseSets(l) {
    const S = [['Every natural number is an integer.', true], ['Every integer is a rational number.', true], ['Every rational number is an integer.', false], ['Every irrational number is a real number.', true], ['A number can be both rational and irrational.', false], ['√2 is a rational number.', false], ['0 is a natural number.', true], ['−3 is a natural number.', false], ['Every real number is rational.', false], ['A fraction like 3/4 is a real number.', true], ['π is irrational.', true], ['The number 0.25 is irrational.', false], ['√16 is an irrational number.', false], ['The sum of two integers is always an integer.', true]];
    const t = pick(S); return ch(p('True or false? <b>' + t[0] + '</b>'), t[1] ? 'True' : 'False', [t[1] ? 'False' : 'True'], 'Think of the sets: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. The irrational numbers are the real numbers that are not rational.', '“' + t[0].replace(/\.$/, '') + '” is ' + (t[1] ? 'true' : 'false') + '.');
  },
  function irrationalPick(l) {
    const irr = NUMS.filter(n => n.k === 'irr'), non = NUMS.filter(n => n.k !== 'irr' && /√|∛/.test(n.s)); const right = pick(irr);
    const wr = shuffle(non).slice(0, 3); if (wr.length < 3) return G['1.1'][0](l);
    return ch(p('Which of these numbers is <b>irrational</b>?'), M(right.s), wr.map(n => M(n.s)), 'Work out each root. If it is a whole number or a fraction, the number is rational.', wr.map(n => M(n.s)).join(', ') + ' can all be written as a fraction. ' + M(right.s) + ' cannot: it is irrational.');
  },
  function primeFact(l) {
    if (l >= 2) {   // spicy: of a product, without calculating it
      let a, b; do { a = pick([18, 20, 24, 28, 36, 40, 45, 48, 54]); b = pick([21, 25, 30, 33, 35, 42, 44, 50, 63, 66, 75]); } while (gcd(a, b) === 1); const n = a * b;
      return ex(p('Write <b>' + a + ' · ' + b + '</b> as a product of prime factors. You do not need to work out ' + a + ' · ' + b + ' first. (Type for example <b>2^3*5</b>.)'), pf(n), 'primes', 'Write ' + a + ' and ' + b + ' as products of primes. Then put all the prime factors together.', a + ' = ' + M(pf(a)) + ' and ' + b + ' = ' + M(pf(b)) + '. Together: ' + primeFactors(n).join(' · ') + ' = ' + M(pf(n)) + '.', { keys: ['^', '*', '(', ')'] });
    }
    const pool = l === 0 ? [24, 30, 36, 42, 45, 50, 60] : l === 1 ? [72, 90, 100, 126, 140, 150, 168, 180] : [210, 252, 294, 330, 360, 420, 504, 540, 756];
    const n = pick(pool); return ex(p('Write <b>' + n + '</b> as a product of prime factors. (Type for example <b>2^3*5</b> for 2³ · 5.)'), pf(n), 'primes', 'Divide by 2, 3, 5, 7, … as often as possible until only primes are left.', n + ' = ' + primeFactors(n).join(' · ') + ' = ' + M(pf(n)) + '.', { keys: ['^', '*', '(', ')'] });
  },
  function productOfNumbers(l) {
    const n = pick([24, 36, 48, 60, 72]); const ways = []; for (let a = 1; a <= Math.sqrt(n); a++) if (n % a === 0) ways.push(a + ' · ' + n / a); const bad = pick([[2, 3, 5], [4, 5, 3], [6, 7, 2]]);
    const right = ways[ri(1, ways.length - 1)]; const wr = []; for (let i = 0; i < 3; i++) { const a = ri(2, 9), b = ri(2, 9); if (a * b !== n) wr.push(a + ' · ' + b); }
    return ch(p('Which product equals <b>' + n + '</b>?'), right, wr.filter(x => x !== right), 'Multiply out each option.', right + ' = ' + n + '.');
  }
];
XG['1.1'] = [
  function smallestSquare(l) {
    const k = pick([12, 18, 20, 24, 28, 45, 50, 75, 90, 98, 150, 200]); const [o, r] = sqrtSplit(k);
    return nu(p('What is the smallest whole number <b>n</b> so that <b>' + k + ' · n</b> is a perfect square (the square of a whole number)?'), r, 'Prime factorise ' + k + ': every prime must appear an even number of times.', k + ' = ' + primeFactors(k).join(' · ') + '. The primes that appear an odd number of times need one more: n = ' + r + ', and ' + k + ' · ' + r + ' = ' + k * r + ' = ' + Math.sqrt(k * r) + '².');
  },
  function rationalSqrt(l) {
    const a = pick([2, 3, 5, 6, 7]), b = pick([2, 3, 5, 7].filter(x => x !== a)); const right = '√(' + (a * a) + '/' + (b * b) + ')'; const wr = ['√(' + a + '/' + b + ')', '√' + (a * b), '√' + (a + b)];
    return ch(p('Which of these numbers is <b>rational</b>?'), M(right), wr.map(x => M(x)), 'Check each one: if the root of the top and the bottom is a whole number, the number is rational.', M(right) + ' = ' + a + '/' + b + ', a fraction. The others are irrational.');
  },
  function countRational(l) {
    const set = shuffle(NUMS.filter(n => /√|∛|π/.test(n.s))).slice(0, 6); const c = set.filter(n => n.k !== 'irr').length;
    return nu(p('How many of these six numbers are <b>rational</b>? ' + set.map(n => M(n.s)).join(', ') + '.'), c, 'Calculate every root you can. A root of a perfect square (or cube) gives a whole number.', set.map(n => M(n.s) + ' is ' + (n.k === 'irr' ? 'irrational' : 'rational')).join('; ') + '. So ' + c + (c === 1 ? ' number is' : ' numbers are') + ' rational.');
  }
];

/* ---------- 1.2 Roots ---------- */
G['1.2'] = [
  function calcRoots(l) {
    const r1 = PL(l, [2, 3, 5, 6, 7, 10, 11]), r2 = pick([2, 3, 5, 6, 7, 10, 11].filter(x => x !== r1)); const a = LR(l, 3, 7), b = LR(l, 2, 5), c = LR(l, 1, a - 2); if (a <= c) return G['1.2'][0](l);
    if (l >= 2) {   // spicy: one root must be simplified first
      const r = pick([2, 3, 5, 6, 7]), s = pick([2, 3, 4, 5].filter(x => r * x * x <= 150)), a2 = ri(2, 6), c2 = ri(1, 5), k = a2 + s - c2; if (k <= 0) return calcRoots(l);
      const src2 = a2 + '√' + r + '+√' + r * s * s + '-' + c2 + '√' + r, ans2 = radStr(k, r);
      return ex(p('Simplify ' + M(src2) + '.'), ans2, 'root', 'First simplify √' + r * s * s + ': look for a square factor (' + s * s + ').', '√' + r * s * s + ' = √(' + s * s + ' · ' + r + ') = ' + s + '√' + r + '.<br>' + M(src2) + ' = ' + M(a2 + '√' + r + '+' + s + '√' + r + '-' + c2 + '√' + r) + ' = ' + M(ans2) + '.');
    }
    const src = a + '√' + r1 + '+' + b + '√' + r2 + '-' + c + '√' + r1; const ans = radStr(a - c, r1) + '+' + radStr(b, r2);
    return ex(p('Simplify ' + M(src) + '.'), ans, 'root', 'Like radicals work like like terms: 3a + 2b − 2a = a + 2b. Combine the √' + r1 + '-terms.', M(src) + ' = ' + M(ans) + '.');
  },
  function simplifyRoot(l) {
    if (l >= 2) {   // spicy: first find the side of a square
      const [o, r] = pick([[3, 2], [2, 3], [5, 2], [4, 3], [3, 5], [6, 2], [2, 7], [5, 3], [4, 5], [3, 7], [10, 3]]), n = o * o * r;
      return ex(p('A square has an area of <b>' + n + ' cm²</b>. How long is the <b>perimeter</b> of the square (in cm)? Give an exact answer, as simple as possible.'), radStr(4 * o, r), 'root', 'The side of the square is √' + n + '. Simplify it. The perimeter is 4 times the side.', 'Side: ' + M('√' + n) + ' = ' + M('√(' + o * o + '*' + r + ')') + ' = ' + M(radStr(o, r)) + ' cm. Perimeter: 4 · ' + M(radStr(o, r)) + ' = ' + M(radStr(4 * o, r)) + ' cm.', { needStep: true });
    }
    const pool = l === 0 ? [[2, 2], [2, 3], [3, 2], [2, 5], [3, 3], [5, 2]] : l === 1 ? [[4, 3], [3, 5], [6, 2], [5, 3], [7, 2], [4, 5], [6, 3], [3, 7]] : [[12, 2], [6, 5], [10, 3], [9, 5], [15, 2], [11, 3]];
    const [o, r] = pick(pool); const n = o * o * r; return ex(p('Simplify ' + M('√' + n) + '.'), radStr(o, r), 'root', 'Find the largest square number that divides ' + n + ' and take its root outside the radical.', M('√' + n) + ' = ' + M('√(' + o * o + '*' + r + ')') + ' = ' + M(radStr(o, r)) + '.');
  },
  function multRoots(l) {
    if (l >= 2) {   // spicy: the area of a triangle
      const pr = pick([[2, 6], [3, 6], [3, 12], [5, 10], [6, 10], [2, 10], [7, 14], [6, 15], [3, 15], [10, 15]]), c1 = pick([2, 4, 6]), c2 = pick([1, 3, 5]), prod = pr[0] * pr[1], [o, r] = sqrtSplit(prod), s1 = radStr(c1, pr[0]), s2 = radStr(c2, pr[1]), k = c1 * c2 / 2;
      return ex(p('A right-angled triangle has legs of ' + M(s1) + ' cm and ' + M(s2) + ' cm. What is the <b>area</b> of the triangle (in cm²)? Give an exact answer, as simple as possible.'), radStr(k * o, r), 'root', 'Area = ½ · leg · leg. Multiply the numbers in front, multiply the numbers under the roots, and simplify.', '½ · ' + M(s1) + ' · ' + M(s2) + ' = ' + M(radStr(k, prod)) + (o > 1 ? ' = ' + M(radStr(k * o, r)) : '') + ' cm².', { needStep: true });
    }
    const pr = PL(l, [[2, 6], [3, 6], [2, 8], [3, 12], [5, 10], [6, 10], [2, 18], [7, 14], [6, 15]]); const prod = pr[0] * pr[1], [o, r] = sqrtSplit(prod);
    const c1 = LR(l, 1, 3), c2 = LR(l, 1, 3); const src = (c1 > 1 ? c1 : '') + '√' + pr[0] + '*' + (c2 > 1 ? c2 : '') + '√' + pr[1]; const ans = radStr(c1 * c2 * o, r);
    return ex(p('Simplify ' + M(src) + '.'), ans, 'root', 'Multiply the numbers in front and multiply the numbers under the roots, then simplify.', M(src) + ' = ' + M(ans) + '.');
  },
  function rootOfFraction(l) {
    if (l >= 2) {   // spicy: simplify the fraction first
      let a, b, k; do { a = ri(1, 9); b = ri(a + 1, 12); k = pick([2, 3, 5, 6, 7]); } while (gcd(a, b) > 1 || a * a * k > 300 || b * b * k > 600); const N = a * a * k, D = b * b * k;
      return nu(p('Calculate ' + M('√(' + N + '/' + D + ')') + '. (Give a fraction like 3/5.)'), a / b, 'You cannot take the root of ' + N + ' or ' + D + ' exactly. Simplify the fraction first.', M('√(' + N + '/' + D + ')') + ' = ' + M('√(' + a * a + '/' + b * b + ')') + ' = ' + M(a + '/' + b) + '.', { ansText: M(a + '/' + b) });
    }
    { const a = ri(1, 9 + 2 * Math.min(l, 2)), b = ri(a + 1, 12 + 3 * Math.min(l, 2)); if (gcd(a, b) > 1) return G['1.2'][3](l); return nu(p('Calculate ' + M('√(' + a * a + '/' + b * b + ')') + '. (Give a fraction like 3/5.)'), a / b, 'Take the root of the numerator and of the denominator separately. Type that first, for example 3V8/3V27 (3V means cube root), then type the final fraction.', M('√(' + a * a + '/' + b * b + ')') + ' = ' + M(a + '/' + b) + '.', { ansText: M(a + '/' + b) }); }
  },
  function nthRootCalc(l) {
    const k = pick(l === 0 ? [[3, 8, 2], [3, 27, 3], [3, 64, 4], [3, 125, 5]] : [[3, -8, -2], [3, -27, -3], [3, -125, -5], [4, 16, 2], [4, 81, 3], [5, 32, 2], [5, -32, -2], [3, -216, -6], [4, 625, 5], [5, 243, 3]]);
    const sym = { 3: '∛', 4: '⁴√', 5: '⁵√' }[k[0]]; return nu(p('Calculate ' + M(sym + k[1]) + '.'), k[2], 'Which number multiplied by itself ' + k[0] + ' times gives ' + k[1] + '?', M(sym + k[1]) + ' = ' + k[2] + ', because ' + k[2] + (k[0] === 3 ? '³' : k[0] === 4 ? '⁴' : '⁵') + ' = ' + k[1] + '.');
  },
  function nthUndefined(l) {
    const right = pick(['⁴√-16', '√-9', '⁶√-64', '√-25']); const wr = ['∛-8', '⁵√-32', '∛-125', '⁴√16'];
    return ch(p('Which expression is <b>not defined</b> (not a real number)?'), M(right), shuffle(wr).slice(0, 3).map(x => M(x)), 'An even root (square root, 4th root, …) of a negative number does not exist. An odd root (cube root, 5th root, …) of a negative number does exist.', M(right) + ' is an even root of a negative number: not defined.');
  },
  function nthMix(l) {
    const a = PL(l, [[3, 27, 3], [4, 16, 2], [3, -8, -2], [4, 81, 3], [5, -32, -2], [3, 64, 4]]), b = PL(l, [[4, 16, 2], [5, 32, 2], [3, 125, 5], [3, -27, -3]]); const sym = { 3: '∛', 4: '⁴√', 5: '⁵√' };
    const op = pick(['+', '-']); const v = op === '+' ? a[2] + b[2] : a[2] - b[2];
    return nu(p('Calculate ' + M(sym[a[0]] + a[1] + op + sym[b[0]] + b[1]) + '.'), v, 'Calculate each root first. Then add or subtract.', a[2] + (op === '+' ? ' + ' : ' − ') + (b[2] < 0 ? '(' + b[2] + ')' : b[2]) + ' = ' + v + '.');
  }
];
XG['1.2'] = [
  function addSimplify(l) {
    const r = pick([2, 3, 5, 6]), [x, y] = pick([[2, 3], [3, 4], [2, 5], [4, 5]]); const a = x * x * r, b = y * y * r; const c = ri(1, 3); const res = x * c + y;
    return ex(p('Simplify ' + M(c + '√' + a + '+√' + b) + '.'), radStr(res, r), 'root', 'Simplify each root first, then add the like radicals.', c + '√' + a + ' = ' + radStr(c * x, r) + ', √' + b + ' = ' + radStr(y, r) + ', so the sum is ' + M(radStr(res, r)) + '.');
  },
  function nthRootPow(l) {
    const b = pick([2, 3, 5]), n = pick([3, 4, 5]); const sym = { 3: '∛', 4: '⁴√', 5: '⁵√' }[n]; const sign = (n % 2 === 1 && Math.random() < .5) ? -1 : 1; const v = sign * Math.pow(b, n);
    return nu(p('Calculate ' + M(sym + '(' + (sign < 0 ? '-' : '') + b + '^' + n + ')') + '.'), sign * b, 'An n-th root undoes an n-th power.', M(sym + '(' + (sign < 0 ? '-' : '') + b + '^' + n + ')') + ' = ' + sign * b + '.');
  }
];

/* ---------- 1.3 Powers of variables ---------- */
G['1.3'] = [
  function mulDiv(l) {
    const v = V(), a = LR(l, 2, 8), b = LR(l, 2, 6); const t = pick(['m', 'd']);
    if (a + b > 12) return mulDiv(l);   // exponents above 12 cannot be typed
    const src = t === 'm' ? pw(v, a) + '*' + pw(v, b) : pw(v, a + b) + '÷' + pw(v, b); return alg(p('Simplify: ' + M(src) + '. (Type for example <b>' + v + '^6</b>.)'), src.replace('÷', '/'), 'mono', 'Multiplying powers with the same base: add the exponents. Dividing: subtract the exponents.', '', { src });
  },
  function powerOfPower(l) {
    if (l >= 2) {   // spicy: the exponent is missing
      const v = V(), a = ri(2, 7), b = ri(2, 5), c = ri(2, 9), t = a * b + c, dv = Math.random() < .5 && a * b > c;
      return nu(p('(' + v + '<sup><i>e</i></sup>)<sup>' + b + '</sup> ' + (dv ? '÷ ' : '· ') + M(pw(v, c)) + ' = ' + M(pw(v, dv ? a * b - c : t)) + '<br>Calculate the exponent <b><i>e</i></b>.'), a, 'In a power of a power you multiply the exponents. ' + (dv ? 'When you divide you subtract' : 'When you multiply you add') + ' the exponents. Write that as an equation.', p(b + '<i>e</i>' + (dv ? ' − ' : ' + ') + c + ' = ' + (dv ? a * b - c : t)) + p(b + '<i>e</i> = ' + a * b) + p('<i>e</i> = ' + a), { noStep: true, eqStep: 'e' });
    }
    const v = V(), a = LR(l, 2, 5), b = LR(l, 2, 4); const src = '(' + pw(v, a) + ')^' + b; return alg(p('Simplify: ' + M(src) + '.'), src, 'mono', 'A power of a power: multiply the exponents.');
  },
  function productPower(l) {
    const [v, w] = V2(); const c = l === 0 ? 1 : ri(2, 4), a = ri(2, 4), n = ri(2, 3); const inner = (c > 1 ? c : '') + pw(v, a) + (l === 2 ? pw(w, ri(1, 3)) : ''); const extra = l === 0 ? '' : '*' + pw(v, ri(2, 5));
    const src = '(' + inner + ')^' + n + extra; return alg(p('Simplify: ' + M(src) + '.'), src, 'mono', 'Raise every factor inside the brackets to the power: (2x³)² = 2² · x⁶. Then combine the powers of the same letter.');
  },
  function addLike(l) {
    const v = V(), a = LR(l, 2, 5), c1 = LR(l, 3, 6), c2 = LR(l, 1, 2); const t = pick([0, 1, 2]);
    const src = t === 0 ? c1 + pw(v, a) + '*' + pw(v, LR(l, 2, 4)) + '+' + c2 + pw(v, a + 1) : t === 1 ? c1 + v + '^' + a + '+' + c2 + v + '^' + a : c1 + pw(v, a + 2) + '-' + c2 + pw(v, a) + '*' + pw(v, 2);
    return alg(p('Simplify: ' + M(src) + '.'), src, 'poly', 'Multiply the powers first (add exponents). Then add or subtract the terms that have the same letters and the same exponents.');
  },
  function divideTerms(l) {
    const [v, w] = V2(); const c = pick([2, 3, 4]), a = ri(3, 7), b = ri(2, a - 1); const c2 = c * pick([2, 3]); const src = c2 + pw(v, a) + w + '÷(' + c + pw(v, b) + ')';
    if (l >= 2) {   // spicy: both letters have exponents and the divisor is negative
      const e = ri(3, 6), g = ri(1, e - 1), src2 = c2 + pw(v, a) + pw(w, e) + '÷(-' + c + pw(v, b) + pw(w, g) + ')';
      return alg(p('Simplify: ' + M(src2) + '.'), '-' + c2 + pw(v, a) + pw(w, e) + '/(' + c + pw(v, b) + pw(w, g) + ')', 'mono', 'Divide the numbers (mind the minus sign), and subtract the exponents of each letter.');
    }
    return alg(p('Simplify: ' + M(src) + '.'), c2 + pw(v, a) + w + '/(' + c + pw(v, b) + ')', 'mono', 'Divide the numbers, and subtract the exponents of the same letter. First write it as a fraction (for example 12c^5p/(4c^4)), then simplify.');
  }
];
G['1.3b'] = [
  function signs(l) {
    if (l >= 2) {   // spicy: two powers with minus signs
      const v = V(), c = pick([2, 3]), a = ri(1, 3), n = pick([2, 3]), m = pick([2, 3, 4, 5]), src = '(-' + c + pw(v, a) + ')^' + n + '*(-' + v + ')^' + m;
      return alg(p('Simplify: ' + M(src) + '.'), src, 'mono', 'Simplify the two powers separately: even power gives +, odd power gives −. Then multiply.');
    }
    const v = V(), c = LR(l, 2, 3), a = LR(l, 2, 3), n = PL(l, [2, 3, 4, 5]); const src = '(-' + c + pw(v, a) + ')^' + n; return alg(p('Simplify: ' + M(src) + '.'), src, 'mono', 'A negative number to an even power is positive; to an odd power it is negative. Do not forget to raise the number c as well.');
  },
  function fracCoef(l) {
    if (l >= 2) {   // spicy: then multiply by another term
      const v = V(), a = ri(2, 3), n = pick([2, 3, 4]), k = Math.pow(2, n) * pick([1, 2, 3, 5]) / pick([1, 2]), e = ri(1, 4), src = '(1/2*' + pw(v, a) + ')^' + n + '*' + k + pw(v, e);
      return alg(p('Simplify: ' + M(src) + '. (Type for example <b>x^6/2</b> or <b>3x^7</b>.)'), src, 'mono', 'First raise ½ and the letter part to the power. Then multiply the numbers, and add the exponents.');
    }
    const v = V(), a = LR(l, 2, 3), n = pick([2, 3, 4]); const src = '(1/2*' + pw(v, a) + ')^' + n; return alg(p('Simplify: ' + M(src) + '. (Type for example <b>x^6/8</b>.)'), src, 'mono', 'Raise both the fraction ½ and the letter part to the power.');
  },
  function negativeSquare(l) {
    const c = ri(2, 6); const right = ['-' + c * c, String(c * c)]; return ch(p('What is ' + M('-' + c + '^2') + ' compared with ' + M('(-' + c + ')^2') + '?'), M('-' + c + '^2') + ' = ' + (-c * c) + ' and ' + M('(-' + c + ')^2') + ' = ' + c * c, [M('-' + c + '^2') + ' = ' + c * c + ' and ' + M('(-' + c + ')^2') + ' = ' + c * c, M('-' + c + '^2') + ' = ' + (-c * c) + ' and ' + M('(-' + c + ')^2') + ' = ' + (-c * c), M('-' + c + '^2') + ' = ' + c * c + ' and ' + M('(-' + c + ')^2') + ' = ' + (-c * c)], 'In −c² the power belongs only to c. In (−c)² the brackets include the minus.', 'Without brackets the minus comes after squaring: −' + c + '² = −' + c * c + '. With brackets: (−' + c + ')² = ' + c * c + '.');
  }
];
XG['1.3'] = [
  function longProduct(l) {
    const [v, w] = V2(); const src = '(' + ri(2, 3) + pw(v, 2) + w + ')^2*(' + ri(2, 3) + v + ')^2'; return alg(p('Simplify: ' + M(src) + '.'), src, 'mono', 'First raise each bracket to its power, then multiply the results.');
  },
  function quotientPower(l) {
    const v = V(), a = ri(2, 3), c = pick([2, 3, 4]); const src = '(' + c * c + pw(v, 2 * a + 2) + ')÷(' + c + pw(v, 2) + ')^2'; return alg(p('Simplify: ' + M(src) + '.'), src.replace('÷', '/'), 'mono', 'Work out the power of the bracket in the denominator first. Then divide.');
  },
  function fracPowers(l) {
    const v = V(), a = ri(2, 3); const src = '(1/2*' + pw(v, a) + ')^4'; return alg(p('Simplify: ' + M(src) + '. (Type for example <b>x^8/16</b>.)'), src, 'mono', '(½)⁴ = 1/16. Multiply the exponent of the letter by 4.');
  },
  function sumOfPowers(l) {
    const v = V(); const a = ri(2, 4), c = ri(2, 4); const src = '(' + c + v + '^' + a + ')^2-' + c * c + v + '^' + 2 * a; const ans = '0'; return ch(p('Simplify ' + M(src) + '. What do you get?'), '0', [M(c * c + v + '^' + 2 * a), M('2' + c * c + v + '^' + 2 * a), M('-' + c * c + v + '^' + 2 * a)], 'Work out (c · x^a)² first.', '(' + c + v + '^' + a + ')² = ' + c * c + v + '^' + 2 * a + ', and subtracting the same term gives 0.');
  }
];
G['1.3'] = G['1.3'].concat(G['1.3b']); delete G['1.3b'];

/* ---------- 1.4 Brackets and special products ---------- */
const polyQ = (html, src, hint, extra) => alg(html, src, 'poly', hint, '', extra);
G['1.4'] = [
  function expandBasic(l) {
    const v = V(); const c = nz(-5, 5), a = nz(-6, 6), b = nz(-9, 9), d = ri(2, 4); let src;
    if (l === 0) src = Math.abs(c) + '(' + v + (b < 0 ? '-' : '+') + Math.abs(b) + ')'.replace('+-', '-'); else if (l === 1) src = (c < 0 ? '-' : '') + (c === -1 ? '' : Math.abs(c)) + '(' + coef(a, v) + (b < 0 ? '-' : '+') + Math.abs(b) + ')'; else src = (c < 0 ? '-' : '') + coef(Math.abs(c), v) + '(' + v + '^2' + (a < 0 ? '-' : '+') + coef(Math.abs(a), v) + (b < 0 ? '-' : '+') + Math.abs(b) + ')';
    if (l === 0) src = Math.abs(c) + '*(' + v + (b < 0 ? '-' : '+') + Math.abs(b) + ')';
    return polyQ(p('Expand the brackets: ' + M(src) + '. (Write without brackets.)'), src, 'Multiply every term inside the brackets by the number or term in front.');
  },
  function minusBracket(l) {
    const v = V(); const a = ri(1, 9), b = ri(1, 9), c = nz(-5, 5), d = ri(1, 4); const src = l === 0 ? a + '-(' + b + '-' + coef(d, v) + ')' : a + '-(' + (c < 0 ? '-' : '') + coef(Math.abs(c), v) + '+' + b + ')+' + coef(d, v);
    if (ALG.canon(src) === '0') return G['1.4'][1](l);
    return polyQ(p('Simplify: ' + M(src) + '.'), src, 'A minus in front of the brackets changes the sign of every term inside the brackets.');
  },
  function binomMul(l) {
    const v = V(); const a = nz(-6, 6), b = nz(-6, 6), c = l === 0 ? 1 : LR(l, 2, 4), d = l === 0 ? 1 : LR(l, 1, 3); const src = '(' + coef(c, v) + (a < 0 ? '-' : '+') + Math.abs(a) + ')(' + coef(d, v) + (b < 0 ? '-' : '+') + Math.abs(b) + ')';
    return polyQ(p('Expand and simplify: ' + M(src) + '.'), src, 'Multiply every term of the first bracket by every term of the second bracket, then add the like terms.');
  },
  function special(l) {
    const v = V(), w = l === 2 ? pick(['b', 'c', 'n', 'y'].filter(x => x !== v)) : null; const t = pick(['sq+', 'sq-', 'diff']); const a = ri(1, l === 0 ? 3 : 5), b = ri(1, 7); const A = l === 0 ? v : coef(ri(2, 5), v), B = w ? coef(ri(1, 4), w) : String(b);
    const src = t === 'sq+' ? '(' + A + '+' + B + ')^2' : t === 'sq-' ? '(' + A + '-' + B + ')^2' : '(' + A + '-' + B + ')(' + A + '+' + B + ')';
    return polyQ(p('Expand: ' + M(src) + '.'), src, 'Special binomial products: (a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b² (difference of two squares).');
  },
  function threeFactors(l) {
    const v = V(); const c = LR(l, 2, 3), a = nz(-4, 4), b = nz(-4, 4); const src = c + '(' + v + (a < 0 ? '-' : '+') + Math.abs(a) + ')(' + v + (b < 0 ? '-' : '+') + Math.abs(b) + ')'; return polyQ(p('Expand and simplify: ' + M(src) + '.'), src, 'First multiply the two brackets. Then multiply the result by ' + c + '.');
  },
  function identifyForm(l) {
    const a = ri(2, 7); const kind = pick(['sq+', 'sq-', 'diff']); const src = kind === 'sq+' ? '(x+' + a + ')^2' : kind === 'sq-' ? '(x-' + a + ')^2' : '(x-' + a + ')(x+' + a + ')'; const right = ALG.canon(src);
    const wr = kind === 'diff' ? ['x^2+' + a * a, 'x^2-2*' + a + 'x-' + a * a, 'x^2+' + 2 * a + 'x-' + a * a] : kind === 'sq+' ? ['x^2+' + a * a, 'x^2+' + a + 'x+' + a * a, 'x^2+' + 2 * a + 'x'] : ['x^2-' + a * a, 'x^2-' + a + 'x+' + a * a, 'x^2+' + 2 * a + 'x+' + a * a];
    return ch(p('Which expression equals ' + M(src) + '?'), M(right), wr.map(x => M(x)), 'Common mistake: (x + a)² is NOT x² + a². Remember the middle term 2ax.', M(src) + ' = ' + M(right) + '.');
  }
];
XG['1.4'] = [
  function bigSpecial(l) {
    const v = pick(['m', 'y', 'q', 'w', 'x']); const t = pick(['sq+', 'sq-', 'diff']); const e = pick([2, 3, 4]); const A = pw(v, e), B = t === 'diff' ? String(ri(2, 7)) : pick([String(ri(1, 6)), v]); const src = t === 'sq+' ? '(' + A + '+' + B + ')^2' : t === 'sq-' ? '(' + A + '-' + B + ')^2' : '(' + A + '-' + B + ')(' + A + '+' + B + ')';
    return polyQ(p('Expand: ' + M(src) + '.'), src, 'Use the same special product, with a = ' + A + '.');
  },
  function twoLetters(l) {
    const c = ri(2, 5), d = ri(2, 4); const t = pick(['sq-', 'diff']); const src = t === 'sq-' ? '(' + c + 'p-' + d + 'q)^2' : '(' + c + 'p-' + d + 'q)(' + c + 'p+' + d + 'q)'; return polyQ(p('Expand: ' + M(src) + '.'), src, 'a = ' + c + 'p and b = ' + d + 'q.');
  },
  function differenceOfSquares2(l) {
    const a = ri(2, 4), b = ri(1, 5); const src = '(' + a + 'x+' + b + ')^2-(' + a + 'x-' + b + ')^2'; return polyQ(p('Simplify: ' + M(src) + '.'), src, 'Expand both squares first. Be careful with the minus in front of the second one.');
  },
  function chainBrackets(l) {
    const v = V(); const a = ri(2, 6), b = ri(1, 5), c = ri(1, 4); const src = v + '-(' + a + '-' + coef(c, v) + ')(' + v + '+' + b + ')'; return polyQ(p('Simplify: ' + M(src) + '.'), src, 'First expand the product of the two brackets. Then subtract the whole result from ' + v + '.');
  },
  function findNumber(l) {
    const a = ri(2, 9); return nu(p('Find the number <b>a</b> so that ' + M('(x+a)^2=x^2+' + 2 * a + 'x+' + a * a) + '. (a is positive.)'), a, 'Compare the middle terms: 2a = ' + 2 * a + '.', 'a = ' + 2 * a + ' ÷ 2 = ' + a + '. Check: ' + a + '² = ' + a * a + '.');
  }
];

/* ---------- 1.5 Fractions with variables ---------- */
const fracQ = (html, src, hint, extra) => alg(html, src, 'lowest', hint, '', extra);
G['1.5'] = [
  function addLikeDen(l) {
    const v = V(), a = LR(l, 2, 9), b = LR(l, 1, 9); const op = pick(['+', '-']); const den = l === 0 ? v : coef(LR(l, 2, 5), v); const src = a + '/' + (den.length > 1 ? '(' + den + ')' : den) + op + b + '/' + (den.length > 1 ? '(' + den + ')' : den);
    return fracQ(p('Calculate and simplify: ' + M(src) + '. (Type for example <b>5/x</b>.)'), src, 'The denominators are equal: add or subtract the numerators and keep the denominator. Then simplify.');
  },
  function addUnlike(l) {
    const [v, w] = V2(); const a = LR(l, 1, 5), b = LR(l, 1, 5), c = LR(l, 2, 4); const op = pick(['+', '-']); const t = l === 0 ? 0 : pick([0, 1, 2]);
    const src = t === 0 ? a + '/(' + c + v + ')' + op + b + '/' + v : t === 1 ? a + '/' + v + op + b + '/(' + v + w + ')' : a + '/(' + c + v + ')' + op + b + '/(' + (c + 1) + v + ')';
    return fracQ(p('Calculate and simplify: ' + M(src) + '. (Type your answer as one fraction, for example <b>7/(2x)</b>.)'), src, 'Write both fractions with the same denominator first: use a common denominator, then add or subtract the numerators.');
  },
  function cancel(l) {
    const [v, w] = V2(); const g = ri(2, 5), a = ri(2, 5), b = ri(2, 5); let src;
    if (l === 0) { const n = g * a, d = g * b; if (a === b) return G['1.5'][2](l); src = n + '/' + d; } else if (l === 1) src = g * a + pw(v, 2) + w + '/(' + g * b + v + w + ')'; else src = g * a + pw(v, ri(2, 3)) + w + '^2/(' + g * b + v + w + ')';
    return fracQ(p('Simplify: ' + M(src) + '. (Cancel as far as possible.)'), src, 'Cancel the biggest common factor of the numbers, and the letters that are in the top and the bottom.');
  },
  function simplifyBinom(l) {
    if (l >= 2) {   // spicy: subtract two fractions
      let a, b, c, d; const v = V(), g = ri(2, 5), h = pick([2, 3, 4, 5].filter(x => x !== g)); do { a = ri(1, 6); b = ri(1, 7); c = ri(1, 6); d = ri(1, 7); } while (a === c || b === d); const src = '(' + g * a + v + '+' + g * b + ')/' + g + '-(' + h * c + v + '+' + h * d + ')/' + h;
      return fracQ(p('Simplify: ' + M(src) + '.'), src, 'Divide every term of each numerator by its denominator. The minus sign counts for the whole second fraction.');
    }
    const v = V(); const g = LR(l, 2, 5), a = LR(l, 1, 5), b = LR(l, 1, 6); const src = '(' + g * a + v + '+' + g * b + ')/' + g; return fracQ(p('Simplify: ' + M(src) + '.'), src, 'Take out the common factor, or divide every term of the numerator by the denominator.');
  },
  function multFrac(l) {
    const [v, w] = V2(); const a = ri(2, 5), b = ri(2, 6), c = ri(2, 5), d = ri(2, 6); const src = l === 0 ? a + '/' + b + '*' + c + '/' + d : '(' + a + v + '/' + b + ')*(' + c + w + '/' + d + ')'; return fracQ(p('Calculate: ' + M(src) + '. (Give your answer as a simplified fraction.)'), src, 'Multiply the numerators and multiply the denominators. Simplify before or after.');
  },
  function divFrac(l) {
    const [v, w] = V2(); const a = ri(2, 5), b = ri(2, 6), c = ri(2, 5), d = ri(2, 6); if (l === 0 && (gcd(a, b) !== 1 || gcd(c, d) !== 1)) return divFrac(l); const src = l === 0 ? a + '/' + b + '÷' + c + '/' + d : '(' + a + v + '/' + b + ')÷(' + c + w + '/' + d + ')'; const ans = ALG.canon('(' + src.replace('÷', ')/(') + ')');
    return ex(p('Calculate: ' + M(src) + '.'), ans, 'lowest', 'Keep the first fraction, Flip the second one, Change ÷ into ×. Then multiply and simplify.', M(src) + ' = ' + M(ans) + '.');
  }
];
XG['1.5'] = [
  function divByTerm(l) {
    const [v, w] = V2(); const a = ri(2, 6), b = ri(2, 5), c = ri(2, 4); const src = '(' + a + v + '/(' + b + w + '))÷' + c + v; const ans = ALG.canon('(' + a + v + '/(' + b + w + '))/(' + c + v + ')');
    return ex(p('Calculate: ' + M(src) + '.'), ans, 'lowest', 'Dividing by ' + c + v + ' is the same as multiplying by 1/(' + c + v + ').', M(src) + ' = ' + M(ans) + '.');
  },
  function sumDiff(l) {
    const v = V(); const a = ri(2, 7), b = ri(2, 5), c = ri(2, 5), d = ri(2, 5); const src = a + '/(' + b + v + ')-' + c + '/(' + d + v + ')'; if (ALG.canon(src) === '0') return XG['1.5'][1](l); return fracQ(p('Calculate and simplify: ' + M(src) + '.'), src, 'Use a common denominator: the LCM of ' + b + v + ' and ' + d + v + '.');
  },
  function threeFracs(l) {
    const v = V(), w = pick(['a', 'b', 'c', 'm', 'n', 'p'].filter(x => x !== v)); const a = ri(2, 5), b = ri(2, 5), c = ri(2, 4), d = ri(2, 5); const src = '(' + a + v + '/' + b + ')*(' + c + '/(' + d + v + '))÷(' + w + '/' + b + ')'; const ans = ALG.canon(src.replace('÷', '/'));
    return ex(p('Calculate: ' + M(src) + '.'), ans, 'lowest', 'First flip the last fraction and change ÷ into ×. Then multiply all three fractions and cancel.', M(src) + ' = ' + M(ans) + '.');
  },
  function binomialDen(l) {
    const v = V(), a = ri(2, 5), g = ri(2, 4); const src = '(' + g * a + v + '+' + g * g + ')/(' + g + v + ')'; const ans = ALG.canon(src); return ex(p('Simplify: ' + M(src) + '.'), ans, 'lowest', 'Divide every term of the numerator by the denominator, or take the common factor out.', M(src) + ' = ' + M(ans) + '.');
  }
];

/* ---------- additions after the assignment-by-assignment check against the study guide ---------- */
G['1.1'].push(function fracToDecimal(l) {
  // book 1.1 ex. 18: write a fraction as a decimal number by making the denominator a power of 10
  const D = l === 0 ? [[2, 5], [4, 25], [5, 2], [20, 5], [25, 4]] : l === 1 ? [[8, 125], [40, 25], [50, 2], [125, 8], [16, 625]] : [[16, 625], [80, 125], [125, 8], [250, 4], [32, 3125]];
  const [d, m] = pick(D), P = d * m; let n; do { n = ri(1, l === 0 ? d - 1 : 3 * d); } while (n % d === 0 || gcd(n, d) !== 1);
  const k = String(P).length - 1, dec = String((n * m) / P);
  return nu(p('Write <b>' + M(n + '/' + d) + '</b> as a decimal number by converting the denominator to a power of 10.' + (l === 2 ? ' Do not use a calculator.' : '')), +dec, 'Which number turns ' + d + ' into ' + P + '? Multiply the numerator and the denominator by that number.', M(n + '/' + d) + ' = ' + M(n + '*' + m + '/(' + d + '*' + m + ')') + ' = ' + M((n * m) + '/' + P) + ' = ' + dec, { needStep: true, ansText: dec });
});
G['1.1'].push(function nrDivisors(l) {
  if (l >= 2) {   // spicy: reversed: find the exponent
    const [q1, q2] = pick([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7]]), e2 = ri(1, 3), e1 = pick([2, 3, 4, 5, 6].filter(x => x !== e2)), c = (e1 + 1) * (e2 + 1), sw = Math.random() < .5, T = (b, e) => b + (e === 1 ? '' : '<sup>' + e + '</sup>');
    return nu(p('The number ' + (sw ? T(q1, e2) + ' · ' + T(q2, '<i>n</i>') : T(q1, '<i>n</i>') + ' · ' + T(q2, e2)) + ' has exactly <b>' + c + '</b> divisors (including 1 and the number itself). Calculate <b><i>n</i></b>.'), e1, 'Add 1 to each exponent and multiply the results. That must give ' + c + '. Type it as an equation.', p((sw ? '(' + e2 + ' + 1)(<i>n</i> + 1)' : '(<i>n</i> + 1)(' + e2 + ' + 1)') + ' = ' + c) + p(e2 + 1 + '(<i>n</i> + 1) = ' + c) + p('<i>n</i> + 1 = ' + (e1 + 1)) + p('<i>n</i> = ' + e1), { noStep: true, eqStep: 'n' });
  }
  const n = pick(l === 0 ? [12, 18, 20, 24, 28, 30] : [36, 48, 60, 72, 84, 90, 96, 120]); let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++;
  return nu(p('How many positive divisors does <b>' + n + '</b> have, including 1 and ' + n + '?'), c, 'Write ' + n + ' as a product of primes. Add 1 to each exponent and multiply the results (or list them).', n + ' = ' + M(pf(n)) + '. Add 1 to each exponent and multiply: ' + c + ' divisors.');
});
G['1.2'].push(
  function divideRoots(l) {
    const r = pick([2, 3, 5, 7]), k = pick([2, 3]), a = ri(2, 5), b = ri(1, 3);
    if (l === 0) { const m = pick([2, 3, 5]); const A = m * r; return ex(p('Simplify ' + M('√' + (A * r * m * m) + '/√' + (A)) ), String(m * r === 0 ? 1 : Math.sqrt(r * m * m)) === String(Math.sqrt(r * m * m)) && Number.isInteger(Math.sqrt(r * m * m)) ? String(Math.sqrt(r * m * m)) : radStr(m, r), 'root', 'Combine into one root: √a / √b = √(a ÷ b).', M('√' + (A * r * m * m) + '/√' + A) + ' = ' + M('√' + (r * m * m)) + ' = ' + M(radStr(m, r)) + '.'); }
    const inner = r * k * k, c = ri(2, 4); const num = c * a, den = c * b; const ans = (k * a / b === Math.round(k * a / b)) ? radStr(k * a / b, r) : null;
    const A2 = a * k, B2 = b; const g = gcd(A2, B2); const ansR = (B2 / g === 1) ? radStr(A2 / g, r) : radStr(A2 / g, r) + '/' + (B2 / g);
    return ex(p('Simplify ' + M(a + '√' + (inner * r) + '/(' + b + '√' + r + ')') + '.'), ansR, 'root', 'Divide the roots: √' + (inner * r) + ' ÷ √' + r + ' = √' + inner + '. Then cancel the numbers.', M(a + '√' + (inner * r) + '/(' + b + '√' + r + ')') + ' = ' + M(a + '√' + inner + '/' + b) + ' = ' + M(ansR) + '.');
  },
  function nthRootFraction(l) {
    const pool = l === 0 ? [[3, 1, 8, 1, 2], [3, 1, 27, 1, 3], [4, 1, 16, 1, 2], [3, 8, 27, 2, 3]] : [[3, -8, 125, -2, 5], [4, 1, 81, 1, 3], [3, 27, 64, 3, 4], [3, -1, 64, -1, 4], [5, 1, 32, 1, 2], [3, -27, 8, -3, 2]];
    const [k, a, b, x, y] = pick(pool); const s = { 3: '∛', 4: '⁴√', 5: '⁵√' }[k];
    return ex(p('Calculate ' + M(s + '(' + a + '/' + b + ')') + '. (Give a fraction like 2/5.)'), x + '/' + y, 'lowest', 'Take the root of the numerator and of the denominator separately. Type that first, for example 3V8/3V27 (3V means cube root), then type the final fraction.', M(s + '(' + a + '/' + b + ')') + ' = ' + M(x + '/' + y) + '.');
  },
  function nthRootDecimal(l) {
    if (l >= 2) {   // spicy: two roots in one calculation
      const A = pick([['∛', '0.064', .4], ['∛', '0.027', .3], ['∛', '0.008', .2], ['∛', '0.125', .5], ['⁴√', '0.0016', .2], ['⁴√', '0.0081', .3], ['∛', '0.343', .7]]), B = pick([['√', '0.04', .2], ['√', '0.09', .3], ['√', '0.0025', .05], ['√', '0.0016', .04], ['√', '0.36', .6], ['√', '1.44', 1.2]]), k = pick([2, 3, 5, 10]), v = Math.round((k * A[2] - B[2]) * 1e6) / 1e6, F = x => String(x).replace('-', '−');
      if (v === 0) return nthRootDecimal(l);
      return nu(p('Calculate ' + k + ' · ' + M(A[0] + A[1]) + ' − ' + M(B[0] + B[1]) + ' without a calculator.'), v, 'Calculate the two roots first. Then multiply, and then subtract.', M(A[0] + A[1]) + ' = ' + A[2] + ' and ' + M(B[0] + B[1]) + ' = ' + B[2] + '. So ' + k + ' · ' + A[2] + ' − ' + B[2] + ' = ' + Math.round(k * A[2] * 1e6) / 1e6 + ' − ' + B[2] + ' = ' + F(v) + '.', { needStep: true });
    }
    const pool = [['∛', '0.001', '0.1'], ['∛', '0.008', '0.2'], ['∛', '0.027', '0.3'], ['⁴√', '0.0001', '0.1'], ['∛', '0.125', '0.5'], ['√', '0.04', '0.2'], ['√', '0.49', '0.7']];
    const pool2 = [['∛', '0.064', '0.4'], ['√', '0.0009', '0.03'], ['∛', '0.000027', '0.03'], ['⁴√', '0.0016', '0.2'], ['√', '1.44', '1.2'], ['∛', '0.343', '0.7'], ['∛', '1.728', '1.2'], ['⁴√', '0.0081', '0.3']];   // spicy: more decimals
    const q = pick(l >= 2 ? pool2 : pool); return nu(p('Calculate ' + M(q[0] + q[1]) + '.'), Number(q[2]), 'Write the decimal as a fraction, or ask: which decimal to the power ' + (q[0] === '∛' ? 3 : q[0] === '⁴√' ? 4 : 2) + ' gives ' + q[1] + '?', M(q[0] + q[1]) + ' = ' + q[2] + '.');
  },
  function calcNth(l) {
    if (l >= 2) {   // spicy: from the volume of a cube to the area of its faces
      const V = pick([50, 80, 100, 150, 200, 300, 400, 500, 600, 750, 900]), s = Math.cbrt(V), A = 6 * s * s;
      return nu(p('A cube has a volume of <b>' + V + ' cm³</b>. Calculate the total area of its 6 faces (in cm²). Round your answer to a whole number. Do not round before the end.'), Math.round(A), 'First calculate the edge: it is the cube root of the volume. A cube has 6 square faces.', 'Edge = ∛' + V + ' ≈ ' + (Math.round(s * 1000) / 1000) + ' cm. Area = 6 · (∛' + V + ')² ≈ ' + Math.round(A) + ' cm².', { tol: .51 + s * .06, needStep: true });
    }
    const k = pick([[3, 100], [3, 50], [3, 7], [4, 20], [4, 2], [5, 100], [3, -98], [3, -35], [4, 75]]); const s = { 3: '∛', 4: '⁴√', 5: '⁵√' }[k[0]]; const v = Math.round(Math.sign(k[1]) * Math.pow(Math.abs(k[1]), 1 / k[0]) * 1000) / 1000;
    return nu(p('Use your calculator: ' + M(s + k[1]) + ' = ? (Round your answer to the nearest thousandth.)'), v, 'Use the nth-root key (ˣ√) or write the root as a power with exponent 1/n.', M(s + k[1]) + ' ≈ ' + String(v) + '.');
  },
  function pythRoot(l) {
    if (l >= 2) {   // spicy: the hypotenuse is given
      let a, c, d; do { a = pick([5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 19]); c = ri(4, 10); d = c * c - a; } while (d < 8 || sqrtSplit(d)[0] === 1 || sqrtSplit(d)[1] === 1); const [o, r] = sqrtSplit(d);
      return ex(p('A right-angled triangle has a leg of ' + M('√' + a) + ' cm and a <b>hypotenuse</b> of ' + c + ' cm. How long is the other leg? (Give your answer as a simplified root.)'), radStr(o, r), 'root', 'Pythagoras: (√' + a + ')² + b² = ' + c + '². Remember (√' + a + ')² = ' + a + '.', a + ' + b² = ' + c * c + ', so b² = ' + c * c + ' − ' + a + ' = ' + d + ' and b = ' + M('√' + d) + ' = ' + M(radStr(o, r)) + '.');
    }
    const a = PL(l, [2, 3, 5, 7, 10, 11, 13, 14]), b = PL(l, [2, 3, 4, 5, 6, 7, 8, 9]); const h2 = a + b * b; const [o, r] = sqrtSplit(h2); const legs = 'one leg is ' + M('√' + a) + ' and the other leg is ' + b;
    return ex(p('A right-angled triangle has legs ' + M('√' + a) + ' cm and ' + b + ' cm. How long is the hypotenuse? (Give your answer as a simplified root.)'), radStr(o, r), 'root', 'Pythagoras: c² = (√' + a + ')² + ' + b + '². Remember (√' + a + ')² = ' + a + '.', 'c² = ' + a + ' + ' + (b * b) + ' = ' + h2 + ', so c = ' + M('√' + h2) + ' = ' + M(radStr(o, r)) + '.');
  }
);
G['1.3'].push(
  function evalPower(l) {
    const pool = l === 0 ? [['-2^4', -16], ['(-2)^4', 16], ['(-3)^2', 9], ['-3^2', -9], ['-5^2', -25], ['(-5)^3', -125]] : [['3^3-(-3)^3', 54], ['(-5)^2-5^2', 0], ['-7^2+(-2)^2', -45], ['(-2)^5-3^3', -59], ['-4^2-(-4)^2', -32], ['2^3·(-3)^2', 72]];
    const q = pick(pool); return nu(p('Calculate ' + M(q[0].replace('·', '*')) + '.'), q[1], 'Powers first. Be careful: −3² means −(3²), but (−3)² means (−3)·(−3).', M(q[0].replace('·', '*')) + ' = ' + q[1] + '.');
  },
  function writeAsPower(l) {
    const v = V(), n = ri(3, 6); const k = pick([2, 3, 5]);
    if (l === 0) return ex(p('Write as a single power: ' + M(Array(n).fill(v).join('*')) + '. (Type for example <b>a^4</b>.)'), v + '^' + n, 'mono', 'Count how many times the letter is multiplied.', M(Array(n).fill(v).join('*')) + ' = ' + M(v + '^' + n) + '.');
    const prod = Array(n).fill(k + v).join(' · '); const right = '(' + k + v + ')^' + n; return ch(p('Which power equals ' + M(Array(n).fill(k + v).join('*')) + '?'), M(right), [M(k + v + '^' + n), M('(' + k + v + ')^' + (n + 1)), M('(' + k + v + ')^' + (n - 1))], 'The same factor ' + k + v + ' is multiplied ' + n + ' times, so the whole factor gets the exponent.', prod + ' = ' + M(right) + '.');
  },
  function substitute(l) {
    const v = V(); const x = pick(l === 0 ? [-1, 2, -2, 3] : [-2, -3, 4, -4]); const t = pick([
      c => [c[0] + '·' + v + '^3', c[0] * x * x * x, c[0] + v + '^3'], c => ['-' + v + '^2-' + v + '^3', -x * x - x * x * x, '−' + v + '² − ' + v + '³'], c => ['(-' + c[1] + v + ')^2', c[1] * c[1] * x * x, '(−' + c[1] + v + ')²'], c => ['1/' + (c[1] * 2) + '·' + v + '^4', x * x * x * x / (c[1] * 2), '¼·'.replace('¼', '1/' + (c[1] * 2)) + v + '⁴']
    ])([LR(l, 2, 4), LR(l, 2, 6)]);
    const val = t[1]; if (!Number.isInteger(val * 4)) return G['1.3'].find(g => g.name === 'substitute')(l);
    return nu(p('Calculate the value of <b>' + M(t[0].replace('·', '*')) + '</b> for <b>' + v + ' = ' + x + '</b>.'), val, 'Substitute ' + x + ' for ' + v + ' (use brackets for a negative number). Powers first.', 'Substitute: ' + M(t[0].replace(new RegExp(v, 'g'), '(' + x + ')').replace('·', '*')) + ' = ' + val + '.');
  },
  function divideToFraction(l) {
    const v = V(); const a = LR(l, 1, 5), b = a * LR(l, 1, 3); const e1 = LR(l, 1, 4), e2 = e1 + LR(l, 1, 3); const src = a + v + '^' + e1 + '/(' + b + v + '^' + e2 + ')';
    return ex(p('Simplify: ' + M(src) + '. (Type for example <b>1/a^2</b>.)'), ALG.canon(src), 'lowest', 'Divide the numbers and subtract the exponents. If the bottom has more of the letter, the rest stays in the denominator.', M(src) + ' = ' + M(ALG.canon(src)) + '.');
  },
  function likeTermsPoly(l) {
    const [v, w] = V2(); const a = LR(l, 2, 6), b = LR(l, 2, 6), c = LR(l, 1, 5); const src = a + v + '^3' + w + '-' + b + v + w + '^2+' + c + v + '^3' + w; return alg(p('Simplify: ' + M(src) + '.'), src, 'poly', 'Only add or subtract terms with exactly the same letters and exponents.', '');
  }
);
G['1.4'].push(
  function monoTimesBinom(l) {
    const v = V(), a = ri(2, 6), b = nz(-6, 6), c = nz(-5, 5), d = pick([1, 2, 3]); const src = (l === 0 ? a : '-' + a) + v + '(' + coef(d, v) + (b < 0 ? b : '+' + b) + (l === 2 ? (c < 0 ? c : '+' + c) + v + '^2' : '') + ')'; return alg(p('Expand the brackets: ' + M(src) + '.'), src, 'poly', 'Multiply every term in the brackets by the term in front.', '');
  },
  function reverseSpecial(l) {
    const v = V(); const a = ri(2, 9), s = pick([1, -1]); const sq = l === 0 ? v + '^2' + (s > 0 ? '+' : '-') + 2 * a + v + '+' + a * a : (function () { const c = pick([2, 3, 4, 5]); return c * c + v + '^2' + (s > 0 ? '+' : '-') + 2 * a * c + v + '+' + a * a; })();
    const c = l === 0 ? 1 : Math.round(Math.sqrt(parseInt(sq))); const sg = s > 0 ? '+' : '−', ng = s > 0 ? '−' : '+'; const right = '(' + (c === 1 ? '' : c) + v + sg + a + ')²'; const wrong = ['(' + (c === 1 ? '' : c) + v + ng + a + ')²', '(' + (c === 1 ? '' : c) + v + sg + 2 * a + ')²', '(' + (c === 1 ? '' : c) + v + ')² ' + (s > 0 ? '+' : '−') + ' ' + a + '²'];
    return ch(p('Which square equals <b>' + M(sq) + '</b>?'), right, wrong, 'A perfect square trinomial: first² + 2·first·last + last². Check the middle term.', M(sq) + ' = ' + right + '.');
  },
  function powerSpecial(l) {
    const v = V(), n = pick([2, 3]), a = LR(l, 2, 6); const t = pick([[v + '^' + n + '+1', 'sq'], [v + '^' + n + '-' + a, 'sq'], [v + '^' + n + '+' + a, 'dsq']]);
    const src = t[1] === 'sq' ? '(' + t[0] + ')^2' : '(' + v + '^' + n + '-' + a + ')(' + v + '^' + n + '+' + a + ')'; return alg(p('Expand: ' + M(src) + '.'), src, 'poly', 'Treat ' + v + '^' + n + ' as one term: (A + B)² = A² + 2AB + B² and (A − B)(A + B) = A² − B².', '');
  }
);
G['1.5'].push(
  function numFracAdd(l) {
    if (l >= 2) {   // spicy: one number is missing
      let a, b, c, d, w1, w2, n; do { [b, d] = shuffle([2, 3, 4, 5, 6, 8, 9, 10]).slice(0, 2); a = ri(1, b - 1); c = ri(1, d - 1); w1 = ri(1, 3); w2 = ri(4, 6); n = (w2 * d + c) * b - (w1 * b + a) * d; } while (gcd(a, b) > 1 || gcd(c, d) > 1); const D = b * d, m = D / gcd(b, d), A = (w1 * b + a) * m / b, C = (w2 * d + c) * m / d;
      return ex(p('Which number must replace the question mark?<br>' + mixedHtml(w1, a, b) + ' + <b>?</b> = ' + mixedHtml(w2, c, d) + '<br>(Give your answer as an improper fraction like 17/6, or a whole number.)'), ratText(n, D), 'lowest', 'Work backwards: subtract. Change the mixed numbers to improper fractions with a common denominator.', '? = ' + mixedHtml(w2, c, d) + ' − ' + mixedHtml(w1, a, b) + ' = ' + M(C + '/' + m) + ' − ' + M(A + '/' + m) + ' = ' + M((C - A) + '/' + m) + (gcd(C - A, m) > 1 ? ' = ' + M(ratText(n, D)) : '') + '.', { solX: [(w2 * d + c) + '/' + d + ' − ' + (w1 * b + a) + '/' + b] });
    }
    const mk = () => { const d = PL(l, [2, 3, 4, 5, 6, 8, 9, 10]); let n; do n = ri(1, d - 1); while (gcd(n, d) !== 1); return [n, d]; }; let [a, b] = mk(), [c, d] = mk(); const w1 = LR(l, 1, 3), w2 = LR(l, 1, 2); const sgn2 = pick(['+', '-']);
    const v1 = w1 + a / b, v2 = w2 + c / d; const val = sgn2 === '+' ? v1 + v2 : v1 - v2; const n = Math.round(val * b * d * 1), D = b * d; const g = gcd(Math.abs(n), D);
    const txt = M(w1 + ' ' + a + '/' + b + sgn2 + w2 + ' ' + c + '/' + d).replace(/ \+ /, ' + ');
    const ans = ratText(n, D);
    if (b === d) return G['1.5'].find(g => g.name === 'numFracAdd')(l);
    return ex(p('Calculate: ' + mixedHtml(w1, a, b) + ' ' + (sgn2 === '+' ? '+' : '−') + ' ' + mixedHtml(w2, c, d) + '. (Give your answer as an improper fraction like 17/6, or a whole number.)'), ans, 'lowest', 'Change the mixed numbers to improper fractions, use a common denominator, and simplify.', 'Result: ' + M(ans) + '.');
  },
  function numFracMulDiv(l) {
    if (l >= 2) {   // spicy: the width of a rectangle, then the perimeter
      let w, n, d, W, N, E; do { d = pick([2, 3, 4, 5]); w = ri(1, 3); n = ri(1, d - 1); E = pick([2, 3, 4, 5]); W = ri(1, 4); N = ri(1, E - 1); } while (gcd(n, d) > 1 || gcd(N, E) > 1); const a = w * d + n, b = W * E + N, an = a * b, ad = d * E, aw = Math.floor(an / ad), ar = an - aw * ad, g = gcd(ar, ad); if (ar === 0 || a / d === b / E) return numFracMulDiv(l);
      return ex(p('A rectangle has an area of ' + mixedHtml(aw, ar / g, ad / g) + ' m² and a width of ' + mixedHtml(w, n, d) + ' m. How long is the rectangle (in m)? (Give your answer as a simplified fraction like 7/4.)'), ratText(b, E), 'lowest', 'Length = area ÷ width. Write the mixed numbers as improper fractions. For ÷: keep, flip, change.', M((an / g) + '/' + (ad / g)) + ' ÷ ' + M(a + '/' + d) + ' = ' + M((an / g) + '/' + (ad / g)) + ' · ' + M(d + '/' + a) + ' = ' + M(ratText(b, E)) + ' m.', { solX: [(an / g) + '/' + (ad / g) + ' : ' + a + '/' + d] });
    }
    const mk = () => { const d = PL(l, [2, 3, 4, 5, 6, 7, 8, 9]); let n; do n = ri(1, d - 1); while (gcd(n, d) !== 1); return [LR(l, 1, 3), n, d]; }; const A = mk(), B = mk(); const mul = l !== 2 ? pick([true, false]) : pick([true, false]);
    const n1 = A[0] * A[2] + A[1], d1 = A[2], n2 = B[0] * B[2] + B[1], d2 = B[2]; const n = mul ? n1 * n2 : n1 * d2, D = mul ? d1 * d2 : d1 * n2;
    return ex(p('Calculate: ' + mixedHtml(A[0], A[1], A[2]) + ' ' + (mul ? '·' : '÷') + ' ' + mixedHtml(B[0], B[1], B[2]) + '. (Give your answer as a simplified fraction like 7/4.)'), ratText(n, D), 'lowest', 'Write the mixed numbers as improper fractions. For ÷: keep, flip, change. Then cancel.', 'Answer: ' + M(ratText(n, D)) + '.');
  },
  function numberAndFraction(l) {
    if (l >= 2) {   // spicy: a whole number and two fractions
      const v = V(), w = ri(1, 4), a = ri(2, 9), b = ri(1, 9), c = pick([2, 3, 4, 5]), t = Math.random() < .5, src = t ? w + '-' + a + '/' + v + '+' + b + '/' + v + '^2' : w + '+' + a + '/' + v + '-' + b + '/(' + c + v + ')';
      if (gcd(b, c) > 1 && !t) return numberAndFraction(l);
      return fracQ(p('Write as one fraction and simplify: ' + M(src) + '.'), src, 'Give all three parts the same denominator: ' + M(t ? v + '^2' : c + v) + '.');
    }
    const v = V(), a = LR(l, 2, 9), b = LR(l, 2, 7), w = pick([1, 2, 3]), e = pick([1, 2]); const src = pick([w + '-' + a + '/' + v + (e > 1 ? '^2' : ''), a + '/(' + b + v + ')-' + w]); return fracQ(p('Calculate and simplify: ' + M(src) + '. (Type for example <b>(x+3)/x</b>.)'), src, 'Write the whole number as a fraction with the same denominator, then add or subtract.');
  },
  function intDivFraction(l) {
    const v = V(), w = pick(['a', 'b', 'c', 'm', 'n', 'p'].filter(x => x !== v)); const a = LR(l, 2, 12), b = LR(l, 2, 7), c = LR(l, 2, 6); const src = pick([a + '÷(' + w + '/' + b + ')', (c + v) + '/' + b + '÷' + (c + 1) + v, '(' + c + v + '/' + b + ')*' + b + v]); return fracQ(p('Calculate: ' + M(src) + '. (Give your answer as a simplified fraction or expression.)'), src, 'Dividing by a fraction means multiplying by its reciprocal (keep, flip, change).');
  },
  function powerOfFraction(l) {
    const [v, w] = V2(); const a = LR(l, 1, 4), b = LR(l, 2, 4), e = pick([2, 3]); const pw1 = (c, x, n) => (c === 1 ? '' : c) + x + (n === 1 ? '' : '^' + n); if (gcd(a, b) !== 1) return powerOfFraction(l); const src = '(' + pw1(a, v, LR(l, 1, 3)) + '/(' + pw1(b, w, LR(l, 1, 2)) + '))^' + e; return fracQ(p('Simplify: ' + M(src) + '. (Type for example <b>x^4/(9y^2)</b>.)'), src, 'Raise the numerator and the denominator to the power separately.');
  }
);
function mixedHtml(w, a, b) { return '<span class="mx">' + w + '<span class="fr"><span class="nu">' + a + '</span><span class="de">' + b + '</span></span></span>'; }

/* ---------- sections and lessons ---------- */
const SECTIONS = [
  { id: '1.1', title: '1.1 Types of numbers', sub: 'Natural numbers, integers, prime factorisation, rational, irrational and real numbers' },
  { id: '1.2', title: '1.2 Roots', sub: 'Square roots, simplifying square roots, nth roots, approximating nth roots' },
  { id: '1.3', title: '1.3 Powers', sub: 'Powers, adding and subtracting powers, laws of exponents' },
  { id: '1.4', title: '1.4 Expanding brackets', sub: 'Two factors, three factors, special binomial products' },
  { id: '1.5', title: '1.5 Fractions with variables', sub: 'Simplifying, adding, subtracting, multiplying and dividing fractions with variables' }
];
const nm = (sec, names) => names.map(n => [sec, n]);
const ALL = sec => (G[sec] || []).map(fn => [sec, fn.name]), ALLX = sec => (XG[sec] || []).map(fn => [sec, fn.name]);
const L = (id, title, sub, gens, xg, extra) => Object.assign({ id, title, sub, gens, xg }, extra || {});
const LESSONS = [
  L('L1', 'Lesson 1 · 1.1 Types of numbers', 'Paragraph 1.1', nm('1.1', ['classify', 'trueFalseSets', 'irrationalPick', 'primeFact', 'productOfNumbers', 'nrDivisors', 'fracToDecimal']), nm('1.1', ['smallestSquare', 'rationalSqrt', 'countRational'])),
  L('L2', 'Lesson 2 · 1.2 A Calculations with roots', 'Paragraph 1.2', nm('1.2', ['calcRoots', 'simplifyRoot', 'multRoots', 'divideRoots', 'rootOfFraction', 'pythRoot']), nm('1.2', ['addSimplify'])),
  L('L3', 'Lesson 3 · 1.2 B Higher power roots', 'Paragraph 1.2', nm('1.2', ['nthRootCalc', 'nthUndefined', 'nthMix', 'nthRootFraction', 'nthRootDecimal', 'calcNth']), nm('1.2', ['nthRootPow'])),
  L('L4', 'Lesson 4 · 1.3 A Powers', 'Paragraph 1.3', nm('1.3', ['evalPower', 'writeAsPower', 'substitute', 'mulDiv', 'powerOfPower', 'productPower']), nm('1.3', ['longProduct'])),
  L('L5', 'Lesson 5 · 1.3 B Laws of exponents', 'Paragraph 1.3', nm('1.3', ['productPower', 'addLike', 'likeTermsPoly', 'divideTerms', 'divideToFraction', 'mulDiv']), nm('1.3', ['quotientPower', 'sumOfPowers'])),
  L('L6', 'Lesson 6 · 1.3 C Powers with signs and fractions', 'Paragraph 1.3', nm('1.3', ['signs', 'fracCoef', 'negativeSquare', 'powerOfPower']), nm('1.3', ['fracPowers'])),
  L('L7', 'Lesson 7 · 1.4 A Expanding brackets', 'Paragraph 1.4', nm('1.4', ['expandBasic', 'monoTimesBinom', 'minusBracket', 'binomMul', 'threeFactors']), nm('1.4', ['chainBrackets'])),
  L('L8', 'Lesson 8 · 1.4 B Special binomial products', 'Paragraph 1.4', nm('1.4', ['special', 'identifyForm', 'powerSpecial', 'reverseSpecial', 'binomMul']), nm('1.4', ['bigSpecial', 'twoLetters', 'differenceOfSquares2', 'findNumber'])),
  L('L9', 'Lesson 9 · 1.5 A Fractions with variables', 'Paragraph 1.5', nm('1.5', ['addLikeDen', 'addUnlike', 'numberAndFraction', 'numFracAdd', 'cancel']), nm('1.5', ['sumDiff'])),
  L('L10', 'Lesson 10 · 1.5 B Multiplying fractions with variables', 'Paragraph 1.5', nm('1.5', ['multFrac', 'numFracMulDiv', 'cancel', 'simplifyBinom', 'powerOfFraction']), nm('1.5', ['binomialDen'])),
  L('L11', 'Lesson 11 · 1.5 C Dividing fractions with variables', 'Paragraph 1.5', nm('1.5', ['divFrac', 'multFrac', 'intDivFraction', 'simplifyBinom']), nm('1.5', ['divByTerm', 'threeFracs'])),
  L('L12', 'Test preparation · whole chapter', 'Mixed', [].concat(...['1.1', '1.2', '1.3', '1.4', '1.5'].map(ALL)), [].concat(...['1.1', '1.2', '1.3', '1.4', '1.5'].map(ALLX)), { rev: true })
];
return { key: 'nx-3ht-ch1-v1', SECTIONS, LESSONS, G, XG, TEST: { skip: ['classify', 'trueFalseSets', 'productOfNumbers', 'nthUndefined', 'calcNth', 'negativeSquare', 'writeAsPower', 'mulDiv', 'expandBasic', 'identifyForm', 'addLikeDen'] }, defaultMode: 'lesson' };
}))(NX,{"cls": "3HT"}));
window.Ch3.GOALS=[["1.1", "I know what natural numbers, integers, rational numbers, irrational numbers and real numbers are", ["classify", "trueFalseSets", "irrationalPick", "rationalSqrt", "countRational"], "ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ."], ["1.1", "I can find the prime factorisation of a natural number and count its divisors", ["primeFact", "productOfNumbers", "nrDivisors", "smallestSquare"]], ["1.1", "I can write a fraction as a decimal number by converting the denominator to a power of 10", ["fracToDecimal"]], ["1.2", "I can add, subtract, multiply and divide square roots", ["calcRoots", "simplifyRoot", "multRoots", "divideRoots", "pythRoot", "addSimplify"], "Only like radical terms (the same number under the root) can be added."], ["1.2", "I can work with roots of fractions", ["rootOfFraction"]], ["1.2", "I know what nth roots are and I can calculate them", ["nthRootCalc", "nthUndefined", "nthMix", "nthRootFraction", "nthRootDecimal", "calcNth", "nthRootPow"], "Even roots of negative numbers do not exist."], ["1.3", "I know the laws of exponents. I can multiply and divide powers and calculate a power of a power", ["mulDiv", "powerOfPower", "productPower", "divideTerms", "divideToFraction", "longProduct", "quotientPower"], "Multiplying: add exponents. Dividing: subtract. Power of a power: multiply."], ["1.3", "I know when I can add and subtract powers. I can simplify expressions with powers of variables", ["signs", "fracCoef", "negativeSquare", "evalPower", "writeAsPower", "substitute", "fracPowers", "sumOfPowers", "addLike", "likeTermsPoly"], "Put brackets around a negative number when you substitute."], ["1.4", "I know the FOIL method. I can expand brackets, also with three factors", ["expandBasic", "monoTimesBinom", "minusBracket", "binomMul", "threeFactors", "chainBrackets"]], ["1.4", "I know the three special binomial products and I can use them", ["special", "identifyForm", "reverseSpecial", "powerSpecial", "bigSpecial", "twoLetters", "differenceOfSquares2", "findNumber"], "(a + b)² is not a² + b²: there is a middle term 2ab."], ["1.5", "I can simplify fractions with variables and add or subtract them", ["addLikeDen", "addUnlike", "cancel", "simplifyBinom", "numberAndFraction", "sumDiff", "binomialDen"], "Use a common denominator before you add."], ["1.5", "I can multiply and divide fractions with variables", ["multFrac", "divFrac", "numFracAdd", "numFracMulDiv", "intDivFraction", "powerOfFraction", "divByTerm", "threeFracs"], "Dividing by a fraction: keep, flip, change."]];

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};