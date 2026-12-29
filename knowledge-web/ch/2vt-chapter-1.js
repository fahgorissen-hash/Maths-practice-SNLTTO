(window.KWC=window.KWC||{})["2vt-chapter-1"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"addSci": "1.5 ex. 108", "bigOrSmall": "1.5 ex. 108", "bigRoot": "1.4 ex. 82", "chainPower": "1.2 ex. 43, 44", "commonFactorCount": "1.1 ex. 23", "compareNeg": "1.2 ex. 29, 32", "compareSci": "1.5 ex. 107", "distance": "1.5 ex. 108", "estimateRoot": "1.3 ex. 59", "evalPower": "1.2 ex. 27, 28, 30", "factorOrNot": "1.1 ex. 13", "fracPower": "1.2 ex. 30g, 30h", "fromSci": "1.5 ex. 106", "hcfContext": "1.1 ex. 17", "hcfLcmProduct": "1.1 ex. 22, 26", "hcfThree": "1.1 ex. 17", "hcfTwo": "1.1 ex. 14, 15", "lcmContext": "1.1 ex. 10", "lcmThree": "1.1 ex. 10", "lcmTwo": "1.1 ex. 7, 8, 9", "likeFractions": "1.1 ex. 11, 12", "likeRadicals": "1.4 ex. 70, 71, 72", "missingExp": "1.2 ex. 36, 40", "mixedRoot": "1.4 ex. 81", "mulSci": "1.5 ex. 108", "multDiv": "1.4 ex. 75, 76", "niceRoot": "1.3 ex. 50, 51, 52", "oneBase": "1.2 ex. 37, 41", "perfectNumber": "1.1 ex. 21", "powTen": "1.2 ex. 33b, 33d", "primeFact": "1.1 ex. 25, 26", "primeOrNot": "1.1 ex. 19, 20", "rationalise": "1.4 ex. 85, 86", "rationaliseSimplify": "1.4 ex. 84, 86", "rectArea": "1.4 ex. 78", "rootBetween": "1.3 ex. 60, 61, 62", "rootCompare": "1.3 ex. 61", "rootEq": "1.3 ex. 51", "rootFactor": "1.4 ex. 79", "rootNeg": "1.3 ex. 53", "rootOrder": "1.3 ex. 55, 56, 57", "rootSq": "1.3 ex. 52e, 53", "rootSumSq": "1.3 ex. 57a", "sameBase": "1.2 ex. 45", "signPower": "1.2 ex. 31", "simplifyRoot": "1.4 ex. 79, 80, 81", "simplifySum": "1.4 ex. 82", "solveBase": "1.2 ex. 33", "squareRoot": "1.4 ex. 77", "sumPowers": "1.5 ex. 94, 95, 96, 97", "tenPower": "1.2 ex. 33b", "threeRoots": "1.4 ex. 75, 76", "timesBigger": "1.5 ex. 108", "toSci": "1.5 ex. 103, 104, 105", "varPower": "1.2 ex. 35, 39", "words": "1.5 ex. 98, 99, 107"};
window.Ch3=NX.engine((/* 2VT / 2HT Chapter 1: multiples, powers, square roots, decimal system (book: 2TTOA ch 1). Params: P.cls */
(function (NX, P) {
const { ri, pick, shuffle, nz, f, gcd, lcm, isPrime, primeFactors, sqrtSplit, squarefree, M, fr, fmtNum, ratText } = NX;
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const PL = (l, arr) => { const n = arr.length; if (l === undefined || l === 'mix') return pick(arr); l = Math.min(l, 2); const k = Math.max(2, Math.ceil(n * .6)); return pick(l === 0 ? arr.slice(0, k) : l === 1 ? arr.slice(Math.floor((n - k) / 2), Math.floor((n - k) / 2) + k + 1) : arr.slice(n - k)); };
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps }, extra || {}); };
const ex = (html, ans, form, hint, steps, extra) => Object.assign({ type: 'expr', html, ans, form, hint, steps }, extra || {});
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const p = x => '<p>' + x + '</p>';
const grp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const fracQ = (html, n, d, hint, steps) => nu(html, n / d, hint, steps, { ansText: M(ratText(n, d)), });
const G = {}, XG = {};
const pf = n => { const c = {}; primeFactors(n).forEach(x => c[x] = (c[x] || 0) + 1); return Object.keys(c).map(k => +k).sort((a, b) => a - b).map(k => c[k] > 1 ? k + '^' + c[k] : String(k)).join('*'); };

/* ---------- 1.1 Multiples, factors, LCM, HCF ---------- */
G['1.1'] = [
  function factorOrNot(l) {
    if (l >= 2) {   // spicy: two conditions at the same time
      let a, b, fa, right, wr; do { a = pick([36, 48, 60, 72, 84, 90, 96, 120]); b = pick([28, 40, 42, 54, 56, 63, 64, 70, 75, 80]); fa = [...Array(a)].map((_, i) => i + 1).filter(d => d > 2 && d < a && a % d === 0); right = fa.filter(d => b % d); wr = fa.filter(d => b % d === 0); } while (right.length < 1 || wr.length < 2);
      const R = pick(right), w = shuffle(wr).slice(0, 2), non = pick([5, 7, 8, 9, 11, 14, 16, 18, 25].filter(d => a % d)); w.push(non);
      return ch(p('Which number is a factor of <b>' + a + '</b>, but <b>not</b> of <b>' + b + '</b>?'), String(R), w.map(String), 'Try each number: divide ' + a + ' by it, and then divide ' + b + ' by it.', a + ' ÷ ' + R + ' = ' + a / R + ', no remainder. ' + b + ' ÷ ' + R + ' = ' + Math.floor(b / R) + ' remainder ' + b % R + '. So ' + R + ' is a factor of ' + a + ' and not of ' + b + '. (' + w.slice(0, 2).join(' and ') + ' are factors of both numbers, and ' + non + ' is not a factor of ' + a + '.)');
    }
    const d = ri(3, l === 0 ? 7 : 12), k = ri(2, l === 0 ? 9 : 25), yes = Math.random() < .5; let n = d * k; if (!yes) n += ri(1, d - 1);
    return ch(p('Is <b>' + d + '</b> a factor of <b>' + n + '</b>?'), yes ? 'Yes' : 'No', [yes ? 'No' : 'Yes'], 'Divide ' + n + ' by ' + d + '. A factor divides the number exactly, with no remainder.', n + ' ÷ ' + d + (yes ? ' = ' + k + ', no remainder: yes.' : ' = ' + Math.floor(n / d) + ' remainder ' + (n % d) + ': no.'));
  },
  function primeOrNot(l) {
    const hi = l === 0 ? 30 : l === 1 ? 60 : 100; const pr = []; for (let i = 2; i <= hi; i++) if (isPrime(i)) pr.push(i); const right = pick(pr.filter(x => x > 10));
    const comp = []; for (let i = 9; i <= hi; i++) if (!isPrime(i) && i % 2 && i % 5) comp.push(i); const wr = shuffle(comp).slice(0, 3);
    return ch(p('Which of these numbers is a <b>prime number</b>?'), String(right), wr.map(String), 'A prime number has exactly two factors: 1 and itself. Try dividing by 2, 3, 5, 7.', wr.map(w => w + ' = ' + primeFactors(w).join(' · ')).join('; ') + '. Only ' + right + ' has no other factors.');
  },
  function lcmTwo(l) {
    if (l >= 2) {   // spicy: a common multiple above a limit
      let a, b, m; do { a = ri(4, 15); b = ri(6, 20); m = lcm(a, b); } while (a === b || a % b === 0 || b % a === 0 || m > 72 || m < 12); const lim = pick([100, 150, 200, 250, 500]), k = Math.floor(lim / m) + 1;
      return nu(p('What is the smallest number <b>above ' + lim + '</b> that is a multiple of both <b>' + a + '</b> and <b>' + b + '</b>?'), k * m, 'All the common multiples of ' + a + ' and ' + b + ' are multiples of the LCM. So find the LCM first.', 'LCM(' + a + ', ' + b + ') = ' + m + '. ' + (k - 1) + ' · ' + m + ' = ' + (k - 1) * m + ' is not above ' + lim + '. ' + k + ' · ' + m + ' = ' + k * m + '.', { needStep: true });
    }
    let a, b; do { a = ri(l === 0 ? 3 : 6, l === 0 ? 10 : l === 1 ? 18 : 36); b = ri(l === 0 ? 3 : 6, l === 0 ? 12 : l === 1 ? 24 : 40); } while (a === b || a % b === 0 || b % a === 0);
    const m = lcm(a, b);
    return nu(p('Determine the <b>lowest common multiple</b> LCM(' + a + ', ' + b + ').'), m, 'List the multiples of the bigger number until you find one that the other number also divides.', 'LCM(' + a + ', ' + b + ') = ' + m + '. (' + a + ' · ' + (m / a) + ' = ' + m + ' and ' + b + ' · ' + (m / b) + ' = ' + m + ')');
  },
  function hcfTwo(l) {
    if (l >= 2) {   // spicy: the numbers are given as prime factorisations
      let e, g, ok; do { e = [2, 3, 5, 7].map(() => [ri(0, 3), ri(0, 3)]); e[2] = e[2].map(v => Math.min(v, 2)); e[3] = e[3].map(v => Math.min(v, 1)); g = [2, 3, 5, 7].reduce((v, q, i) => v * Math.pow(q, Math.min(...e[i])), 1); ok = [0, 1].map(j => e.filter(x => x[j]).length); } while (g < 6 || g > 120 || ok[0] < 3 || ok[1] < 2 || isPrime(g));
      const W = j => [2, 3, 5, 7].map((q, i) => e[i][j] ? q + (e[i][j] > 1 ? '^' + e[i][j] : '') : '').filter(Boolean).join('*'), V = j => [2, 3, 5, 7].reduce((v, q, i) => v * Math.pow(q, e[i][j]), 1), com = [2, 3, 5, 7].flatMap((q, i) => Array(Math.min(...e[i])).fill(q));
      if (V(0) === g || V(1) === g) return hcfTwo(l);
      return nu(p('<i>a</i> = ' + M(W(0)) + ' and <i>b</i> = ' + M(W(1)) + '. Determine the <b>highest common factor</b> HCF(<i>a</i>, <i>b</i>). Do not calculate <i>a</i> and <i>b</i> first.'), g, 'Which prime factors do both numbers have, and how many times? Multiply those.', 'In both numbers: ' + com.join(' · ') + ' = ' + g + ', so the HCF is ' + g + '.', { needStep: true });
    }
    let a, b, g; do { g = ri(2, l === 0 ? 6 : 12); a = g * ri(2, l === 0 ? 6 : 9); b = g * ri(2, l === 0 ? 6 : 9); } while (a === b || gcd(a, b) < 2);
    const h = gcd(a, b);
    return nu(p('Determine the <b>highest common factor</b> HCF(' + a + ', ' + b + ').'), h, 'List the factors of both numbers, or use the prime factorisations. Take the biggest factor they share.', a + ' = ' + primeFactors(a).join(' · ') + ' and ' + b + ' = ' + primeFactors(b).join(' · ') + '. HCF(' + a + ', ' + b + ') = ' + h + '.');
  },
  function lcmContext(l) {
    if (l >= 2) {   // spicy: how many times in a day
      let a, b, m, h, T; do { a = pick([6, 8, 9, 10, 12, 14, 15, 18, 20]); b = pick([8, 10, 12, 15, 16, 18, 20, 24, 25]); m = lcm(a, b); h = ri(3, 10); T = 60 * h; } while (a === b || a % b === 0 || b % a === 0 || m > 90 || T % m === 0 || T / m < 3);
      const n = Math.floor(T / m), st = ri(7, 10), who = pick([['Bus A', 'Bus B', 'leave the station'], ['Alarm A', 'Alarm B', 'ring']]);
      return nu(p(who[0] + ' ' + (who[2] === 'ring' ? 'rings' : 'leaves the station') + ' every <b>' + a + '</b> minutes and ' + who[1] + ' every <b>' + b + '</b> minutes. At ' + st + ':00 they ' + who[2] + ' at the same time. How many times <b>after</b> ' + st + ':00 do they ' + who[2] + ' at the same time <b>before ' + (st + h) + ':00</b>?'), n, 'First find after how many minutes it happens again: the LCM. Then see how often that fits in ' + h + ' hours.', 'LCM(' + a + ', ' + b + ') = ' + m + ', so every ' + m + ' minutes. ' + h + ' · 60 = ' + T + ' minutes. ' + T + ' ÷ ' + m + ' = ' + n + ' remainder ' + T % m + ', so ' + n + ' times.', { needStep: true });
    }
    let a, b; do { a = ri(l === 0 ? 4 : 5, l === 0 ? 10 : 16); b = ri(l === 0 ? 4 : 6, l === 0 ? 12 : 20); } while (a === b || a % b === 0 || b % a === 0);
    const who = pick([['Bus A', 'Bus B', 'minutes', 'leave the station together'], ['Light A', 'Light B', 'seconds', 'flash together']]), m = lcm(a, b);
    return nu(p(who[0] + ' comes every <b>' + a + '</b> ' + who[2] + ' and ' + who[1] + ' every <b>' + b + '</b> ' + who[2] + '. They ' + who[3] + ' now. After how many ' + who[2] + ' do they ' + who[3].replace('leave the station', 'leave the station') + ' for the next time?'), m, 'You need the first moment that is a multiple of both numbers: the LCM.', 'LCM(' + a + ', ' + b + ') = ' + m + ', so after ' + m + ' ' + who[2] + '.');
  },
  function hcfContext(l) {
    if (l >= 2) {   // spicy: the number of pieces is asked
      let g, a, b; do { g = ri(4, 15); a = g * ri(2, 7); b = g * ri(2, 7); } while (a === b || gcd(a, b) !== g || a % b === 0 || b % a === 0);
      return nu(p('Two ribbons are <b>' + a + '</b> cm and <b>' + b + '</b> cm long. Both are cut into pieces of the same length, as long as possible and with no ribbon left over. How many <b>pieces</b> are there in total?'), a / g + b / g, 'First find the length of one piece: the HCF. Then count the pieces of both ribbons.', 'HCF(' + a + ', ' + b + ') = ' + g + ', so each piece is ' + g + ' cm. ' + a + ' ÷ ' + g + ' = ' + a / g + ' and ' + b + ' ÷ ' + g + ' = ' + b / g + '. Together ' + a / g + ' + ' + b / g + ' = ' + (a / g + b / g) + ' pieces.', { needStep: true });
    }
    let g, a, b; do { g = ri(3, l === 0 ? 8 : 14); a = g * ri(2, 6); b = g * ri(2, 6); } while (a === b || gcd(a, b) !== g);
    return nu(p('Two ribbons are <b>' + a + '</b> cm and <b>' + b + '</b> cm long. Both are cut into equal pieces, as long as possible and with no ribbon left over. How long is each piece (in cm)?'), g, 'The piece length must divide both numbers exactly, and you want the biggest: the HCF.', 'HCF(' + a + ', ' + b + ') = ' + g + ', so each piece is ' + g + ' cm.');
  },
  function primeFact(l) {
    if (l >= 2) {   // spicy: of a product, without calculating it
      let a, b; do { a = pick([12, 15, 18, 20, 24, 28, 36, 45]); b = pick([14, 16, 21, 25, 30, 35, 40, 42, 50, 54]); } while (gcd(a, b) === 1); const n = a * b;
      return ex(p('Give the <b>prime factorisation</b> of <b>' + a + ' · ' + b + '</b>. You do not need to work out ' + a + ' · ' + b + ' first. (Type for example <b>2^3*5</b> for 2³ · 5.)'), pf(n), 'primes', 'Write ' + a + ' and ' + b + ' as products of primes. Then put all the prime factors together.', a + ' = ' + primeFactors(a).join(' · ') + ' and ' + b + ' = ' + primeFactors(b).join(' · ') + '. Together: ' + primeFactors(n).join(' · ') + ' = ' + M(pf(n)) + '.', { keys: ['^', '*', '(', ')'] });
    }
    const pool = l === 0 ? [12, 18, 20, 24, 28, 30, 40, 45, 50] : l === 1 ? [48, 54, 60, 72, 84, 90, 96, 100, 108] : [120, 126, 150, 180, 196, 210, 225, 252, 300];
    const n = pick(pool); return ex(p('Give the <b>prime factorisation</b> of <b>' + n + '</b>: write it as a product of prime factors. (Type for example <b>2^3*5</b> for 2³ · 5.)'), pf(n), 'primes', 'Divide by 2 as often as you can, then 3, then 5, and so on, until only primes are left.', n + ' = ' + primeFactors(n).join(' · ') + ' = ' + M(pf(n)) + '.', { keys: ['^', '*', '(', ')'] });
  },
  function likeFractions(l) {
    if (l >= 2) {   // spicy: a missing fraction
      const d = pick([4, 5, 6, 8, 9, 10, 12]), k = pick([2, 3]), d2 = d * k, a = ri(1, d - 1), c = ri(1, d2 - 1), sgn = Math.random() < .5 ? 1 : -1, n1 = a * k, res = sgn > 0 ? c - n1 : n1 - c; if (res === 0 || gcd(a, d) > 1 || gcd(c, d2) > 1) return likeFractions(l);
      return fracQ(p('Which number must replace the question mark?<br>' + M(a + '/' + d) + (sgn > 0 ? ' + ' : ' − ') + '<b>?</b> = ' + M(c + '/' + d2) + '<br>Give your answer as a fraction in its simplest form (like 3/4).'), res, d2, 'Make the denominators equal first. Then work backwards.', M(a + '/' + d) + ' = ' + M(n1 + '/' + d2) + '. The missing number is ' + (sgn > 0 ? M(c + '/' + d2) + ' − ' + M(n1 + '/' + d2) : M(n1 + '/' + d2) + ' − ' + M(c + '/' + d2)) + ' = ' + M(res + '/' + d2) + (gcd(Math.abs(res), d2) > 1 ? ' = ' + M(ratText(res, d2)) : '') + '.');
    }
    const d = PL(l, [4, 6, 8, 10, 12, 14, 15]), d2 = d * (l === 0 ? 2 : pick([2, 3])), a = LR(l, 1, d - 1), b = LR(l, 1, d2 - 1); const sgn = Math.random() < .5 ? 1 : -1;
    const n1 = a * (d2 / d), n2 = b, res = n1 + sgn * n2; if (res === 0) return G['1.1'][7](l);
    return fracQ(p('Calculate ' + M(a + '/' + d + (sgn > 0 ? '+' : '-') + b + '/' + d2) + '. Give your answer as a fraction in its simplest form (like 3/4) or as a whole number.'), res, d2, 'Make the denominators equal first (use the LCM of ' + d + ' and ' + d2 + ' = ' + d2 + '), then add or subtract the numerators.', M(a + '/' + d) + ' = ' + M(n1 + '/' + d2) + '. Then ' + n1 + (sgn > 0 ? ' + ' : ' − ') + n2 + ' = ' + res + ', so ' + M(res + '/' + d2) + ' = ' + M(ratText(res, d2)) + '.');
  }
];
XG['1.1'] = [
  function lcmThree(l) {
    const t = pick([[4, 6, 9], [6, 8, 12], [10, 12, 15], [6, 10, 15], [8, 12, 18], [9, 12, 15], [12, 18, 20], [14, 21, 6]]); const m = lcm(lcm(t[0], t[1]), t[2]);
    return nu(p('Three lights flash every <b>' + t[0] + '</b>, <b>' + t[1] + '</b> and <b>' + t[2] + '</b> seconds. They flash together now. After how many seconds do all three flash together again for the first time?'), m, 'Find the LCM of three numbers: prime factorise each, then take every prime to its highest power.', t.map(x => x + ' = ' + primeFactors(x).join(' · ')).join('; ') + '. LCM = ' + m + '.');
  },
  function hcfThree(l) {
    const g = pick([4, 6, 7, 9, 12]), t = [g * ri(2, 5), g * ri(3, 7), g * ri(2, 9)]; const h = gcd(gcd(t[0], t[1]), t[2]);
    return nu(p('A teacher has <b>' + t[0] + '</b> red, <b>' + t[1] + '</b> blue and <b>' + t[2] + '</b> green counters. She makes as many equal bags as possible, with every colour divided equally and nothing left over. How many bags can she make?'), h, 'The number of bags must divide all three amounts. You want the biggest such number.', 'HCF(' + t.join(', ') + ') = ' + h + ' bags.');
  },
  function hcfLcmProduct(l) {
    const g = pick([2, 3, 4, 5, 6]), x = ri(2, 5), y = pick([3, 5, 7].filter(v => gcd(v, x) === 1 && v !== x)); const a = g * x, b = g * y, h = g, m = g * x * y;
    return nu(p('For two numbers: HCF = ' + h + ' and LCM = ' + m + '. One of the numbers is ' + a + '. What is the other number?'), b, 'For two numbers, HCF · LCM = a · b. Use that to find the missing number.', 'a · b = HCF · LCM = ' + h + ' · ' + m + ' = ' + h * m + '. So b = ' + h * m + ' ÷ ' + a + ' = ' + b + '.');
  },
  function commonFactorCount(l) {
    const pairs = [[36, 48], [24, 60], [18, 42], [30, 45], [48, 72], [40, 100], [28, 70]]; const [a, b] = pick(pairs); const h = gcd(a, b); let c = 0; for (let i = 1; i <= h; i++) if (h % i === 0) c++;
    return nu(p('How many <b>common factors</b> do ' + a + ' and ' + b + ' have? (Count 1 as well.)'), c, 'Every common factor divides the HCF. Find HCF(' + a + ', ' + b + ') first, then count its factors.', 'HCF = ' + h + '. Factors of ' + h + ': ' + Array.from({ length: h }, (_, i) => i + 1).filter(i => h % i === 0).join(', ') + '. That is ' + c + ' common factors.');
  },
  function perfectNumber(l) {
    return ch(p('A <b>perfect number</b> equals the sum of all its factors smaller than itself (for example 6 = 1 + 2 + 3). Which of these is a perfect number?'), '28', ['12', '20', '24'], 'Add the factors smaller than the number and compare with the number itself.', '28: factors 1, 2, 4, 7, 14 and 1 + 2 + 4 + 7 + 14 = 28. For 12 the sum is 16, for 20 it is 22, for 24 it is 36.');
  }
];

/* ---------- 1.2 Powers ---------- */
G['1.2'] = [
  function evalPower(l) {
    let b, e, src, ans, ansT;
    if (l === 0) { const k = pick(['pos', 'zero', 'ten']); if (k === 'pos') { b = ri(2, 6); e = ri(2, 3); ans = Math.pow(b, e); src = b + '^' + e; } else if (k === 'zero') { b = ri(2, 9); e = 0; ans = 1; src = b + '^0'; } else { e = -ri(1, 3); b = 10; ans = Math.pow(10, e); src = '10^' + e; ansT = '0.' + '0'.repeat(-e - 1) + '1'; } }
    else if (l === 1) { b = pick([2, 3, 4, 5, 10]); e = -ri(1, 3); if (b > 5 && e < -2) e = -1; ans = Math.pow(b, e); src = b + '^' + e; ansT = M(ratText(1, Math.pow(b, -e))); }
    else { const k = pick(['frac', 'negbase', 'recip']); if (k === 'frac') { const a = pick([2, 3, 4]), c = pick([3, 5, 2].filter(x => x !== a)); e = -ri(1, 2); ans = Math.pow(c / a, -e); src = '(' + a + '/' + c + ')^' + e; const n = Math.pow(c, -e), d = Math.pow(a, -e); ansT = M(ratText(n, d)); ans = n / d; } else if (k === 'negbase') { b = -ri(2, 4); e = -ri(1, 3); ans = Math.pow(b, e); src = '(-' + (-b) + ')^' + e; const d = Math.pow(b, -e); ansT = M(ratText(1, d)); ans = 1 / d; } else { b = ri(2, 5); e = -ri(2, 3); const d = Math.pow(b, -e); ans = 1 / d; src = '1/' + b + '^' + (-e); ansT = M('1/' + d); } }
    const q = nu(p('Calculate ' + M(src) + '. Give a whole number, a decimal or a fraction like 1/8.'), ans, 'x^(−n) = 1/x^n. A negative exponent flips the number to the bottom of a fraction. And x^0 = 1.', M(src) + ' = ' + (ansT || fmtNum(ans)) + '.');
    if (ansT) q.ansText = ansT; return q;
  },
  function signPower(l) {
    const b = LR(l, 2, 5), e = pick([2, 4, 3]); const kind = pick([0, 1]); const v = kind === 0 ? -Math.pow(b, e) : Math.pow(-b, e);
    const src = kind === 0 ? '-' + b + '^' + e : '(-' + b + ')^' + e;
    const right = String(v), wr = [String(-v), String(-b * e), String(b * e)].filter(x => x !== right);
    return ch(p('What is ' + M(src) + '?'), right, wr, kind === 0 ? 'Without brackets the power only belongs to ' + b + ', and the minus comes after.' : 'With brackets the whole number −' + b + ' is multiplied by itself ' + e + ' times.', M(src) + ' = ' + v + '.');
  },
  function powTen(l) {
    const n = LR(l, l === 0 ? 1 : 2, l === 2 ? 6 : 4); const neg = Math.random() < (l === 0 ? .3 : .6); const e = neg ? -n : n;
    const dec = neg ? '0.' + '0'.repeat(n - 1) + '1' : '1' + '0'.repeat(n);
    return ch(p('Which number is equal to ' + M('10^' + e) + '?'), neg ? dec : grp(dec), neg ? ['0.' + '0'.repeat(n) + '1', '0.' + '0'.repeat(Math.max(0, n - 2)) + '1', '-' + '1' + '0'.repeat(n)] : [grp('1' + '0'.repeat(n + 1)), grp('1' + '0'.repeat(n - 1 || 1)), '0.' + '0'.repeat(n - 1) + '1'], 'A negative exponent gives a number smaller than 1: 10^(−n) has n decimal places, with the 1 at the end.', M('10^' + e) + ' = ' + dec + '.');
  },
  function oneBase(l) {
    const b = ri(2, 9), a = ri(2, 7), c = ri(2, 7); const k = pick(['mul', 'div']); let e, src;
    if (l === 0) { e = k === 'mul' ? a + c : a + c; src = k === 'mul' ? b + '^' + a + '*' + b + '^' + c : b + '^' + (a + c) + '÷' + b + '^' + c; e = k === 'mul' ? a + c : a; }
    else { const x = ri(-6, 6), y = ri(-6, 6); e = k === 'mul' ? x + y : x - y; if (e === 0) return G['1.2'][4](l); src = b + '^' + (x < 0 ? '(' + x + ')' : x) + (k === 'mul' ? '*' : '÷') + b + '^' + (y < 0 ? '(' + y + ')' : y); if (l === 1 && (x < 0 || y < 0) && Math.random() < .5) { src = b + '^' + x + (k === 'mul' ? '*' : '÷') + b + '^' + (y < 0 ? '(' + y + ')' : y); } }
    if (l === 2) { const z = ri(-4, 5), x = ri(2, 7), y = ri(-5, 5); e = x + y - z; if (e === 0) return G['1.2'][4](l); src = b + '^' + x + '*' + b + '^' + (y < 0 ? '(' + y + ')' : y) + '÷' + b + '^' + (z < 0 ? '(' + z + ')' : z); }
    return ex(p('Write as <b>one power of ' + b + '</b>: ' + M(src) + '. (Type for example <b>' + b + '^5</b>.)'), b + '^' + e, 'power', 'Same base: multiplying adds the exponents, dividing subtracts the exponents.', M(src) + ' = ' + M(b + '^' + e) + '.', { base: b, keys: ['^', '(', ')', '-'] });
  },
  function missingExp(l) {
    const b = pick([2, 3, 5, 7, 10]), n = ri(2, 8), k = ri(1, 5); const t = pick(['mul', 'div', 'pow']);
    if (t === 'mul' && l < 2) return nu(p('Find <b>n</b>: ' + M(b + '^n*' + b + '^' + k + '=' + b + '^' + (n + k))), n, 'Multiplying: the exponents are added. n + ' + k + ' = ' + (n + k) + '.', 'n + ' + k + ' = ' + (n + k) + ', so n = ' + n + '.');
    if (t === 'div') return nu(p('Find <b>n</b>: ' + M(b + '^' + (n + k) + '÷' + b + '^n=' + b + '^' + k)), n, 'Dividing: the exponents are subtracted. ' + (n + k) + ' − n = ' + k + '.', (n + k) + ' − n = ' + k + ', so n = ' + n + '.');
    const m = ri(2, 4), e2 = ri(2, 5); if (l === 2) return nu(p('Find <b>n</b>: ' + M('(' + b + '^' + m + ')^n=' + b + '^' + m * e2)), e2, 'A power of a power: the exponents are multiplied. ' + m + ' · n = ' + m * e2 + '.', m + ' · n = ' + m * e2 + ', so n = ' + e2 + '.');
    return nu(p('Find <b>n</b>: ' + M(b + '^n*' + b + '^' + k + '=' + b + '^' + (n + k))), n, 'Multiplying: the exponents are added.', 'n = ' + n + '.');
  },
  function varPower(l) {
    if (l >= 2) {   // spicy: three powers, with a negative exponent
      const v = pick(['x', 'a', 'p', 'k', 'm']), a = ri(2, 7), b = ri(2, 6), c = -ri(2, 6), t = Math.random() < .5, e = t ? a + b - c : a - b + c; if (e === 0 || e === 1) return varPower(l);
      const src = t ? v + '^' + a + '*' + v + '^' + b + '÷' + v + '^(' + c + ')' : v + '^' + a + '÷' + v + '^' + b + '*' + v + '^(' + c + ')';
      return ex(p('Simplify: ' + M(src) + '. (Type for example <b>' + v + '^6</b>.)'), v + '^' + e, 'mono', 'Work from left to right. Multiply = add the exponents, divide = subtract the exponents. Subtracting a negative number is adding.', 'Exponent: ' + (t ? a + ' + ' + b + ' − (' + f(c) + ')' : a + ' − ' + b + ' + (' + f(c) + ')') + ' = ' + f(e) + ', so ' + M(src) + ' = ' + M(v + '^' + e) + '.', { negExp: true, keys: ['^', '(', ')', '-'] });
    }
    const v = pick(['x', 'a', 'p', 'k', 'm']); const a = LR(l, 2, 8), c = LR(l, 2, 6); const t = pick(['mul', 'div']);
    let src, e; if (l < 2) { if (t === 'mul') { src = v + '^' + a + '*' + v + '^' + c; e = a + c; } else { const A = a + c; src = v + '^' + A + '÷' + v + '^' + c; e = a; } }
    else { const x = LR(l, -4, 6), y = LR(l, -4, 6); e = t === 'mul' ? x + y : x - y; if (e === 0) e = 1, src = v + '^' + x + '*' + v + '^' + (1 - x); else src = v + '^' + x + (t === 'mul' ? '*' : '÷') + v + '^' + (y < 0 ? '(' + y + ')' : y); }
    const ans = e === 1 ? v : v + '^' + e;
    return ex(p('Simplify: ' + M(src) + '. (Type for example <b>' + v + '^6</b>.)'), ans, 'mono', 'Same base: multiply = add the exponents, divide = subtract the exponents.', M(src) + ' = ' + M(ans) + '.', { negExp: true, keys: ['^', '(', ')', '-'] });
  },
  function compareNeg(l) {
    const a = pick([2, 3, 4, 5]), b = pick([2, 3, 4, 5].filter(x => x !== a)), e1 = LR(l, 2, 3), e2 = LR(l, 2, 3); const v1 = Math.pow(a, -e1), v2 = Math.pow(b, -e2); if (Math.abs(v1 - v2) < 1e-12) return G['1.2'][6](l);
    const s1 = a + '^(-' + e1 + ')', s2 = b + '^(-' + e2 + ')'; const bigger = v1 > v2 ? s1 : s2;
    if (l >= 2) {   // spicy: a fraction to a negative power against a positive power
      const f1 = Math.pow(a, e1), f2 = Math.pow(b, LR(1, 2, 3)), t1 = '(1/' + a + ')^(-' + e1 + ')', t2 = b + '^' + Math.round(Math.log(f2) / Math.log(b)); if (f1 === f2) return compareNeg(l);
      const big2 = f1 > f2 ? t1 : t2;
      return ch(p('Which is <b>larger</b>: ' + M(t1) + ' or ' + M(t2) + '?'), M(big2), [M(f1 > f2 ? t2 : t1), 'They are equal'], 'A negative exponent turns the fraction upside down: (1/a)^(−n) = a^n.', M(t1) + ' = ' + M(a + '^' + e1) + ' = ' + f1 + ' and ' + M(t2) + ' = ' + f2 + '. So ' + M(big2) + ' is larger.');
    }
    return ch(p('Which is <b>larger</b>: ' + M(s1) + ' or ' + M(s2) + '?'), M(bigger), [M(v1 > v2 ? s2 : s1), 'They are equal'], 'Rewrite both as fractions with 1 on top: x^(−n) = 1/x^n. The one with the smaller denominator is larger.', M(s1) + ' = ' + M('1/' + Math.pow(a, e1)) + ' and ' + M(s2) + ' = ' + M('1/' + Math.pow(b, e2)) + '. So ' + M(bigger) + ' is larger.');
  }
];
XG['1.2'] = [
  function chainPower(l) {
    const b = pick([2, 3, 5]), x = ri(2, 6), y = -ri(1, 3), z = ri(1, 4); const e = x + y - z; const ans = Math.pow(b, e);
    const src = b + '^' + x + '*' + b + '^(' + y + ')÷' + b + '^' + z;
    return nu(p('Calculate: ' + M(src) + '. (Give a whole number or fraction.)'), ans, 'First write it as one power of ' + b + '. Then calculate it.', M(src) + ' = ' + M(b + '^' + e) + ' = ' + (e < 0 ? M(ratText(1, Math.pow(b, -e))) : Math.pow(b, e)) + '.', { ansText: e < 0 ? M(ratText(1, Math.pow(b, -e))) : String(Math.pow(b, e)) });
  },
  function solveBase(l) {
    const b = pick([2, 3, 5, 10]), n = -ri(2, 4), d = Math.pow(b, -n);
    return nu(p('Find <b>n</b>: ' + M(b + '^n=1/' + d)), n, 'Write 1/' + d + ' as a power of ' + b + ' with a negative exponent.', M('1/' + d) + ' = ' + M(b + '^(' + n + ')') + ', so n = ' + n + '.');
  },
  function sameBase(l) {
    const pair = pick([[4, 2, 2], [8, 2, 3], [9, 3, 2], [27, 3, 3], [16, 2, 4], [25, 5, 2], [32, 2, 5], [81, 3, 4]]); const e = ri(2, 4); const big = pair[0];
    return nu(p('Find <b>n</b>: ' + M(big + '^' + e + '=' + pair[1] + '^n')), e * pair[2], 'Write ' + big + ' as a power of ' + pair[1] + ' first: ' + big + ' = ' + pair[1] + '^' + pair[2] + '.', big + '^' + e + ' = (' + pair[1] + '^' + pair[2] + ')^' + e + ' = ' + pair[1] + '^' + e * pair[2] + ', so n = ' + e * pair[2] + '.');
  },
  function tenPower(l) {
    const n = ri(3, 6); return ex(p('Write <b>0.' + '0'.repeat(n - 1) + '1</b> as a power of 10. (Type for example <b>10^2</b>.)'), '10^' + (-n), 'power', 'Count the decimal places: the 1 is in the ' + n + (n === 3 ? 'rd' : 'th') + ' place after the decimal point.', '0.' + '0'.repeat(n - 1) + '1 = ' + M('1/10^' + n) + ' = ' + M('10^(' + -n + ')') + '.', { base: 10, keys: ['^', '-', '(', ')'] });
  },
  function fracPower(l) {
    const a = pick([2, 3, 4, 5]), c = pick([3, 5, 7, 2].filter(x => x !== a)), e = ri(2, 3);
    return nu(p('Calculate ' + M('(' + a + '/' + c + ')^(-' + e + ')') + '. (Give a fraction like 9/4.)'), Math.pow(c / a, e), 'A negative exponent flips the fraction: (a/b)^(−n) = (b/a)^n.', M('(' + a + '/' + c + ')^(-' + e + ')') + ' = ' + M('(' + c + '/' + a + ')^' + e) + ' = ' + M(Math.pow(c, e) + '/' + Math.pow(a, e)) + '.', { ansText: M(Math.pow(c, e) + '/' + Math.pow(a, e)) });
  }
];

/* ---------- 1.3 Square roots ---------- */
G['1.3'] = [
  function niceRoot(l) {
    let src, ans, ansT;
    if (l === 0) { const n = ri(2, 15); src = '√' + n * n; ans = n; }
    else if (l === 1) { const k = pick(['frac', 'dec']); if (k === 'frac') { const a = ri(1, 9), b = ri(a + 1, 12); src = '√(' + a * a + '/' + b * b + ')'; ans = a / b; ansT = M(ratText(a, b)); if (gcd(a, b) > 1) return G['1.3'][0](l); } else { const n = ri(1, 9); src = '√' + (n * n / 100).toString(); ans = n / 10; ansT = String(n / 10); } }
    else { const k = pick(['big', 'dec2', 'frac']); if (k === 'big') { const n = pick([25, 30, 35, 40, 45, 50]); src = '√' + n * n; ans = n; } else if (k === 'dec2') { const n = ri(1, 9); src = '√' + (n * n / 10000).toString(); ans = n / 100; ansT = String(n / 100); } else { const a = ri(2, 12), b = ri(2, 13); if (gcd(a, b) > 1 || a >= b) return G['1.3'][0](l); src = '√(' + a * a + '/' + b * b + ')'; ans = a / b; ansT = M(ratText(a, b)); } }
    const q = nu(p('Calculate <b>' + M(src.replace(/(\d),(\d)/g, '$1.$2')) + '</b>. (Give a whole number, a decimal or a fraction.)'), ans, 'Which number multiplied by itself gives the number under the root? For fractions: take the root of the top and of the bottom.', src + ' = ' + (ansT || fmtNum(ans)) + '.');
    if (ansT) q.ansText = ansT; return q;
  },
  function rootBetween(l) {
    const a = ri(2, l === 0 ? 9 : 14), n = a * a + ri(1, 2 * a); const w = [String(a + 1), String(a - 1)];
    return ch(p('Between which two whole numbers is ' + M('√' + n) + '?'), a + ' and ' + (a + 1), [(a - 1) + ' and ' + a, (a + 1) + ' and ' + (a + 2), (a + 2) + ' and ' + (a + 3)], 'Find the two perfect squares around ' + n + '.', a + '² = ' + a * a + ' and ' + (a + 1) + '² = ' + (a + 1) * (a + 1) + '. ' + n + ' is in between, so √' + n + ' is between ' + a + ' and ' + (a + 1) + '.');
  },
  function rootNeg(l) {
    const n = pick([4, 9, 16, 25, 36]); const good = ['√' + n, '√(' + n + '+' + (n + 12) + ')'.replace('+' + (n + 12), '+' + (n + 12))];
    return ch(p('Which of these is <b>not defined</b> (has no real value)?'), M('√(-' + n + ')'), [M('√' + n), M('-√' + n), M('√0')], 'You cannot find a real number whose square is negative.', 'A square is never negative, so √(−' + n + ') does not exist. The others are ' + n + '’s root, minus it, and 0.');
  },
  function rootOrder(l) {
    if (l === 0) { const a = pick([[3, 4], [4, 5], [6, 8]]); const sq = Math.random() < .5; const x = ri(2, 9); const A = ri(2, 6), B = ri(2, 6); const src = '√' + A * A + '+√' + B * B; return nu(p('Calculate ' + M(src) + '.'), A + B, 'Take each root first, then add.', src + ' = ' + A + ' + ' + B + ' = ' + (A + B) + '.'); }
    const T = pick([[10, 8, 6], [5, 3, 4], [13, 5, 12], [17, 15, 8], [25, 24, 7], [10, 6, 8], [13, 12, 5], [26, 24, 10]]); const a = ri(1, 9), b = ri(2, 5); const src = a + '+' + b + '√(' + T[0] + '^2-' + T[1] + '^2)'; const r = T[2];
    if (l === 1) return nu(p('Calculate ' + M(src) + '.'), a + b * r, 'The root works like brackets: calculate the squares and the subtraction under the root first. Then the root, then ×, then +.', T[0] + '² − ' + T[1] + '² = ' + (T[0] * T[0] - T[1] * T[1]) + ', and √' + (T[0] * T[0] - T[1] * T[1]) + ' = ' + r + '. So ' + a + ' + ' + b + ' · ' + r + ' = ' + (a + b * r) + '.');
    const c = ri(2, 5), d = ri(2, 5); const src2 = '(' + c + '+√' + d * d + ')*(' + c + '-√' + d * d + ')'; return nu(p('Calculate ' + M(src2) + '.'), c * c - d * d, 'First work out each bracket: calculate the root, then add or subtract.', '(' + c + ' + ' + d + ')(' + c + ' − ' + d + ') = ' + (c + d) + ' · ' + (c - d) + ' = ' + (c * c - d * d) + '.');
  },
  function rootSq(l) {
    const n = PL(l, [2, 3, 5, 6, 7, 10, 11, 13, 15, 17]); const k = pick([0, 1, 2]);
    if (l === 0 || k === 0) return nu(p('Calculate ' + M('(√' + n + ')^2') + '.'), n, 'Squaring and taking the square root undo each other.', '(√' + n + ')² = ' + n + '.');
    if (k === 1) return nu(p('Calculate ' + M('√' + n + '*√' + n) + '.'), n, '√' + n + ' · √' + n + ' is √' + n + ' squared.', '√' + n + ' · √' + n + ' = ' + n + '.');
    return nu(p('Calculate ' + M('√' + n + '*√' + n + '*(√' + n + ')^2') + '.'), n * n, 'Each pair √' + n + ' · √' + n + ' gives ' + n + '.', n + ' · ' + n + ' = ' + n * n + '.');
  },
  function estimateRoot(l) {
    const n = ri(l === 0 ? 5 : 20, l === 0 ? 40 : 120); if (Math.abs(Math.sqrt(n) - Math.round(Math.sqrt(n))) < 0.1 || n === Math.round(Math.sqrt(n)) ** 2) return estimateRoot(l);
    const r = Math.round(Math.sqrt(n)); return ch(p('What is ' + M('√' + n) + ', rounded to the nearest <b>whole number</b>?'), String(r), [String(r + 1), String(r - 1), String(r + 2)], 'Find the perfect squares around ' + n + ' and see which one is closer.', r + '² = ' + r * r + ' is the closest square to ' + n + ', so √' + n + ' ≈ ' + r + '.');
  }
];
XG['1.3'] = [
  function rootEq(l) {
    const n = ri(11, 40); return nu(p('Find <b>n</b>: ' + M('√n=' + n)), n * n, 'Square both sides.', 'n = ' + n + '² = ' + n * n + '.');
  },
  function rootCompare(l) {
    const n = ri(30, 90), m = ri(5, 9) + (Math.random() < .5 ? 0.5 : 0); if (Math.abs(Math.sqrt(n) - m) < 0.15) return XG['1.3'][1](l);
    const big = Math.sqrt(n) > m; const A = M('√' + n), B = String(m);
    return ch(p('Which is larger: ' + A + ' or ' + B + '?'), big ? A : B, [big ? B : A, 'They are equal'], 'Square both numbers and compare.', B + '² = ' + m * m + ' and (√' + n + ')² = ' + n + '. So ' + (big ? '√' + n : B) + ' is larger.');
  },
  function rootFactor(l) {
    const k = pick([12, 18, 20, 8, 50, 45, 27, 28, 75]); const [o, r] = sqrtSplit(k); const n = r;
    return nu(p('What is the smallest whole number <b>n</b> (n ≥ 1) for which ' + M('√(' + k + 'n)') + ' is a whole number?'), n, 'Prime factorise ' + k + '. Every prime must appear an even number of times for the root to be whole.', k + ' = ' + primeFactors(k).join(' · ') + '. The primes that appear once need a partner: n = ' + n + ' and ' + k + ' · ' + n + ' = ' + k * n + ' = ' + Math.sqrt(k * n) + '².');
  },
  function rootSumSq(l) {
    const T = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29]]); const sw = Math.random() < .5;
    return nu(p('Calculate ' + M(sw ? '√(' + T[2] + '^2-' + T[0] + '^2)' : '√(' + T[0] + '^2+' + T[1] + '^2)') + '.'), sw ? T[1] : T[2], 'Calculate under the root first (squares, then + or −), then take the root.', sw ? T[2] * T[2] + ' − ' + T[0] * T[0] + ' = ' + T[1] * T[1] + ', and √' + T[1] * T[1] + ' = ' + T[1] + '.' : T[0] * T[0] + ' + ' + T[1] * T[1] + ' = ' + T[2] * T[2] + ', and √' + T[2] * T[2] + ' = ' + T[2] + '.');
  }
];

/* ---------- 1.4 Radicals ---------- */
const radStr = (c, r) => (c === 1 && r > 1 ? '' : String(c)) + (r > 1 ? '√' + r : '');
G['1.4'] = [
  function simplifyRoot(l) {
    if (l >= 2) {   // spicy: first find the side of a square
      const [o, r] = pick([[3, 2], [2, 3], [5, 2], [4, 3], [3, 5], [6, 2], [2, 7], [5, 3], [4, 5], [3, 7], [10, 2]]), n = o * o * r;
      return ex(p('A square has an area of <b>' + n + ' cm²</b>. How long is the <b>perimeter</b> of the square (in cm)? Give an exact answer, as simple as possible. (Type for example <b>3√2</b>.)'), radStr(4 * o, r), 'root', 'The side of the square is √' + n + '. Simplify it. The perimeter is 4 times the side.', 'Side: ' + M('√' + n) + ' = ' + M('√(' + o * o + '*' + r + ')') + ' = ' + M(radStr(o, r)) + ' cm. Perimeter: 4 · ' + M(radStr(o, r)) + ' = ' + M(radStr(4 * o, r)) + ' cm.', { needStep: true });
    }
    const pool = l === 0 ? [[2, 2], [2, 3], [3, 2], [2, 5], [3, 3], [5, 2], [4, 2], [2, 7]] : l === 1 ? [[4, 3], [3, 5], [6, 2], [5, 3], [7, 2], [4, 5], [6, 3], [3, 7], [8, 2]] : [[12, 2], [6, 5], [10, 3], [9, 5], [15, 2], [11, 3], [7, 6], [8, 7]];
    const [o, r] = pick(pool); const n = o * o * r;
    return ex(p('Simplify ' + M('√' + n) + '. (Type for example <b>3√2</b>.)'), radStr(o, r), 'root', 'Look for the biggest square number that divides ' + n + '. Then take its root outside.', M('√' + n) + ' = ' + M('√(' + o * o + '*' + r + ')') + ' = ' + M(radStr(o, r)) + '.');
  },
  function likeRadicals(l) {
    const r1 = pick([2, 3, 5, 6, 7]), r2 = pick([2, 3, 5, 6, 7].filter(x => x !== r1));
    if (l === 0) { const a = ri(1, 6), b = ri(1, 6); const sub = Math.random() < .4 && a > b; return ex(p('Simplify ' + M(radStr(a, r1) + (sub ? '-' : '+') + radStr(b, r1)) + '.'), radStr(sub ? a - b : a + b, r1), 'root', 'Like radicals work like like terms: 2a + 3a = 5a. Here the “a” is √' + r1 + '.', M(radStr(a, r1)) + (sub ? ' − ' : ' + ') + M(radStr(b, r1)) + ' = ' + M(radStr(sub ? a - b : a + b, r1)) + '.'); }
    let a = ri(2, 6), b = ri(2, 6), c = nz(-5, 5), d = nz(-4, 6); const t = [[a, r1], [b, r2], [c, r1], [d, r2]]; const cr1 = a + c, cr2 = b + d; if (cr1 === 0 || cr2 === 0) return G['1.4'][1](l);
    const sh = shuffle(t); const src = sh.map((x, i) => (x[0] < 0 ? '-' : i ? '+' : '') + radStr(Math.abs(x[0]), x[1])).join('');
    const ans = (cr1 < 0 ? '-' : '') + radStr(Math.abs(cr1), r1) + (cr2 < 0 ? '-' : '+') + radStr(Math.abs(cr2), r2);
    return ex(p('Simplify ' + M(src) + '.'), ans, 'root', 'Add the numbers in front of √' + r1 + ' and of √' + r2 + ' separately. Different radicals cannot be combined.', '√' + r1 + ': ' + a + ' + ' + (c < 0 ? '(' + c + ')' : c) + ' = ' + cr1 + '; √' + r2 + ': ' + b + ' + ' + (d < 0 ? '(' + d + ')' : d) + ' = ' + cr2 + '. Answer: ' + M(ans) + '.');
  },
  function simplifySum(l) {
    if (l >= 2) {   // spicy: three roots
      const r = pick([2, 3, 5, 6, 7]); let q, res; do { q = [ri(1, 6), ri(1, 6), ri(1, 6)]; res = q[0] + q[1] - q[2]; } while (new Set(q).size < 3 || res === 0 || res === -1); const n = q.map(x => x * x * r);
      return ex(p('Simplify ' + M('√' + n[0] + '+√' + n[1] + '-√' + n[2]) + '.'), radStr(res, r), 'root', 'Simplify each root first. All three become a number times the same root.', q.map((x, i) => '√' + n[i] + ' = ' + radStr(x, r)).filter((_, i) => q[i] > 1).join(', ') + '. So ' + radStr(q[0], r) + ' + ' + radStr(q[1], r) + ' − ' + radStr(q[2], r) + ' = ' + M(radStr(res, r)) + '.');
    }
    const r = PL(l, [2, 3, 5, 6, 7, 10]), [x, y] = PL(l, [[2, 3], [1, 4], [3, 2], [2, 5], [4, 1], [3, 5], [4, 7], [6, 5]]); const a = x * x * r, b = y * y * r; if (a === b) return G['1.4'][2](l);
    const sgn = l === 1 ? 1 : pick([1, -1]); const res = x + sgn * y; if (res === 0) return G['1.4'][2](l);
    return ex(p('Simplify ' + M('√' + a + (sgn > 0 ? '+' : '-') + '√' + b) + '.'), radStr(res, r), 'root', 'Simplify each root first. Then you can add or subtract the like radicals.', '√' + a + ' = ' + radStr(x, r) + ' and √' + b + ' = ' + radStr(y, r) + '. So ' + x + '√' + r + (sgn > 0 ? ' + ' : ' − ') + y + '√' + r + ' = ' + M(radStr(res, r)) + '.');
  },
  function multDiv(l) {
    const k = pick(['mul', 'div']);
    if (l === 0) { const a = pick([2, 3, 5, 7]), b = pick([2, 3, 5, 7].filter(x => x !== a)); if (k === 'mul') { return ex(p('Simplify ' + M('√' + a + '*√' + b) + '.'), '√' + a * b, 'root', '√a · √b = √(a · b).', '√' + a + ' · √' + b + ' = √' + a * b + '.'); } const m = pick([2, 3, 5]); return ex(p('Simplify ' + M('√' + a * m + '÷√' + m) + '.'), '√' + a, 'root', '√a ÷ √b = √(a ÷ b).', '√' + a * m + ' ÷ √' + m + ' = √' + a + '.'); }
    if (l === 1) { const pr = pick([[2, 8, '4'], [3, 12, '6'], [2, 18, '6'], [5, 20, '10'], [3, 27, '9'], [8, 18, '12'], [12, 27, '18']]); return ex(p('Simplify ' + M('√' + pr[0] + '*√' + pr[1]) + '.'), pr[2], 'root', 'Multiply under one root, then simplify: √a · √b = √(a · b).', '√' + pr[0] + ' · √' + pr[1] + ' = √' + pr[0] * pr[1] + ' = ' + pr[2] + '.'); }
    const a = ri(2, 4), b = ri(2, 4), r1 = pick([2, 3, 5]), r2 = pick([2, 3, 5, 6].filter(x => x !== r1)); const prod = a * b, rr = r1 * r2; const [o, rest] = sqrtSplit(rr); const c = prod * o; const ans = radStr(c, rest);
    return ex(p('Simplify ' + M(radStr(a, r1) + '*' + radStr(b, r2)) + '.'), ans, 'root', 'Multiply the numbers in front, and the numbers under the roots. Then simplify.', a + ' · ' + b + ' = ' + prod + ' and √' + r1 + ' · √' + r2 + ' = √' + rr + (o > 1 ? ' = ' + radStr(o, rest) : '') + '. So the answer is ' + M(ans) + '.');
  },
  function squareRoot(l) {
    if (l >= 2) {   // spicy: two squares in one calculation
      let a, r, b, s; do { a = ri(2, 6); b = ri(2, 6); r = pick([2, 3, 5, 6, 7]); s = pick([2, 3, 5, 6, 10]); } while (r === s || a * a * r === b * b * s); const A = a * a * r, B = b * b * s, pl = Math.random() < .5;
      return nu(p('Calculate ' + M('(' + a + '√' + r + ')^2' + (pl ? '+' : '-') + '(-' + b + '√' + s + ')^2') + '.'), pl ? A + B : A - B, '(a√b)² = a² · b. Calculate the two squares first. The minus sign inside the brackets disappears when you square.', '(' + a + '√' + r + ')² = ' + a * a + ' · ' + r + ' = ' + A + ' and (−' + b + '√' + s + ')² = ' + b * b + ' · ' + s + ' = ' + B + '. So ' + A + (pl ? ' + ' : ' − ') + B + ' = ' + f(pl ? A + B : A - B) + '.', { needStep: true });
    }
    const c = ri(2, l === 0 ? 4 : 6), r = pick([2, 3, 5, 6, 7, 10]); const sign = Math.random() < .4 ? '-' : '';
    return nu(p('Calculate ' + M('(' + sign + c + '√' + r + ')^2') + '.'), c * c * r, 'Square the number and square the root: (a√b)² = a² · b. A minus sign disappears when you square.', '(' + sign + c + '√' + r + ')² = ' + c + '² · ' + r + ' = ' + c * c + ' · ' + r + ' = ' + c * c * r + '.');
  },
  function rationalise(l) {
    if (l >= 2) {   // spicy: then combine it with another root
      const r = pick([2, 3, 5, 6, 7]), k = ri(2, 5), b = ri(2, 6), mn = Math.random() < .5, res = mn ? k - b : k + b; if (res === 0 || res === -1) return rationalise(l);
      return ex(p('Remove the root from the denominator and simplify: ' + M(k * r + '/√' + r + (mn ? '-' : '+') + b + '√' + r) + '. (Type for example <b>3√5</b>.)'), radStr(res, r), 'root', 'Multiply the top and the bottom of the fraction by √' + r + '. Then add or subtract the like radicals.', M(k * r + '/√' + r) + ' = ' + M(k * r + '√' + r + '/' + r) + ' = ' + M(radStr(k, r)) + '. Then ' + M(radStr(k, r)) + (mn ? ' − ' : ' + ') + M(radStr(b, r)) + ' = ' + M(radStr(res, r)) + '.', {});
    }
    let src, ans, n;
    if (l === 0) { const r = pick([2, 3, 5, 7]), a = ri(1, 4); const g = gcd(a, r); src = a + '/√' + r; ans = r / g === 1 ? radStr(a / g, r) : radStr(a / g, r) + '/' + (r / g); }
    else if (l === 1) { const r = pick([2, 3, 5, 6, 7, 10]), a = ri(2, 9); if (a % r === 0) return G['1.4'][5](l); src = a + '/√' + r; ans = radStr(a, r) + '/' + r; if (gcd(a, r) > 1) return G['1.4'][5](l); }
    else { const k = pick(['coef', 'inside']); if (k === 'coef') { const r = pick([2, 3, 5]), b = ri(2, 4), a = ri(1, 9); if (gcd(a, b * r) > 1) return G['1.4'][5](l); src = a + '/(' + b + '√' + r + ')'; ans = radStr(a, r) + '/' + (b * r); } else { const a = ri(1, 3), b = pick([3, 5, 7]), c = pick([2, 3, 5].filter(x => x !== b)); if (a === 1 && b === c) return G['1.4'][5](l); src = '√(' + c + '/' + b + ')'; ans = '√' + b * c + '/' + b; } }
    const hint = 'Multiply the top and the bottom by the root that is in the denominator. Then the denominator becomes a whole number.';
    return ex(p('Remove the root from the denominator: ' + M(src) + '. (Type for example <b>3√5/5</b>.)'), ans, 'root', hint, M(src) + ' = ' + M(ans) + '.', {});
  }
];
XG['1.4'] = [
  function mixedRoot(l) {
    const o = ri(3, 12), r = pick([2, 3, 5]), c = ri(2, 4); const n = o * o * r; const ans = radStr(c * o, r);
    return ex(p('Simplify ' + M(c + '√' + n) + '.'), ans, 'root', 'Simplify √' + n + ' first, then multiply the numbers in front.', M(c + '√' + n) + ' = ' + c + ' · ' + radStr(o, r) + ' = ' + M(ans) + '.');
  },
  function rationaliseSimplify(l) {
    const a = ri(2, 9), [o, r] = pick([[2, 2], [3, 2], [2, 3], [2, 5], [4, 2], [3, 3]]); const n = o * o * r;
    const g = gcd(a, o * r), c = a / g, d = o * r / g; const ans = d === 1 ? radStr(c, r) : radStr(c, r) + '/' + d;
    return ex(p('Simplify and remove the root from the denominator: ' + M(a + '/√' + n) + '.'), ans, 'root', 'Simplify √' + n + ' first. Then rationalise and cancel.', '√' + n + ' = ' + radStr(o, r) + ', so ' + M(a + '/(' + radStr(o, r) + ')') + ' = ' + M(ans) + ' after rationalising and cancelling.');
  },
  function threeRoots(l) {
    const t = pick([[2, 3, 6], [2, 5, 10], [3, 5, 15], [2, 7, 14], [3, 6, 2]]); const prod = t[0] * t[1] * t[2]; const [o, r] = sqrtSplit(prod); const ans = radStr(o, r);
    return ex(p('Simplify ' + M('√' + t[0] + '*√' + t[1] + '*√' + t[2]) + '.'), ans, 'root', 'Multiply all three under one root and simplify.', '√' + t[0] + ' · √' + t[1] + ' · √' + t[2] + ' = √' + prod + ' = ' + M(ans) + '.');
  },
  function rectArea(l) {
    const a = pick([[18, 8], [12, 27], [20, 5], [32, 2], [50, 8], [27, 3]]); const area = Math.sqrt(a[0] * a[1]); if (!Number.isInteger(area)) return XG['1.4'][3](l);
    return nu(p('A rectangle has sides ' + M('√' + a[0]) + ' cm and ' + M('√' + a[1]) + ' cm. What is its area in cm²?'), area, 'Area = length · width. √a · √b = √(a · b).', '√' + a[0] + ' · √' + a[1] + ' = √' + a[0] * a[1] + ' = ' + area + ' cm².');
  },
  function bigRoot(l) {
    const o = ri(5, 9), r = pick([2, 3, 5, 6]), c = ri(2, 3), d = ri(2, 4); const n = o * o * r; const k = radStr(o * c + d, r) ;
    return ex(p('Simplify ' + M(c + '√' + n + '+' + d + '√' + r) + '.'), radStr(c * o + d, r), 'root', 'Simplify √' + n + ' first. Then add the like radicals.', c + '√' + n + ' = ' + radStr(c * o, r) + '. Then ' + radStr(c * o, r) + ' + ' + radStr(d, r) + ' = ' + M(radStr(c * o + d, r)) + '.');
  }
];

/* ---------- 1.5 Powers of ten, scientific notation ---------- */
const sciStr = (m, e) => m + '*10^' + e;
function randSci(l) { const m = l === 0 ? ri(1, 9) : l === 1 ? ri(11, 99) / 10 : ri(101, 999) / 100; const e = l === 0 ? ri(2, 6) : ri(-7, 9); return [m, e]; }
G['1.5'] = [
  function toSci(l) {
    const [m, e] = (() => { let a = randSci(l); if (l === 0) { a = [ri(11, 99) / 10, ri(3, 7)]; } return a; })(); const dec = l === 0 && false;
    const val = +(m * Math.pow(10, e)).toPrecision(12); const big = e >= 0; let txt;
    if (big) txt = grp(String(Math.round(val))); else txt = '0.' + '0'.repeat(-e - 1) + String(m).replace('.', '').replace(/^0+/, '');
    const ans = m + '*10^' + e;
    if (big && Math.abs(val) < 1e3) return G['1.5'][0](l);
    return ex(p('Write <b>' + txt + '</b> in scientific notation. (Type for example <b>3.2·10^5</b> or <b>3.2x10^5</b>.)'), String(m) + '*10^' + e, 'sci', 'Scientific notation is a number from 1 up to 10, times a power of 10. Count how many places the decimal point moves.', txt + ' = ' + M(ans, { noVars: true }) + '.', { noVars: true, keys: ['·', '^', '-'] });
  },
  function fromSci(l) {
    const [m, e] = randSci(l); const val = +(m * Math.pow(10, e)).toPrecision(10); if (e < -7 || e > 9) return G['1.5'][1](l);
    const dec = e >= 0 ? (Number.isInteger(val) ? grp(val) : String(val)) : '0.' + '0'.repeat(-e - 1) + String(m).replace('.', '');
    return nu(p('Write ' + M(sciStr(String(m), e), { noVars: true }) + ' as an ordinary number (without powers).'), val, 'A positive exponent moves the decimal point to the right, a negative exponent moves it to the left.', M(sciStr(m, e), { noVars: true }) + ' = ' + dec + '.', { tol: Math.abs(val) * 1e-9, ansText: dec });
  },
  function sumPowers(l) {
    const d = [LR(l, 1, 9), LR(l, 0, 9), LR(l, 0, 9), LR(l, 1, 9)]; const n = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
    const mk = (a) => a.map((x, i) => x + '·10^' + (3 - i)).join('+');
    const right = mk(d); const w = [mk([d[0], d[2], d[1], d[3]]), mk([d[3], d[2], d[1], d[0]]), mk([d[0], d[1], d[2], d[3]]).replace('10^3', '10^4')];
    return ch(p('Which expression is equal to <b>' + grp(n) + '</b>?'), M(right), w.map(x => M(x)).filter((x, i, a) => x !== M(right)), 'Every digit has a place value: thousands (10³), hundreds (10²), tens (10¹) and ones (10⁰).', grp(n) + ' = ' + M(right) + '.');
  },
  function compareSci(l) {
    const a = randSci(2), b = randSci(2); const va = a[0] * Math.pow(10, a[1]), vb = b[0] * Math.pow(10, b[1]); if (a[1] === b[1] || Math.abs(Math.log10(va / vb)) < 0.05) return G['1.5'][3](l);
    const A = M(sciStr(a[0], a[1]), { noVars: true }), B = M(sciStr(b[0], b[1]), { noVars: true });
    return ch(p('Which number is <b>larger</b>?'), va > vb ? A : B, [va > vb ? B : A, 'They are equal'], 'First compare the exponents of 10. A bigger exponent means a bigger number (if both are positive numbers in scientific notation).', 'The exponents are ' + a[1] + ' and ' + b[1] + '. So the larger number is ' + (va > vb ? sciStr(a[0], a[1]) : sciStr(b[0], b[1])).replace('*', ' · ').replace('^', '^') + '.');
  },
  function mulSci(l) {
    const a = pick([2, 3, 4, 5, 6, 8]), b = pick([2, 3, 4, 5, 6, 8]); let e1 = LR(l, 2, 6), e2 = LR(l, 2, 6), op = '*';
    if (l === 2) { op = pick(['*', '÷']); if (op === '÷') { e2 = LR(l, -4, 4); } }
    let val; let q;
    const srcA = a + '*10^' + e1, srcB = b + '*10^' + (e2 < 0 ? '(' + e2 + ')' : e2); const src = '(' + srcA + ')' + op + '(' + srcB + ')';
    if (op === '*') { const m = a * b, e = e1 + e2; if (m >= 10) { var ans = (m / 10) + '*10^' + (e + 1); } else ans = m + '*10^' + e; }
    else { const m = a / b; let e = e1 - e2; if (!Number.isInteger(m * 10) ) return G['1.5'][4](l); let mm = m; if (mm < 1) { mm *= 10; e -= 1; } ans = mm + '*10^' + e; }
    return ex(p('Calculate ' + M(src, { noVars: true }) + ' and give the answer in scientific notation. (Type for example <b>6·10^9</b>.)'), ans, 'sci', 'Multiply (or divide) the numbers, and add (or subtract) the exponents. If the number is not between 1 and 10, adjust it.', M(src, { noVars: true }) + ' = ' + M(ans, { noVars: true }) + '.', { noVars: true, keys: ['·', '^', '-'] });
  },
  function words(l) {
    if (l >= 2) {   // spicy: a story in which you calculate with big or small numbers
      const [w, m, e] = pick([['3 billion', 3, 9], ['25 million', 2.5, 7], ['8 billion', 8, 9], ['120 thousand', 1.2, 5], ['40 million', 4, 7], ['6 trillion', 6, 12]]), k = pick([20, 50, 200, 300, 600, 4000]); let mm = m * Number(String(k)[0]), ee = e + String(k).length - 1; if (mm >= 10) { mm = mm / 10; ee++; } mm = Math.round(mm * 1000) / 1000; const c = pick([['A factory makes <b>' + w + '</b> screws. Every screw costs <b>' + k + '</b> eurocents.', 'How many eurocents is that together'], ['A country has <b>' + w + '</b> trees. Every tree has about <b>' + k + '</b> kg of wood.', 'How many kg of wood is that together'], ['A website has <b>' + w + '</b> photos. Every photo is <b>' + k + '</b> kB.', 'How many kB is that together']]);
      return ex(p(c[0] + ' ' + c[1] + '? Give the answer in scientific notation. (1 billion = 1 000 000 000.)'), mm + '*10^' + ee, 'sci', 'First write ' + w + ' in scientific notation. Then multiply. Make sure that the first number is between 1 and 10.', w + ' = ' + M(m + '*10^' + e, { noVars: true }) + '. ' + k + ' · ' + M(m + '*10^' + e, { noVars: true }) + ' = ' + grp(Math.round(m * k)) + ' · 10' + '<sup>' + e + '</sup> = ' + M(mm + '*10^' + ee, { noVars: true }) + '.', { noVars: true, keys: ['·', '^', '-'] });
    }
    const t = l >= 2 ? pick([['0.4 million', '4*10^5'], ['35 thousandths', '3.5*10^-2'], ['0.06 billion', '6*10^7'], ['450 millionths', '4.5*10^-4'], ['72 hundredths', '7.2*10^-1'], ['0.3 trillion', '3*10^11'], ['15 billionths', '1.5*10^-8'], ['2500 million', '2.5*10^9']]) : pick([['4 billion', '4*10^9'], ['6 millionths', '6*10^-6'], ['25 million', '2.5*10^7'], ['7 thousandths', '7*10^-3'], ['800 000', '8*10^5'], ['3 trillion', '3*10^12'], ['9 billionths', '9*10^-9'], ['120 thousand', '1.2*10^5']]);
    return ex(p('Write <b>' + t[0] + '</b> in scientific notation.' + (/illion/.test(t[0]) ? { m: ' (1 million = 1 000 000.)', b: ' (1 billion = 1 000 000 000.)', t: ' (1 trillion = 1 000 000 000 000.)' }[t[0].match(/[mbt](?=r?illion)/)[0]] : '')), t[1], 'sci', 'Write the number with all its zeros first, then count the places the decimal point moves.', t[0] + ' = ' + M(t[1], { noVars: true }) + '.', { noVars: true, keys: ['·', '^', '-'] });
  }
];
XG['1.5'] = [
  function timesBigger(l) {
    const a = pick([2, 3, 4, 5]), b = pick([2, 4, 5, 8]), e1 = ri(6, 9), e2 = ri(2, 5); const val = (a / b) * Math.pow(10, e1 - e2); if (!Number.isFinite(val) || Math.abs(Math.round(val * 100) / 100 - val) > 1e-9) return XG['1.5'][0](l);
    return nu(p('How many times larger is ' + M(a + '*10^' + e1, { noVars: true }) + ' than ' + M(b + '*10^' + e2, { noVars: true }) + '?'), val, 'Divide: (a · 10^m) ÷ (b · 10^n) = (a ÷ b) · 10^(m−n).', a + '/' + b + ' · 10^' + (e1 - e2) + ' = ' + fmtNum(val) + '.', { ansText: grp(fmtNum(val)) });
  },
  function distance(l) {
    const v = pick([3, 2, 6, 4]), t = pick([2, 3, 5, 8]), e1 = ri(4, 6), e2 = ri(2, 4); const m = v * t, e = e1 + e2; const ans = m >= 10 ? (m / 10) + '*10^' + (e + 1) : m + '*10^' + e;
    return ex(p('A signal travels at ' + M(v + '*10^' + e1, { noVars: true }) + ' m/s. How far does it travel in ' + M(t + '*10^' + e2, { noVars: true }) + ' seconds? Give your answer in metres, in scientific notation.'), ans, 'sci', 'distance = speed · time. Multiply the numbers and add the exponents.', v + ' · ' + t + ' = ' + m + ' and ' + e1 + ' + ' + e2 + ' = ' + e + ', so ' + M(ans, { noVars: true }) + ' m.', { noVars: true, keys: ['·', '^', '-'] });
  },
  function addSci(l) {
    const a = ri(2, 8), b = ri(1, 9), e = ri(4, 8); const val = a * 10 + b; const res = (val / 10) ; const ans = (a + b / 10) + '*10^' + e; if (a + b / 10 >= 10) return XG['1.5'][2](l);
    return ex(p('Calculate ' + M(a + '*10^' + e + '+' + b + '*10^' + (e - 1), { noVars: true }) + ' and give the answer in scientific notation.'), ans, 'sci', 'Write both numbers with the same power of 10 first, then add the numbers in front.', b + '·10^' + (e - 1) + ' = ' + (b / 10) + '·10^' + e + '. So ' + a + ' + ' + (b / 10) + ' = ' + (a + b / 10) + ' and the answer is ' + M(ans, { noVars: true }) + '.', { noVars: true, keys: ['·', '^', '-'] });
  },
  function bigOrSmall(l) {
    const [a, b] = pick([[4, 5], [2, 5], [5, 6], [8, 5], [2.5, 4], [1.25, 8]]), e = ri(3, 7), k = ri(2, 5), pr = a * b, z = (String(Math.round(pr * Math.pow(10, e + k))).match(/0/g) || []).length;
    return nu(p('The number <b>N</b> = ' + M(a + '*10^' + e + '*' + b + '*10^' + k, { noVars: true }) + '. How many zeros does N have when written as an ordinary number?'), z, 'First write N in scientific notation: multiply the numbers and add the exponents.', a + ' · ' + b + ' = ' + pr + ', so N = ' + pr + ' · 10^' + (e + k) + ' = ' + String(pr * Math.pow(10, e + k)) + ', which has ' + z + ' zeros.');
  }
];

/* ---------- sections and lessons ---------- */
/* 2HT study guide leaves these out (rationalising, squares of roots, root areas, negative roots) */
const SKIP = P.cls === '2HT' ? ['rationalise', 'rationaliseSimplify', 'rectArea', 'squareRoot', 'rootNeg'] : [];
if (SKIP.length) { [G, XG].forEach(T => Object.keys(T).forEach(k => { T[k] = T[k].filter(fn => !SKIP.includes(fn.name)); })); }
const SECTIONS = [
  { id: '1.1', title: '1.1 Multiples, divisors, factors and prime numbers', sub: 'Lowest common multiple, like fractions, highest common factor, prime numbers' },
  { id: '1.2', title: '1.2 Powers', sub: 'Powers, negative exponents, multiplying and dividing powers' },
  { id: '1.3', title: '1.3 Square roots', sub: 'Square roots, order of operations, approximating square roots' },
  { id: '1.4', title: '1.4 Simplifying roots', sub: 'Adding and subtracting, multiplying and dividing, simplifying square roots'+(P.cls === '2HT' ? '' : ', moving a square root to the numerator')+'' },
  { id: '1.5', title: '1.5 The decimal numeral system', sub: 'Powers of 10, scientific notation' }
];
const L = (id, title, sub, gens, xg, extra) => Object.assign({ id, title, sub, gens, xg }, extra || {});
const LESSONS = [
  L('L1', 'Lesson 1 · 1.1 A Multiples, factors, LCM', 'Paragraph 1.1', [['1.1', 'factorOrNot'], ['1.1', 'primeOrNot'], ['1.1', 'lcmTwo'], ['1.1', 'lcmContext'], ['1.1', 'primeFact'], ['1.1', 'likeFractions']], [['1.1', 'lcmThree'], ['1.1', 'perfectNumber']]),
  L('L2', 'Lesson 2 · 1.1 B HCF', 'Paragraph 1.1', [['1.1', 'hcfTwo'], ['1.1', 'hcfContext'], ['1.1', 'primeFact'], ['1.1', 'factorOrNot'], ['1.1', 'lcmTwo']], [['1.1', 'hcfThree'], ['1.1', 'hcfLcmProduct'], ['1.1', 'commonFactorCount']]),
  L('L3', 'Lesson 3 · 1.2 A Power rules', 'Paragraph 1.2', [['1.2', 'evalPower'], ['1.2', 'signPower'], ['1.2', 'powTen'], ['1.2', 'compareNeg']], [['1.2', 'fracPower'], ['1.2', 'tenPower']]),
  L('L4', 'Lesson 4 · 1.2 B Multiplying and dividing powers', 'Paragraph 1.2', [['1.2', 'oneBase'], ['1.2', 'missingExp'], ['1.2', 'varPower'], ['1.2', 'evalPower']], [['1.2', 'chainPower'], ['1.2', 'solveBase'], ['1.2', 'sameBase']]),
  L('L5', 'Lesson 5 · 1.3 A Square roots', 'Paragraph 1.3', [['1.3', 'niceRoot'], ['1.3', 'rootBetween'], ['1.3', 'rootNeg'], ['1.3', 'estimateRoot']], [['1.3', 'rootEq'], ['1.3', 'rootCompare']]),
  L('L6', 'Lesson 6 · 1.3 B Order of operations and roots', 'Paragraph 1.3', [['1.3', 'rootOrder'], ['1.3', 'rootSq'], ['1.3', 'niceRoot']], [['1.3', 'rootSumSq'], ['1.3', 'rootFactor']]),
  L('L7', 'Lesson 7 · 1.4 A Simplifying roots, like radicals', 'Paragraph 1.4', [['1.4', 'simplifyRoot'], ['1.4', 'likeRadicals'], ['1.4', 'simplifySum']], [['1.4', 'mixedRoot'], ['1.4', 'bigRoot']]),
  L('L8', 'Lesson 8 · 1.4 B Multiplying, dividing' + (P.cls === '2HT' ? ' roots' : ', rationalising'), 'Paragraph 1.4', [['1.4', 'multDiv'], ['1.4', 'squareRoot'], ['1.4', 'rationalise'], ['1.4', 'simplifyRoot']], [['1.4', 'rationaliseSimplify'], ['1.4', 'threeRoots'], ['1.4', 'rectArea']]),
  L('L9', 'Lesson 9 · 1.5 Decimal and scientific notation', 'Paragraph 1.5', [['1.5', 'toSci'], ['1.5', 'fromSci'], ['1.5', 'sumPowers'], ['1.5', 'compareSci'], ['1.5', 'mulSci'], ['1.5', 'words']], [['1.5', 'timesBigger'], ['1.5', 'distance'], ['1.5', 'addSci']]),
  L('L10', 'Test preparation · whole chapter', 'Mixed', [].concat(...['1.1', '1.2', '1.3', '1.4', '1.5'].map(s => G[s].map(fn => [s, fn.name]))), [].concat(...['1.1', '1.2', '1.3', '1.4', '1.5'].map(s => XG[s].map(fn => [s, fn.name]))), { rev: true })
];
LESSONS.forEach(le => { le.gens = le.gens.filter(g => !SKIP.includes(g[1])); le.xg = le.xg.filter(g => !SKIP.includes(g[1])); });
return { key: 'nx-' + P.cls.toLowerCase() + '-ch1-v1', SECTIONS, LESSONS, G, XG, TEST: { skip: ['factorOrNot', 'primeOrNot', 'signPower', 'powTen', 'rootSq', 'rootBetween', 'rootNeg', 'sumPowers'] }, defaultMode: 'lesson' };
}))(NX,{"cls": "2VT"}));
window.Ch3.GOALS=[["1.1", "I know what prime numbers are and I can give the prime factorisation of a number", ["factorOrNot", "primeOrNot", "primeFact"], "1 is not a prime number."], ["1.1", "I can determine the lowest common multiple and the highest common factor, also in word problems", ["lcmTwo", "hcfTwo", "lcmContext", "hcfContext", "likeFractions"], "Use the LCM to convert fractions to like fractions."], ["1.2", "I can calculate powers, also with a negative exponent", ["evalPower", "signPower", "powTen", "compareNeg"], "a⁰ = 1 and a⁻ⁿ = 1/aⁿ. Note: −3² = −9, but (−3)² = 9."], ["1.2", "I can multiply and divide two powers with the same base, and find a missing exponent", ["oneBase", "missingExp", "varPower"], "Laws of exponents: multiply → add the exponents, divide → subtract them."], ["1.3", "I can calculate square roots and say between which two integers a square root lies", ["niceRoot", "rootBetween", "rootNeg", "rootOrder", "rootSq", "estimateRoot"], "The square root of a negative number does not exist."], ["1.4", "I can add and subtract like radical terms and simplify square roots", ["simplifyRoot", "likeRadicals", "simplifySum"], "Only like radical terms (the same number under the root) can be added."], ["1.4", "I can multiply and divide square roots, and remove a square root from the denominator", ["multDiv", "squareRoot", "rationalise"], "Simplify as far as possible: take the largest perfect square out of the root."], ["1.5", "I can convert decimal numerals to scientific notation and vice versa", ["toSci", "fromSci", "words"], "In scientific notation the number in front is at least 1 and less than 10."], ["1.5", "I can calculate with large and small numbers in scientific notation", ["sumPowers", "compareSci", "mulSci"], "Multiply the numbers and add the exponents; then fix the form."]];

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};