(window.KWC=window.KWC||{})["1hvt-chapter-1"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"addInt": "1.1 ex. 15, 16, 19", "addUnlike": "1.3 ex. 63", "areaVolume": "1.5 ex. 100, 108", "baseExp": "1.5 ex. 95", "bigOrder": "1.2 ex. 40", "bracketPlace": "1.5 ex. 107", "chainAddSub": "1.1 ex. 24", "compareFrac": "1.3 ex. 62", "compareNumbers": "1.1 ex. 12, 13", "countIntegers": "1.1 ex. 9", "decimalMul": "1.2 ex. 33", "decimalPlaces": "1.1 ex. 10", "divFrac": "1.4 ex. 82, 83", "divInt": "1.2 ex. 34, 37", "equivFrac": "1.3 ex. 60, 61", "evalPower": "1.5 ex. 91, 93", "fahrenheit": "1.2 ex. 45", "findBase": "1.5 ex. 96", "findExp": "1.5 ex. 97", "fracChain": "1.4 ex. 84", "fracDivInt": "1.4 ex. 78, 79", "fracDivOrder": "1.4 ex. 84", "fracOnLine": "1.3 ex. 51, 67", "fracOrder": "1.4 ex. 75", "fracStory": "1.4 ex. 76, 81", "fracTimesInt": "1.4 ex. 71", "fractionOf": "1.4 ex. 72, 73", "inheritance": "1.4 ex. 81", "landUse": "1.3 ex. 64", "likeAdd": "1.3 ex. 57", "longOrder": "1.5 ex. 104, 106", "missingFactor": "1.2 ex. 32, 35, 36", "missingFrac": "1.3 ex. 59", "missingFraction": "1.4 ex. 80, 89", "missingNumber": "1.1 ex. 23, 27", "missingOperand": "1.2 ex. 41, 47", "mixedLike": "1.3 ex. 58", "mixedUnlike": "1.3 ex. 65, 66", "mulFrac": "1.4 ex. 74", "mulInt": "1.2 ex. 31, 33", "negPower": "1.5 ex. 98", "nlRead": "1.1 ex. 8, 10", "numberBetween": "1.1 ex. 14", "orderNumbers": "1.1 ex. 14", "orderOps": "1.2 ex. 39, 40", "orderRule": "1.2 ex. 38", "powerMix": "1.5 ex. 105, 106", "powerOrder": "1.5 ex. 102, 103, 104", "powersTwo": "1.5 ex. 112", "pyramid": "1.3 ex. 69", "remainingTrip": "1.3 ex. 64", "riverShare": "1.4 ex. 86", "seqNext": "1.2 ex. 48", "shopCost": "1.2 ex. 42, 43, 44", "signRule": "1.2 ex. 30", "simplifyFrac": "1.3 ex. 54, 55", "squares": "1.5 ex. 99", "subInt": "1.1 ex. 20, 22, 24", "tempBelow": "1.1 ex. 18, 19", "tempChain": "1.1 ex. 26", "tempDiff": "1.1 ex. 26", "threeMixed": "1.3 ex. 66, 68", "toImproper": "1.3 ex. 53", "toMixed": "1.3 ex. 52", "writeProduct": "1.5 ex. 94", "yearsBC": "1.1 ex. 25"};
window.Ch3=NX.engine((/* 1HVT Chapter 1: Numbers (book: TTO1 ch 1; assignments from the 1HVT study guide). */
(function (NX, P) {
const { ri, pick, shuffle, nz, f, gcd, lcm, M, fr, mixed, fmtNum, ratText } = NX;
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps }, extra || {}); };
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const PL = (l, arr) => { const n = arr.length; if (l === undefined || l === 'mix') return pick(arr); l = Math.min(l, 2); const k = Math.max(2, Math.ceil(n * .6)); return pick(l === 0 ? arr.slice(0, k) : l === 1 ? arr.slice(Math.floor((n - k) / 2), Math.floor((n - k) / 2) + k + 1) : arr.slice(n - k)); };
const ex = (html, ans, form, hint, steps, extra) => Object.assign({ type: 'expr', html, ans, form, hint, steps }, extra || {});
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const p = x => '<p>' + x + '</p>';
const G = {}, XG = {};
const rd = v => Math.round(v * 1e6) / 1e6;
const pn = v => v < 0 ? '(' + f(v) + ')' : f(v);          // number, in brackets when negative
const sg = v => v < 0 ? '−' : '';
const frn = (n, d) => fr(f(n), d);
const AF = '<span class="sm">Type fractions like 3/4 and mixed fractions like 2 1/3.</span>';

/* ----- rational helpers ----- */
const rat = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(Math.abs(n), d) || 1; return [n / g, d / g]; };
const radd = (a, b) => rat(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const rsub = (a, b) => rat(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const rmul = (a, b) => rat(a[0] * b[0], a[1] * b[1]);
const rdiv = (a, b) => rat(a[0] * b[1], a[1] * b[0]);
const rs = r => r[1] === 1 ? String(r[0]) : r[0] + '/' + r[1];
const FR = r => r[1] === 1 ? f(r[0]) : sg(r[0]) + fr(Math.abs(r[0]), r[1]);
const MXd = r => { if (r[1] === 1 || Math.abs(r[0]) < r[1]) return FR(r); const a = Math.abs(r[0]); return sg(r[0]) + mixed(Math.floor(a / r[1]), a % r[1], r[1]); };
const isMixed = r => r[1] > 1 && Math.abs(r[0]) > r[1];   // 1 1/3 yes, 2 and 5/6 no
const T = (r, mx) => mx ? MXd(r) : FR(r);
const TP = (r, mx) => r[0] < 0 ? '(' + T(r, mx) + ')' : T(r, mx);
const raw = (n, d) => frn(n, d);                          // unreduced display
const mixStr = r => { if (r[1] === 1 || Math.abs(r[0]) < r[1]) return rs(r); const a = Math.abs(r[0]); return (r[0] < 0 ? '-' : '') + Math.floor(a / r[1]) + ' ' + (a % r[1]) + '/' + r[1]; };
const rq = (html, r, form, hint, steps, extra) => ex(html, rs(r), form, hint, steps, Object.assign({ ansText: form === 'mixed' ? MXd(r) : FR(r) }, form === 'mixed' ? { okAns: mixStr(r) } : {}, extra || {}));
function addSteps(a, b, sub) {
  const L = lcm(a[1], b[1]), x = a[0] * (L / a[1]), y = b[0] * (L / b[1]), res = sub ? x - y : x + y; let s = '';
  if (L !== a[1] || L !== b[1]) s += 'Common denominator ' + L + ': ' + FR(a) + ' = ' + frn(x, L) + (L !== b[1] ? ' and ' + FR(b) + ' = ' + frn(y, L) : '') + '. ';
  s += frn(x, L) + (sub ? ' − ' : ' + ') + (y < 0 ? '(' + frn(y, L) + ')' : frn(y, L)) + ' = ' + frn(res, L); const r = rat(res, L); if (r[1] !== L || r[0] !== res) s += ' = ' + FR(r); return s + '.';
}
const impr = (w, n, d, neg) => rat((neg ? -1 : 1) * (w * d + n), d);          // mixed number -> rational
const mixedTerm = (d0, neg) => { const d = pick(d0), w = ri(1, 6), n = ri(1, d - 1); return impr(w, n, d, neg); };
const properFrac = d0 => { const d = pick(d0), n = ri(1, d - 1); return rat(n, d); };
const svgw = (w, h, body) => '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:' + w + 'px">' + body + '</svg>';
const S1 = 'stroke="currentColor" stroke-width="1.6"';

/* number line with 11 ticks; label some, arrow on one */
function nlSVG(lo, step, labelIdx, arrowI, fracDen) {
  const W = 560, x0 = 30, x1 = 530, dx = (x1 - x0) / 10; let s = '<line x1="' + (x0 - 14) + '" y1="52" x2="' + (x1 + 14) + '" y2="52" ' + S1 + '/>';
  for (let i = 0; i <= 10; i++) {
    const x = x0 + i * dx, v = rd(lo + i * step); s += '<line x1="' + x + '" y1="45" x2="' + x + '" y2="59" ' + S1 + '/>';
    if (labelIdx.includes(i)) s += '<text x="' + x + '" y="78" text-anchor="middle" font-size="14" fill="currentColor">' + (fracDen ? fracDen(v) : f(v)) + '</text>';
  }
  if (arrowI !== null) { const x = x0 + arrowI * dx; s += '<line x1="' + x + '" y1="8" x2="' + x + '" y2="40" stroke="#e8710a" stroke-width="2.4"/><polygon points="' + (x - 6) + ',34 ' + (x + 6) + ',34 ' + x + ',46" fill="#e8710a"/>'; }
  return svgw(W, 90, s);
}

/* ================= 1.1 Positive and negative numbers; adding and subtracting ================= */
G['1.1'] = [
  function nlRead(l) {
    if (l >= 2) {   // spicy: the two labels are not next to each other and the arrow is outside them
      const step = pick([0.25, 0.5, 1.5, 0.4, 3, 0.05]), i = ri(1, 2), gap = pick([4, 5]), j = i + gap, lo = rd(step * -ri(3, 12)), a = pick([0, j + 1, j + 2]), v = rd(lo + a * step), u = rd(lo + i * step), w = rd(lo + j * step);
      return nu(p('Only two numbers are written on this number line. Which number does the arrow point to?') + nlSVG(lo, step, [i, j], a), v, 'First calculate how big one small step is: divide the difference between the two numbers by the number of steps.', 'From ' + f(u) + ' to ' + f(w) + ' is ' + f(rd(w - u)) + ' in ' + gap + ' steps, so one step is ' + f(rd(w - u)) + ' : ' + gap + ' = ' + f(step) + '. ' + (a === 0 ? 'The arrow is ' + i + ' step' + (i > 1 ? 's' : '') + ' before ' + f(u) + ': ' + f(u) + ' − ' + i + ' × ' + f(step) : 'The arrow is ' + (a - j) + ' step' + (a - j > 1 ? 's' : '') + ' after ' + f(w) + ': ' + f(w) + ' + ' + (a - j) + ' × ' + f(step)) + ' = ' + f(v) + '.', { needStep: true });
    }
    const step = l === 0 ? 1 : l === 1 ? pick([0.5, 0.2, 2]) : pick([0.1, 0.25, 0.2, 0.5]); const lo = rd(step * ri(l === 0 ? -8 : -9, -2));
    let a; do { a = ri(1, 9); } while (a === 5); const v = rd(lo + a * step);
    return nu(p('Which number does the arrow point to?') + nlSVG(lo, step, [0, 5, 10], a), v, 'Look at the numbers that are written. How big is one small step?', 'From ' + f(lo) + ' to ' + f(rd(lo + 5 * step)) + ' there are 5 steps, so one step is ' + f(step) + '. The arrow is at step ' + a + ': ' + f(lo) + ' + ' + a + ' × ' + f(step) + ' = ' + f(v) + '.');
  },
  function tempBelow(l) {
    const t = ri(2, 15), up = ri(2, 12); const cases = [
      () => nu(p('The temperature is <b>' + t + ' °C below zero</b>. Which number is that?'), -t, 'Below zero means negative.', 'Below zero is negative: ' + f(-t) + ' °C.'),
      () => { const s0 = -ri(1, 8); return nu(p('At night it is <b>' + f(s0) + ' °C</b>. During the day it gets <b>' + up + ' degrees warmer</b>. What is the temperature now (in °C)?'), s0 + up, 'Warmer: move to the right on the number line.', f(s0) + ' + ' + up + ' = ' + f(s0 + up) + '.'); },
      () => { const s0 = ri(1, 6); return nu(p('It is <b>' + s0 + ' °C</b>. The temperature drops by <b>' + (s0 + up) + ' degrees</b>. What is the temperature now (in °C)?'), -up, 'Colder: move to the left on the number line.', s0 + ' − ' + (s0 + up) + ' = ' + f(-up) + '.'); }];
    return (l === 0 ? cases[ri(0, 1)] : cases[ri(1, 2)])();
  },
  function countIntegers(l) {
    const a = ri(2, 9), b = ri(2, 9); const incl = l === 0;
    const lo = -a, hi = b; const n = incl ? a + b + 1 : a + b - 1;
    return nu(p('How many <b>integers</b> are there from <b>' + f(lo) + '</b> to <b>' + hi + '</b>' + (incl ? ', including both ' + f(lo) + ' and ' + hi + '?' : ', <u>not</u> counting ' + f(lo) + ' and ' + hi + '?')), n, 'Integers are whole numbers: negative ones, zero and positive ones. Example: from −2 to 2 are −2, −1, 0, 1, 2. Do not forget 0!', incl ? 'From ' + f(lo) + ' to −1 there are ' + a + ' numbers, then 0, then 1 to ' + b + ': ' + a + ' + 1 + ' + b + ' = ' + n + '.' : 'Including the ends it is ' + (a + b + 1) + ' numbers. Without the two ends: ' + n + '.');
  },
  function decimalPlaces(l) {
    if (l >= 2) {   // spicy: calculate first, zeros at the end do not count
      const dp = ri(0, 2), c = dp === 0 ? 100 * ri(6, 14) : dp === 1 ? 100 * ri(6, 14) + 10 * ri(1, 9) : 100 * ri(6, 14) + ri(1, 9), a = 100 * ri(1, 5) + 10 * ri(1, 8) + ri(1, 9), b = c - a, z = v => (v / 100).toFixed(2);
      return nu(p('How many <b>decimals</b> does the answer of <b>' + z(a) + ' + ' + z(b) + '</b> have? (Leave out the zeros at the end.)'), dp, 'Do the addition first. Zeros at the end, behind the decimal point, do not count: 2.50 = 2.5.', z(a) + ' + ' + z(b) + ' = ' + z(c) + (dp < 2 ? ' = ' + f(c / 100) : '') + ', so ' + dp + ' decimal' + (dp === 1 ? '' : 's') + '.', { noStep: true });
    }
    const k = l === 0 ? ri(1, 2) : ri(2, 4); let v = ri(1, 9) + ri(1, 9) / 10; let s = String(ri(1, 99)) + '.' + String(ri(1, 9)) + (k > 1 ? Array.from({ length: k - 1 }, () => ri(0, 9)).join('') : ''); s = s.replace(/0+$/, ''); const dp = (s.split('.')[1] || '').length; const neg = Math.random() < 0.4;
    return nu(p('How many <b>decimals</b> (digits after the decimal point) does <b>' + (neg ? '−' : '') + s + '</b> have?'), dp, 'Count the digits to the right of the decimal point.', 'The digits after the point are ' + s.split('.')[1] + ', so ' + dp + ' decimals.');
  },
  function compareNumbers(l) {
    let a, b; if (l === 0) { a = ri(-9, 9); do { b = ri(-9, 9); } while (b === a); }
    else if (l === 1) { a = rd(ri(-90, 90) / 10); do { b = rd(ri(-90, 90) / 10); } while (b === a); }
    else { const base = ri(-120, 120); a = rd(base / 10 + pick([0.01, 0.1, 0, 0.05])); b = rd(base / 10 + pick([0.02, -0.01, -0.1, 0.04])); if (a === b) b = rd(b + 0.03); if (Math.random() < 0.4) { a = -ri(95, 130); b = a - 1 - ri(0, 2); } }
    const right = a < b ? '<' : '>';
    return ch(p('Which symbol makes this true (&lt; or &gt;)? <b>' + f(a) + ' ? ' + f(b) + '</b>'), right, [right === '<' ? '>' : '<'], 'The number that is further to the right on the number line is bigger. Example: −2 is to the right of −5, so −2 &gt; −5.', f(a) + ' lies ' + (a < b ? 'to the left of ' : 'to the right of ') + f(b) + ' on the number line, so ' + f(a) + ' ' + right + ' ' + f(b) + '.');
  },
  function orderNumbers(l) {
    const set = new Set(), mixed4 = a => { let s; do s = shuffle(a); while (s.every((v, i) => !i || v >= s[i - 1])); return s; };   // the list is never in order already
    if (l === 2) {   // extra spicy: close negatives with different numbers of decimals (Frank, 2026-10-30)
      const X = ri(2, 8) / 10, c = shuffle([-X, -rd(X + 0.04), -rd(X + 0.004), -rd(X - 0.05), -rd(X + 0.05), rd(X / 10), -rd(X / 10)]);
      c.slice(0, 4).forEach(v => set.add(v)); if ([...set].filter(v => v < 0).length < 3) set.delete([...set].find(v => v > 0)), set.add(-rd(X + 0.04)), set.add(-X);
      while (set.size < 4) set.add(-rd(X + 0.004));
    } else while (set.size < 4) set.add(l === 0 ? ri(-9, 9) : rd(ri(-60, 60) / (l === 1 ? 10 : 100)));
    const arr = [...set].slice(0, 4); const asc = arr.slice().sort((x, y) => x - y); const right = asc.map(f).join(' ; ');
    const dl = v => (String(Math.abs(v)).split('.')[1] || '').length;
    const wrongs = (l === 2 ? [asc.slice().sort((x, y) => Math.abs(x) - Math.abs(y)), asc.filter(v => v < 0).sort((x, y) => y - x).concat(asc.filter(v => v >= 0)), asc.slice().sort((x, y) => dl(x) - dl(y) || x - y), asc.slice().sort((x, y) => (x < 0) - (y < 0) || dl(x) - dl(y))].concat([0, 1, 2].map(i => { const a = asc.slice(); [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a; })) :
      [asc.slice().reverse(), asc.slice().sort((x, y) => Math.abs(x) - Math.abs(y)), shuffle(asc), shuffle(asc)]).map(a => a.map(f).join(' ; ')).filter((w, i, A) => w !== right && A.indexOf(w) === i).slice(0, 3);
    return ch(p('Which list is in order from <b>smallest to largest</b>?<br>' + mixed4(arr).map(f).join(' ; ')), right, wrongs, 'The smallest number is the one furthest to the left on the number line (the most negative).', 'Negative numbers first: the bigger the number after the minus, the smaller the number. Order: ' + right + '.');
  },
  function numberBetween(l) {
    let a, b, right, wr; if (l === 0) { a = ri(-9, -3); b = a + ri(3, 6); right = ri(a + 1, b - 1); wr = [a - 1, b + 1, a, b]; }
    else if (l === 1) { a = rd(ri(-60, -10) / 10); b = rd(a + 0.1); right = rd(a + 0.05); wr = [rd(a - 0.05), rd(b + 0.05), a, b]; }
    else if (Math.random() < 0.4) {   // extra spicy: count the numbers with two decimals in between (Frank, 2026-10-30)
      const lo = -ri(110, 590), hi = lo + pick([ri(3, 9), 10, ri(11, 20)]), n = hi - lo - 1, h = v => f(rd(v / 100));
      return nu(p('How many numbers with <b>two decimals</b> lie <b>between ' + f(rd(lo / 100)) + ' and ' + f(rd(hi / 100)) + '</b>? (Do not count ' + f(rd(lo / 100)) + ' and ' + f(rd(hi / 100)) + ' themselves.)'), n,
        'Write both numbers with two decimals, for example ' + h(hi) + ' = ' + (hi < 0 ? '−' : '') + (Math.abs(hi) / 100).toFixed(2) + '. Then count the steps of 0.01 in between.',
        'With two decimals: ' + (lo < 0 ? '−' : '') + (Math.abs(lo) / 100).toFixed(2) + ' and ' + (hi < 0 ? '−' : '') + (Math.abs(hi) / 100).toFixed(2) + '. The numbers in between are ' + h(lo + 1) + ', ' + h(lo + 2) + ', …, ' + h(hi - 1) + ': ' + (hi - lo) + ' − 1 = ' + n + ' numbers.');
    }
    else {   // extra spicy: different numbers of decimals and look-alike traps (−1.87, −1.08, −1.807)
      const A = ri(11, 59), tB = A - 1; a = -A / 10; b = -tB / 10;
      const ins = [rd(b - 0.05), rd(b - 0.08), rd(b - 0.01), rd(b - 0.005), rd(b - 0.099), rd(b - 0.03), rd(a + 0.002)];
      right = pick(ins);
      const ip = Math.floor(A / 10), td = A % 10, sw = s => { const m = /^(\d+)\.(\d)(\d)$/.exec(s); return m ? -parseFloat(m[1] + '.' + m[3] + m[2]) : null; };
      const pool = shuffle([a, b, sw(Math.abs(right).toFixed(2)), -rd(ip + td / 100), rd(a - 0.007), rd(a - 0.05), rd(b + 0.01), rd(b + 0.05), -rd(ip + tB / 100)]).filter(v => v != null && !(v > a && v < b) && v !== right);
      wr = [...new Set(pool)].slice(0, 4);
    }
    return ch(p('Which number lies <b>between ' + f(a) + ' and ' + f(b) + '</b>?'), f(right), wr.map(f), 'Between means: larger than the smaller number and smaller than the larger one.', f(a) + ' < ' + f(right) + ' < ' + f(b) + '.');
  },
  function addInt(l) {
    if (l >= 2) {   // spicy: reversed, with three numbers
      let a, b, c; do { a = rd(ri(-120, 120) / 10); b = rd(ri(-120, 120) / 10); c = rd(ri(-120, 120) / 10); } while (a * b >= 0 || c === 0 || rd(a + b) === 0);
      const s2 = rd(a + b), t = rd(a + b + c);
      return nu(p('Three numbers <b>add up to ' + f(t) + '</b>. Two of them are <b>' + f(a) + '</b> and <b>' + f(b) + '</b>. Which number is the third?'), c, 'First add the two numbers that you know. Then calculate what is still missing.', f(a) + ' + ' + pn(b) + ' = ' + f(s2) + '; ' + f(t) + ' − ' + pn(s2) + ' = ' + f(c) + '.', { needStep: true });
    }
    let a, b; if (l === 0) { a = ri(-9, 9); b = ri(-9, 9); if (a >= 0 && b >= 0) a = -a || -3; }
    else if (l === 1) { a = ri(-25, 25); b = ri(-25, 25); if (a >= 0 && b >= 0) b = -b || -4; }
    else { a = rd(ri(-120, 120) / 10); b = rd(ri(-120, 120) / 10); if (a >= 0 && b >= 0) b = -b || -2.5; }
    const r = rd(a + b);
    return nu(p('Calculate <b>' + f(a) + ' + ' + pn(b) + '</b>'), r, a * b < 0 ? 'One number is positive and one is negative. Take the small number away from the big number (forget the minus). The answer gets the minus or plus of the bigger number. Example: −7 + 3: 7 − 3 = 4, and 7 is the bigger number with a minus, so −7 + 3 = −4.' : 'Both numbers are positive or both are negative. Add them and keep the minus if there is one. Example: −4 + (−3) = −7.', f(a) + ' + ' + pn(b) + ' = ' + f(r) + '.');
  },
  function subInt(l) {
    if (l >= 2) {   // spicy: two subtractions after each other
      const a = rd(ri(-90, 90) / 10), b = -rd(ri(12, 95) / 10), c = rd(ri(12, 95) / 10), m = rd(a - b), r = rd(m - c), sw = Math.random() < .5, m2 = rd(a - c);
      return nu(p('Calculate <b>' + f(a) + ' − ' + (sw ? f(c) + ' − ' + pn(b) : pn(b) + ' − ' + f(c)) + '</b>'), r, 'Work from left to right. Subtracting a negative number is the same as adding.', sw ? f(a) + ' − ' + f(c) + ' = ' + f(m2) + '; ' + f(m2) + ' − ' + pn(b) + ' = ' + f(m2) + ' + ' + f(-b) + ' = ' + f(r) + '.' : f(a) + ' − ' + pn(b) + ' = ' + f(a) + ' + ' + f(-b) + ' = ' + f(m) + '; ' + f(m) + ' − ' + f(c) + ' = ' + f(r) + '.', { needStep: true });
    }
    let a, b; if (l === 0) { a = ri(-9, 9); b = ri(-9, 9); } else if (l === 1) { a = ri(-30, 30); b = ri(-30, 30); } else { a = rd(ri(-150, 150) / 10); b = rd(ri(-150, 150) / 10); }
    if (b >= 0 && a >= b) b = -(b || 3);
    const r = rd(a - b);
    return nu(p('Calculate <b>' + f(a) + ' − ' + pn(b) + '</b>'), r, b < 0 ? 'Subtracting a negative number is the same as adding the positive number.' : 'Subtracting: move to the left on the number line.', b < 0 ? f(a) + ' − ' + pn(b) + ' = ' + f(a) + ' + ' + f(-b) + ' = ' + f(r) + '.' : f(a) + ' − ' + f(b) + ' = ' + f(r) + '.');
  },
  function missingNumber(l) {
    if (l >= 2) {   // spicy: two steps back
      let a, b, x; do { a = rd(ri(-90, 90) / 10); b = rd(ri(-90, 90) / 10); x = rd(ri(-90, 90) / 10); } while (!a || !b || !x);
      if (Math.random() < .5) { const r = rd(a - x + b), m = rd(r - b); return nu(p('Which number must replace the question mark?<br><b>' + f(a) + ' − ? + ' + pn(b) + ' = ' + f(r) + '</b>'), x, 'Work backwards: first undo the last calculation.', 'Undo + ' + pn(b) + ': ' + f(r) + ' − ' + pn(b) + ' = ' + f(m) + ', so ' + f(a) + ' − ? = ' + f(m) + '. ? = ' + f(a) + ' − ' + pn(m) + ' = ' + f(x) + '.', { needStep: true }); }
      const r = rd(x + a - b), m = rd(r + b); return nu(p('Which number must replace the question mark?<br><b>? + ' + pn(a) + ' − ' + pn(b) + ' = ' + f(r) + '</b>'), x, 'Work backwards: first undo the last calculation.', 'Undo − ' + pn(b) + ': ' + f(r) + ' + ' + pn(b) + ' = ' + f(m) + ', so ? + ' + pn(a) + ' = ' + f(m) + '. ? = ' + f(m) + ' − ' + pn(a) + ' = ' + f(x) + '.', { needStep: true });
    }
    const a = l === 0 ? ri(-12, 12) : rd(ri(-150, 150) / (l === 1 ? 1 : 10)), x = l === 0 ? ri(-12, 12) : rd(ri(-150, 150) / (l === 1 ? 1 : 10)); const t = ri(0, 3);
    let html, steps; if (t === 0) { html = '? + ' + pn(a) + ' = ' + f(rd(x + a)); steps = '? = ' + f(rd(x + a)) + ' − ' + pn(a) + ' = ' + f(x) + '.'; }
    else if (t === 1) { html = f(a) + ' − ? = ' + f(rd(a - x)); steps = '? = ' + f(a) + ' − ' + pn(rd(a - x)) + ' = ' + f(x) + '.'; }
    else if (t === 2) { html = '? − ' + pn(a) + ' = ' + f(rd(x - a)); steps = '? = ' + f(rd(x - a)) + ' + ' + pn(a) + ' = ' + f(x) + '.'; }
    else { html = f(a) + ' + ? = ' + f(rd(a + x)); steps = '? = ' + f(rd(a + x)) + ' − ' + pn(a) + ' = ' + f(x) + '.'; }
    return nu(p('Which number must replace the question mark?<br><b>' + html + '</b>'), x, 'Work backwards: do the opposite calculation.', steps);
  },
  function tempDiff(l) {
    if (l >= 2) {   // spicy: first calculate one of the two temperatures
      const lo = -ri(17, 28), up = ri(19, 27), room = ri(17, 24), q = Math.random() < .5, fr_ = lo + up;
      if (q) return nu(p('It is <b>' + f(lo) + ' °C</b> in the freezer. The fridge is <b>' + up + ' degrees warmer</b> than the freezer. The kitchen is <b>' + room + ' °C</b>. How many degrees colder is the fridge than the kitchen?'), room - fr_, 'First calculate the temperature in the fridge.', 'Fridge: ' + f(lo) + ' + ' + up + ' = ' + f(fr_) + ' °C. Difference: ' + room + ' − ' + pn(fr_) + ' = ' + (room - fr_) + ' degrees.', { needStep: true });
      const day = ri(3, 12), drop = day + ri(6, 15), n2 = day - drop, pole = n2 - ri(12, 40); return nu(p('In Oslo it is <b>' + day + ' °C</b> during the day. At night it gets <b>' + drop + ' degrees colder</b>. At the North Pole it is <b>' + f(pole) + ' °C</b> that night. How many degrees warmer is Oslo at night than the North Pole?'), n2 - pole, 'First calculate the temperature in Oslo at night.', 'Oslo at night: ' + day + ' − ' + drop + ' = ' + f(n2) + ' °C. Difference: ' + f(n2) + ' − ' + pn(pole) + ' = ' + (n2 - pole) + ' degrees.', { needStep: true });
    }
    const things = [['Venus', 'Pluto'], ['the oven', 'the freezer'], ['Mercury (day)', 'Mercury (night)'], ['the desert', 'the North Pole']];
    const [A, B] = pick(things); let hi, lo; if (l === 0) { hi = ri(10, 40); lo = -ri(5, 30); } else if (l === 1) { hi = ri(100, 480); lo = -ri(50, 250); } else { hi = -ri(5, 60); lo = hi - ri(10, 250); if (Math.random() < 0.5) { hi = ri(100, 480); lo = -ri(100, 250); } }
    const warm = Math.random() < 0.5; const html = 'The temperature in <b>' + A + '</b> is <b>' + f(hi) + ' °C</b>. In <b>' + B + '</b> it is <b>' + f(lo) + ' °C</b>. How many degrees ' + (warm ? 'warmer' : 'colder') + ' is ' + (warm ? A : B) + ' than ' + (warm ? B : A) + '?';
    return nu(p(html), hi - lo, 'The difference is the larger number minus the smaller number.', f(hi) + ' − ' + pn(lo) + ' = ' + f(hi - lo) + ' degrees.');
  }
];
XG['1.1'] = [
  function chainAddSub(l) {
    const v = [0, 1, 2].map(() => rd(ri(-150, 150) / 10)); const r = rd(v[0] - v[1] + v[2]);
    return nu(p('Calculate <b>' + f(v[0]) + ' − ' + pn(v[1]) + ' + ' + pn(v[2]) + '</b>'), r, 'Do it step by step from left to right. Subtracting a negative number means adding.', f(v[0]) + ' − ' + pn(v[1]) + ' = ' + f(rd(v[0] - v[1])) + '; then ' + f(rd(v[0] - v[1])) + ' + ' + pn(v[2]) + ' = ' + f(r) + '.');
  },
  function yearsBC(l) {
    const b = ri(60, 420), d = b - ri(20, 60); const before = Math.random() < 0.5; const months = ['March', 'July']; const bm = before ? 'July' : 'March', dm = before ? 'March' : 'July';
    const ans = b - d - (before ? 1 : 0);
    return nu(p('A man was born on 13 ' + bm + ' in the year <b>' + b + ' BC</b> and died on 15 ' + dm + ' in the year <b>' + d + ' BC</b>. How old was he when he died?'), ans, 'Years BC are like negative numbers: calculate ' + b + ' − ' + d + '. Then look at the birthday: had he already had his birthday that year?', b + ' − ' + d + ' = ' + (b - d) + '. ' + (before ? 'He died in ' + dm + ', before his birthday in ' + bm + ', so he was one year younger: ' + ans + '.' : 'He died after his birthday, so he was ' + ans + '.'));
  },
  function tempChain(l) {
    const t0 = -ri(2, 12), c1 = ri(5, 15), c2 = -ri(8, 25); const r = t0 + c1 + c2;
    return nu(p('At 6:00 it is <b>' + f(t0) + ' °C</b>. By noon it is <b>' + c1 + ' degrees warmer</b>. By midnight it is <b>' + (-c2) + ' degrees colder</b> than at noon. What is the temperature at midnight (in °C)?'), r, 'Calculate in two steps.', f(t0) + ' + ' + c1 + ' = ' + f(t0 + c1) + '; ' + f(t0 + c1) + ' − ' + (-c2) + ' = ' + f(r) + '.');
  }
];

/* ================= 1.2 Multiplying and dividing; order of operations ================= */
const SIGN_Q = [['positive × positive', 'positive'], ['positive × negative', 'negative'], ['negative × positive', 'negative'], ['negative × negative', 'positive'], ['positive : positive', 'positive'], ['positive : negative', 'negative'], ['negative : positive', 'negative'], ['negative : negative', 'positive']];
G['1.2'] = [
  function signRule(l) {
    const [q, a] = pick(SIGN_Q);
    return ch(p('Is the answer <b>positive</b> or <b>negative</b>?<br><b>' + q + '</b>'), a, [a === 'positive' ? 'negative' : 'positive'], 'Two the same (both + or both −): the answer is positive. One + and one −: the answer is negative. Example: negative × negative = positive, like −2 × −3 = 6.', q.includes('negative × negative') || q.includes('negative : negative') ? 'Two minuses make a plus.' : 'One is positive and one is negative, so the answer is negative.');
  },
  function mulInt(l) {
    if (l >= 2) {   // spicy: three factors
      const a = pick([-1, 1]) * pick([2.5, 0.5, 1.5, 0.25, 7.5]), b = pick([-1, 1]) * pick([4, 6, 8, 12, 20]), c = (a > 0 && b > 0 ? -1 : pick([-1, 1])) * pick([3, 5, 7, 0.1, 10]), m = rd(a * b), r = rd(m * c), k = [a, b, c].filter(v => v < 0).length;
      return nu(p('Calculate <b>' + f(a) + ' × ' + pn(b) + ' × ' + pn(c) + '</b>'), r, 'Multiply two numbers first. Then multiply the result by the third number. Count the minuses for the sign.', f(a) + ' × ' + pn(b) + ' = ' + f(m) + '; ' + f(m) + ' × ' + pn(c) + ' = ' + f(r) + '. (There ' + (k === 1 ? 'is 1 minus' : 'are ' + k + ' minuses') + ', so the answer is ' + (k % 2 ? 'negative' : 'positive') + '.)', { needStep: true });
    }
    let a, b; if (l === 0) { a = ri(-9, 9); b = ri(-9, 9); } else if (l === 1) { a = ri(-15, 15); b = ri(-15, 15); } else { a = pick([-1, 1]) * rd(ri(5, 95) / pick([1, 4, 10])); b = pick([-1, 1]) * pick([10, 20, 5, 4, 2.5, 0.5, 100]); }
    if (a === 0) a = -3; if (b === 0) b = 4; const r = rd(a * b);
    return nu(p('Calculate <b>' + f(a) + ' × ' + pn(b) + '</b>'), r, 'First multiply and forget the minuses. Then decide: two minuses make a plus (−3 × −4 = 12). One minus makes a minus (3 × −4 = −12).', f(Math.abs(a)) + ' × ' + f(Math.abs(b)) + ' = ' + f(Math.abs(r)) + '. ' + (a * b < 0 ? 'There is one minus' : 'There are two minuses or none') + ', so the answer is ' + (r < 0 ? 'negative' : 'positive') + ': ' + f(r) + '.');
  },
  function divInt(l) {
    if (l >= 2) {   // spicy: divide twice
      const c = pick([-0.5, 0.5, -0.2, 0.2, -2.5, 2.5]), b = nz(-9, 9), q = nz(-12, 12), m = rd(q * c), a = rd(m * b); if (Math.abs(b) === 1) return divInt(l);
      return nu(p('Calculate <b>' + f(a) + ' : ' + pn(b) + ' : ' + pn(c) + '</b>'), q, 'Divide from left to right. Dividing by a number smaller than 1 makes the answer bigger: 3 : 0.5 = 6.', f(a) + ' : ' + pn(b) + ' = ' + f(m) + '; ' + f(m) + ' : ' + pn(c) + ' = ' + f(q) + '.', { needStep: true });
    }
    let a, b, q; if (l === 0) { b = nz(-9, 9); q = nz(-9, 9); } else if (l === 1) { b = nz(-12, 12); q = nz(-15, 15); } else { const t = ri(0, 3); if (t === 0) { b = 10; q = rd(-ri(1, 9) / 10); } else if (t === 1) { b = pick([0.1, -0.1, 0.5, -0.5, 0.2, -0.2]); q = nz(-30, 30); } else if (t === 2) { b = pick([-2.5, 2.5, -0.5, 0.25]); q = nz(-30, 30); } else { b = nz(-20, 20); q = rd(pick([0.5, 1.5, 2.5, -0.5, -1.5]) * pick([1, 2])); } }
    if (b * q > 0 && l < 2 && Math.random() < 0.7) { b = -b; q = -q; if (Math.random() < 0.5) { b = -b; q = -q; b = -b; } }
    a = rd(b * q); const r = rd(a / b);
    return nu(p('Calculate <b>' + f(a) + ' : ' + pn(b) + '</b>'), q, 'First divide and forget the minuses. Then decide: two minuses make a plus (−12 : −4 = 3). One minus makes a minus (12 : −4 = −3).', f(Math.abs(a)) + ' : ' + f(Math.abs(b)) + ' = ' + f(Math.abs(q)) + ', and the answer is ' + (q < 0 ? 'negative' : 'positive') + ': ' + f(q) + '. Check: ' + pn(q) + ' × ' + pn(b) + ' = ' + f(a) + '.');
  },
  function missingFactor(l) {
    if (l >= 2) {   // spicy: two steps back
      const b = pick([-1, 1]) * ri(2, 9), c = pick([-1, 1]) * ri(2, 6), k = nz(-9, 9), x = k * c; if (Math.abs(b) === Math.abs(c) || Math.abs(k) === 1) return missingFactor(l);
      if (Math.random() < .5) return nu(p('Which number must replace the question mark?<br><b>? × ' + pn(b) + ' : ' + pn(c) + ' = ' + f(k * b) + '</b>'), x, 'Work backwards: first undo the last calculation.', 'Undo : ' + pn(c) + ': ' + f(k * b) + ' × ' + pn(c) + ' = ' + f(k * b * c) + '. Undo × ' + pn(b) + ': ' + f(k * b * c) + ' : ' + pn(b) + ' = ' + f(x) + '.', { needStep: true });
      return nu(p('Which number must replace the question mark?<br><b>' + f(k * b * c) + ' : ? × ' + pn(b) + ' = ' + f(b * b) + '</b>'), k * c, 'Work backwards: first undo the last calculation.', 'Undo × ' + pn(b) + ': ' + f(b * b) + ' : ' + pn(b) + ' = ' + f(b) + ', so ' + f(k * b * c) + ' : ? = ' + f(b) + '. ? = ' + f(k * b * c) + ' : ' + pn(b) + ' = ' + f(k * c) + '.', { needStep: true });
    }
    const b = nz(l === 0 ? -9 : -15, l === 0 ? 9 : 15), x = nz(l === 0 ? -9 : -15, l === 0 ? 9 : 15), t = ri(0, 2); if (l === 2 && (Math.abs(b) < 3 || Math.abs(x) < 3)) return missingFactor(l);
    let html, steps; if (t === 0) { html = '? × ' + pn(b) + ' = ' + f(x * b); steps = '? = ' + f(x * b) + ' : ' + pn(b) + ' = ' + f(x) + '.'; }
    else if (t === 1) { html = f(x * b) + ' : ? = ' + f(b); steps = '? = ' + f(x * b) + ' : ' + pn(b) + ' = ' + f(x) + '.'; }
    else { html = '? : ' + pn(b) + ' = ' + f(x); steps = '? = ' + pn(x) + ' × ' + pn(b) + ' = ' + f(x * b) + '.'; }
    const ans = t === 2 ? x * b : x;
    return nu(p('Which number must replace the question mark?<br><b>' + html + '</b>'), ans, 'Think of the opposite calculation (× and : undo each other).', steps);
  },
  function orderRule(l) {
    const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9); const T0 = [
      ['<b>' + a + ' + ' + b + ' × ' + c + '</b>', 'the multiplication ' + b + ' × ' + c, ['the addition ' + a + ' + ' + b, 'the addition ' + b + ' + ' + c]],
      ['<b>(' + a + ' + ' + b + ') × ' + c + '</b>', 'the calculation in brackets: ' + a + ' + ' + b, ['the multiplication ' + (a + b) + ' × ' + c, 'the multiplication ' + b + ' × ' + c]],
      ['<b>' + (a * b) + ' − ' + b + ' : ' + c + '</b>', 'the division ' + b + ' : ' + c, ['the subtraction ' + (a * b) + ' − ' + b, 'the subtraction ' + (a * b) + ' − ' + c]]];
    const [e, right, wr] = pick(T0.slice(0, l === 0 ? 2 : 3));
    return ch(p('Which calculation do you do <b>first</b> in ' + e + '?'), right, wr, 'Order: 1) brackets, 2) × and :, 3) + and −.', 'Brackets first, then multiplication and division, then addition and subtraction. First: ' + right + '.');
  },
  function orderOps(l) {
    const T1 = [];
    // l0: positives
    T1.push(() => { const c = ri(2, 6), s = ri(2, 9); const a = c * s - ri(1, c * s - 1) ; const b = c * s - a; const tot = a + b; return ['(' + a + ' + ' + b + ') : ' + c, tot / c, '(' + a + ' + ' + b + ') = ' + tot + '; ' + tot + ' : ' + c + ' = ' + tot / c + '.']; });
    T1.push(() => { const a = ri(5, 30), b = ri(2, 9), c = ri(2, 9); return [a + ' + ' + b + ' × ' + c, a + b * c, b + ' × ' + c + ' = ' + b * c + '; ' + a + ' + ' + b * c + ' = ' + (a + b * c) + '.']; });
    T1.push(() => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9); return ['(' + a + ' + ' + b + ') × ' + c, (a + b) * c, '(' + a + ' + ' + b + ') = ' + (a + b) + '; ' + (a + b) + ' × ' + c + ' = ' + (a + b) * c + '.']; });
    T1.push(() => { const b = ri(2, 6), q = ri(2, 9), a = ri(10, 40); return [a + ' − ' + (b * q) + ' : ' + b, a - q, (b * q) + ' : ' + b + ' = ' + q + '; ' + a + ' − ' + q + ' = ' + (a - q) + '.']; });
    // l1: negatives
    const N1 = [];
    N1.push(() => { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6); return [f(a) + ' × ' + pn(b) + ' × ' + pn(c), a * b * c, f(a) + ' × ' + pn(b) + ' = ' + f(a * b) + '; ' + f(a * b) + ' × ' + pn(c) + ' = ' + f(a * b * c) + '.']; });
    N1.push(() => { const a = -ri(2, 9), b = nz(-9, 9), c = nz(-9, 9); return [f(a) + ' + ' + pn(b) + ' × ' + pn(c), a + b * c, pn(b) + ' × ' + pn(c) + ' = ' + f(b * c) + '; ' + f(a) + ' + ' + pn(b * c) + ' = ' + f(a + b * c) + '.']; });
    N1.push(() => { const c = nz(-6, 6), s = nz(-9, 9), a = ri(-30, 30), b = c * s - a; return ['(' + f(a) + ' + ' + pn(b) + ') : ' + pn(c), s, '(' + f(a) + ' + ' + pn(b) + ') = ' + f(a + b) + '; ' + f(a + b) + ' : ' + pn(c) + ' = ' + f(s) + '.']; });
    N1.push(() => { const a = nz(-9, 9), b = nz(-9, 9), c = nz(-9, 9); return [f(a) + ' − ' + pn(b) + ' × ' + pn(c), a - b * c, pn(b) + ' × ' + pn(c) + ' = ' + f(b * c) + '; ' + f(a) + ' − ' + pn(b * c) + ' = ' + f(a - b * c) + '.']; });
    // l2: nested / longer
    const N2 = [];
    N2.push(() => { const a = nz(-9, 9), b = nz(-9, 9), c = nz(-9, 9), d = nz(-9, 9); return [f(a) + ' + ' + pn(b) + ' × ' + pn(c) + ' − ' + pn(d), a + b * c - d, pn(b) + ' × ' + pn(c) + ' = ' + f(b * c) + '; ' + f(a) + ' + ' + pn(b * c) + ' − ' + pn(d) + ' = ' + f(a + b * c - d) + '.']; });
    N2.push(() => { const c = nz(-5, 5), s = nz(-9, 9), x = nz(-9, 9), y = nz(-9, 9); const inner = x - y; if (inner === 0) return N2[0](); const top = inner * c * s; return [f(top) + ' : (' + f(x) + ' − ' + pn(y) + ') : ' + pn(c), s, '(' + f(x) + ' − ' + pn(y) + ') = ' + f(inner) + '; ' + f(top) + ' : ' + pn(inner) + ' = ' + f(c * s) + '; ' + f(c * s) + ' : ' + pn(c) + ' = ' + f(s) + '.']; });
    N2.push(() => { const a = nz(-9, 9), b = nz(-9, 9), c = nz(-9, 9); const e = pick([-1, 1]) * ri(2, 6); return [f(a) + ' × (' + f(b) + ' + ' + pn(c) + ') − ' + pn(e), a * (b + c) - e, '(' + f(b) + ' + ' + pn(c) + ') = ' + f(b + c) + '; ' + f(a) + ' × ' + pn(b + c) + ' = ' + f(a * (b + c)) + '; ' + f(a * (b + c)) + ' − ' + pn(e) + ' = ' + f(a * (b + c) - e) + '.']; });
    N2.push(() => { const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5); return [f(a) + ' + ' + pn(b) + ' × ' + pn(c) + ' − ' + pn(d) + ' × ' + pn(a), a + b * c - d * a, pn(b) + ' × ' + pn(c) + ' = ' + f(b * c) + ' and ' + pn(d) + ' × ' + pn(a) + ' = ' + f(d * a) + '; ' + f(a) + ' + ' + pn(b * c) + ' − ' + pn(d * a) + ' = ' + f(a + b * c - d * a) + '.']; });
    const list = l === 0 ? T1 : l === 1 ? N1 : N2; const [e, v, st] = pick(list)();
    return nu(p('Calculate <b>' + e + '</b>'), v, 'Brackets first, then × and :, then + and −. Write down every step.', st, { needStep: true });
  },
  function shopCost(l) {
    const t = l === 0 ? 0 : l === 1 ? pick([0, 1]) : pick([1, 2]); if (t === 0) { const s = LR(l, 3, 9), r = LR(l, 2, 6), n = LR(l, 3, 8); return nu(p('A taxi costs <b>€' + s + '</b> to start and then <b>€' + r + '</b> for every kilometre. What do you pay for <b>' + n + ' km</b> (in €)?'), s + r * n, 'Multiply first, then add. Write the calculation as ' + s + ' + ' + r + ' × ' + n + '.', s + ' + ' + r + ' × ' + n + ' = ' + s + ' + ' + r * n + ' = ' + (s + r * n) + '.'); }
    if (t === 1) { const a = pick([6.75, 4.5, 2.25, 8.5, 3.75]), b = pick([0.5, 0.25, 0.75, 1.5]), n = ri(3, 6); const r = rd(n * (a + b)); return nu(p('A sandwich costs <b>€' + a.toFixed(2) + '</b> and a drink costs <b>€' + b.toFixed(2) + '</b>. You buy <b>' + n + ' sandwiches and ' + n + ' drinks</b>. What do you pay in total (in €)?'), r, 'Write one calculation with brackets: ' + n + ' × (' + a + ' + ' + b + ').', n + ' × (' + a + ' + ' + b + ') = ' + n + ' × ' + rd(a + b) + ' = ' + r + '.'); }
    const a = ri(5, 20), r1 = ri(2, 8), n = ri(2, 6), d = ri(1, a - 1); return nu(p('You earn <b>€' + a + '</b> as a start bonus, plus <b>€' + r1 + '</b> for every job. You do <b>' + n + ' jobs</b> and then pay <b>€' + d + '</b> for your bike. How much money do you have left (in €)?'), a + r1 * n - d, 'Multiplication first, then add and subtract from left to right.', a + ' + ' + r1 + ' × ' + n + ' − ' + d + ' = ' + a + ' + ' + r1 * n + ' − ' + d + ' = ' + (a + r1 * n - d) + '.');
  },
  function fahrenheit(l) {
    if (l === 2 && Math.random() < 0.5) { const k = ri(-8, 14), C = 5 * k, F = 32 + 9 * k; return nu(p('Convert degrees Celsius to degrees Fahrenheit with <b>F = 9 × C : 5 + 32</b>. Calculate F for <b>C = ' + f(C) + '</b>.'), F, 'First multiply C by 9 and divide by 5. Then add 32.', '9 × ' + pn(C) + ' = ' + f(9 * C) + '; ' + f(9 * C) + ' : 5 = ' + f(9 * C / 5) + '; ' + f(9 * C / 5) + ' + 32 = ' + f(F) + ' °F.'); }
    const k = l === 0 ? ri(1, 10) : l === 1 ? ri(-9, -1) : ri(-14, 14), F = 32 + 9 * k, C = 5 * k;
    return nu(p('Convert degrees Fahrenheit to degrees Celsius with <b>C = 5 × (F − 32) : 9</b>. Calculate C for <b>F = ' + f(F) + '</b>.'), C, 'First do the brackets: F − 32. Then multiply by 5 and divide by 9.', '(' + f(F) + ' − 32) = ' + f(F - 32) + '; 5 × ' + pn(F - 32) + ' = ' + f(5 * (F - 32)) + '; ' + f(5 * (F - 32)) + ' : 9 = ' + f(C) + ' °C.');
  },
  function missingOperand(l) {
    const t = l === 0 ? 1 : l === 1 ? pick([0, 1]) : pick([0, 2, 2]); const m = l === 0 ? 5 : l === 1 ? 9 : 12; let html, ans, steps;
    if (t === 0) { const b = pick([-5, -4, -3, -2, 2, 3, 4, 5]), q = nz(-m, m), a = b * q, r = nz(-m, m), x = q - r; html = f(a) + ' : ' + pn(b) + ' − ? = ' + f(r); ans = x; steps = f(a) + ' : ' + pn(b) + ' = ' + f(q) + '. Then ' + f(q) + ' − ? = ' + f(r) + ', so ? = ' + f(q) + ' − ' + pn(r) + ' = ' + f(x) + '.'; }
    else if (t === 1) { const a = nz(-m, m), x = nz(-m, m); let b; do { b = nz(-m, m); } while (Math.abs(b) < 2); html = f(a) + ' × ' + pn(b) + ' + ? = ' + f(a * b + x); ans = x; steps = f(a) + ' × ' + pn(b) + ' = ' + f(a * b) + '. Then ' + f(a * b) + ' + ? = ' + f(a * b + x) + ', so ? = ' + f(x) + '.'; }
    else { const c = nz(-6, 6), x = nz(-m, m), b = nz(-m, m), r = b + c * x; html = f(b) + ' + ' + pn(c) + ' × ? = ' + f(r); ans = x; steps = 'Work backwards. Something was added to ' + f(b) + ' to get ' + f(r) + ', so ' + pn(c) + ' × ? = ' + f(r) + ' − ' + pn(b) + ' = ' + f(r - b) + '. So ? = ' + f(r - b) + ' : ' + pn(c) + ' = ' + f(x) + '.'; }
    return nu(p('Which number must replace the question mark?<br><b>' + html + '</b>'), ans, 'Do the part you can calculate first. Then work backwards.', steps);
  },
  function seqNext(l) {
    const t = l === 0 ? 1 : l === 1 ? pick([0, 1, 1]) : pick([0, 2, 3, 3]); let seq, nxt, rule;
    if (t === 0) { const a = nz(-4, 4), r = pick([2, -2, 3, -3]); seq = [0, 1, 2, 3].map(i => a * Math.pow(r, i)); nxt = [a * Math.pow(r, 4), a * Math.pow(r, 5)]; rule = 'Every time you multiply by ' + pn(r) + '.'; }
    else if (t === 1) { const d = l === 0 ? ri(2, 6) : nz(-9, 9); const a = l === 0 ? ri(0, 15) : ri(-20, 20); seq = [0, 1, 2, 3].map(i => a + d * i); nxt = [a + 4 * d, a + 5 * d]; rule = 'Every time you ' + (d > 0 ? 'add ' + d : 'subtract ' + (-d)) + '.'; }
    else if (t === 2) { const a = pick([1024, 512, -512, 256, 2048]), r = pick([-2, 2]); seq = [0, 1, 2, 3].map(i => a / Math.pow(r, i)); nxt = [a / Math.pow(r, 4), a / Math.pow(r, 5)]; rule = 'Every time you divide by ' + pn(r) + '.'; }
    else { const a = ri(12, 20); seq = [a, a - 1, a - 3, a - 6, a - 10]; nxt = [a - 15, a - 21]; rule = 'The steps get bigger: −1, −2, −3, −4, then −5 and −6.'; }
    return Object.assign(nu(p('Give the <b>next two numbers</b> of this number series:<br><b>' + seq.map(f).join(' ; ') + ' ; … </b>'), nxt, 'Find the rule: look at how you get from one number to the next.', rule + ' Next numbers: ' + nxt.map(f).join(' and ') + '.'), { type: 'multi', fields: ['next number', 'the number after that'] });
  }
];
XG['1.2'] = [
  function bigOrder(l) {
    const a = nz(-9, 9), b = nz(-9, 9), c = nz(-9, 9), d = nz(-9, 9), e = nz(-5, 5); const v = (a - b) * c + d * e - (-b);
    return nu(p('Calculate <b>(' + f(a) + ' − ' + pn(b) + ') × ' + pn(c) + ' + ' + pn(d) + ' × ' + pn(e) + ' − ' + pn(-b) + '</b>'), v, 'Brackets first. Then both multiplications. Then work from left to right.', '(' + f(a) + ' − ' + pn(b) + ') = ' + f(a - b) + '; ' + pn(a - b) + ' × ' + pn(c) + ' = ' + f((a - b) * c) + '; ' + pn(d) + ' × ' + pn(e) + ' = ' + f(d * e) + '; ' + f((a - b) * c) + ' + ' + pn(d * e) + ' − ' + pn(-b) + ' = ' + f(v) + '.', { needStep: true });
  },
  function decimalMul(l) {
    const a = pick([-1, 1]) * rd(ri(11, 99) / 10), b = pick([-1, 1]) * pick([0.5, 0.2, 0.4, 2.5, 1.5]), c = pick([-1, 1]) * pick([0.3, 1.2, 0.6, 4, 0.5]); const ab = rd(a * b), r = rd(ab * c);
    const neg_ = [a, b, c].filter(x => x < 0).length;
    return nu(p('Calculate <b>' + f(a) + ' × ' + pn(b) + ' × ' + pn(c) + '</b>'), r, 'Work from left to right. First multiply without the minuses and without the comma, then put the comma back. Count the minuses: an even number gives plus, an odd number gives minus.', f(a) + ' × ' + pn(b) + ' = ' + f(ab) + '<br>' + f(ab) + ' × ' + pn(c) + ' = ' + f(r) + '<br>(' + neg_ + ' minus' + (neg_ === 1 ? '' : 'es') + ', so the answer is ' + (r < 0 ? 'negative' : 'positive') + ')');
  }
];

/* ================= 1.3 Fractions: simplifying, mixed numbers, adding and subtracting ================= */
const mt = (ds, mw) => { const d = pick(ds); return impr(ri(1, mw), ri(1, d - 1), d); };
const ord = n => n + ((n % 100 >= 11 && n % 100 <= 13) ? 'th' : ['th', 'st', 'nd', 'rd', 'th', 'th', 'th', 'th', 'th', 'th'][n % 10]);
const grp = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
G['1.3'] = [
  function fracOnLine(l) {
    if (l >= 2) {   // spicy: on the negative side of the number line
      const den = pick([3, 4, 5]), lo = -ri(2, 4), a = pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => i % den && i < 2 * den)), r = rat(lo * den + a, den);
      return Object.assign(ex(p('Which fraction does the arrow point to? Give an improper fraction (like −7/4) or a mixed fraction (like −1 3/4).') + nlSVG(lo, 1 / den, [0, den, 2 * den].filter(x => x <= 10), a, v => f(Math.round(v))), rs(r), 'any', 'Between two whole numbers the line is cut in ' + den + ' equal parts. Count from the whole number on the right of the arrow, back to the left.', 'Each step is ' + frn(1, den) + '. The arrow is ' + (den - a % den) + ' step' + (den - a % den > 1 ? 's' : '') + ' to the left of ' + f(lo + Math.ceil(a / den)) + ', so it is at ' + MXd(r) + (Math.abs(r[0]) > r[1] ? ' = ' + FR(r) : '') + '.'), { ansText: MXd(r) });
    }
    const den = l === 0 ? 4 : l === 1 ? pick([3, 4, 5]) : pick([6, 7, 8]); let a; do { a = l === 2 ? ri(2, 10) : ri(1, 10); } while (a % den === 0);
    const r = rat(a, den);
    return Object.assign(ex(p('Which fraction does the arrow point to? Give an improper fraction (like 7/4) or a mixed fraction (like 1 3/4).') + nlSVG(0, 1 / den, [0, den, 2 * den].filter(x => x <= 10), a), rs(r), 'any', 'Between two whole numbers the line is cut in ' + den + ' equal parts. Count the parts from 0.', 'The line is cut in ' + den + ' parts per whole number, so each step is ' + frn(1, den) + '. The arrow is at step ' + a + ': ' + frn(a, den) + (a > den ? ' = ' + MXd(r) : '') + '.'), { ansText: frn(a, den) + (a > den ? ' = ' + MXd(r) : '') });
  },
  function simplifyFrac(l) {
    if (l >= 2) {   // spicy: first find the fraction in a story
      let q, a, k; do { q = pick([4, 5, 6, 7, 8, 9]); a = ri(1, q - 1); k = ri(3, 9); } while (gcd(a, q) > 1); const T_ = q * k, A = a * k, B = T_ - A, r = rat(B, T_), c = pick([['In a class of ' + T_ + ' students, ' + A + ' come by bike.', 'does <b>not</b> come by bike', 'students'], ['A box has ' + T_ + ' chocolates. ' + A + ' of them are dark.', 'is <b>not</b> dark', 'chocolates'], ['A book has ' + T_ + ' pages. Mila has read ' + A + ' pages.', 'has she <b>not</b> read yet', 'pages']]);
      return rq(p(c[0] + ' Which fraction of the ' + c[2] + ' ' + c[1] + '? Give your answer in its simplest form. ' + AF), r, 'lowest', 'First calculate how many are left. Then write them as a fraction of all ' + T_ + ' ' + c[2] + ', and simplify.', T_ + ' − ' + A + ' = ' + B + ' ' + c[2] + '. That is ' + frn(B, T_) + '. Divide both by ' + gcd(B, T_) + ': ' + frn(B, T_) + ' = ' + FR(r) + '.', { needStep: true });
    }
    let q, pp, k; if (l === 0) { q = ri(2, 6); pp = ri(1, q - 1); k = ri(2, 6); } else if (l === 1) { q = ri(2, 9); pp = ri(1, 3 * q); k = ri(2, 9); } else { q = ri(2, 12); pp = ri(1, 3 * q); k = ri(3, 12); }
    if (l >= 1 && Math.random() < 0.3) { q = 1; pp = ri(2, 9); k = ri(2, 9); }
    const neg = l >= 1 && Math.random() < 0.4; const r = rat((neg ? -1 : 1) * pp, q); const n = pp * k * (neg ? -1 : 1), d = q * k;
    const g = gcd(Math.abs(n), d);
    return rq(p('Write <b>' + (neg ? '−' : '') + fr(pp * k, d) + '</b> in its simplest form. ' + AF), r, 'lowest', 'Divide the numerator and the denominator by the same number (the biggest one that fits in both). Example: 6/9: divide by 3 → 2/3.', 'Divide the numerator and the denominator by ' + g + ': ' + (neg ? '−' : '') + fr(pp * k, d) + ' = ' + FR(r) + '.');
  },
  function toMixed(l) {
    if (l >= 2) {   // spicy: first multiply, then write it as a mixed fraction
      let d, n, k, r; do { d = pick([3, 4, 5, 6, 8]); n = ri(2, d - 1); k = ri(5, 19); r = rat(n * k, d); } while (gcd(n, d) > 1 || r[1] === 1); const w = Math.floor(n * k / d), rest = n * k % d;
      return rq(p('A pizza is cut into ' + d + ' equal slices. <b>' + k + ' children</b> each eat <b>' + n + ' slices</b>. How many pizzas is that together? Give a <b>mixed fraction</b>. ' + AF), r, 'mixed', 'First calculate the number of slices. ' + d + ' slices make one whole pizza.', k + ' × ' + n + ' = ' + n * k + ' slices. ' + n * k + ' : ' + d + ' = ' + w + ' remainder ' + rest + ', so ' + fr(n * k, d) + ' = ' + mixed(w, rest, d) + (r[1] !== d ? ' = ' + MXd(r) : '') + ' pizzas.', { needStep: true });
    }
    let d, n; do { d = ri(2, l === 0 ? 6 : 12); n = ri(1, d - 1); } while (gcd(n, d) > 1); const w = ri(1, l === 2 ? 25 : 9), neg = l >= 1 && Math.random() < 0.4; const num = w * d + n; const r = rat((neg ? -1 : 1) * num, d);
    return rq(p('Write <b>' + (neg ? '−' : '') + fr(num, d) + '</b> as a <b>mixed fraction</b>. ' + AF), r, 'mixed', 'Divide the top number by the bottom number. The answer is the whole number. What is left over goes on top. Example: 7/3: 7 : 3 = 2 remainder 1, so 2 1/3.', num + ' : ' + d + ' = ' + w + ' remainder ' + n + ', so ' + (neg ? '−' : '') + fr(num, d) + ' = ' + (neg ? '−' : '') + mixed(w, n, d) + '.');
  },
  function toImproper(l) {
    if (l >= 2) {   // spicy: a mixed fraction in a story, with an extra step
      const d = pick([3, 4, 5, 6, 8]), w = ri(4, 12), n = ri(1, d - 1), all = w * d + n, u = ri(5, all - 4), g = pick([['A baker has ' + mixed(w, n, d) + ' cakes. Every slice is ' + fr(1, d) + ' of a cake. He sells ' + u + ' slices.', 'slices'], ['A can holds ' + mixed(w, n, d) + ' litres of lemonade. Every glass holds ' + fr(1, d) + ' litre. The children drink ' + u + ' glasses.', 'glasses']]); if (gcd(n, d) > 1) return toImproper(l);
      return nu(p(g[0] + ' How many ' + g[1] + ' are left?'), all - u, 'First write ' + mixed(w, n, d) + ' as one fraction. The top number tells how many ' + g[1] + ' there are.', mixed(w, n, d) + ' = ' + fr(all, d) + ', because ' + w + ' × ' + d + ' + ' + n + ' = ' + all + '. So there are ' + all + ' ' + g[1] + '. Left: ' + all + ' − ' + u + ' = ' + (all - u) + '.', { needStep: true });
    }
    let d, n; do { d = ri(2, l === 0 ? 6 : 9); n = ri(1, d - 1); } while (gcd(n, d) > 1); const w = ri(1, l === 2 ? 40 : 9), neg = l >= 1 && Math.random() < 0.4; const num = w * d + n;
    return rq(p('Write <b>' + (neg ? '−' : '') + mixed(w, n, d) + '</b> as <b>one fraction</b> (an improper fraction). Type it like 7/4.'), rat((neg ? -1 : 1) * num, d), 'improper', 'Whole number × bottom number + top number = new top number. Example: 2 1/3 = (2 × 3 + 1)/3 = 7/3.', w + ' × ' + d + ' + ' + n + ' = ' + num + ', so ' + (neg ? '−' : '') + mixed(w, n, d) + ' = ' + (neg ? '−' : '') + fr(num, d) + '.');
  },
  function likeAdd(l) {
    if (l >= 2) {   // spicy: a whole number minus two fractions
      let d, w, a, b; do { d = ri(4, 12); w = ri(2, 5); a = ri(1, d - 1); b = ri(1, d - 1); } while (a === b || a + b === d); const t = w * d - a - b, r = rat(t, d);
      return rq(p('Calculate <b>' + w + ' − ' + fr(a, d) + ' − ' + fr(b, d) + '</b>. ' + AF), r, 'lowest', 'Write the whole number as a fraction with the same bottom number. Example: 2 = 14/7.', w + ' = ' + fr(w * d, d) + '<br>' + fr(w * d, d) + ' − ' + fr(a, d) + ' − ' + fr(b, d) + ' = ' + frn(t, d) + (r[1] !== d ? ' = ' + FR(r) : ''), { needStep: true });
    }
    const d = ri(3, l === 0 ? 8 : 12); const k = l === 0 ? 2 : 3; const ns = Array.from({ length: k }, () => ri(1, d - 1)); let sg_ = ns.map((_, i) => i === 0 ? 1 : pick([1, -1]));
    let tot = 0; ns.forEach((n, i) => tot += sg_[i] * n); if (tot <= 0) { sg_ = ns.map(() => 1); tot = ns.reduce((a, c) => a + c, 0); } const r = rat(tot, d);
    const html = ns.map((n, i) => (i === 0 ? '' : sg_[i] > 0 ? ' + ' : ' − ') + fr(n, d)).join('');
    return rq(p('Calculate <b>' + html + '</b>. ' + AF), r, 'lowest', 'The bottom numbers are the same: only add or subtract the top numbers. The bottom number stays. Example: 2/7 + 3/7 = 5/7.', ns.map((n, i) => (i === 0 ? '' : sg_[i] > 0 ? ' + ' : ' − ') + n).join('') + ' = ' + tot + ', so ' + frn(tot, d) + (r[1] !== d || r[0] !== tot ? ' = ' + FR(r) : '') + '.');
  },
  function mixedLike(l) {
    const d = pick([3, 4, 5, 6, 7, 8, 9]); let a = impr(ri(1, 6), ri(1, d - 1), d, l >= 1 && Math.random() < 0.4), b = impr(ri(1, 6), ri(1, d - 1), d, l >= 2 && Math.random() < 0.5); const sub = Math.random() < 0.5;
    if (sub && a[0] * b[1] === b[0] * a[1]) b = radd(b, [1, b[1]]);
    const r = sub ? rsub(a, b) : radd(a, b);
    if (!isMixed(r)) return mixedLike(l);
    return rq(p('Calculate <b>' + T(a, true) + (sub ? ' − ' : ' + ') + TP(b, true) + '</b> and give the answer as a <b>mixed fraction</b>. ' + AF), r, 'mixed', 'Turn both numbers into improper fractions, or calculate the whole numbers and the fractions separately.', 'As improper fractions: ' + FR(a) + (sub ? ' − ' : ' + ') + TP(b) + '. ' + addSteps(a, b, sub) + (Math.abs(r[0]) > r[1] && r[1] !== 1 ? ' As a mixed fraction: ' + MXd(r) + '.' : ''));
  },
  function missingFrac(l) {
    if (l >= 2) {   // spicy: different denominators
      const d1 = pick([2, 3, 4, 5]), d2 = d1 * pick([2, 3]); let a, x, c; do { a = impr(ri(1, 4), ri(1, d1 - 1), d1); x = impr(ri(0, 3), ri(1, d2 - 1), d2); c = radd(a, x); } while (x[1] === 1 || c[1] === 1 || x[1] === a[1] || c[1] === a[1]);
      const back = Math.random() < .5, X = back ? c : x;
      if (back) return rq(p('Which number must replace the question mark?<br><b>?</b> − ' + T(a, true) + ' = ' + T(x, true) + '<br>' + AF), c, 'lowest', 'Work backwards: the opposite of subtracting is adding.', '? = ' + T(x, true) + ' + ' + T(a, true) + ' = ' + FR(x) + ' + ' + FR(a) + '. ' + addSteps(x, a, false));
      return rq(p('Which number must replace the question mark?<br>' + T(a, true) + ' + <b>?</b> = ' + T(c, true) + '<br>' + AF), x, 'lowest', 'Work backwards: subtract. Make the bottom numbers the same first.', '? = ' + T(c, true) + ' − ' + T(a, true) + ' = ' + FR(c) + ' − ' + FR(a) + '. ' + addSteps(c, a, true));
    }
    const d = pick([4, 5, 6, 7, 8, 9, 11]); let a, c; if (l === 0) { a = rat(ri(1, d - 2), d); c = rat(ri(a[0] * d / a[1] + 1, d - 1), d); const an = ri(1, d - 2), cn = ri(an + 1, d - 1); a = rat(an, d); c = rat(cn, d); }
    else { a = impr(ri(1, 6), ri(1, d - 1), d); c = impr(ri(1, 6), ri(1, d - 1), d); }
    const sum = l > 0; let x, html; if (!sum) { x = rsub(c, a); html = T(a, true) + ' + <b>?</b> = ' + T(c, true); } else { const big = radd(a, impr(ri(1, 4), ri(1, d - 1), d)); x = rsub(big, a); html = T(a, true) + ' + <b>?</b> = ' + T(big, true); }
    return rq(p('Which number must replace the question mark?<br>' + html + '<br>' + AF), x, 'lowest', 'Work backwards: subtract.', 'The missing number is the difference: ' + (sum ? '' : '') + 'the right-hand side minus the number on the left. ' + 'Answer: ' + FR(x) + '.');
  },
  function equivFrac(l) {
    if (l >= 2) {   // spicy: you must simplify first
      let q, a, k, m; do { q = pick([2, 3, 4, 5, 7]); a = ri(1, q - 1); k = ri(2, 6); m = ri(3, 9); } while (gcd(a, q) > 1 || k === m || m % k === 0 || k % m === 0); const top = Math.random() < .5;
      return nu(p('Fill in the missing number: <b>' + fr(a * k, q * k) + ' = ' + (top ? fr('?', q * m) : fr(a * m, '?')) + '</b>'), top ? a * m : q * m, 'You cannot go from one fraction to the other in one step. Simplify the first fraction, then multiply.', 'Simplify: divide by ' + k + ', so ' + fr(a * k, q * k) + ' = ' + fr(a, q) + '. Then multiply by ' + m + ': ' + (top ? a + ' × ' + m + ' = ' + a * m : q + ' × ' + m + ' = ' + q * m) + '.', { noStep: true });
    }
    const q = pick([2, 3, 4, 5, 6, 7, 8, 9]), pp = ri(1, q - 1), k = ri(2, l === 0 ? 5 : 9); const missingTop = Math.random() < 0.6;
    return nu(p('Fill in the missing number: <b>' + (missingTop ? fr(pp, q) + ' = ' + fr('?', q * k) : fr('?', q) + ' = ' + fr(pp * k, q * k)) + '</b>'), missingTop ? pp * k : pp, 'Multiply (or divide) the numerator and the denominator by the same number. Example: 2/3 = 4/6, because 2 × 2 = 4 and 3 × 2 = 6.', missingTop ? 'The denominator ' + q + ' × ' + k + ' = ' + q * k + ', so the numerator must also be multiplied by ' + k + ': ' + pp + ' × ' + k + ' = ' + pp * k + '.' : 'The denominator went from ' + q * k + ' to ' + q + ' (÷ ' + k + '), so ' + pp * k + ' : ' + k + ' = ' + pp + '.');
  },
  function compareFrac(l) {
    let a, b; if (l === 0) { const d = ri(4, 12); const x = ri(1, d - 1); let y; do { y = ri(1, d - 1); } while (y === x); a = rat(x, d); b = rat(y, d); a = [x, d]; b = [y, d]; }
    else if (l === 1) { const d1 = pick([2, 3, 4, 5, 6]), m = ri(2, 4), d2 = d1 * m; a = [ri(1, d1 - 1), d1]; b = [ri(1, d2 - 1), d2]; }
    else { const d1 = pick([5, 7, 9, 8, 11]), d2 = pick([3, 4, 6, 9, 10, 12]); a = [ri(1, d1 - 1), d1]; b = [ri(1, d2 - 1), d2]; }
    const L = lcm(a[1], b[1]); const x = a[0] * L / a[1], y = b[0] * L / b[1]; if (x === y) b = [b[0] + 1 > b[1] ? b[0] - 1 : b[0] + 1, b[1]];
    const x2 = a[0] * L / a[1], y2 = b[0] * L / (b[1]); const LL = lcm(a[1], b[1]); const xx = a[0] * (LL / a[1]), yy = b[0] * (LL / b[1]);
    const right = xx < yy ? '<' : '>';
    return ch(p('Which symbol makes this true (&lt; or &gt;)?<br><b>' + fr(a[0], a[1]) + ' ? ' + fr(b[0], b[1]) + '</b>'), right, [right === '<' ? '>' : '<'], a[1] === b[1] ? 'Same bottom number: the bigger top number is the bigger fraction. Example: 5/7 &gt; 2/7.' : 'First make the bottom numbers the same. Example: 1/2 and 2/3: 3/6 and 4/6, so 2/3 is bigger.', a[1] === b[1] ? 'Same denominator ' + a[1] + ': compare ' + a[0] + ' and ' + b[0] + '.' : 'Common denominator ' + LL + ': ' + frn(a[0], a[1]) + ' = ' + frn(xx, LL) + ' and ' + frn(b[0], b[1]) + ' = ' + frn(yy, LL) + '. So ' + frn(a[0], a[1]) + ' ' + right + ' ' + frn(b[0], b[1]) + '.');
  },
  function addUnlike(l) {
    let a, b, c = null; const sub = Math.random() < 0.45;
    if (l === 0) { const d1 = pick([2, 3, 4, 5]), m = pick([2, 3, 4]); a = properFrac([d1]); b = properFrac([d1 * m]); if (Math.random() < 0.5) [a, b] = [b, a]; }
    else { const ds = shuffle([3, 4, 5, 6, 7, 8, 9, 10, 12]); a = rat(ri(1, ds[0] - 1), ds[0]); b = rat(ri(1, ds[1] - 1), ds[1]); if (l === 2 && Math.random() < 0.6) c = rat(ri(1, ds[2] - 1), ds[2]); if (a[1] === b[1]) return addUnlike(l); }
    let r, html, st; if (c) { const s2 = Math.random() < 0.5; r = rsub(radd(a, b), c); r = s2 ? r : radd(radd(a, b), c); html = T(a) + ' + ' + T(b) + (s2 ? ' − ' : ' + ') + T(c); const ab = radd(a, b); st = 'First ' + T(a) + ' + ' + T(b) + ': ' + addSteps(a, b, false) + ' Then ' + addSteps(ab, c, s2); }
    else { r = sub ? rsub(a, b) : radd(a, b); html = T(a) + (sub ? ' − ' : ' + ') + T(b); st = addSteps(a, b, sub); }
    return rq(p('Calculate <b>' + html + '</b>. ' + AF), r, 'lowest', 'First make the bottom numbers the same (find a number that both fit in). Then add or subtract the top numbers. Example: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.', st);
  },
  function landUse(l) {
    const d1 = pick([4, 5, 6, 8, 10, 12, 20]), d2 = pick([3, 7, 9, 14, 15, 10, 12]); let a = rat(ri(1, d1 - 1), d1), b = rat(ri(1, d2 - 1), d2); if (a[1] === b[1]) return landUse(l); const s = radd(a, b); if (s[0] >= s[1]) { a = rat(1, d1); b = rat(1, d2); }
    const tot = radd(a, b); const rest = rsub([1, 1], tot); const askRest = l >= 1 && Math.random() < 0.6;
    return rq(p('A farmer uses <b>' + T(a) + '</b> of his land for potatoes and <b>' + T(b) + '</b> for sugar beets. ' + (askRest ? 'What fraction of the land is <b>not</b> used for these two crops?' : 'What fraction of the land is used for these two crops together?') + '<br>' + AF), askRest ? rest : tot, 'lowest', askRest ? 'The whole land is 1. Subtract the used part.' : 'Add the two fractions.', addSteps(a, b, false) + (askRest ? ' The rest is 1 − ' + FR(tot) + ' = ' + FR(rest) + '.' : ''));
  },
  function mixedUnlike(l) {
    const d1 = pick(l === 0 ? [2, 4, 3, 6] : [3, 4, 5, 6, 7, 8, 9, 10, 11]), d2 = l === 0 ? d1 * pick([1, 2]) : pick([3, 4, 5, 6, 8, 9, 10, 12]); let a = impr(ri(1, 6), ri(1, d1 - 1), d1, l >= 2 && Math.random() < 0.35), b = impr(ri(1, 6), ri(1, d2 - 1), d2, l >= 2 && Math.random() < 0.25); const sub = Math.random() < 0.5; if (sub && a[0] * b[1] === b[0] * a[1]) b = radd(b, [1, b[1]]); const r = sub ? rsub(a, b) : radd(a, b);
    if (!isMixed(r)) return mixedUnlike(l);
    return rq(p('Calculate <b>' + T(a, true) + (sub ? ' − ' : ' + ') + TP(b, true) + '</b> and give the answer as a <b>mixed fraction</b>. ' + AF), r, 'mixed', 'Turn both mixed fractions into one fraction each (2 1/3 = 7/3). Make the bottom numbers the same. Calculate. Turn the answer back into a mixed fraction.', FR(a) + (sub ? ' − ' : ' + ') + TP(b) + '. ' + addSteps(a, b, sub) + (r[1] !== 1 && Math.abs(r[0]) > r[1] ? ' As a mixed fraction: ' + MXd(r) + '.' : ''));
  },
  function pyramid(l) {
    const dsets = l === 0 ? [[2, 4, 4], [3, 6, 6], [5, 10, 5]] : [[5, 30, 15], [4, 6, 12], [3, 5, 15], [6, 4, 12], [7, 14, 2]]; const ds = pick(dsets); const a = rat(ri(1, ds[0] - 1), ds[0]), b = rat(ri(1, ds[1] - 1), ds[1]), c = rat(ri(1, ds[2] - 1), ds[2]);
    const m1 = radd(a, b), m2 = radd(b, c), top = radd(m1, m2);
    return rq(p('In a <b>number pyramid</b> every box is the <b>sum</b> of the two boxes below it. The bottom row is <b>' + T(a) + '</b>, <b>' + T(b) + '</b>, <b>' + T(c) + '</b>. What is the number in the <b>top</b> box?<br>' + AF), top, 'lowest', 'First find the two boxes in the middle row. Then add those two.', 'Left box: ' + addSteps(a, b, false) + ' Right box: ' + addSteps(b, c, false) + ' Top: ' + addSteps(m1, m2, false));
  }
];
XG['1.3'] = [
  function threeMixed(l) {
    const a = mt([3, 4, 5], 5), b = impr(ri(1, 5), ri(1, 6), pick([7, 8, 9])), c = impr(ri(1, 4), ri(1, 2), pick([3, 5, 6])); const r = rsub(radd(a, b), c);
    if (!isMixed(r)) return threeMixed(l);
    return rq(p('Calculate <b>' + T(a, true) + ' + ' + T(b, true) + ' − ' + T(c, true) + '</b> and give the answer as a mixed fraction. ' + AF), r, 'mixed', 'Turn every mixed fraction into one fraction (2 1/3 = 7/3). Make all three bottom numbers the same.', 'Improper fractions: ' + FR(a) + ' + ' + FR(b) + ' − ' + FR(c) + '. ' + addSteps(a, b, false) + ' Then ' + addSteps(radd(a, b), c, true) + ' As a mixed fraction: ' + MXd(r) + '.');
  },
  function remainingTrip(l) {
    const d1 = pick([3, 4, 5, 6]), d2 = pick([7, 8, 9, 10, 12]); const a = rat(ri(1, d1 - 1), d1), b = rat(ri(1, d2 - 1), d2); const used = radd(a, b); if (used[0] >= used[1]) return XG['1.3'][1](l);
    const rest = rsub([1, 1], used);
    return rq(p('On Monday you read <b>' + T(a) + '</b> of a book. On Tuesday you read <b>' + T(b) + '</b> of the book. What fraction of the book is <b>still left</b>?<br>' + AF), rest, 'lowest', 'Add what you have read. Subtract from 1 (the whole book).', addSteps(a, b, false) + ' Left: 1 − ' + FR(used) + ' = ' + FR(rest) + '.');
  }
];

/* ================= 1.4 Multiplying and dividing fractions ================= */
G['1.4'] = [
  function fracTimesInt(l) {
    const mxd = l >= 1 && Math.random() < 0.4; const neg = l >= 1 && Math.random() < 0.4; const intFirst = Math.random() < 0.4; let a;
    if (mxd) a = mt([2, 3, 4, 5], 4); else a = properFrac(l === 0 ? [3, 4, 5, 7] : [3, 4, 5, 7, 8, 9]);
    const n = (neg ? -1 : 1) * ri(2, l === 0 ? 5 : 20); const r = rmul(a, [n, 1]);
    const html = intFirst ? f(n) + ' × ' + T(a, mxd) : TP(a, mxd) + ' × ' + pn(n);
    return rq(p('Calculate <b>' + (intFirst ? f(n) + ' × ' + T(a, mxd) : T(a, mxd) + ' × ' + pn(n)) + '</b>. ' + AF), r, 'lowest', 'Write the whole number as a fraction over 1 (4 = 4/1), or multiply the top number by it. Simplify if you can. Example: 2/3 × 4 = 8/3.', (mxd ? 'As an improper fraction: ' + FR(a) + '. ' : '') + FR(a) + ' × ' + pn(n) + ' = ' + frn(a[0] * n, a[1]) + (r[1] !== a[1] || r[0] !== a[0] * n ? ' = ' + FR(r) : '') + '.');
  },
  function fractionOf(l) {
    if (l >= 2) {   // spicy: reversed: from the part back to the whole
      let q, a; do { q = pick([3, 4, 5, 6, 8, 10, 12]); a = ri(2, q - 1); } while (gcd(a, q) > 1); const k = ri(4, 25), c = pick([['Sam has read ' + a * k + ' pages. That is ' + fr(a, q) + ' of the book.', 'How many pages does the book have?'], ['A tank is ' + fr(a, q) + ' full. There are ' + a * k + ' litres in it.', 'How many litres fit in the tank?'], ['Noor has saved €' + a * k + '. That is ' + fr(a, q) + ' of the price of a phone.', 'What is the price of the phone (in €)?']]);
      return nu(p(c[0] + ' ' + c[1]), k * q, 'The amount is ' + a + ' of the ' + q + ' parts. First calculate 1 part, then all ' + q + ' parts.', 'One part (' + fr(1, q) + ') is ' + a * k + ' : ' + a + ' = ' + k + '. The whole is ' + q + ' × ' + k + ' = ' + q * k + '.');
    }
    const q = pick(l === 0 ? [2, 3, 4, 5] : [3, 4, 5, 8, 10, 12]), pp = ri(l === 2 ? 2 : 1, q - 1), k = ri(l === 2 ? 12 : 2, l === 0 ? 20 : 60); const tot = q * k; const things = ['€' + tot, tot + ' km', tot + ' minutes', tot + ' students', tot + ' kg'];
    const unit = pick(['€', 'km', 'minutes', 'students', 'kg']);
    return nu(p('Calculate <b>' + fr(pp, q) + ' of ' + tot + '</b>.'), pp * k, 'Divide by the bottom number first, then multiply by the top number. ("of" means ×) Example: 3/4 of 20: 20 : 4 = 5, then 5 × 3 = 15.', fr(pp, q) + ' × ' + tot + ' = ' + tot + ' : ' + q + ' × ' + pp + ' = ' + k + ' × ' + pp + ' = ' + pp * k + '.');
  },
  function mulFrac(l) {
    let a, b; if (l === 0) { a = properFrac([2, 3, 4, 5, 7]); b = properFrac([2, 3, 5, 7, 8, 9]); }
    else if (l === 1) { a = properFrac([4, 5, 6, 8, 9, 10]); b = properFrac([3, 4, 5, 6, 8, 9, 10]); if (Math.random() < 0.4) a = rat(-a[0], a[1]); }
    else { a = Math.random() < 0.5 ? mt([2, 3, 4, 5], 4) : properFrac([4, 6, 9, 10, 11]); b = Math.random() < 0.6 ? mt([3, 5, 8], 3) : properFrac([5, 6, 7, 8, 11]); if (Math.random() < 0.5) b = rat(-b[0], b[1]); }
    const mx = (x) => x[1] !== 1 && Math.abs(x[0]) > x[1]; const r = rmul(a, b);
    return rq(p('Calculate <b>' + T(a, mx(a)) + ' × ' + TP(b, mx(b)) + '</b>. ' + AF), r, 'lowest', 'Turn mixed fractions into one fraction (2 1/3 = 7/3). Multiply the tops, multiply the bottoms. Then simplify. Example: 2/3 × 3/4 = 6/12 = 1/2.', (mx(a) || mx(b) ? 'Improper fractions: ' + FR(a) + ' × ' + TP(b) + '. ' : '') + frn(a[0], a[1]) + ' × ' + (b[0] < 0 ? '(' + frn(b[0], b[1]) + ')' : frn(b[0], b[1])) + ' = ' + frn(a[0] * b[0], a[1] * b[1]) + (r[1] !== a[1] * b[1] || r[0] !== a[0] * b[0] ? ' = ' + FR(r) : '') + '.');
  },
  function fracOrder(l) {
    let html, r, st; if (l === 0) { const a = nz(-5, -1), b = ri(2, 6), c = rat(ri(1, 4) * 2 + 1, 2); const m = rmul([b, 1], c); r = radd([a, 1], m); html = f(a) + ' + ' + b + ' × ' + T(c); st = b + ' × ' + FR(c) + ' = ' + FR(m) + '; ' + f(a) + ' + ' + FR(m) + ' = ' + FR(r) + '.'; }
    else if (l === 1) { const a = properFrac([3, 5]), b = properFrac([2, 6, 4]), c = properFrac([5, 6, 7]), d = properFrac([5, 4, 3]); const s1 = radd(a, b), m = rmul(s1, c); r = rsub(m, d); html = '(' + T(a) + ' + ' + T(b) + ') × ' + T(c) + ' − ' + T(d); st = 'Brackets: ' + FR(a) + ' + ' + FR(b) + ' = ' + FR(s1) + '. Then ' + FR(s1) + ' × ' + FR(c) + ' = ' + FR(m) + '. Then ' + FR(m) + ' − ' + FR(d) + ' = ' + FR(r) + '.'; }
    else { const m0 = ri(1, 3), a = properFrac([2, 3]), b = impr(ri(1, 3), 1, 2), c = impr(1, 1, pick([2, 3])); const s1 = radd(a, b), m = rmul(s1, c); r = rsub([m0, 1], m); html = m0 + ' − (' + T(a) + ' + ' + T(b, true) + ') × ' + T(c, true); st = 'Brackets: ' + FR(a) + ' + ' + FR(b) + ' = ' + FR(s1) + '. Then × ' + FR(c) + ': ' + FR(m) + '. Then ' + m0 + ' − ' + FR(m) + ' = ' + FR(r) + '.'; }
    return rq(p('Calculate <b>' + html + '</b>. ' + AF), r, 'lowest', 'Do brackets first, then × and :, then + and −. Example: 2 + 3 × 4 = 2 + 12 = 14.', st);
  },
  function fracDivInt(l) {
    const mxd = l >= 1 && Math.random() < 0.4, neg = l >= 2 && Math.random() < 0.4; let a; const n = ri(2, l === 0 ? 6 : 12);
    if (mxd) a = mt([3, 4, 5, 6], 4); else a = properFrac([3, 4, 5, 7, 8, 9, 10, 13]); if (neg) a = rat(-a[0], a[1]);
    const r = rdiv(a, [n, 1]);
    return rq(p('Calculate <b>' + T(a, mxd) + ' : ' + n + '</b>. ' + AF), r, 'lowest', 'Dividing by ' + n + ' is the same as multiplying by ' + fr(1, n) + '.', (mxd ? FR(a) + ' : ' + n + ' = ' : '') + FR(a) + ' × ' + fr(1, n) + ' = ' + frn(a[0], a[1] * n) + (r[1] !== a[1] * n || r[0] !== a[0] ? ' = ' + FR(r) : '') + '.');
  },
  function divFrac(l) {
    let a, b; if (l === 0) { a = rat(ri(2, 10), 1); b = properFrac([2, 3, 4, 5, 8, 10]); }
    else if (l === 1) { a = properFrac([3, 4, 5, 6, 7, 8]); b = properFrac([3, 4, 5, 6, 8, 9]); if (Math.random() < 0.3) a = rat(ri(2, 9), 1); }
    else { a = Math.random() < 0.5 ? mt([3, 5, 6, 10], 4) : properFrac([4, 5, 6, 9]); b = Math.random() < 0.6 ? mt([3, 5, 8], 3) : properFrac([4, 5, 7, 10]); if (Math.random() < 0.5) b = rat(-b[0], b[1]); }
    const mx = x => x[1] !== 1 && Math.abs(x[0]) > x[1]; const r = rdiv(a, b);
    return rq(p('Calculate <b>' + T(a, mx(a)) + ' : ' + TP(b, mx(b)) + '</b>. ' + AF), r, 'lowest', 'Dividing by a fraction is the same as multiplying by the fraction turned upside down. Example: 3/4 : 2/5 = 3/4 × 5/2 = 15/8.', (mx(a) || mx(b) ? 'Improper fractions: ' + FR(a) + ' : ' + TP(b) + '. ' : '') + 'Turned upside down, ' + TP(b) + ' is ' + (b[0] < 0 ? '−' : '') + fr(b[1], Math.abs(b[0])) + '. ' + FR(a) + ' × ' + (b[0] < 0 ? '−' : '') + fr(b[1], Math.abs(b[0])) + ' = ' + FR(r) + '.');
  },
  function fracDivOrder(l) {
    let html, r, st; if (l === 0) { const k = ri(2, 6), a = properFrac([7, 14]), b = rat(ri(1, 6), 14); const s1 = radd(a, b); r = rdiv([k, 1], s1); html = k + ' : (' + T(a) + ' + ' + T(b) + ')'; st = 'Brackets: ' + addSteps(a, b, false) + ' Then ' + k + ' : ' + FR(s1) + ' = ' + k + ' × ' + (s1[0] === 1 ? s1[1] : fr(s1[1], s1[0])) + ' = ' + FR(r) + '.'; }
    else if (l === 1) { const a = properFrac([5, 10]), b = impr(1, 1, 2), c = properFrac([10, 5, 8]); const s1 = radd(a, b); r = rdiv(s1, c); html = '(' + T(a) + ' + ' + T(b, true) + ') : ' + T(c); st = 'Brackets: ' + FR(a) + ' + ' + FR(b) + ' = ' + FR(s1) + '. Then ' + FR(s1) + ' : ' + FR(c) + ' = ' + FR(s1) + ' × ' + fr(c[1], c[0]) + ' = ' + FR(r) + '.'; }
    else { const a = -ri(2, 9), b = properFrac([3, 4]), c = ri(2, 3), d = properFrac([3, 5, 4]); const x1 = rdiv([a, 1], b), x2 = rmul([c, 1], d); r = rsub(x1, x2); html = f(a) + ' : ' + T(b) + ' − ' + c + ' × ' + T(d); st = f(a) + ' : ' + FR(b) + ' = ' + FR(x1) + '; ' + c + ' × ' + FR(d) + ' = ' + FR(x2) + '; ' + FR(x1) + ' − ' + FR(x2) + ' = ' + FR(r) + '.'; }
    return rq(p('Calculate <b>' + html + '</b>. ' + AF), r, 'lowest', 'Order of operations: brackets, then × and :, then + and −. Dividing by a fraction = multiplying by its reciprocal.', st);
  },
  function riverShare(l) {
    if (l >= 2) {   // spicy: reversed: the other branch is given
      let b, a; do { b = pick([3, 4, 5, 6, 8, 9]); a = ri(1, b - 2); } while (gcd(a, b) > 1); const k = ri(2, 9), rest = rd((b - a) * k / 10), t = rd(b * k / 10);
      return nu(p('A river splits into two branches. The north branch takes ' + fr(a, b) + ' of the water. The other <b>' + f(rest) + ' million litres</b> per second go into the south branch. How many million litres per second does the river carry before it splits?'), t, 'Which fraction goes into the south branch? Then calculate 1 part of the ' + b + ' parts.', 'The south branch takes 1 − ' + fr(a, b) + ' = ' + fr(b - a, b) + '. One part is ' + f(rest) + ' : ' + (b - a) + ' = ' + f(rd(k / 10)) + '. All the water: ' + b + ' × ' + f(rd(k / 10)) + ' = ' + f(t) + ' million litres per second.');
    }
    let b, a; do { b = PL(l, [3, 4, 5, 6, 8, 9]); a = ri(1, b - 1); } while (gcd(a, b) > 1); const k = LR(l, 2, 9); const t = rd(b * k / 10); const ans = rd(a * k / 10);
    const names = pick([['Waal', 'The river Rhine'], ['Pannerden Canal', 'The Rhine at the border']]);
    return nu(p(names[1] + ' carries <b>' + f(t) + ' million litres</b> of water per second. The branch <b>' + names[0] + '</b> takes <b>' + fr(a, b) + '</b> of this water. How many million litres per second flow through the ' + names[0] + '?'), ans, 'Calculate ' + fr(a, b) + ' of ' + f(t) + ', so ' + fr(a, b) + ' × ' + f(t) + '.', fr(a, b) + ' × ' + f(t) + ' = ' + f(t) + ' : ' + b + ' × ' + a + ' = ' + f(rd(t / b)) + ' × ' + a + ' = ' + f(ans) + ' million litres per second.');
  },
  function fracStory(l) {   // a fraction of a fraction in context (test questions collection ch1, ex 15-16)
    const pf = d => { let a; do { a = ri(1, d - 1); } while (gcd(a, d) > 1); return a; };
    const b = pick([3, 4, 5, 8]), d = pick([3, 4, 5]), a = pf(b), c = pf(d), N = b * d * (l === 2 ? ri(10, 30) : ri(4, 12)) ;
    const k = N / b * a, rest = N - k, kind = l === 1 ? pick(['part', 'rest']) : pick(['rest', 'restPart']);
    if (kind === 'part') { const ans = k / d * c;
      return nu(p('A school has <b>' + N + ' students</b>. ' + fr(a, b) + ' of them have a pet. ' + fr(c, d) + ' of the students with a pet have a cat. How many students have a cat?'), ans,
        'First calculate how many students have a pet. Then take ' + fr(c, d) + ' of that number.',
        'Students with a pet: ' + fr(a, b) + ' of ' + N + ' = ' + N + ' : ' + b + ' × ' + a + ' = ' + k + '. Students with a cat: ' + fr(c, d) + ' of ' + k + ' = ' + k + ' : ' + d + ' × ' + c + ' = ' + ans + '.'); }
    if (kind === 'rest') { const P = pick([120, 180, 225, 240, 360, 450, 600]), bb = pick([3, 4, 5, 6, 9, 15].filter(x => P % x === 0)), aa = pf(bb), give = P / bb * aa;
      return nu(p('The winner of a prize of <b>€' + P + '</b> gives ' + fr(aa, bb) + ' of it to charity. How much money (in €) does the winner keep?'), P - give,
        'Calculate ' + fr(aa, bb) + ' of €' + P + '. Then subtract it from €' + P + '.',
        fr(aa, bb) + ' of ' + P + ' = ' + P + ' : ' + bb + ' × ' + aa + ' = ' + give + '. The winner keeps ' + P + ' − ' + give + ' = €' + (P - give) + '.'); }
    const ans = rest / d * c;
    return nu(p('A school has <b>' + N + ' students</b>. ' + fr(a, b) + ' of them have a pet. ' + fr(c, d) + ' of the students <b>without</b> a pet would like to have one. How many students would like to have a pet?'), ans,
      'First calculate how many students have a pet, and how many do not. Then take ' + fr(c, d) + ' of the students without a pet.',
      'With a pet: ' + N + ' : ' + b + ' × ' + a + ' = ' + k + '. Without a pet: ' + N + ' − ' + k + ' = ' + rest + '. ' + fr(c, d) + ' of ' + rest + ' = ' + rest + ' : ' + d + ' × ' + c + ' = ' + ans + '.');
  },
  function missingFraction(l) {
    const t = ri(0, 2); let a = properFrac([3, 4, 5, 7, 8, 11]), b = properFrac([3, 4, 5, 6, 9]), html, x, st; if (l >= 1) { a = Math.random() < 0.5 ? rat(-a[0], a[1]) : a; }
    if (t === 0) { x = b; const prod = rmul(a, b); html = T(a) + ' × <b>?</b> = ' + T(prod); st = '? = ' + FR(prod) + ' : ' + TP(a) + ' = ' + FR(x) + '.'; }
    else if (t === 1) { x = rdiv(a, b); html = T(a) + ' : <b>?</b> = ' + T(b); st = '? = ' + FR(a) + ' : ' + FR(b) + ' = ' + FR(x) + '.'; }
    else { x = rmul(a, b); html = '<b>?</b> : ' + T(a) + ' = ' + T(b); st = '? = ' + FR(b) + ' × ' + TP(a) + ' = ' + FR(x) + '.'; }
    if (l === 0 && t === 1) { x = rdiv(a, a); html = T(a) + ' : <b>?</b> = 1'; st = 'Anything divided by itself is 1, so ? = ' + FR(a) + '.'; x = a; }
    return rq(p('Which number must replace the question mark?<br>' + html + '<br>' + AF), x, 'lowest', 'Use the opposite calculation (× and : undo each other).', st);
  }
];
XG['1.4'] = [
  function fracChain(l) {
    const a = impr(1, 1, 3), b = properFrac([2]), c = properFrac([6, 8, 9]), d = properFrac([3, 4, 5]); const s1 = rsub(a, b), q = rdiv(s1, c), r = rmul(q, d);
    return rq(p('Calculate <b>(' + T(a, true) + ' − ' + T(b) + ') : ' + T(c) + ' × ' + T(d) + '</b>. ' + AF), r, 'lowest', 'Brackets first. Then work from left to right: : and × have the same rank.', 'Brackets: ' + FR(a) + ' − ' + FR(b) + ' = ' + FR(s1) + '. Then ' + FR(s1) + ' : ' + FR(c) + ' = ' + FR(q) + '. Then ' + FR(q) + ' × ' + FR(d) + ' = ' + FR(r) + '.');
  },
  function inheritance(l) {
    const sh = properFrac([4, 5, 8, 6]), each = pick([2, 3, 4, 5, 8]); const tot = sh[1] * each * ri(20, 300); const money = tot * sh[0] / (sh[1] * each); const part = tot * sh[0] / sh[1];
    return nu(p('A prize of <b>€' + grp(tot) + '</b> is divided. <b>' + fr(sh[0], sh[1]) + '</b> of it goes to a group of <b>' + each + ' friends</b>, who share it equally. How many euros does each friend get?'), money, 'First find ' + fr(sh[0], sh[1]) + ' of the prize. Then divide by ' + each + '.', fr(sh[0], sh[1]) + ' × ' + grp(tot) + ' = ' + grp(part) + '. Then ' + grp(part) + ' : ' + each + ' = ' + grp(money) + '.');
  }
];

/* ================= 1.5 Powers ================= */
const bdisp = (r, mx) => r[1] === 1 ? (r[0] < 0 ? '(' + f(r[0]) + ')' : String(r[0])) : '(' + T(r, mx) + ')';
const PW = (r, e, mx) => bdisp(r, mx) + '<sup>' + e + '</sup>';
const rpow = (r, e) => { let x = [1, 1]; for (let i = 0; i < e; i++) x = rmul(x, r); return x; };
const prodTxt = (r, e, mx) => Array.from({ length: Math.min(e, 6) }, () => r[1] === 1 ? pn(r[0]) : TP(r, mx)).join(' × ') + (e > 6 ? ' × …' : '');
const resQ = (html, r, hint, steps, extra) => r[1] === 1 ? nu(html, r[0], hint, steps, extra) : rq(html, r, 'lowest', hint, steps, extra);
G['1.5'] = [
  function evalPower(l) {
    let html, r, st; const t = ri(0, 3);
    if (l === 0) {
      if (t === 0) { const a = ri(2, 12); html = a + '<sup>2</sup>'; r = [a * a, 1]; st = a + ' × ' + a + ' = ' + a * a + '.'; }
      else if (t === 1) { const a = ri(2, 6); html = a + '<sup>3</sup>'; r = [a * a * a, 1]; st = a + ' × ' + a + ' × ' + a + ' = ' + a * a * a + '.'; }
      else if (t === 2) { const e = ri(2, 6); html = '10<sup>' + e + '</sup>'; r = [Math.pow(10, e), 1]; st = '10 multiplied ' + e + ' times: ' + grp(Math.pow(10, e)) + '.'; }
      else { const e = ri(5, 12); html = '1<sup>' + e + '</sup>'; r = [1, 1]; st = '1 × 1 × … × 1 = 1.'; }
    } else if (l === 1) {
      const a = ri(2, 5), e = ri(2, 4);
      if (t === 0) { html = '(−' + a + ')<sup>' + e + '</sup>'; r = [Math.pow(-a, e), 1]; st = prodTxt([-a, 1], e) + ' = ' + f(r[0]) + '.'; }
      else if (t === 1) { html = '−' + a + '<sup>' + e + '</sup>'; r = [-Math.pow(a, e), 1]; st = 'The power only belongs to ' + a + ': −(' + prodTxt([a, 1], e).replace(/ × /g, ' × ') + ') = ' + f(r[0]) + '.'; }
      else if (t === 2) { const b = ri(2, 9); html = b + '<sup>' + e + '</sup>'; r = [Math.pow(b, e), 1]; st = prodTxt([b, 1], e) + ' = ' + r[0] + '.'; }
      else { const b = ri(11, 40); html = b + '<sup>2</sup>'; r = [b * b, 1]; st = b + ' × ' + b + ' = ' + b * b + '.'; }
    } else {
      if (t === 0) { const a = properFrac([2, 3, 4, 5]), e = ri(2, 3); html = PW(a, e); r = rpow(a, e); st = prodTxt(a, e) + ' = ' + frn(Math.pow(a[0], e), Math.pow(a[1], e)) + (r[1] !== Math.pow(a[1], e) ? ' = ' + FR(r) : '') + '.'; }
      else if (t === 1) { const a = impr(ri(1, 4), 1, pick([2, 3, 4])), e = ri(2, 3); html = PW(a, e, true); r = rpow(a, e); st = 'Improper fraction first: ' + FR(a) + '. ' + prodTxt(a, e) + ' = ' + FR(r) + (Math.abs(r[0]) > r[1] ? ' = ' + MXd(r) : '') + '.'; }
      else if (t === 2) { const a = rat(-1, pick([2, 3])), e = pick([2, 3, 4]); html = PW(a, e); r = rpow(a, e); st = prodTxt(a, e) + ' = ' + FR(r) + '.'; }
      else { const a = pick([0.5, 0.2, 0.1, 1.5, 0.3]); const e = 2; html = '(' + f(a) + ')<sup>2</sup>'; return nu(p('Calculate <b>' + html + '</b>'), rd(a * a), 'Multiply the number by itself.', f(a) + ' × ' + f(a) + ' = ' + f(rd(a * a)) + '.'); }
    }
    return resQ(p('Calculate <b>' + html + '</b>' + (r[1] === 1 ? '' : '. ' + AF)), r, 'The little number up high tells how many times you multiply the big number by itself. Example: 2<sup>3</sup> = 2 × 2 × 2 = 8. A negative number needs brackets: (−3)<sup>2</sup> = 9, but −3<sup>2</sup> = −9.', st);
  },
  function writeProduct(l) {
    const mode = l === 0 ? 0 : ri(0, 2); let b, e = ri(2, 6), txt, base; if (mode === 0) { b = ri(2, 12); base = b; txt = Array(e).fill(String(b)).join(' × '); }
    else if (mode === 1) { b = -ri(2, 5); e = ri(2, 5); base = b; txt = Array(e).fill('(' + f(b) + ')').join(' × '); }
    else { let n, d; do { n = ri(1, 4); d = n + ri(1, 5); } while (gcd(n, d) > 1); base = null; e = ri(2, 4); txt = Array(e).fill(fr(n, d)).join(' × '); return ex(p('Write as a power: <b>' + txt + '</b>. Type for example <b>(2/5)^3</b>.'), '(' + n + '/' + d + ')^' + e, 'powfrac', 'Count how many times the same number is multiplied: that is the exponent.', 'The fraction ' + fr(n, d) + ' appears ' + e + ' times: (' + fr(n, d) + ')<sup>' + e + '</sup>.', { ansText: '(' + fr(n, d) + ')<sup>' + e + '</sup>' }); }
    return ex(p('Write as a power: <b>' + txt + '</b>. Type for example <b>3^4</b>.'), (b < 0 ? '(' + b + ')' : b) + '^' + e, 'power', 'Count how many times the same number is multiplied: that is the exponent.', 'The number ' + (b < 0 ? '(' + f(b) + ')' : b) + ' appears ' + e + ' times: ' + (b < 0 ? '(' + f(b) + ')' : b) + '<sup>' + e + '</sup>.', { base, ansText: (b < 0 ? '(' + f(b) + ')' : b) + '<sup>' + e + '</sup>' });
  },
  function baseExp(l) {
    const askBase = Math.random() < 0.5; if (l === 0 || Math.random() < 0.5) { const b = pick([5, 7, 12, 34, 10, 9]), e = pick([2, 3, 10, 14]); return nu(p('In <b>' + b + '<sup>' + e + '</sup></b>, what is the <b>' + (askBase ? 'base' : 'exponent') + '</b>?'), askBase ? b : e, 'The base is the number that is multiplied. The exponent is the small number above and to the right.', 'In ' + b + '<sup>' + e + '</sup> the base is ' + b + ' and the exponent is ' + e + '.'); }
    let n, d; do { n = ri(1, 3); d = n + ri(1, 4); } while (gcd(n, d) > 1); const e = ri(2, 12); const right = askBase ? M(n + '/' + d) : String(e); const wr = askBase ? [String(e), M((n + 1) + '/' + d), String(d)] : [M(n + '/' + d), String(d), String(n)];
    return ch(p('In <b>(' + fr(n, d) + ')<sup>' + e + '</sup></b>, which number is the <b>' + (askBase ? 'base' : 'exponent') + '</b>?'), right, wr, 'The base is the number that is multiplied. The exponent is the small number above and to the right.', 'The base is ' + fr(n, d) + ' (the whole fraction in the brackets) and the exponent is ' + e + '.');
  },
  function findBase(l) {
    if (l >= 2) {   // spicy: an extra number in front, or a negative base
      if (Math.random() < .5) { const e = pick([2, 2, 3]), b = e === 2 ? ri(3, 9) : ri(2, 5), k = ri(2, 6), v = Math.pow(b, e); return nu(p('Fill in the missing <b>positive</b> number: <b>' + k + ' × ?<sup>' + e + '</sup> = ' + grp(k * v) + '</b>'), b, 'The power goes first, so undo the × ' + k + ' first.', grp(k * v) + ' : ' + k + ' = ' + grp(v) + ', and ' + prodTxt([b, 1], e) + ' = ' + grp(v) + ', so the base is ' + b + '.', { needStep: true }); }
      const e = pick([3, 5]), b = e === 3 ? ri(2, 6) : ri(2, 3), v = Math.pow(b, e); return nu(p('Fill in the missing base: <b>' + f(-v) + ' = (?)<sup>' + e + '</sup></b>'), -b, 'Which number multiplied by itself ' + e + ' times gives ' + f(-v) + '? Think about the sign.', prodTxt([-b, 1], e) + ' = ' + f(-v) + ' (' + e + ' minuses make a minus), so the base is ' + f(-b) + '.');
    }
    const e = l === 0 ? pick([2, 3]) : l === 1 ? pick([2, 3, 4]) : pick([3, 4, 5]), b = l === 0 ? ri(2, 10) : l === 1 ? ri(2, e === 4 ? 6 : 12) : ri(2, 9); const v = Math.pow(b, e);
    return nu(p('Fill in the missing base: <b>' + grp(v) + ' = ?<sup>' + e + '</sup></b>'), b, 'Which number multiplied by itself ' + e + ' times gives ' + grp(v) + '?', prodTxt([b, 1], e) + ' = ' + grp(v) + ', so the base is ' + b + '.');
  },
  function findExp(l) {
    if (l >= 2 && Math.random() < 0.5) { const d = pick([2, 3, 4, 5]), e = ri(2, 5); return nu(p('Fill in the missing exponent: <b>' + fr(1, Math.pow(d, e)) + ' = (' + fr(1, d) + ')<sup>?</sup></b>'), e, 'Multiply ' + fr(1, d) + ' by itself until you reach the answer.', prodTxt([1, d], e) + ' = ' + fr(1, Math.pow(d, e)) + ', so the exponent is ' + e + '.'); }
    const b = l === 2 ? pick([2, 3, 4, 5, 10]) : pick([2, 3, 4, 5, 6, 10]), e = l === 0 ? ri(2, 4) : l === 1 ? ri(2, 5) : ri(5, 8); const v = Math.pow(b, e);
    return nu(p('Fill in the missing exponent: <b>' + grp(v) + ' = ' + b + '<sup>?</sup></b>'), e, 'How many times must you multiply ' + b + ' by itself to get ' + grp(v) + '?', prodTxt([b, 1], e) + ' = ' + grp(v) + ', so the exponent is ' + e + '.');
  },
  function negPower(l) {
    const b = -ri(2, l === 1 ? 5 : 4); const e = l === 1 ? ri(2, 7) : ri(2, 6); const v = Math.pow(b, e);
    if (l === 0) return ch(p('Is the answer <b>positive</b> or <b>negative</b>? <b>(' + f(b) + ')<sup>' + e + '</sup></b>'), v > 0 ? 'positive' : 'negative', [v > 0 ? 'negative' : 'positive'], 'The little number tells how many times the number is multiplied. Two minuses make a plus, so they cancel in pairs. Example: (−2)<sup>2</sup> = −2 × −2 = 4 (positive). (−2)<sup>3</sup> = 4 × −2 = −8 (negative).', 'The exponent ' + e + ' is ' + (e % 2 === 0 ? 'even, so the answer is positive' : 'odd, so the answer is negative') + '.');
    if (l === 1) return nu(p('Calculate <b>(' + f(b) + ')<sup>' + e + '</sup></b>'), v, 'Write it out as a multiplication. Two minuses make a plus. Example: (−2)<sup>4</sup> = −2 × −2 × −2 × −2 = 16. With an odd number, one minus is left: (−2)<sup>3</sup> = −8.', prodTxt([b, 1], e) + ' = ' + f(v) + '.');
    const big = ri(20, 2030); return nu(p('Calculate <b>(−1)<sup>' + big + '</sup></b>'), big % 2 === 0 ? 1 : -1, 'Is the exponent even or odd?', 'The exponent ' + big + ' is ' + (big % 2 === 0 ? 'even, so the answer is 1' : 'odd, so the answer is −1') + '.');
  },
  function squares(l) {
    if (l >= 2) {   // spicy: two squares in one calculation
      const a = ri(13, 25), b = ri(6, a - 2), pl = Math.random() < .5, A = a * a, B = b * b;
      return nu(p('Calculate <b>' + a + '<sup>2</sup> ' + (pl ? '+' : '−') + ' ' + b + '<sup>2</sup></b>'), pl ? A + B : A - B, 'Calculate the two squares first. Then ' + (pl ? 'add' : 'subtract') + '. (' + a + '<sup>2</sup> ' + (pl ? '+' : '−') + ' ' + b + '<sup>2</sup> is not the same as ' + (pl ? a + b : a - b) + '<sup>2</sup>.)', a + ' × ' + a + ' = ' + A + '; ' + b + ' × ' + b + ' = ' + B + '; ' + A + (pl ? ' + ' : ' − ') + B + ' = ' + (pl ? A + B : A - B) + '.', { needStep: true });
    }
    const n = l === 0 ? ri(9, 15) : l === 1 ? ri(16, 25) : ri(26, 60);
    return nu(p('Calculate <b>' + n + '<sup>2</sup></b>'), n * n, 'Multiply ' + n + ' by itself. Think of ' + n + ' × ' + n + ' = ' + (n - n % 10) + ' × ' + n + ' + ' + n % 10 + ' × ' + n + '.', n + ' × ' + n + ' = ' + n * n + '.');
  },
  function powerOrder(l) {
    let html, r, st; const t = ri(0, 4);
    if (l === 0) {
      if (t < 2) { const a = ri(2, 6), b = ri(2, 9); html = a + '<sup>2</sup> + ' + b + '<sup>2</sup>'; r = [a * a + b * b, 1]; st = a + '<sup>2</sup> = ' + a * a + ' and ' + b + '<sup>2</sup> = ' + b * b + '; ' + a * a + ' + ' + b * b + ' = ' + r[0] + '.'; }
      else if (t === 2) { const a = ri(2, 9), b = ri(2, 6); html = a + ' × ' + b + '<sup>2</sup>'; r = [a * b * b, 1]; st = 'Power first: ' + b + '<sup>2</sup> = ' + b * b + '; ' + a + ' × ' + b * b + ' = ' + r[0] + '.'; }
      else if (t === 3) { const a = ri(2, 6), b = ri(1, 5); html = '(' + a + ' + ' + b + ')<sup>2</sup>'; r = [(a + b) * (a + b), 1]; st = 'Brackets: ' + (a + b) + '; ' + (a + b) + '<sup>2</sup> = ' + r[0] + '.'; }
      else { const a = ri(2, 4), b = ri(5, 20), c = ri(2, 3); html = b + ' + ' + a + '<sup>' + c + '</sup>'; r = [b + Math.pow(a, c), 1]; st = a + '<sup>' + c + '</sup> = ' + Math.pow(a, c) + '; ' + b + ' + ' + Math.pow(a, c) + ' = ' + r[0] + '.'; }
    } else if (l === 1) {
      if (t === 0) { const a = ri(2, 5), b = ri(2, 5); html = a + '<sup>3</sup> − ' + b + '<sup>2</sup> × ' + ri(2, 3); const c = +html.slice(-1); r = [Math.pow(a, 3) - b * b * c, 1]; st = 'Powers first: ' + Math.pow(a, 3) + ' − ' + b * b + ' × ' + c + ' = ' + Math.pow(a, 3) + ' − ' + b * b * c + ' = ' + r[0] + '.'; }
      else if (t === 1) { const a = ri(2, 4), b = ri(2, 3); html = '(' + (a * 5) + ' + ' + (10 - a * 2 + 0) + ') × 10<sup>2</sup>'; const s = a * 5 + (10 - a * 2); r = [s * 100, 1]; st = 'Brackets: ' + s + '. Power: 10<sup>2</sup> = 100. ' + s + ' × 100 = ' + r[0] + '.'; }
      else if (t === 2) { const e = pick([3, 5]); const a = ri(2, 6); html = '16 : (−2)<sup>3</sup>'; r = [-2, 1]; st = '(−2)<sup>3</sup> = −8; 16 : (−8) = −2.'; }
      else if (t === 3) { const a = ri(2, 4), b = ri(2, 3); html = '(−' + a + ' × ' + b + ' + ' + (a * b + 4) + ')<sup>3</sup>'; r = [64, 1]; st = 'Brackets: −' + a * b + ' + ' + (a * b + 4) + ' = 4; 4<sup>3</sup> = 64.'; }
      else { const a = ri(2, 5), b = ri(2, 5), c = ri(2, 3); html = a + '<sup>2</sup> × (−' + b + ')<sup>' + c + '</sup>'; r = [a * a * Math.pow(-b, c), 1]; st = a + '<sup>2</sup> = ' + a * a + '; (−' + b + ')<sup>' + c + '</sup> = ' + f(Math.pow(-b, c)) + '; ' + a * a + ' × ' + pn(Math.pow(-b, c)) + ' = ' + f(r[0]) + '.'; }
    } else {
      if (t === 0) { const a = rat(1, 2), c = ri(2, 6); html = c + ' × ' + PW(a, 3); r = rmul([c, 1], rpow(a, 3)); st = PW(a, 3) + ' = ' + FR(rpow(a, 3)) + '; ' + c + ' × ' + FR(rpow(a, 3)) + ' = ' + FR(r) + '.'; }
      else if (t === 1) { const a = properFrac([3, 5, 7]), b = properFrac([4, 6]); const s = rsub(a, b); html = '(' + T(a) + ' − ' + T(b) + ')<sup>2</sup>'; r = rpow(s, 2); st = 'Brackets: ' + addSteps(a, b, true) + ' Then (' + FR(s) + ')<sup>2</sup> = ' + FR(r) + '.'; }
      else if (t === 2) { const a = ri(2, 5), e1 = 3, e2 = 2; const inner = Math.pow(a, e1) - Math.pow(a, e2); html = fr(1, a) + ' × (' + a + '<sup>3</sup> − ' + a + '<sup>2</sup>)'; r = rmul([1, a], [inner, 1]); st = a + '<sup>3</sup> = ' + Math.pow(a, 3) + ' and ' + a + '<sup>2</sup> = ' + a * a + '; brackets: ' + inner + '. ' + fr(1, a) + ' × ' + inner + ' = ' + FR(r) + '.'; }
      else if (t === 3) { const a = ri(2, 4), b = impr(1, 1, 2); html = '2<sup>' + a + '</sup> : ' + T(b, true) + ' − 1'; r = rsub(rdiv([Math.pow(2, a), 1], b), [1, 1]); st = '2<sup>' + a + '</sup> = ' + Math.pow(2, a) + '; ' + Math.pow(2, a) + ' : ' + FR(b) + ' = ' + FR(rdiv([Math.pow(2, a), 1], b)) + '; minus 1 = ' + FR(r) + '.'; }
      else { const a = impr(1, 1, 3), b = properFrac([4, 7, 5]); html = '(' + T(a, true) + ' + ' + T(b) + ') × 2<sup>2</sup> + 3'; const s = radd(a, b); r = radd(rmul(s, [4, 1]), [3, 1]); st = 'Brackets: ' + addSteps(a, b, false) + ' Then × 4: ' + FR(rmul(s, [4, 1])) + '. Then + 3: ' + FR(r) + '.'; }
    }
    return resQ(p('Calculate <b>' + html + '</b>' + (r[1] === 1 ? '' : '. ' + AF)), r, 'Do it in this order: 1) brackets, 2) powers, 3) × and :, 4) + and −. Example: 2 + 3<sup>2</sup> × 2 = 2 + 9 × 2 = 2 + 18 = 20.', st, { needStep: true });
  },
  function bracketPlace(l) {
    const hint = 'Try each version: brackets first, then the power, then × and + (or −).';
    if (l === 0) {
      const a = ri(2, 6), b = ri(2, 6), c = ri(2, 5); const target = (a + b) * c; const right = '(' + a + ' + ' + b + ') × ' + c;
      return ch(p('Where do the brackets go? Choose the version that gives <b>' + target + '</b>.<br>(Start from <b>' + a + ' + ' + b + ' × ' + c + '</b>.)'), right, [a + ' + (' + b + ' × ' + c + ')', a + ' + ' + b + ' × ' + c + ' (no brackets)'], 'Try each version: brackets first, then × and +.', 'Check ' + right + ': (' + a + ' + ' + b + ') = ' + (a + b) + '; ' + (a + b) + ' × ' + c + ' = ' + target + '. The other versions give ' + (a + b * c) + '.');
    }
    if (l === 1) {
      const a = ri(2, 6), b = ri(2, 6), c = ri(2, 4); const target = (a + b) * c * c; const opts = [['(' + a + ' + ' + b + ') × ' + c + '<sup>2</sup>', (a + b) * c * c], [a + ' + (' + b + ' × ' + c + ')<sup>2</sup>', a + b * b * c * c], ['(' + a + ' + ' + b + ' × ' + c + ')<sup>2</sup>', (a + b * c) * (a + b * c)], [a + ' + ' + b + ' × ' + c + '<sup>2</sup>', a + b * c * c]];
      const right = opts[0][0]; const wr = opts.slice(1).filter(o => o[1] !== target).map(o => o[0]);
      return ch(p('Where do the brackets go? Choose the version that gives <b>' + target + '</b>.<br>(Start from <b>' + a + ' + ' + b + ' × ' + c + '<sup>2</sup></b>.)'), right, wr, hint, 'Check ' + right + ': (' + a + ' + ' + b + ') = ' + (a + b) + '; ' + c + '<sup>2</sup> = ' + c * c + '; ' + (a + b) + ' × ' + c * c + ' = ' + target + '. The other versions give other answers.');
    }
    for (;;) {
      const a = ri(2, 7), b = ri(2, 7), c = ri(3, 8), d = ri(1, c - 1);
      const o = [['(' + a + ' + ' + b + ') × ' + c + ' − ' + d, (a + b) * c - d], [a + ' + ' + b + ' × (' + c + ' − ' + d + ')', a + b * (c - d)], ['(' + a + ' + ' + b + ') × (' + c + ' − ' + d + ')', (a + b) * (c - d)], [a + ' + ' + b + ' × ' + c + ' − ' + d + ' (no brackets)', a + b * c - d]];
      if (new Set(o.map(x => x[1])).size < 4) continue;
      const k = ri(0, 2), target = o[k][1], right = o[k][0];
      return ch(p('Where do the brackets go? Choose the version that gives <b>' + target + '</b>.<br>(Start from <b>' + a + ' + ' + b + ' × ' + c + ' − ' + d + '</b>.)'), right, o.filter((x, i) => i !== k).map(x => x[0]), hint, 'Calculate every version. ' + o.map(x => x[0].replace(' (no brackets)', '') + ' = ' + x[1]).join('; ') + '. Only ' + right + ' gives ' + target + '.');
    }
  },
  function areaVolume(l) {
    const t = l === 0 ? 0 : l === 1 ? pick([0, 1]) : pick([2, 3, 4]);
    if (t === 2) { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 6); return nu(p('A box has a length of <b>' + a + ' cm</b>, a width of <b>' + b + ' cm</b> and a height of <b>' + c + ' cm</b>. What is its volume (in cm³)?'), a * b * c, 'Volume of a box = length × width × height.', a + ' × ' + b + ' × ' + c + ' = ' + a * b * c + ' cm³.'); }
    if (t === 3) { const a = ri(3, 15); return nu(p('A square has an area of <b>' + a * a + ' cm²</b>. How long is one side (in cm)?'), a, 'Which number times itself gives ' + a * a + '?', a + ' × ' + a + ' = ' + a * a + ', so the side is ' + a + ' cm.'); }
    if (t === 4) { const a = ri(2, 9); return nu(p('A cube has a volume of <b>' + grp(a * a * a) + ' cm³</b>. How long is one edge (in cm)?'), a, 'Which number multiplied 3 times gives ' + grp(a * a * a) + '?', a + ' × ' + a + ' × ' + a + ' = ' + grp(a * a * a) + ', so the edge is ' + a + ' cm.'); }
    const cube = t === 1; const a = cube ? ri(2, 9) : ri(2, 12);
    return nu(p(cube ? 'A cube has edges of <b>' + a + ' cm</b>. What is its volume (in cm³)?' : 'A square has sides of <b>' + a + ' cm</b>. What is its area (in cm²)?'), cube ? a * a * a : a * a, cube ? 'Volume of a cube = edge × edge × edge = edge to the power 3.' : 'Area of a square = side × side = side squared.', cube ? a + '<sup>3</sup> = ' + a + ' × ' + a + ' × ' + a + ' = ' + a * a * a + ' cm³.' : a + '<sup>2</sup> = ' + a + ' × ' + a + ' = ' + a * a + ' cm².');
  },
  function powersTwo(l) {
    if (l === 0) { const e = ri(2, 9); return nu(p('Calculate <b>2<sup>' + e + '</sup></b>'), Math.pow(2, e), 'Start with 2 and double it again and again.', 'Doubling: ' + Array.from({ length: e }, (_, i) => Math.pow(2, i + 1)).join(', ') + '. So 2<sup>' + e + '</sup> = ' + Math.pow(2, e) + '.'); }
    const e = l === 2 ? ri(11, 30) : ri(10, 24); const v = Math.pow(2, e); const ee2 = e;
    if (l === 1) return nu(p('A chessboard story: on the first square lies 1 grain, on every next square twice as many as on the square before. On the <b>' + ord(e + 1) + '</b> square lie 2<sup>' + e + '</sup> grains. If 2<sup>' + (e - 1) + '</sup> = ' + grp(v / 2) + ', how many grains are on the ' + ord(e + 1) + ' square?'), v, 'Every next power of 2 is double the one before.', '2<sup>' + e + '</sup> = 2 × 2<sup>' + (e - 1) + '</sup> = 2 × ' + grp(v / 2) + ' = ' + grp(v) + '.');
    if (Math.random() < 0.5) { const bb = pick([3, 5, 6, 7]), ee = ri(5, 8); return nu(p('Calculate <b>' + bb + '<sup>' + ee + '</sup></b>.'), Math.pow(bb, ee), 'Use a calculator, or multiply step by step.', prodTxt([bb, 1], ee) + ' = ' + grp(Math.pow(bb, ee)) + '.'); }
    return nu(p('Calculate <b>2<sup>' + ee2 + '</sup></b>.'), v, 'Use a calculator, or split: 2<sup>' + e + '</sup> = 2<sup>10</sup> × 2<sup>' + (e - 10) + '</sup>.', '2<sup>' + e + '</sup> = ' + grp(v) + '.');
  }
];
XG['1.5'] = [
  function powerMix(l) {
    const a = ri(2, 4), b = ri(2, 3); const bb = rat(-1, pick([2, 3])); const e = pick([2, 3]); const r = rmul([Math.pow(-a, b), 1], rpow(bb, e));
    return resQ(p('Calculate <b>(−' + a + ')<sup>' + b + '</sup> × ' + PW(bb, e) + '</b>' + (r[1] === 1 ? '' : '. ' + AF)), r, 'Calculate both powers first. Then multiply.', '(−' + a + ')<sup>' + b + '</sup> = ' + f(Math.pow(-a, b)) + '; ' + PW(bb, e) + ' = ' + FR(rpow(bb, e)) + '; the product is ' + FR(r) + '.');
  },
  function longOrder(l) {
    const a = ri(2, 4), b = ri(2, 5), c = ri(2, 3), d = ri(3, 9); const v = -Math.pow(a, 2) * Math.pow(b, c) + (d - b) * Math.pow(a, 3);
    return nu(p('Calculate <b>−' + a + '<sup>2</sup> × ' + b + '<sup>' + c + '</sup> + (' + d + ' − ' + b + ') × ' + a + '<sup>3</sup></b>'), v, 'Brackets, then powers, then × and :, then + and −. Watch the minus in front of the first term: −3<sup>2</sup> means −(3 × 3) = −9.', 'Brackets: ' + (d - b) + '. Powers: ' + a + '<sup>2</sup> = ' + a * a + ', ' + b + '<sup>' + c + '</sup> = ' + Math.pow(b, c) + ', ' + a + '<sup>3</sup> = ' + Math.pow(a, 3) + '.<br>−' + a * a + ' × ' + Math.pow(b, c) + ' + ' + (d - b) + ' × ' + Math.pow(a, 3) + ' = ' + f(-a * a * Math.pow(b, c)) + ' + ' + (d - b) * Math.pow(a, 3) + ' = ' + f(v) + '.', { needStep: true });
  }
];

/* ================= sections and lessons ================= */
const SECTIONS = [
  { id: '1.1', title: '1.1 Positive and negative numbers', sub: 'Positive and negative, decimals, greater than and less than, adding, subtracting' },
  { id: '1.2', title: '1.2 Multiplying and dividing negative numbers', sub: 'Multiplying, dividing, order of operations, number series' },
  { id: '1.3', title: '1.3 Fractions', sub: 'Simplifying, mixed fractions, like and unlike fractions, adding and subtracting' },
  { id: '1.4', title: '1.4 Multiplying and dividing fractions', sub: 'A fraction and an integer, two fractions, dividing by a fraction (reciprocal)' },
  { id: '1.5', title: '1.5 Powers', sub: 'Raising to a power, base and exponent, squaring, order of operations' }
];
const ALL = sec => (G[sec] || []).map(fn => [sec, fn.name]), ALLX = sec => (XG[sec] || []).map(fn => [sec, fn.name]);
const nm = (sec, names) => names.map(n => [sec, n]);
const L = (id, title, sub, gens, xg, extra) => Object.assign({ id, title, sub, gens, xg }, extra || {});
const LESSONS = [
  L('L1', 'Lesson 1 · 1.1 A Number line, decimals, comparing', 'Assignments 8–14', nm('1.1', ['nlRead', 'tempBelow', 'countIntegers', 'decimalPlaces', 'compareNumbers', 'orderNumbers', 'numberBetween']), []),
  L('L2', 'Lesson 2 · 1.1 B Adding and subtracting', 'Assignments 15–24', nm('1.1', ['addInt', 'subInt', 'tempBelow']), nm('1.1', ['chainAddSub'])),
  L('L3', 'Lesson 3 · 1.1 C Exploring', 'Assignments 25–29', nm('1.1', ['missingNumber', 'tempDiff', 'subInt']), nm('1.1', ['yearsBC', 'tempChain'])),
  L('L4', 'Lesson 4 · 1.2 A Multiplying and dividing', 'Assignments 30–37', nm('1.2', ['signRule', 'mulInt', 'divInt', 'missingFactor']), nm('1.2', ['decimalMul'])),
  L('L5', 'Lesson 5 · 1.2 B Order of operations', 'Assignments 39–43', nm('1.2', ['orderRule', 'orderOps', 'shopCost']), []),
  L('L6', 'Lesson 6 · 1.2 C Exploring', 'Assignments 45–48', nm('1.2', ['fahrenheit', 'orderOps', 'missingOperand', 'seqNext']), nm('1.2', ['bigOrder'])),
  L('L7', 'Lesson 7 · 1.3 A Fractions: simplifying, mixed fractions', 'Assignments 50–59', nm('1.3', ['fracOnLine', 'toMixed', 'toImproper', 'simplifyFrac', 'likeAdd', 'mixedLike', 'missingFrac']), []),
  L('L8', 'Lesson 8 · 1.3 B Unlike fractions', 'Assignments 60–66', nm('1.3', ['equivFrac', 'compareFrac', 'addUnlike', 'landUse', 'mixedUnlike']), nm('1.3', ['threeMixed', 'remainingTrip'])),
  L('L9', 'Lesson 9 · 1.3 C Exploring', 'Assignments 67–70', nm('1.3', ['compareFrac', 'pyramid', 'addUnlike']), nm('1.3', ['remainingTrip'])),
  L('L10', 'Lesson 10 · 1.4 A Multiplying fractions', 'Assignments 71–75', nm('1.4', ['fracTimesInt', 'fractionOf', 'mulFrac', 'fracOrder']), []),
  L('L11', 'Lesson 11 · 1.4 B Dividing fractions', 'Assignments 78–84', nm('1.4', ['fracDivInt', 'divFrac', 'fracDivOrder']), nm('1.4', ['fracChain'])),
  L('L12', 'Lesson 12 · 1.4 C Exploring', 'Assignments 86–89', nm('1.4', ['riverShare', 'mulFrac', 'divFrac', 'missingFraction']), nm('1.4', ['inheritance'])),
  L('L13', 'Lesson 13 · 1.5 A Powers', 'Assignments 91–100', nm('1.5', ['evalPower', 'writeProduct', 'baseExp', 'findBase', 'findExp', 'negPower', 'squares']), []),
  L('L14', 'Lesson 14 · 1.5 B Order of operations with powers', 'Assignments 101–105', nm('1.5', ['powerOrder', 'evalPower']), nm('1.5', ['longOrder'])),
  L('L15', 'Lesson 15 · 1.5 C More practice and exploring', 'Assignments 106–109, 112', nm('1.5', ['powerOrder', 'bracketPlace', 'areaVolume', 'powersTwo']), nm('1.5', ['powerMix'])),
  L('L16', 'Test preparation · whole chapter', 'Mixed', [].concat(...['1.1', '1.2', '1.3', '1.4', '1.5'].map(ALL)), [].concat(...['1.1', '1.2', '1.3', '1.4', '1.5'].map(ALLX)), { rev: true })
];
return { key: 'nx-1hvt-ch1-v1', SECTIONS, LESSONS, G, XG, TEST: { skip: ['decimalPlaces', 'compareNumbers', 'countIntegers', 'nlRead', 'addInt', 'subInt', 'signRule', 'mulInt', 'divInt', 'orderRule', 'missingFactor', 'equivFrac', 'toImproper', 'toMixed', 'simplifyFrac', 'likeAdd', 'compareFrac', 'fracOnLine', 'fracTimesInt', 'baseExp', 'writeProduct', 'findBase', 'findExp', 'squares', 'areaVolume'] }, defaultMode: 'lesson' };
}))(NX,{"cls": "1HVT"}));
window.Ch3.GOALS=[["1.1", "I can read, compare and order positive and negative numbers", ["nlRead", "tempBelow", "countIntegers", "decimalPlaces", "compareNumbers", "orderNumbers", "numberBetween"], "The number further to the right on the number line is greater: −2 is greater than −5."], ["1.1", "I can add and subtract positive and negative numbers", ["addInt", "subInt", "missingNumber", "tempDiff"], "Subtracting a negative number is the same as adding the positive number."], ["1.2", "I can multiply and divide with negative numbers", ["signRule", "mulInt", "divInt", "missingFactor"], "Same signs: the answer is positive. Different signs: the answer is negative."], ["1.2", "I can use the order of operations with negative numbers", ["orderRule", "orderOps", "missingOperand"], "Brackets first, then × and :, then + and −."], ["1.2", "I can set up a calculation for a word problem and continue a number series", ["shopCost", "fahrenheit", "seqNext"]], ["1.3", "I can write fractions in their simplest form and change between mixed fractions and improper fractions", ["simplifyFrac", "toMixed", "toImproper", "fracOnLine"]], ["1.3", "I can add and subtract like fractions", ["likeAdd", "mixedLike", "missingFrac"], "The denominator stays the same. Only add or subtract the numerators."], ["1.3", "I can convert unlike fractions to like fractions, and add and subtract them", ["equivFrac", "compareFrac", "addUnlike", "landUse", "mixedUnlike", "pyramid"], "Find a common denominator first."], ["1.4", "I can multiply fractions and mixed fractions", ["fracTimesInt", "fractionOf", "mulFrac", "fracOrder", "riverShare"], "Turn mixed fractions into improper fractions first."], ["1.4", "I can divide by whole numbers and by fractions", ["fracDivInt", "divFrac", "fracDivOrder", "missingFraction"], "Dividing by a fraction is multiplying by its reciprocal."], ["1.5", "I can work with powers, bases, exponents and squares", ["evalPower", "writeProduct", "baseExp", "findBase", "findExp", "negPower", "squares", "areaVolume", "powersTwo"], "(−3)² and −3² are different: the brackets decide what is squared."], ["1.5", "I can use the order of operations with powers", ["powerOrder", "bracketPlace"], "Brackets first, then powers, then × and :, then + and −."]];

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};