(window.KWC=window.KWC||{})["3vt-chapter-1"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"calcNth": "1.3 ex. 61", "calcRoots": "1.3 ex. 50", "classify": "1.2 ex. 26, 35", "compareRoots": "1.3 ex. 62", "countKind": "1.2 ex. 36", "decimalToFraction": "1.2 ex. 28, 30", "decimalType": "1.2 ex. 33, 42", "difference": "1.0 ex. 4", "divideRoots": "1.3 ex. 51", "euclid": "1.5 ex. 99, 100", "euclidBig": "1.5 ex. 100", "evenSum": "1.0 ex. 6", "expressionRoots": "1.3 ex. 57", "fractionToDecimal": "1.2 ex. 29, 43", "gauss": "1.0 ex. 5", "hcfLcmPrimes": "1.5 ex. 96", "hcfTwo": "1.5 ex. 93", "howManyTerms": "1.0 ex. 3", "lcmHcfSum": "1.5 ex. 97", "lcmTwo": "1.5 ex. 95", "mixedAsInteger": "1.2 ex. 27", "mixedFrac": "1.3 ex. 55", "nrDivisors": "1.1 ex. 17, 21", "nthRootCalc": "1.3 ex. 56, 57", "nthTerm": "1.0 ex. 2, 3", "orderRoots": "1.3 ex. 62", "primeFact": "1.1 ex. 16, 18", "primeOrNot": "1.1 ex. 15", "productRule": "1.5 ex. 97", "pythRoot": "1.3 ex. 53", "quotientRoots": "1.3 ex. 51", "rationalise": "1.3 ex. 55", "rootEq": "1.3 ex. 64", "rootOfFractionSimp": "1.3 ex. 55", "runners": "1.5 ex. 98", "seatsRows": "1.0 ex. 6", "setElements": "1.1 ex. 7, 8, 9", "setStatement": "1.2 ex. 36, 38", "simplifyByPrimes": "1.1 ex. 19", "simplifyRoot": "1.3 ex. 54", "smallestCube": "1.1 ex. 21", "smallestSquare": "1.1 ex. 21", "sqrtFromPrimes": "1.1 ex. 18", "sqrtIrrational": "1.2 ex. 39", "sumBetween": "1.0 ex. 5", "sumRationalise": "1.3 ex. 55", "sumSeq": "1.0 ex. 5", "threeNumbers": "1.5 ex. 96", "tiles": "1.5 ex. 103", "trueFalse": "1.2 ex. 42", "undefinedRoot": "1.3 ex. 58, 60", "whatProduct": "1.1 ex. 18", "whichSet": "1.2 ex. 37"};
window.Ch3=NX.engine((/* 3VT Chapter 1: numbers (book: V3-TTO ch 1). */
(function (NX, P) {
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
const pfLines = a => a.map(n => n + ' = ' + primeFactors(n).join(' · ') + '<br>').join(''), hcfTxt = g => (isPrime(g) ? '' : primeFactors(g).join(' · ') + ' = ') + g;
const pf = n => { const c = {}; primeFactors(n).forEach(x => c[x] = (c[x] || 0) + 1); return Object.keys(c).map(Number).sort((a, b) => a - b).map(k => c[k] > 1 ? k + '^' + c[k] : String(k)).join('*'); };
const alg = (html, src, form, hint, extraSteps, extra) => { const ans = ALG.canon(src); return ex(html, ans, form, hint, M(src) + ' = ' + M(ans) + '.' + (extraSteps ? ' ' + extraSteps : ''), Object.assign({ negExp: false }, extra || {})); };
const sgn = (c, first) => c < 0 ? '-' : first ? '' : '+';
const coef = (c, v) => (Math.abs(c) === 1 && v ? '' : String(Math.abs(c))) + v;


const sym = { 3: '∛', 4: '⁴√', 5: '⁵√' };
/* ---------- 1.0 Sequences ---------- */
G['1.0'] = [
  function nthTerm(l) {
    if (l >= 2) {   // spicy: reversed: which term is it
      const a = ri(-9, 15), d = nz(-7, 9), n = ri(18, 60), v = a + (n - 1) * d, S = x => String(x).replace('-', '−'), N = x => x < 0 ? '(' + S(x) + ')' : String(x); if (Math.abs(d) < 2) return nthTerm(l);
      return nu(p('Arithmetic sequence: <b>' + [0, 1, 2, 3].map(i => S(a + i * d)).join(', ') + ', …</b> Which term number is <b>' + S(v) + '</b>?'), n, 'How many steps of ' + S(d) + ' is it from ' + S(a) + ' to ' + S(v) + '? The term number is one more than the number of steps.', 'd = ' + S(d) + '. (' + S(v) + ' − ' + N(a) + ') ÷ ' + N(d) + ' = ' + (n - 1) + ' steps, so it is term ' + n + '.', { needStep: true });
    }
    const a = ri(-5, 12), d = nz(-6, 9), n = ri(8, l === 0 ? 12 : 40); const seq = [0, 1, 2, 3].map(i => a + i * d);
    return nu(p('Arithmetic sequence: <b>' + seq.join(', ') + ', …</b> What is term number <b>' + n + '</b>?'), a + (n - 1) * d, 'Start value + (n − 1) × difference.', 'd = ' + d + '. Term ' + n + ' = ' + a + ' + ' + (n - 1) + ' × ' + (d < 0 ? '(' + d + ')' : d) + ' = ' + (a + (n - 1) * d) + '.');
  },
  function difference(l) {
    if (l >= 2) {   // spicy: then calculate another term
      const a = ri(-9, 20), d = nz(-6, 9), i = ri(2, 5), j = i + ri(3, 7), n = pick([20, 25, 30, 40, 50]), t = k => a + (k - 1) * d, N = x => (x < 0 ? '(−' + -x + ')' : String(x)), S = x => String(x).replace('-', '−'); if (d === 1) return difference(l);
      return nu(p('In an arithmetic sequence term ' + i + ' is <b>' + S(t(i)) + '</b> and term ' + j + ' is <b>' + S(t(j)) + '</b>. Calculate <b>term ' + n + '</b>.'), t(n), 'First calculate the difference between consecutive terms. How many steps is it from term ' + j + ' to term ' + n + '?', 'd = (' + S(t(j)) + ' − ' + N(t(i)) + ') ÷ ' + (j - i) + ' = ' + S(d) + '. Term ' + n + ' = ' + S(t(j)) + ' + ' + (n - j) + ' · ' + N(d) + ' = ' + S(t(n)) + '.', { needStep: true });
    }
    const a = LR(l, -5, 10), d = nz(-5, 8), i = LR(l, 2, 4), j = LR(l, i + 3, i + 8); return nu(p('In an arithmetic sequence term ' + i + ' is <b>' + (a + (i - 1) * d) + '</b> and term ' + j + ' is <b>' + (a + (j - 1) * d) + '</b>. What is the difference between consecutive terms?'), d, 'Difference = (change in value) ÷ (number of steps between the terms).', '(' + (a + (j - 1) * d) + ' − ' + (a + (i - 1) * d < 0 ? '(' + (a + (i - 1) * d) + ')' : a + (i - 1) * d) + ') ÷ ' + (j - i) + ' = ' + d + '.');
  },
  function gauss(l) {
    if (l >= 2) {   // spicy: multiples instead of 1, 2, 3
      const k = pick([2, 3, 4, 5, 6, 7]), n = pick([20, 30, 40, 50, 60, 100]);
      return nu(p('Calculate <b>' + k + ' + ' + 2 * k + ' + ' + 3 * k + ' + … + ' + k * n + '</b>.'), k * n * (n + 1) / 2, 'All numbers are multiples of ' + k + '. How many numbers are there? Take ' + k + ' outside the brackets, or make pairs.', 'There are ' + k * n + ' ÷ ' + k + ' = ' + n + ' numbers. ' + n + ' · (' + k + ' + ' + k * n + ') ÷ 2 = ' + k * n * (n + 1) / 2 + '.', { needStep: true });
    }
    const n = pick(l === 0 ? [10, 20, 50, 100] : [30, 40, 60, 80, 120, 200]); return nu(p('Calculate <b>1 + 2 + 3 + … + ' + n + '</b>.'), n * (n + 1) / 2, 'Pairs (1 + n), (2 + n − 1), … each give n + 1. There are n ÷ 2 pairs.', n + ' ÷ 2 × ' + (n + 1) + ' = ' + n * (n + 1) / 2 + '.');
  },
  function sumSeq(l) {
    if (l >= 2) {   // spicy: the number of terms is not given
      const a = ri(2, 12), d = ri(2, 7), n = ri(12, 30), last = a + (n - 1) * d; if (a === d) return sumSeq(l);
      return nu(p('Calculate the sum of the arithmetic sequence <b>' + a + ' + ' + (a + d) + ' + ' + (a + 2 * d) + ' + … + ' + last + '</b>.'), n * (a + last) / 2, 'First find out how many terms there are. Sum = number of terms × (first + last) ÷ 2.', 'Number of terms: (' + last + ' − ' + a + ') ÷ ' + d + ' + 1 = ' + n + '. Sum = ' + n + ' × (' + a + ' + ' + last + ') ÷ 2 = ' + n * (a + last) / 2 + '.', { needStep: true });
    }
    const a = LR(l, 1, 9), d = LR(l, 2, 6), n = pick([10, 12, 20, 15]); const last = a + (n - 1) * d; return nu(p('Calculate the sum of the first <b>' + n + '</b> terms of the arithmetic sequence that starts <b>' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', …</b>'), n * (a + last) / 2, 'Sum = number of terms × (first + last) ÷ 2. First find the last term.', 'Last term = ' + a + ' + ' + (n - 1) + ' × ' + d + ' = ' + last + '. Sum = ' + n + ' × (' + a + ' + ' + last + ') ÷ 2 = ' + n * (a + last) / 2 + '.');
  },
  function howManyTerms(l) {
    if (l >= 2) {   // spicy: how many terms stay under a limit
      const a = ri(2, 15), d = ri(3, 9), L = pick([100, 150, 200, 300, 500]), n = Math.floor((L - 1 - a) / d) + 1, last = a + (n - 1) * d;
      return nu(p('How many terms of the arithmetic sequence <b>' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', …</b> are <b>smaller than ' + L + '</b>?'), n, 'How many steps of ' + d + ' can you take from ' + a + ' and stay under ' + L + '?', '(' + L + ' − ' + a + ') ÷ ' + d + ' ≈ ' + Math.round((L - a) / d * 100) / 100 + ', so ' + (n - 1) + ' steps: ' + a + ' + ' + (n - 1) + ' · ' + d + ' = ' + last + ' is still smaller than ' + L + '. With the first term that is ' + n + ' terms.', { needStep: true });
    }
    const a = LR(l, 2, 9), d = LR(l, 2, 7), n = LR(l, 10, 30); const last = a + (n - 1) * d; return nu(p('How many terms does the arithmetic sequence <b>' + a + ', ' + (a + d) + ', ' + (a + 2 * d) + ', …, ' + last + '</b> have?'), n, 'Number of steps = (last − first) ÷ d. The number of terms is one more.', '(' + last + ' − ' + a + ') ÷ ' + d + ' = ' + (n - 1) + ' steps, so ' + n + ' terms.');
  }
];
XG['1.0'] = [
  function evenSum(l) { const n = ri(10, 40); return nu(p('Calculate the sum of all <b>even</b> numbers from 2 to ' + 2 * n + '.'), n * (n + 1), 'There are ' + n + ' terms. Sum = number × (first + last) ÷ 2.', n + ' × (2 + ' + 2 * n + ') ÷ 2 = ' + n * (n + 1) + '.'); },
  function sumBetween(l) { const a = ri(11, 40), b = a + ri(15, 40); let s = 0; for (let i = a; i <= b; i++) s += i; return nu(p('Calculate <b>' + a + ' + ' + (a + 1) + ' + … + ' + b + '</b>.'), s, 'Count the terms: ' + b + ' − ' + a + ' + 1. Then use number × (first + last) ÷ 2.', (b - a + 1) + ' terms: ' + (b - a + 1) + ' × (' + a + ' + ' + b + ') ÷ 2 = ' + s + '.'); },
  function seatsRows(l) { const a = ri(8, 14), d = ri(2, 3), n = ri(10, 20); const last = a + (n - 1) * d; return nu(p('A theatre has ' + n + ' rows. The first row has ' + a + ' seats and every next row has ' + d + ' seats more. How many seats are there in total?'), n * (a + last) / 2, 'This is an arithmetic sequence. Find the last row first.', 'Last row: ' + a + ' + ' + (n - 1) + ' × ' + d + ' = ' + last + '. Total = ' + n + ' × (' + a + ' + ' + last + ') ÷ 2 = ' + n * (a + last) / 2 + '.'); }
];

/* ---------- 1.1 Prime factorisation ---------- */
G['1.1'] = [
  function primeFact(l) {
    if (l >= 2) {   // spicy: of a product, without calculating it
      let a, b; do { a = pick([18, 20, 24, 28, 36, 40, 45, 48, 54]); b = pick([21, 25, 30, 33, 35, 42, 44, 50, 63, 66, 75]); } while (gcd(a, b) === 1); const n = a * b;
      return ex(p('Write <b>' + a + ' · ' + b + '</b> as a product of prime factors. You do not need to work out ' + a + ' · ' + b + ' first. (Type for example <b>2^3*5</b>.)'), pf(n), 'primes', 'Write ' + a + ' and ' + b + ' as products of primes. Then put all the prime factors together.', a + ' = ' + M(pf(a)) + ' and ' + b + ' = ' + M(pf(b)) + '. Together: ' + primeFactors(n).join(' · ') + ' = ' + M(pf(n)) + '.', { keys: ['^', '*', '(', ')'] });
    }
    const pool = l === 0 ? [48, 54, 64, 66, 75, 84] : l === 1 ? [96, 108, 132, 156, 198, 225, 252] : [360, 392, 432, 450, 588, 675, 756, 900];
    const n = pick(pool); return ex(p('Write <b>' + n + '</b> as a product of prime factors. (Type for example <b>2^3*5</b>.)'), pf(n), 'primes', 'Divide by 2, 3, 5, 7, … as often as possible.', n + ' = ' + M(pf(n)) + '.', { keys: ['^', '*', '(', ')'] });
  },
  function primeOrNot(l) {
    const cands = [51, 57, 87, 91, 111, 119, 121, 127, 131, 133, 143, 149, 151, 157, 161, 163]; const n = pick(cands); const pr = isPrime(n);
    return ch(p('Is <b>' + n + '</b> a prime number?'), pr ? 'Yes' : 'No', [pr ? 'No' : 'Yes'], 'Try dividing by 2, 3, 5, 7, 11. You only need to test primes up to √' + n + '.', pr ? n + ' has no divisor except 1 and itself: prime.' : n + ' = ' + primeFactors(n).join(' · ') + ': not prime.');
  },
  function nrDivisors(l) {
    if (l >= 2) {   // spicy: reversed: find the exponent
      const [q1, q2] = pick([[2, 3], [2, 5], [3, 5], [2, 7], [3, 7]]), e2 = ri(1, 3), e1 = pick([2, 3, 4, 5, 6].filter(x => x !== e2)), c = (e1 + 1) * (e2 + 1), sw = Math.random() < .5, T = (b, e) => b + (e === 1 ? '' : '<sup>' + e + '</sup>');
      return nu(p('The number ' + (sw ? T(q1, e2) + ' · ' + T(q2, '<i>n</i>') : T(q1, '<i>n</i>') + ' · ' + T(q2, e2)) + ' has exactly <b>' + c + '</b> divisors (including 1 and the number itself). Calculate <b><i>n</i></b>.'), e1, 'Add 1 to each exponent and multiply the results. That must give ' + c + '. Type it as an equation.', p((sw ? '(' + e2 + ' + 1)(<i>n</i> + 1)' : '(<i>n</i> + 1)(' + e2 + ' + 1)') + ' = ' + c) + p(e2 + 1 + '(<i>n</i> + 1) = ' + c) + p('<i>n</i> + 1 = ' + (e1 + 1)) + p('<i>n</i> = ' + e1), { noStep: true, eqStep: 'n' });
    }
    // spicy: bigger numbers, often three different primes
    const n = pick(l >= 2 ? [72, 90, 96, 100, 120, 144, 180, 210, 360] : [12, 18, 20, 24, 28, 30, 36, 45, 48, 50]); let c = 0; for (let i = 1; i <= n; i++) if (n % i === 0) c++; const cnt = {}; primeFactors(n).forEach(x => cnt[x] = (cnt[x] || 0) + 1);
    return nu(p('How many divisors (factors) does <b>' + n + '</b> have, including 1 and ' + n + '?'), c, 'Write ' + n + ' as a product of primes. Add 1 to each exponent and multiply.', n + ' = ' + pf(n).replace(/\*/g, ' · ') + ' → ' + Object.values(cnt).map(e => '(' + e + '+1)').join(' · ') + ' = ' + c + '.');
  },
  function whatProduct(l) {
    const n = pick([72, 90, 120, 150, 180, 210]); const right = pf(n).replace(/\*/g, ' · '); const wr = [pf(n + 6).replace(/\*/g, ' · '), pf(n - 6).replace(/\*/g, ' · '), pf(n * 2).replace(/\*/g, ' · ')];
    return ch(p('Which one is the prime factorisation of <b>' + n + '</b>?'), M(right.replace(/ · /g, '*')), wr.map(x => M(x.replace(/ · /g, '*'))), 'Multiply out each option and compare with ' + n + '.', n + ' = ' + right + '.');
  }
];
XG['1.1'] = [
  function smallestSquare(l) { const k = pick([12, 18, 20, 24, 28, 45, 50, 63, 72, 75, 90, 98, 150]); const [o, r] = sqrtSplit(k); return nu(p('What is the smallest whole number <b>n</b> so that <b>' + k + ' · n</b> is a perfect square?'), r, 'Prime factorise ' + k + '. Every prime must appear an even number of times.', k + ' = ' + primeFactors(k).join(' · ') + ', so n = ' + r + ' (' + k + ' · ' + r + ' = ' + k * r + ' = ' + Math.sqrt(k * r) + '²).'); },
  function smallestCube(l) { const k = pick([12, 18, 20, 24, 36, 45, 54, 100, 150]); const c = {}; primeFactors(k).forEach(x => c[x] = (c[x] || 0) + 1); let n = 1; Object.keys(c).forEach(q => { const e = c[q]; n *= Math.pow(+q, (3 - e % 3) % 3); }); return nu(p('What is the smallest whole number <b>n</b> so that <b>' + k + ' · n</b> is a perfect cube?'), n, 'Every prime must appear a multiple of 3 times.', k + ' = ' + pf(k).replace(/\*/g, ' · ') + '. Missing factors: n = ' + n + '.'); },
  function sqrtFromPrimes(l) { const n = pick([144, 196, 324, 400, 576, 784, 900, 1156]); return nu(p('Use the prime factorisation of <b>' + n + '</b> to calculate √' + n + '.'), Math.sqrt(n), 'Halve every exponent.', n + ' = ' + pf(n).replace(/\*/g, ' · ') + ', so √' + n + ' = ' + Math.sqrt(n) + '.'); }
];

/* ---------- 1.2 Rational and real numbers ---------- */
const NUMS = [
  { s: '7', k: 'nat' }, { s: '100', k: 'nat' }, { s: '√81', k: 'nat' }, { s: '∛27', k: 'nat' }, { s: '√64', k: 'nat' },
  { s: '-8', k: 'int' }, { s: '-9', k: 'int' }, { s: '-√16', k: 'int' }, { s: '∛-8', k: 'int' }, { s: '∛-125', k: 'int' }, { s: '-15', k: 'int' },
  { s: '3/4', k: 'rat' }, { s: '-2/7', k: 'rat' }, { s: '0.5', k: 'rat' }, { s: '-0.25', k: 'rat' }, { s: '√0.25', k: 'rat' }, { s: '3.6', k: 'rat' },
  { s: '√2', k: 'irr' }, { s: '√3', k: 'irr' }, { s: '√12', k: 'irr' }, { s: 'π', k: 'irr' }, { s: '-π', k: 'irr' }, { s: '∛2', k: 'irr' }, { s: '√30', k: 'irr' },
  { s: '√-4', k: 'nr' }, { s: '√-25', k: 'nr' }, { s: '⁴√-16', k: 'nr' }, { s: '√-1', k: 'nr' }
];
const KN = { nat: 'natural number', int: 'integer, not natural', rat: 'rational, not an integer', irr: 'irrational', nr: 'not a real number' };
G['1.2'] = [
  function classify(l) {
    const pool = l === 0 ? NUMS.filter(n => n.k !== 'nr' && !/√-|⁴/.test(n.s)) : NUMS; const n = pick(pool);
    return ch(p('Which description fits <b>' + M(n.s) + '</b> best?'), KN[n.k], Object.keys(KN).filter(k => k !== n.k && (l > 0 || k !== 'nr')).map(k => KN[k]).slice(0, 3), 'Calculate roots first. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. A square root of a negative number is not a real number.', M(n.s) + ' is: ' + KN[n.k] + '.');
  },
  function whichSet(l) {
    const n = pick(NUMS.filter(x => x.k !== 'nr')); const sets = [['ℕ', ['nat']], ['ℤ', ['nat', 'int']], ['ℚ', ['nat', 'int', 'rat']], ['ℝ', ['nat', 'int', 'rat', 'irr']]]; const s = pick(sets); const yes = s[1].includes(n.k);
    return ch(p('Is <b>' + M(n.s) + '</b> an element of <b>' + s[0] + '</b>?'), yes ? 'Yes' : 'No', [yes ? 'No' : 'Yes'], 'ℕ: 0, 1, 2, …; ℤ: also negatives; ℚ: all fractions; ℝ: also irrational numbers.', M(n.s) + ' is ' + KN[n.k] + ', so ' + (yes ? 'yes' : 'no') + '.');
  },
  function decimalType(l) {
    const items = [['0.4545… (the 45 repeats forever)', 'rational'], ['0.302002000… (more and more zeros)', 'irrational'], ['0.25', 'rational'], ['0.333…', 'rational'], ['0.1010010001…', 'irrational'], ['3.14159…  (π, no pattern)', 'irrational'], ['0.121212…', 'rational']]; const it = pick(items);
    return ch(p('Is the number <b>' + it[0] + '</b> rational or irrational?'), it[1], ['rational', 'irrational'].filter(x => x !== it[1]), 'A decimal that ends or repeats a block forever is rational. No repeating pattern: irrational.', it[1] + '.');
  },
  function trueFalse(l) {
    const S = [['The sum of two integers is always an integer.', true], ['The sum of two irrational numbers is always irrational.', false], ['Every integer is a rational number.', true], ['√-9 is a real number.', false], ['∛-8 is a real number.', true], ['Between two rational numbers there is always another rational number.', true], ['0 is a natural number.', true], ['A decimal that never ends is always irrational.', false]];
    const t = pick(S); return ch(p('True or false? <b>' + t[0] + '</b>'), t[1] ? 'True' : 'False', [t[1] ? 'False' : 'True'], 'Find an example to test the statement.', '“' + t[0].replace(/\.$/, '') + '” is ' + (t[1] ? 'true' : 'false') + '.');
  }
];
XG['1.2'] = [
  function countKind(l) { const set = shuffle(NUMS).slice(0, 7); const k = pick(['rat', 'irr', 'nr']); const c = set.filter(n => n.k === k).length; const nm2 = { rat: 'rational, not integer', irr: 'irrational', nr: 'not real' }[k]; return nu(p('How many of these numbers are <b>' + nm2 + '</b>? ' + set.map(n => M(n.s)).join(', ') + '.'), c, 'Classify each number first.', set.map(n => M(n.s) + ': ' + KN[n.k]).join('; ') + '.'); },
  function sqrtIrrational(l) { const a = pick([2, 3, 5, 7]), b = pick([2, 3, 5, 7].filter(x => x !== a)); const right = '√(' + (a * a) + '/' + (b * b) + ')'; return ch(p('Which number is <b>rational</b>?'), M(right), ['√' + a, '√' + (a * b), '√(' + a + '/' + b + ')'].map(x => M(x)), 'The root of a fraction is rational if the root of both the numerator and the denominator is a whole number.', M(right) + ' = ' + a + '/' + b + '.'); }
];

/* ---------- 1.3 Roots ---------- */
G['1.3'] = [
  function simplifyRoot(l) {
    if (l >= 2) {   // spicy: the root of a product
      let a, b, n, o, r; do { a = pick([6, 8, 10, 12, 14, 15, 18, 20, 21, 24, 27, 28, 30]); b = pick([10, 12, 15, 18, 20, 21, 24, 28, 30, 35, 40, 42, 45, 50]); n = a * b;[o, r] = sqrtSplit(n); } while (a >= b || r === 1 || o < 5);
      return ex(p('Simplify ' + M('√' + a + '*√' + b) + '. Do not multiply first: use prime factors.'), radStr(o, r), 'root', 'Write ' + a + ' and ' + b + ' as products of primes. Every pair of equal primes comes out of the root once.', '√' + a + ' · √' + b + ' = √(' + primeFactors(n).join(' · ') + ') = ' + M(radStr(o, r)) + '.');
    }
    const pool = l === 0 ? [[2, 2], [2, 3], [3, 2], [2, 5], [3, 3]] : l === 1 ? [[4, 3], [3, 5], [5, 2], [6, 2], [4, 5], [7, 2]] : [[10, 3], [6, 5], [12, 2], [15, 2], [9, 5], [11, 3]];
    const [o, r] = pick(pool); const n = o * o * r; return ex(p('Simplify ' + M('√' + n) + '.'), radStr(o, r), 'root', 'Take the largest square factor out of the root.', M('√' + n) + ' = ' + M(radStr(o, r)) + '.');
  },
  function rationalise(l) {
    if (l >= 2) {   // spicy: then combine it with another root
      const r = pick([2, 3, 5, 6, 7]), k = ri(2, 6), m = ri(2, 5), mn = Math.random() < .5, res = mn ? k - m : k + m; if (res === 0 || res === -1) return rationalise(l);
      return ex(p('Write ' + M(k * r + '/√' + r + (mn ? '-' : '+') + '√' + m * m * r) + ' without a root in the denominator, and as simple as possible.'), radStr(res, r), 'root', 'Multiply the top and the bottom of the fraction by √' + r + '. Simplify √' + m * m * r + ' too. Then you have like radicals.', M(k * r + '/√' + r) + ' = ' + M(k * r + '√' + r + '/' + r) + ' = ' + M(radStr(k, r)) + ' and ' + M('√' + m * m * r) + ' = ' + M(radStr(m, r)) + '. So ' + M(radStr(k, r)) + (mn ? ' − ' : ' + ') + M(radStr(m, r)) + ' = ' + M(radStr(res, r)) + '.');
    }
    const c = ri(1, 9), b = pick([2, 3, 5, 6, 7, 10]); const d = l === 0 ? 1 : ri(2, 5); if (gcd(c, d) > 1 && d > 1) return G['1.3'][1](l);
    const num = c, den = d > 1 ? '(' + d + '√' + b + ')' : '√' + b; const ans = d > 1 ? (c > 1 ? c : '') + '√' + b + '/' + d * b : c + '√' + b + '/' + b; const g = gcd(c, d * b); const cc = c / g, dd = d > 1 ? d * b / g : b / g;
    const out = (d > 1 ? (c === 1 ? '' : c) + '√' + b + '/' + (d * b) : c + '√' + b + '/' + b);
    return ex(p('Write <b>' + M(c + '/' + den) + '</b> without a root in the denominator, and simplify.'), ALL_R(c, d, b), 'root', 'Multiply the top and the bottom by √' + b + ' and simplify the fraction.', M(c + '/' + den) + ' = ' + M(ALL_R(c, d, b)) + '.');
  },
  function quotientRoots(l) {
    if (l >= 2) {   // spicy: a sum in the numerator
      const r = pick([2, 3, 5]), s = pick([2, 3, 5, 7].filter(x => x !== r)), a = ri(2, 4), b = ri(2, 6), A = a * a * r * s, B = b * b * r, ans = b + '+' + radStr(a, s);
      return ex(p('Simplify ' + M('(√' + A + '+√' + B + ')/√' + r) + '.'), ans, 'root', 'Divide both roots in the numerator by √' + r + '. Then simplify.', M('√' + A + '/√' + r) + ' = ' + M('√' + a * a * s) + ' = ' + M(radStr(a, s)) + ' and ' + M('√' + B + '/√' + r) + ' = ' + M('√' + b * b) + ' = ' + b + '. Together: ' + M(ans) + '.');
    }
    const r = pick([2, 3, 5, 7, 11]), a = LR(l, 2, 4), b = LR(l, 1, 3); const ca = pick([2, 3, 5]) * a, cb = pick([2, 5]) * b; const num = ca * a, den = cb;
    const n1 = pick([2, 3, 5, 6]) * a * 0 + 0; const k = pick([2, 3]); const t = k * k * r; const A = LR(l, 2, 6) * 5, B = LR(l, 1, 3) * 5;
    return ex(p('Simplify ' + M(A * 3 + '√' + t + '/(' + B + '√' + r + ')') + '.'), (A * 3 * k % B === 0) ? String(A * 3 * k / B) : (function () { const g = gcd(A * 3 * k, B); return (A * 3 * k / g) + '/' + (B / g); })(), 'root', 'Simplify √' + t + ' first: it equals ' + k + '√' + r + '. Then cancel the roots and the numbers.', M(A * 3 + '√' + t + '/(' + B + '√' + r + ')') + ' = ' + (A * 3 * k) + '/' + B + '.');
  },
  function calcRoots(l) {
    if (l >= 2) {   // spicy: simplify the roots first
      const [r1, r2] = shuffle([2, 3, 5, 6, 7]); let a, b, c; do { a = ri(2, 6); b = ri(2, 5); c = ri(1, 6); } while (a === c); const src = '√' + a * a * r1 + '+√' + b * b * r2 + '-' + (c === 1 ? '' : c) + '√' + r1, ans = b + '√' + r2 + (a - c < 0 ? '-' : '+') + radStr(Math.abs(a - c), r1);
      return ex(p('Simplify ' + M(src) + '.'), ans, 'root', 'Simplify √' + a * a * r1 + ' and √' + b * b * r2 + ' first. Then add the like radicals.', M('√' + a * a * r1) + ' = ' + M(radStr(a, r1)) + ' and ' + M('√' + b * b * r2) + ' = ' + M(radStr(b, r2)) + '. So ' + M(src) + ' = ' + M(ans) + '.');
    }
    const r1 = pick([2, 3, 5, 6, 7]), r2 = pick([2, 3, 5, 6, 7].filter(x => x !== r1)); const a = LR(l, 3, 7), b = LR(l, 2, 5), c = LR(l, 1, a - 2); const src = a + '√' + r1 + '+' + b + '√' + r2 + '-' + c + '√' + r1; const ans = radStr(a - c, r1) + '+' + radStr(b, r2);
    return ex(p('Simplify ' + M(src) + '.'), ans, 'root', 'Add the like radicals, just like like terms.', M(src) + ' = ' + M(ans) + '.');
  },
  function nthRootCalc(l) {
    const k = pick(l === 0 ? [[3, 8, 2], [3, 27, 3], [3, 64, 4], [3, 125, 5], [4, 16, 2]] : [[3, -8, -2], [3, -64, -4], [4, 81, 3], [5, 32, 2], [5, -32, -2], [3, -216, -6], [4, 625, 5], [5, 243, 3], [3, -1000, -10], [6, 64, 2]]);
    const sy = k[0] === 6 ? '⁶√' : sym[k[0]]; return nu(p('Calculate ' + M(sy + k[1]) + '.'), k[2], 'Which number to the power ' + k[0] + ' gives ' + k[1] + '?', M(sy + k[1]) + ' = ' + k[2] + '.');
  },
  function undefinedRoot(l) {
    const right = pick(['⁴√-16', '√-9', '⁶√-64', '√-25']); const wr = ['∛-8', '⁵√-32', '∛-125', '⁴√16', '-⁴√16']; return ch(p('Which expression is <b>not a real number</b>?'), M(right), shuffle(wr).slice(0, 3).map(x => M(x)), 'Even roots of negative numbers do not exist. Odd roots do.', M(right) + ' is an even root of a negative number.');
  },
  function expressionRoots(l) {
    if (l >= 2) {   // spicy: a power and a product of roots
      const [A, a] = pick([[-8, -2], [-27, -3], [-64, -4], [27, 3], [-125, -5]]), [B, b] = pick([[8, 2], [64, 4], [-1, -1], [-8, -2], [125, 5]].filter(x => x[0] !== A)), k = ri(2, 6), v = a * a - k * b, S = x => String(x).replace('-', '−'), N = x => x < 0 ? '(' + S(x) + ')' : String(x);
      return nu(p('Calculate (' + M('∛' + A) + ')² − ' + k + ' · ' + M('∛' + B) + ' without a calculator.'), v, 'Calculate the roots first. Then the square, then the product, and subtract at the end.', M('∛' + A) + ' = ' + S(a) + ' and ' + M('∛' + B) + ' = ' + S(b) + '. ' + N(a) + '² − ' + k + ' · ' + N(b) + ' = ' + a * a + ' − ' + N(k * b) + ' = ' + S(v) + '.', { needStep: true });
    }
    const a = PL(l, [[3, 27, 3], [3, -8, -2], [3, -27, -3], [3, -125, -5], [3, 216, 6], [3, -343, -7]]); const m = LR(l, 2, 7), k = LR(l, 2, 6); const op = pick(['-', '+']); const v = op === '-' ? m - k * a[2] : m + k * a[2];
    return nu(p('Calculate ' + M(m + op + k + '·∛' + a[1]) + '.'), v, 'Calculate the root first. Then multiply, then add or subtract.', '∛' + a[1] + ' = ' + a[2] + '. ' + m + (op === '-' ? ' − ' : ' + ') + k + ' · ' + (a[2] < 0 ? '(' + a[2] + ')' : a[2]) + ' = ' + v + '.');
  },
  function compareRoots(l) {
    const t = pick([[2, 7, 3, 3, 3], [3, 5, 2, 2, 5]]); const pairs = [['∛200', '3∛7', Math.cbrt(200), 3 * Math.cbrt(7)], ['√50', '7', Math.sqrt(50), 7], ['∛30', '3', Math.cbrt(30), 3], ['2√5', '3√2', 2 * Math.sqrt(5), 3 * Math.sqrt(2)], ['√40', '6', Math.sqrt(40), 6], ['4√3', '7', 4 * Math.sqrt(3), 7], ['3√5', '2√11', 3 * Math.sqrt(5), 2 * Math.sqrt(11)]];
    let q = pick(pairs);
    if (l >= 2) {   // spicy: new numbers every time, a√b against c√d
      let a, b, c, d, v1, v2; do { a = ri(2, 7); c = ri(2, 7); b = pick([2, 3, 5, 6, 7, 10, 11]); d = pick([2, 3, 5, 6, 7, 10, 11]); v1 = a * a * b; v2 = c * c * d; } while (b === d || v1 === v2 || Math.abs(v1 - v2) > 25);
      q = [a + '√' + b, c + '√' + d, Math.sqrt(v1), Math.sqrt(v2)];
    }
    const right = q[2] < q[3] ? M(q[0]) + ' is smaller' : q[2] > q[3] ? M(q[0]) + ' is bigger' : 'equal';
    return ch(p('Compare ' + M(q[0]) + ' and ' + M(q[1]) + ' without a calculator.'), right, [M(q[0]) + ' is smaller', M(q[0]) + ' is bigger'].filter(x => x !== right), 'Write both as one root, e.g. 3√5 = √45, or compare the powers.', M(q[0]) + (q[2] < q[3] ? ' < ' : ' > ') + M(q[1]) + '.');
  }
];
function ALL_R(c, d, b) { const n = c, den = d * b; const g = gcd(n, den); const nn = n / g, dd = den / g; return (nn === 1 ? '' : nn) + '√' + b + '/' + dd; }
XG['1.3'] = [
  function mixedFrac(l) {
    const a = ri(2, 6), b = pick([2, 3, 5]), c = pick([2, 3, 5].filter(x => x !== b)); const src = a + '/√' + (b * c); const ans = ALL_R(a, 1, b * c); return ex(p('Write ' + M(src) + ' without a root in the denominator.'), ans, 'root', 'Multiply the top and the bottom by √' + (b * c) + '.', M(src) + ' = ' + M(ans) + '.');
  },
  function sumRationalise(l) {
    const b = pick([2, 3, 5]); const a = ri(1, 4), c = ri(1, 4); const src = a + '/√' + b + '+' + c + '√' + b; const num = a + c * b; const ans = (num === 1 ? '' : num) + '√' + b + '/' + b; const g = gcd(num, b); const out = (num / g === 1 ? '' : num / g) + '√' + b + '/' + (b / g); return ex(p('Simplify ' + M(src) + '.'), (b / g === 1 ? (num / g === 1 ? '' : num / g) + '√' + b : out), 'root', 'Rationalise the first term: ' + a + '/√' + b + ' = ' + a + '√' + b + '/' + b + '. Then add.', M(src) + ' = ' + M(out) + '.');
  },
  function rootEq(l) { const k = pick([3, 4, 5]), n = ri(2, 4); const v = Math.pow(n, k); return nu(p('Solve ' + M('x^' + k + '=' + v) + ' for x > 0.'), n, 'Take the ' + k + (k === 3 ? 'rd' : 'th') + ' root of both sides.', 'x = ' + sym[k] + v + ' = ' + n + '.'); }
];

/* ---------- 1.5 LCM and HCF ---------- */
const hcf = (a, b) => gcd(a, b);
G['1.5'] = [
  function hcfTwo(l) {
    if (l >= 2) {   // spicy: with remainders
      let g, a, b, r, s; do { g = pick([12, 14, 15, 16, 18, 20, 21, 24]); a = ri(3, 9); b = ri(4, 12); r = ri(1, 9); s = ri(1, 9); } while (gcd(a, b) > 1 || a === b || r === s); const A = g * a + r, B = g * b + s;
      return nu(p('You divide <b>' + A + '</b> by a number and the remainder is <b>' + r + '</b>. You divide <b>' + B + '</b> by the same number and the remainder is <b>' + s + '</b>. Calculate the <b>largest</b> number for which this is true.'), g, 'Without the remainders, both numbers can be divided by it: use ' + A + ' − ' + r + ' and ' + B + ' − ' + s + '.', A + ' − ' + r + ' = ' + g * a + ' and ' + B + ' − ' + s + ' = ' + g * b + '.<br>' + pfLines([g * a, g * b]) + 'HCF = ' + hcfTxt(g), { needStep: true });
    }
    const g = pick(l === 0 ? [4, 5, 6] : [7, 8, 9, 12, 15]), a = ri(2, 9), b = ri(2, 9); if (gcd(a, b) > 1) return G['1.5'][0](l);
    return nu(p('Calculate the <b>HCF</b> of <b>' + g * a + '</b> and <b>' + g * b + '</b>.'), g, 'Prime factorise both numbers and multiply the primes they share (with the smallest exponent).', pfLines([g * a, g * b]) + 'Shared: HCF = ' + hcfTxt(g));
  },
  function lcmTwo(l) {
    if (l >= 2) {   // spicy: a common multiple above a limit
      let a, b, m; do { a = ri(12, 40); b = ri(14, 48); m = lcm(a, b); } while (a % b === 0 || b % a === 0 || m > 320 || m < 60 || gcd(a, b) < 2); const L = pick([500, 700, 1000, 1500, 2000]), k = Math.floor(L / m) + 1;
      return nu(p('Calculate the <b>smallest</b> number <b>above ' + L + '</b> that is a multiple of both <b>' + a + '</b> and <b>' + b + '</b>.'), k * m, 'All common multiples are multiples of the LCM. So calculate the LCM first.', pfLines([a, b]) + 'LCM = ' + primeFactors(m).join(' · ') + ' = ' + m + '<br>' + (k - 1) + ' · ' + m + ' = ' + (k - 1) * m + ' is not above ' + L + '.<br>' + k + ' · ' + m + ' = ' + k * m, { needStep: true });
    }
    const g = LR(l, 2, 9), a = LR(l, 2, 8), b = LR(l, 2, 8); if (gcd(a, b) > 1) return G['1.5'][1](l);
    return nu(p('Calculate the <b>LCM</b> of <b>' + g * a + '</b> and <b>' + g * b + '</b>.'), g * a * b, 'LCM = all prime factors, with the biggest exponent. Or: product ÷ HCF.', pfLines([g * a, g * b]) + 'LCM = ' + primeFactors(g * a * b).join(' · ') + ' = ' + g * a * b);
  },
  function euclid(l) {
    const g = pick([3, 7, 11, 13, 17]), a = LR(l, 4, 12), b = LR(l, 2, a - 1); if (gcd(a, b) > 1) return G['1.5'][2](l); let x = g * a, y = g * b; const steps = [];
    while (y) { steps.push(x + ' = ' + Math.floor(x / y) + ' · ' + y + ' + ' + (x % y)); [x, y] = [y, x % y]; }
    return nu(p('Use the <b>Euclidean algorithm</b> to find the HCF of <b>' + g * a + '</b> and <b>' + g * b + '</b>.'), g, 'Divide the bigger number by the smaller one. Then divide the smaller by the remainder, and repeat. The last non-zero remainder is the HCF.', steps.join('; ') + '. HCF = ' + g + '.');
  },
  function productRule(l) {
    if (l >= 2) {   // spicy: reversed: one of the numbers is missing
      let g, x, y; do { g = pick([4, 6, 8, 9, 10, 12, 14, 15]); x = ri(2, 9); y = ri(2, 9); } while (gcd(x, y) > 1); const a = g * x, b = g * y, L2 = g * x * y;
      return nu(p('Two numbers have HCF ' + g + ' and LCM ' + L2 + '. One of the numbers is <b>' + a + '</b>. Calculate the other number.'), b, 'HCF × LCM = product of the two numbers.', g + ' × ' + L2 + ' = ' + g * L2 + '. ' + g * L2 + ' ÷ ' + a + ' = ' + b + '.', { needStep: true });
    }
    const a = PL(l, [12, 18, 20, 24, 30, 36, 42, 45, 72, 90, 126]), b = PL(l, [8, 14, 15, 16, 21, 28, 35, 40, 50, 84, 108, 150]); const g = gcd(a, b); return nu(p('HCF(' + a + ', ' + b + ') = ' + g + '. Use this to calculate LCM(' + a + ', ' + b + ').'), a * b / g, 'HCF × LCM = product of the two numbers.', a + ' × ' + b + ' ÷ ' + g + ' = ' + a * b / g + '.');
  },
  function runners(l) {
    if (l >= 2) {   // spicy: how many laps
      let a, b; do { a = pick([36, 40, 42, 45, 48, 54, 60, 63, 72]); b = pick([50, 56, 60, 64, 70, 72, 75, 80, 84, 90, 96]); } while (a >= b || gcd(a, b) < 3 || b % a === 0); const m = lcm(a, b);
      return nu(p('Two runners start together. Runner A needs <b>' + a + '</b> s for a lap, runner B <b>' + b + '</b> s. When they are together at the start again for the first time, how many <b>laps</b> has runner A run?'), m / a, 'First calculate after how many seconds that is: the LCM of the lap times.', a + ' = ' + M(pf(a)) + ' and ' + b + ' = ' + M(pf(b)) + ', so LCM(' + a + ', ' + b + ') = ' + m + ' s. Runner A: ' + m + ' ÷ ' + a + ' = ' + m / a + ' laps.', { needStep: true });
    }
    const a = PL(l, [30, 36, 40, 45, 48, 54, 60, 72, 90]), b = PL(l, [35, 42, 50, 56, 63, 72, 84, 96, 105, 132].filter(x => x !== a)); const L2 = a * b / gcd(a, b); return nu(p('Two runners start together. Runner A needs <b>' + a + '</b> s for a lap, runner B <b>' + b + '</b> s. After how many seconds are they together at the start again for the first time?'), L2, 'This is the LCM of the two lap times.', 'LCM(' + a + ', ' + b + ') = ' + L2 + ' s.');
  },
  function tiles(l) {
    if (l >= 2) {   // spicy: how many tiles
      let g, x, y; do { g = pick([12, 14, 15, 16, 18, 20, 21, 24, 30]); x = ri(3, 12); y = ri(3, 12); } while (x <= y || gcd(x, y) > 1); const a = g * x, b = g * y;
      return nu(p('A rectangle of <b>' + a + ' cm</b> by <b>' + b + ' cm</b> must be covered with identical square tiles, without cutting. The tiles are as big as possible. <b>How many</b> tiles do you need?'), x * y, 'The side of a tile must divide both lengths: it is the HCF. How many tiles fit in the length and in the width?', a + ' = ' + M(pf(a)) + ' and ' + b + ' = ' + M(pf(b)) + ', so HCF(' + a + ', ' + b + ') = ' + g + ' cm. ' + a + ' ÷ ' + g + ' = ' + x + ' and ' + b + ' ÷ ' + g + ' = ' + y + '. So ' + x + ' · ' + y + ' = ' + x * y + ' tiles.', { needStep: true });
    }
    const a = PL(l, [60, 84, 120, 135, 144, 168, 180, 210, 252, 330]), b = PL(l, [48, 60, 90, 105, 126, 150, 168, 198, 231, 270].filter(x => x !== a)); const g = gcd(a, b); return nu(p('A rectangle of <b>' + a + ' cm</b> by <b>' + b + ' cm</b> must be covered with identical square tiles, without cutting. What is the <b>biggest</b> possible side of a tile (in cm)?'), g, 'The side must divide both lengths: it is the HCF.', 'HCF(' + a + ', ' + b + ') = ' + g + ' cm.');
  }
];
XG['1.5'] = [
  function euclidBig(l) { const g = pick([13, 17, 19, 23, 29, 31]), a = ri(12, 40), b = ri(5, a - 1); if (gcd(a, b) > 1) return XG['1.5'][0](l); let x = g * a, y = g * b, n = 0; while (y) { [x, y] = [y, x % y]; n++; } return nu(p('Use the Euclidean algorithm for the HCF of <b>' + g * a + '</b> and <b>' + g * b + '</b>.'), g, 'Repeat "divide and take the remainder" until the remainder is 0.', 'HCF = ' + g + ' (found in ' + n + ' divisions).'); },
  function threeNumbers(l) { const g = pick([6, 12, 14, 15, 18, 21]); const m = [ri(2, 9), ri(2, 9), ri(2, 9)]; if (gcd(gcd(m[0], m[1]), m[2]) > 1 || new Set(m).size < 3) return XG['1.5'][1](l); return nu(p('Calculate the HCF of <b>' + m.map(x => g * x).join(', ') + '</b>.'), g, 'First take out the common factor of all three.', pfLines(m.map(x => g * x)) + 'Shared: HCF = ' + hcfTxt(g)); },
  function lcmHcfSum(l) { const a = pick([12, 18, 24, 30, 36, 48]), b = pick([20, 27, 28, 32, 42, 45, 50]); const g = gcd(a, b), L2 = a * b / g; return nu(p('Calculate LCM(' + a + ', ' + b + ') + HCF(' + a + ', ' + b + ').'), L2 + g, 'Find both separately, then add.', 'LCM = ' + L2 + ', HCF = ' + g + ', sum = ' + (L2 + g) + '.'); }
];

/* ---------- additions after the assignment-by-assignment check ---------- */
G['1.1'].push(
  function setElements(l) {
    const m = pick([4, 6, 7, 8, 9, 12]); const top = m * ri(8, 14); const els = []; for (let x = m; x <= top; x += m) els.push(x); const n = pick([0, 1, 2]);
    if (n === 0) return nu(p('Set <b>B</b> consists of all multiples of ' + m + ' from ' + m + ' up to and including ' + top + '. How many elements does <b>B</b> have?'), els.length, 'Count: ' + m + ', ' + 2 * m + ', 3·' + m + ', … up to ' + top + '.', 'The elements are ' + m + '·1 up to ' + m + '·' + els.length + ', so ' + els.length + ' elements.');
    const cand = n === 1 ? pick([els[ri(0, els.length - 1)], els[ri(0, els.length - 1)] + ri(1, m - 1), top + m]) : pick([-m, 0, top + m, els[2] + 1]); const yes = els.includes(cand);
    return ch(p('Set <b>B</b> = {' + els.slice(0, 3).join(', ') + ', …, ' + top + '} (all multiples of ' + m + ' up to ' + top + '). Which statement is true?'), M(cand + (yes ? ' ∈ B' : ' ∉ B')), [M(cand + (yes ? ' ∉ B' : ' ∈ B'))], '∈ means "is an element of", ∉ means "is not an element of". Check whether ' + cand + ' is a multiple of ' + m + ' and in the range.', cand + (yes ? ' is' : ' is not') + ' in the set.');
  },
  function simplifyByPrimes(l) {
    if (l >= 2) {   // spicy: add two fractions with big denominators
      let A, B, a, b, m, n; do { const g = pick([6, 12, 14, 15, 18, 20]), x = pick([2, 3, 5, 7]), y = pick([2, 3, 5, 7].filter(z => z !== x)); A = g * x; B = g * y; a = pick([1, 5, 7, 11]); b = pick([1, 5, 7, 11]); m = lcm(A, B); n = a * m / A + b * m / B; } while (gcd(a, A) > 1 || gcd(b, B) > 1 || m > 700 || m === A || m === B);
      return ex(p('Calculate ' + M(a + '/' + A + '+' + b + '/' + B) + '. Use prime factorisations to find the lowest common denominator, and simplify your answer.'), ratText(n, m), 'lowest', 'The lowest common denominator is the LCM of ' + A + ' and ' + B + '.', A + ' = ' + M(pf(A)) + ' and ' + B + ' = ' + M(pf(B)) + ', so the LCM is ' + M(pf(m)) + ' = ' + m + '. ' + M(a * m / A + '/' + m) + ' + ' + M(b * m / B + '/' + m) + ' = ' + M(n + '/' + m) + (gcd(n, m) > 1 ? ' = ' + M(ratText(n, m)) : '') + '.');
    }
    const P3 = [2, 3, 5, 7, 11]; const a = pick(P3), b = pick(P3.filter(x => x !== a)); const num = a * a * b * pick([3, 5]) * (l ? LR(l, 2, 5) : 1), den = a * a * a * b * b * pick([2, 3, 5]); const g = gcd(num, den); if (g === 1) return G['1.1'].find(x => x.name === 'simplifyByPrimes')(l);
    return ex(p('Write the prime factorisations of <b>' + num + '</b> and <b>' + den + '</b> and use them to simplify the fraction ' + M(num + '/' + den) + '. (Type for example <b>7/80</b>.)'), ratText(num, den), 'lowest', 'Write numerator and denominator as products of primes, then cancel the common prime factors.', num + ' = ' + M(pf(num)) + ' and ' + den + ' = ' + M(pf(den)) + '. Cancel: ' + M(ratText(num, den)) + '.');
  }
);
G['1.2'].push(
  function decimalToFraction(l) {
    if (l >= 2) {   // spicy: a decimal and a fraction together
      const [s, n, d] = pick([['0.45', 9, 20], ['0.35', 7, 20], ['0.375', 3, 8], ['0.625', 5, 8], ['1.25', 5, 4], ['0.15', 3, 20], ['2.4', 12, 5], ['0.36', 9, 25], ['0.875', 7, 8]]), [a, b] = pick([[1, 3], [2, 3], [1, 6], [5, 6], [2, 9], [1, 7], [3, 7]]), mul = Math.random() < .4, N = mul ? n * a : n * b + a * d, D = d * b;
      return ex(p('Calculate ' + s + (mul ? ' · ' : ' + ') + M(a + '/' + b) + '. Give your answer as a fraction in lowest terms. (Type for example <b>7/4</b>.)'), ratText(N, D), 'lowest', 'Write ' + s + ' as a fraction in lowest terms first. A rounded decimal is not exact.', s + ' = ' + M(n + '/' + d) + '. ' + M(n + '/' + d) + (mul ? ' · ' : ' + ') + M(a + '/' + b) + ' = ' + (mul ? '' : M(n * b + '/' + D) + ' + ' + M(a * d + '/' + D) + ' = ') + M(N + '/' + D) + (gcd(N, D) > 1 ? ' = ' + M(ratText(N, D)) : '') + '.', { needStep: true });
    }
    const pool = l === 0 ? ['0.5', '0.25', '1.5', '0.75', '0.2'] : ['5.9', '1.12', '0.105', '0.375', '2.45', '6.0082'.slice(0, 5)]; const s = pick(pool); const dec = s.split('.')[1].length; const n = Math.round(Number(s) * Math.pow(10, dec)), d = Math.pow(10, dec);
    return ex(p('Write <b>' + s + '</b> as a fraction in lowest terms. (Type for example <b>7/4</b>.)'), ratText(n, d), 'lowest', 'Write the decimal over 10, 100 or 1000 and simplify.', s + ' = ' + M(n + '/' + d) + ' = ' + M(ratText(n, d)) + '.');
  },
  function fractionToDecimal(l) {
    const pool = l === 0 ? [[3, 5], [17, 20], [1, 8], [7, 4], [9, 25]] : [[69, 250], [1554, 5000], [41, 12], [5, 22], [10, 37], [4, 15], [7, 6]];
    const [n, d] = pick(pool); const rep = [3, 6, 7, 9, 11, 12, 15, 22, 37].some(x => d % x === 0 && x !== 1) && ((d / gcd(n, d)) % 2 !== 0 || (d / gcd(n, d)) % 5 !== 0) && (function () { let q = d / gcd(n, d); while (q % 2 === 0) q /= 2; while (q % 5 === 0) q /= 5; return q > 1; })();
    if (!rep) return nu(p('Write <b>' + M(n + '/' + d) + '</b> as a decimal.'), n / d, 'Divide the numerator by the denominator (long division), or scale the denominator to 10, 100, 1000.', M(n + '/' + d) + ' = ' + String(n / d) + '.');
    const dec = (n / d).toFixed(8); const right = (function () { const digits = []; let r = n % d, ip = Math.floor(n / d); const seen = {}; let i = 0; while (r !== 0 && seen[r] === undefined) { seen[r] = i++; r *= 10; digits.push(Math.floor(r / d)); r = r % d; } const st = seen[r]; const pre = digits.slice(0, st).join(''), per = digits.slice(st).join(''); return ip + '.' + pre + '<span style="text-decoration:overline">' + per + '</span>'; })();
    const wrongs = [(Math.round(n / d * 100) / 100).toString(), (Math.round(n / d * 1000) / 1000).toString() + '0', (Math.round(n / d * 10000) / 10000).toString() + '…'];
    return ch(p('Write <b>' + M(n + '/' + d) + '</b> as a decimal (the bar shows the repeating part).'), right, wrongs.map(w => w.replace(/…$/, '')), 'Use long division until the remainders repeat. The digits that repeat get a bar.', M(n + '/' + d) + ' = ' + right + '.');
  },
  function setStatement(l) {
    const S = [['−2', 'ℕ', false], ['0', 'ℕ', true], ['−7', 'ℚ', true], ['0.333…', 'ℚ', true], ['√2', 'ℝ', true], ['√2', 'ℚ', false], ['∛−81', 'ℕ', false], ['π', 'ℚ', false], ['1 2/9', 'ℝ', true], ['(−√3)⁴', 'ℤ', true], ['0.16…', 'ℚ', true], ['0.78', 'ℤ', false], ['√−9', 'ℝ', false], ['−8', 'ℕ', false]];
    const S2 = [['√(16/9)', 'ℚ', true], ['−√25', 'ℤ', true], ['√12 · √3', 'ℕ', true], ['√8 : √2', 'ℕ', true], ['0.1010010001…', 'ℚ', false], ['∛−27', 'ℤ', true], ['√2 · √8', 'ℚ', true], ['√3 + √3', 'ℚ', false], ['√(9/2)', 'ℚ', false], ['(√5)²', 'ℕ', true]];   // spicy: calculate first
    const s = pick(l >= 2 ? S2 : S); const sym = s[2] ? '∈' : '∉';
    return ch(p('Which statement is true?'), s[0] + ' ' + sym + ' ' + s[1], [s[0] + ' ' + (s[2] ? '∉' : '∈') + ' ' + s[1]], 'ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Check which sets the number belongs to.', s[0] + (s[2] ? ' is' : ' is not') + ' an element of ' + s[1] + '.');
  },
  function mixedAsInteger(l) {
    const w1 = LR(l, 1, 5), w2 = LR(l, 1, 5), d = PL(l, [3, 4, 5, 8, 9, 12]); const a = ri(1, d - 1), c = ri(1, d - 1); const op = pick(['+', '-']); const v = (w1 + a / d) + (op === '+' ? 1 : -1) * (w2 + c / d); const isInt = Math.abs(v - Math.round(v)) < 1e-9;
    const mx = (w, a) => '<span class="mx">' + w + '<span class="fr"><span class="nu">' + a + '</span><span class="de">' + d + '</span></span></span>';
    return ch(p('Calculate ' + mx(w1, a) + ' ' + (op === '+' ? '+' : '−') + ' ' + mx(w2, c) + '. Is the result an element of ℤ?'), isInt ? 'Yes, it is an integer' : 'No, it is not an integer', [isInt ? 'No, it is not an integer' : 'Yes, it is an integer'], 'Change to improper fractions, use the common denominator ' + d + ', and see if the fraction simplifies to a whole number.', 'The result is ' + M(ratText(Math.round((w1 * d + a + (op === '+' ? 1 : -1) * (w2 * d + c))), d)) + ', ' + (isInt ? 'a whole number' : 'not a whole number') + '.');
  }
);
G['1.3'].push(
  function divideRoots(l) {
    const r = pick([2, 3, 5, 7]), k = pick([2, 3]), a = ri(2, 5), b = ri(1, 3); const inner = r * k * k; const A2 = a * k, B2 = b; const g = gcd(A2, B2);
    if (l === 0) return ex(p('Simplify ' + M('√' + (r * k * k * 3) + '/√3').replace(/·/g, '') + '.'), radStr(k, r), 'root', 'Combine into one root: √a ÷ √b = √(a ÷ b).', M('√' + (r * k * k * 3) + '/√3') + ' = ' + M('√' + (r * k * k)) + ' = ' + M(radStr(k, r)) + '.');
    const ansR = (B2 / g === 1) ? radStr(A2 / g, r) : radStr(A2 / g, r) + '/' + (B2 / g);
    return ex(p('Simplify ' + M(a + '√' + (inner * r) + '/(' + b + '√' + r + ')') + '.'), ansR, 'root', 'Divide the roots: √' + (inner * r) + ' ÷ √' + r + ' = √' + inner + '. Then cancel the numbers.', M(a + '√' + (inner * r) + '/(' + b + '√' + r + ')') + ' = ' + M(a + '√' + inner + '/' + b) + ' = ' + M(ansR) + '.');
  },
  function pythRoot(l) {
    if (l >= 2) {   // spicy: the hypotenuse is given
      let a, c, d; do { a = pick([5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 17, 19]); c = ri(4, 10); d = c * c - a; } while (d < 8 || sqrtSplit(d)[0] === 1 || sqrtSplit(d)[1] === 1); const [o, r] = sqrtSplit(d);
      return ex(p('A right-angled triangle has a leg of ' + M('√' + a) + ' cm and a <b>hypotenuse</b> of ' + c + ' cm. How long is the other leg? (Give your answer as a simplified root.)'), radStr(o, r), 'root', 'Pythagoras: (√' + a + ')² + b² = ' + c + '². Remember (√' + a + ')² = ' + a + '.', a + ' + b² = ' + c * c + ', so b² = ' + c * c + ' − ' + a + ' = ' + d + ' and b = ' + M('√' + d) + ' = ' + M(radStr(o, r)) + '.');
    }
    const a = PL(l, [2, 3, 5, 7, 10, 11, 13, 14]), b = PL(l, [2, 3, 4, 5, 6, 7, 8, 9]); const h2 = a + b * b; const [o, r] = sqrtSplit(h2);
    return ex(p('A right-angled triangle has legs ' + M('√' + a) + ' cm and ' + b + ' cm. How long is the hypotenuse? (Simplified root.)'), radStr(o, r), 'root', 'Pythagoras: c² = (√' + a + ')² + ' + b + '². Remember (√' + a + ')² = ' + a + '.', 'c² = ' + a + ' + ' + (b * b) + ' = ' + h2 + ', so c = ' + M('√' + h2) + ' = ' + M(radStr(o, r)) + '.');
  },
  function rootOfFractionSimp(l) {
    if (l >= 2) {   // spicy: then add a like radical
      const r = pick([2, 3, 5, 6, 7]), n = pick([1, 1, 2, 3, 4].filter(x => gcd(x, r) === 1)), m = ri(1, 3), t = n + m * r, src = '√(' + n * n + '/' + r + ')+' + (m === 1 ? '' : m) + '√' + r;
      return ex(p('Write ' + M(src) + ' as one fraction, without a root in the denominator.'), t + '√' + r + '/' + r, 'root', 'First write √(' + n * n + '/' + r + ') as ' + n + '/√' + r + ' and remove the root from the denominator. Then give both parts the denominator ' + r + '.', M('√(' + n * n + '/' + r + ')') + ' = ' + M(n + '/√' + r) + ' = ' + M(radStr(n, r) + '/' + r) + ' and ' + M(radStr(m, r)) + ' = ' + M(radStr(m * r, r) + '/' + r) + '. Together: ' + M(t + '√' + r + '/' + r) + '.');
    }
    const t = pick(l === 0 ? [[1, 2], [1, 3], [1, 5]] : [[2, 5], [4, 7], [3, 8], [5, 8], [9, 32], [7, 18]]); const [a, b] = t; const num = Math.sqrt(a), den = b; const [o1, r1] = sqrtSplit(a), [o2, r2] = sqrtSplit(b);
    // sqrt(a/b) = sqrt(a*b)/b
    const ab = a * b; const [o, r] = sqrtSplit(ab); const g = gcd(o, b); const nn = o / g, dd = b / g; const ans = (r === 1 ? String(nn) : (nn === 1 ? '' : nn) + '√' + r) + (dd === 1 ? '' : '/' + dd);
    return ex(p('Write ' + M('√(' + a + '/' + b + ')') + ' without a root in the denominator and as simple as possible.'), ans, 'root', 'Write √(a/b) = √a / √b. Multiply top and bottom by the root in the denominator, then simplify.', M('√(' + a + '/' + b + ')') + ' = ' + M('√' + ab + '/' + b) + ' = ' + M(ans) + '.');
  },
  function calcNth(l) {
    if (l >= 2) {   // spicy: from the volume of a cube to the area of its faces
      const V = pick([50, 80, 100, 150, 200, 300, 400, 500, 600, 750, 900]), s = Math.cbrt(V), A = 6 * s * s;
      return nu(p('A cube has a volume of <b>' + V + ' cm³</b>. Calculate the total area of its 6 faces (in cm²). Round your answer to a whole number. Do not round before the end.'), Math.round(A), 'First calculate the edge: it is the cube root of the volume. A cube has 6 square faces.', 'Edge = ∛' + V + ' ≈ ' + (Math.round(s * 1000) / 1000) + ' cm. Area = 6 · (∛' + V + ')² ≈ ' + Math.round(A) + ' cm².', { tol: .51 + s * .06, needStep: true });
    }
    const k = pick([[3, 100], [3, 50], [3, 7], [4, 20], [4, 2], [5, 100], [3, -98], [3, -35], [4, 75]]); const s = sym[k[0]]; const v = Math.round(Math.sign(k[1]) * Math.pow(Math.abs(k[1]), 1 / k[0]) * 1000) / 1000;
    return nu(p('Use your calculator: ' + M(s + k[1]) + ' = ? (Round your answer to the nearest thousandth.)'), v, 'Use the nth-root key (ˣ√) or the power 1/n.', M(s + k[1]) + ' ≈ ' + String(v) + '.');
  },
  function orderRoots(l) {
    let set = pick([[['∛-20', Math.cbrt(-20)], ['∛-100', Math.cbrt(-100)], ['⁴√40', Math.pow(40, .25)], ['∛30', Math.cbrt(30)], ['⁴√1200', Math.pow(1200, .25)], ['√64', 8]], [['∛15', Math.cbrt(15)], ['√10', Math.sqrt(10)], ['⁴√50', Math.pow(50, .25)], ['∛-9', Math.cbrt(-9)]]]);
    if (l >= 2) {   // spicy: new roots every time (square, cube and fourth roots), at least 0.25 apart
      const mk = () => { const k = pick([2, 3, 3, 4]), v = Math.round(Math.pow(1.6 + Math.random() * 2.6, k)), r = Math.pow(v, 1 / k); return Math.abs(r - Math.round(r)) < 1e-9 ? null : [(k === 2 ? '√' : k === 3 ? '∛' : '⁴√') + v, r]; };
      let tries = 0; do { set = [mk(), mk(), mk(), mk()]; tries++; } while (tries < 200 && (set.some(x => !x) || set.some((x, i) => set.some((y, j) => i < j && Math.abs(x[1] - y[1]) < .25))));
    }
    const sorted = set.slice().sort((a, b) => a[1] - b[1]); const small = sorted[0], big = sorted[sorted.length - 1]; const askBig = pick([true, false]);
    const right = askBig ? big : small; return ch(p('Which of these numbers is the <b>' + (askBig ? 'largest' : 'smallest') + '</b>? ' + set.map(x => M(x[0])).join(', ')), M(right[0]), shuffle(set.filter(x => x !== right)).slice(0, 3).map(x => M(x[0])), 'Estimate each root between two whole numbers (e.g. 3³ = 27 < 30 < 4³ = 64). Negative roots are smaller than positive ones.', 'Smallest to largest: ' + sorted.map(x => M(x[0])).join(' < ') + '.');
  }
);
G['1.5'].push(function hcfLcmPrimes(l) {
  if (l >= 2) {   // spicy: an unknown exponent
    const [q1, q2, q3] = shuffle([2, 3, 5, 7]).slice(0, 3), a1 = ri(1, 3), a2 = ri(1, 2), b1 = ri(1, 3), b2 = ri(1, 2); if (a1 === b1 && a2 === b2) return hcfLcmPrimes(l);
    const A = Math.pow(q1, a1) * Math.pow(q2, a2), B = Math.pow(q1, b1) * Math.pow(q2, b2) * q3, g = gcd(A, B), m = lcm(A, B); if (m > 6000 || A % B === 0 || B % A === 0) return hcfLcmPrimes(l);
    return nu(p('<i>a</i> = ' + M(pf(A)) + ' and <i>b</i> = ' + M(pf(B)) + '. How many times as big as the HCF is the LCM of <i>a</i> and <i>b</i>?'), m / g, 'LCM: every prime factor, with its highest exponent. HCF: only the common prime factors, with their lowest exponent.', 'LCM = ' + M(pf(m)) + ' = ' + m + ' and HCF = ' + M(pf(g)) + ' = ' + g + '. ' + m + ' ÷ ' + g + ' = ' + m / g + '.', { needStep: true });
  }
  const P3 = [2, 3, 5, 7, 11, 13]; const mk = () => { let n = 1; const used = {}; for (let i = 0, n0 = LR(l, 2, 4); i < n0; i++) { const q = pick(P3); used[q] = (used[q] || 0) + 1; n *= q; } return [n, used]; }; let a, b; do { a = mk()[0]; b = mk()[0]; } while (a === b || a > 3000 || b > 3000 || gcd(a, b) === 1);
  const lcmQ = pick([true, false]); const ans = lcmQ ? lcm(a, b) : gcd(a, b);
  return nu(p('Calculate the <b>' + (lcmQ ? 'LCM' : 'HCF') + '</b> of <b>' + a + '</b> and <b>' + b + '</b> with their prime factorisations.'), ans, (lcmQ ? 'LCM: every prime factor, with its highest exponent.' : 'HCF: only the common prime factors, with their lowest exponent.'), a + ' = ' + M(pf(a)) + ', ' + b + ' = ' + M(pf(b)) + '. ' + (lcmQ ? 'LCM' : 'HCF') + ' = ' + ans + '.');
});

const SECTIONS = [
  { id: '1.0', title: '1.0 Academy: Sequences', sub: 'Arithmetic sequences, terms, the sum of a sequence (Gauss)' },
  { id: '1.1', title: '1.1 Integers', sub: 'Sets, prime numbers, prime factorisation, the fundamental theorem of arithmetic' },
  { id: '1.2', title: '1.2 Rational, irrational and real numbers', sub: 'ℚ, terminating and repeating decimals, irrational numbers, ℝ' },
  { id: '1.3', title: '1.3 Roots', sub: 'Square roots, like radical terms, nth roots, approximating nth roots' },
  { id: '1.5', title: '1.5 Highest common factor and lowest common multiple', sub: 'HCF, LCM, prime factorisation, the Euclidean algorithm' }
];
const ALL = sec => (G[sec] || []).map(fn => [sec, fn.name]), ALLX = sec => (XG[sec] || []).map(fn => [sec, fn.name]);
const nm = (sec, names) => names.map(n => [sec, n]);
const L = (id, title, sub, gens, xg, extra) => Object.assign({ id, title, sub, gens, xg }, extra || {});
const LESSONS = [
  L('L1', 'Lesson 1 · 1.0 Arithmetic sequences', 'Paragraph 1.0', nm('1.0', ['nthTerm', 'difference', 'gauss', 'sumSeq', 'howManyTerms']), ALLX('1.0')),
  L('L2', 'Lesson 2 · 1.1 Integers', 'Paragraph 1.1', ALL('1.1'), ALLX('1.1')),
  L('L3', 'Lesson 3 · 1.2 A Rational numbers and decimals', 'Paragraph 1.2', nm('1.2', ['classify', 'decimalType', 'decimalToFraction', 'fractionToDecimal', 'mixedAsInteger', 'trueFalse']), nm('1.2', ['sqrtIrrational'])),
  L('L4', 'Lesson 4 · 1.2 B Real numbers', 'Paragraph 1.2', nm('1.2', ['classify', 'whichSet', 'setStatement', 'trueFalse', 'decimalType']), ALLX('1.2')),
  L('L5', 'Lesson 5 · 1.3 A Square roots', 'Paragraph 1.3', nm('1.3', ['simplifyRoot', 'calcRoots', 'divideRoots', 'pythRoot', 'rootOfFractionSimp', 'rationalise', 'quotientRoots']), nm('1.3', ['mixedFrac', 'sumRationalise'])),
  L('L6', 'Lesson 6 · 1.3 B nth roots', 'Paragraph 1.3', nm('1.3', ['nthRootCalc', 'undefinedRoot', 'calcNth', 'expressionRoots']), nm('1.3', ['rootEq'])),
  L('L7', 'Lesson 7 · 1.3 C Roots practice', 'Paragraph 1.3', nm('1.3', ['nthRootCalc', 'undefinedRoot', 'compareRoots', 'orderRoots', 'expressionRoots', 'rationalise']), nm('1.3', ['sumRationalise', 'rootEq'])),
  L('L8', 'Lesson 8 · 1.5 A Highest common factor and lowest common multiple', 'Paragraph 1.5', nm('1.5', ['hcfTwo', 'lcmTwo', 'hcfLcmPrimes', 'productRule', 'runners', 'tiles']), nm('1.5', ['threeNumbers', 'lcmHcfSum'])),
  L('L9', 'Lesson 9 · 1.5 B Euclidean algorithm', 'Paragraph 1.5', nm('1.5', ['euclid', 'hcfTwo', 'productRule']), nm('1.5', ['euclidBig', 'lcmHcfSum'])),
  L('L10', 'Test preparation · whole chapter', 'Mixed', [].concat(...['1.0', '1.1', '1.2', '1.3', '1.5'].map(ALL)), [].concat(...['1.0', '1.1', '1.2', '1.3', '1.5'].map(ALLX)), { rev: true })
];
return { key: 'nx-3vt-ch1-v1', SECTIONS, LESSONS, G, XG, TEST: { skip: ['primeOrNot', 'whichSet', 'trueFalse', 'classify', 'calcNth', 'undefinedRoot', 'whatProduct'] }, defaultMode: 'lesson' };
}))(NX,{"cls": "3VT"}));
window.Ch3.GOALS=[["1.0", "I can work with arithmetic sequences and their sums", ["nthTerm", "difference", "gauss", "sumSeq", "howManyTerms", "evenSum", "sumBetween", "seatsRows"]], ["1.1", "I can write numbers as products of primes and use set notation", ["primeFact", "primeOrNot", "nrDivisors", "whatProduct", "setElements", "simplifyByPrimes", "smallestSquare", "smallestCube", "sqrtFromPrimes"]], ["1.2", "I can classify numbers (ℕ, ℤ, ℚ, ℝ) and convert decimals and fractions", ["classify", "whichSet", "decimalType", "trueFalse", "decimalToFraction", "fractionToDecimal", "setStatement", "mixedAsInteger", "countKind", "sqrtIrrational"], "Repeating decimals are rational."], ["1.3", "I can simplify, add and multiply square roots", ["simplifyRoot", "calcRoots", "quotientRoots", "divideRoots", "pythRoot", "mixedFrac"], "Take the largest square factor out of the root."], ["1.3", "I can remove a root from a denominator", ["rationalise", "rootOfFractionSimp", "sumRationalise"]], ["1.3", "I can calculate, compare and order nth roots", ["nthRootCalc", "undefinedRoot", "expressionRoots", "compareRoots", "calcNth", "orderRoots", "rootEq"]], ["1.5", "I can find the HCF and LCM, also with the Euclidean algorithm", ["hcfTwo", "lcmTwo", "euclid", "productRule", "hcfLcmPrimes", "euclidBig", "threeNumbers", "lcmHcfSum"]], ["1.5", "I can solve problems with HCF and LCM", ["runners", "tiles"]]];

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};