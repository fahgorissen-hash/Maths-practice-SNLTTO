(window.KWC=window.KWC||{})["2vt-chapter-6"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"abcExact": "6.5 ex. 78, 80", "abcRearrange": "6.5 ex. 82, 83", "abcRounded": "6.5 ex. 79, 81", "areaEq": "6.4 ex. 71", "bothSides": "6.1 ex. 8", "bracketSq": "6.3 ex. 48", "brackets": "6.1 ex. 19, 20", "commonFactor": "6.4 ex. 60", "commonFactorEq": "6.4 ex. 61, 62", "costCompare": "6.1 ex. 18", "cubeArea": "6.3 ex. 49", "decimals": "6.1 ex. 9", "discriminant": "6.5 ex. 78b, 86", "exactSq": "6.3 ex. 46", "factorTrinomial": "6.4 ex. 65, 66", "fracBothSides": "6.1 ex. 14", "howMany": "6.3 ex. 41, 43", "ineqBoth": "6.2 ex. 35", "ineqContext": "6.2 ex. 36, 38", "ineqFrac": "6.2 ex. 34f", "ineqGraph": "6.2 ex. 25, 26, 33", "ineqSimple": "6.2 ex. 34", "intersect": "6.1 ex. 15, 17", "largestWhole": "6.2 ex. 37", "lcmFractions": "6.1 ex. 12, 13", "negSquare": "6.3 ex. 50h", "numSolutions": "6.5 ex. 86", "oneSolution": "6.5 ex. 88", "oneStep": "6.1 ex. 7, 8", "parabolaLine": "6.5 ex. 84b", "productSum": "6.4 ex. 67, 68", "productZero": "6.4 ex. 57, 58", "readABC": "6.5 ex. 78a", "rearrange": "6.4 ex. 63, 69", "rectangleEq": "6.1 ex. 10", "roundedSq": "6.3 ex. 50", "signTurn": "6.2 ex. 39", "squareEq": "6.3 ex. 42, 47", "vertexFromZeros": "6.4 ex. 64, 70", "withFractions": "6.1 ex. 11, 12"};
/* 2VT Chapter 6: equations and inequalities.  */
const __def = (function (NX, P) {
const { ri, pick, shuffle, gcd, M, fr, ratText } = NX;
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps, keys: [] }, extra || {}); };
const ex = (html, ans, form, hint, steps, extra) => Object.assign({ type: 'expr', html, ans, form, hint, steps }, extra || {});
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const p = x => '<p>' + x + '</p>';
const G = {}, XG = {};

/* ---------- helpers ---------- */
const nz = (a, b) => { let v = 0; while (v === 0) v = ri(a, b); return v; };
const must = (a, b) => { if (!(Math.abs(a - b) < 1e-6)) throw new Error('consistency check failed: ' + a + ' vs ' + b); };
const neg = n => n < 0 ? '−' + Math.abs(n) : String(n);
const X = v => '<i>' + (v || 'x') + '</i>';
/* a·x + b as text, e.g. 3x − 5, −x + 2, 7 */
function lin(a, b, v, first) {
  v = v || 'x'; let s = '';
  if (a !== 0) s = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + X(v);
  if (b !== 0 || a === 0) s += s ? (b < 0 ? ' − ' + Math.abs(b) : ' + ' + b) : neg(b);
  return s;
}
/* fraction value n/d as html: whole number, mixed number or fraction (with sign) */
function fv(n, d, mixed) {
  if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; if (d === 1) return neg(n);
  const s = n < 0 ? '−' : '', a = Math.abs(n);
  if (mixed && a > d) return s + Math.floor(a / d) + fr(a % d, d);
  return s + fr(a, d);
}
/* the answer of "x = n/d": num if it is a whole number or a short decimal, else a typed fraction */
function solQ(html, n, d, v, hint, steps, extra) {
  if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g; v = v || 'x';
  const q = d === 1 ? nu(html, n, hint, steps) : ex(html + p('<small>Give the exact value of ' + X(v) + ': a fraction like 7/3, a mixed number like 2 1/3, or a decimal if it ends.</small>'), ratText(n, d), null, hint, steps, { keys: ['/', '−', '(', ')'] });
  q.noStep = true; q.eqStep = v; q.ansText = X(v) + ' = ' + fv(n, d, true); return Object.assign(q, extra || {});
}
/* balance-method steps: rows [equation html, operation] */
const bal = rows => '<table style="border-collapse:collapse;margin:6px 0">' + rows.map(r => '<tr><td style="text-align:right;padding:3px 16px 3px 0">' + r[0] + '</td><td style="color:#d1471f;padding:3px 0">' + (r[1] || '') + '</td></tr>').join('') + '</table>';
const op = (s, n) => s + ' ' + (n < 0 ? '(' + neg(n) + ')' : n);
/* solve ax + b = cx + d, return rows of the balance method and the solution as [n, den] */
const SB = (...a) => a.map(t => { t = t.replace(/<[^>]*>/g, '').replace(/−/g, '-').replace(/·/g, '*'); return { t, p: t, alt: [t] }; });   // substitution lines that the student must show
function solveLin(a, b, c, d, v) {
  const rows = [[lin(a, b, v) + ' = ' + lin(c, d, v)]];
  let A = a, B = b, C = c, D = d;
  if (B !== 0) { rows[rows.length - 1][1] = B > 0 ? '− ' + B : '+ ' + (-B); D -= B; B = 0; rows.push([lin(A, 0, v) + ' = ' + lin(C, D, v)]); }
  if (C !== 0) { rows[rows.length - 1][1] = C > 0 ? '− ' + lin(C, 0, v) : '+ ' + lin(-C, 0, v); A -= C; C = 0; rows.push([lin(A, 0, v) + ' = ' + neg(D)]); }
  if (A !== 1) { rows[rows.length - 1][1] = ': ' + (A < 0 ? '(' + neg(A) + ')' : A); rows.push([X(v) + ' = ' + fv(D, A, true)]); }
  const xs = D / A; must(a * xs + b, c * xs + d);
  return { rows, n: D, d: A };
}
const ineqSym = { '<': '&lt;', '>': '&gt;', '≤': '≤', '≥': '≥' };
const flip = s => ({ '<': '>', '>': '<', '≤': '≥', '≥': '≤' })[s];
const svgWrap = (h, px) => '<div style="max-width:' + (px || 300) + 'px">' + h + '</div>';
function linesFig(L1, L2, lab1, lab2, rng) {
  rng = rng || 8; const segs = [];
  [[L1, '#1b5fa8'], [L2, '#d1471f']].forEach(e => { const c = NX.clipLine([0, e[0][1]], [1, e[0][0]], -rng, rng, -rng, rng); if (c) segs.push({ a: c.a, b: c.b, color: e[1] }); });
  return svgWrap(NX.gridSVG({ xmin: -rng, xmax: rng, ymin: -rng, ymax: rng, u: 16, segs }), 300) + p('<span style="color:#1b5fa8"><b>' + lab1 + '</b></span>: ' + X('y') + ' = ' + lin(L1[0], L1[1]) + ' &nbsp; <span style="color:#d1471f"><b>' + lab2 + '</b></span>: ' + X('y') + ' = ' + lin(L2[0], L2[1]));
}

/* ======================= 6.1 Linear equations ======================= */
G['6.1'] = [
  function oneStep(l) {
    let a, b, rhs; do { a = nz(-9, 9); b = nz(-15, 15); rhs = l === 0 ? a * ri(-9, 12) + b : nz(-30, 30); } while (a === 1 || (l === 0 && a < 0));
    const s = solveLin(a, b, 0, rhs);
    return solQ(p('Solve: ' + lin(a, b) + ' = ' + neg(rhs)), s.n, s.d, 'x', (P.cls === '1HVT' ? 'Use the balance method' : 'Rearrange the equation') + ': first get rid of the number on the left (do the same on the right), then divide by the number in front of ' + X() + '.', bal(s.rows));
  },
  function bothSides(l) {
    let a, c, b, d; do { a = nz(-9, 12); c = nz(-9, 12); b = ri(-15, 15); d = ri(-15, 15); } while (a === c || (l === 0 && (d - b) % (a - c) !== 0));
    const s = solveLin(a, b, c, d);
    return solQ(p('Solve: ' + lin(a, b) + ' = ' + lin(c, d)), s.n, s.d, 'x', 'Get all the ' + X() + '-terms on one side and all the numbers on the other side. Do the same thing on both sides.', bal(s.rows));
  },
  function decimals(l) {
    if (l >= 2) {   // spicy: with brackets
      let a, c, r, x, d; do { a = pick([.5, 1.5, 2.5, .25, .75, 1.25]); c = pick([2, 1.5, -1.75, .5, 3.5, -.5]); r = 2 * nz(-6, 6); x = nz(-8, 8); d = Math.round((a * (x + r) - c * x) * 1e6) / 1e6; } while (a === c || d === 0 || (a * r) % 1); const b = a * r, t = Math.round((a - c) * 1e6) / 1e6;
      const st = [[neg(a) + '(' + lin(1, r) + ') = ' + lin(c, d), 'expand the brackets'], [lin(a, b) + ' = ' + lin(c, d), b > 0 ? '− ' + b : '+ ' + -b], [lin(a, 0) + ' = ' + lin(c, Math.round((d - b) * 1e6) / 1e6), c > 0 ? '− ' + lin(c, 0) : '+ ' + lin(-c, 0)], [lin(t, 0) + ' = ' + neg(Math.round((d - b) * 1e6) / 1e6), t === 1 ? '' : ': ' + (t < 0 ? '(' + neg(t) + ')' : t)]].concat(t === 1 ? [] : [[X() + ' = ' + neg(x)]]);
      return nu(p('Solve: ' + st[0][0]), x, 'First expand the brackets. Decimals work the same as whole numbers.', bal(st), { noStep: true, eqStep: 'x', ansText: X() + ' = ' + neg(x) });
    }
    const a = pick([.5, 1.5, 2.5, .25, .75, 1.25]), c = pick([2, 1.5, -1.75, .5, 3.5, -.5]); if (a === c) return G['6.1'][2](l);
    const x = nz(-8, 8) * (l === 2 ? .5 : 1), b = pick([-6, -4, -3, 2, 3, 4, 6]), d = Math.round((a * x + b - c * x) * 1e6) / 1e6;
    const st = [[lin(a, b) + ' = ' + lin(c, d), (b > 0 ? '− ' + b : '+ ' + -b)], [lin(a, 0) + ' = ' + lin(c, Math.round((d - b) * 1e6) / 1e6), c > 0 ? '− ' + lin(c, 0) : '+ ' + lin(-c, 0)], [lin(Math.round((a - c) * 1e6) / 1e6, 0) + ' = ' + neg(Math.round((d - b) * 1e6) / 1e6), ': ' + (a - c < 0 ? '(' + neg(a - c) + ')' : a - c)], [X() + ' = ' + neg(x)]];
    return nu(p('Solve: ' + lin(a, b) + ' = ' + lin(c, d)), x, 'Decimals work the same as whole numbers. You can also first multiply both sides by 4 (or 2) to get rid of the decimals.', bal(st), { noStep: true, eqStep: 'x', ansText: X() + ' = ' + neg(x) });
  },
  function withFractions(l) {
    if (l >= 2) {   // spicy: a fraction in front of brackets
      const q = pick([2, 3, 4, 5]), pp = ri(2, q + 2), t = nz(-5, 6) * q, r = nz(-7, 7), x = t - r, s = pp * t / q;
      if (gcd(pp, q) !== 1) return withFractions(l);
      const first = fr(pp, q) + '(' + lin(1, r) + ') = ' + neg(s);
      return solQ(p('Solve: ' + first), x, 1, 'x', 'First multiply both sides by ' + q + '. Then divide by ' + pp + ' (or remove the brackets).', bal([[first, '× ' + q], [pp + '(' + lin(1, r) + ') = ' + neg(s * q), ': ' + pp], [lin(1, r) + ' = ' + neg(t), r > 0 ? '− ' + r : '+ ' + -r], [X() + ' = ' + neg(x)]]));
    }
    // (p/q)x + r = s with nice numbers: multiply by q
    const q = pick([2, 3, 4, 5]), pp = l === 0 ? 1 : ri(1, q - 1), x = ri(-6, 9) * q, r = nz(-8, 8), s = pp * x / q + r;
    if (gcd(pp, q) !== 1) return G['6.1'][3](l);
    const rows = [[fr(pp, q) + X() + ' ' + (r < 0 ? '− ' + -r : '+ ' + r) + ' = ' + neg(s), '× ' + q], [lin(pp, r * q) + ' = ' + neg(s * q), r > 0 ? '− ' + r * q : '+ ' + -r * q], [lin(pp, 0) + ' = ' + neg(s * q - r * q), pp === 1 ? '' : ': ' + pp]];
    if (pp !== 1) rows.push([X() + ' = ' + fv(s * q - r * q, pp, true)]);
    return solQ(p('Solve: ' + fr(pp, q) + X() + ' ' + (r < 0 ? '− ' + -r : '+ ' + r) + ' = ' + neg(s)), s * q - r * q, pp, 'x', 'First multiply both sides by ' + q + ' to get rid of the fraction.', bal(rows));
  },
  function lcmFractions(l) {
    if (l >= 2) {   // spicy: three fractions, or a fraction in front of brackets
      if (Math.random() < .5) { const [q1, q2, q3] = pick([[2, 3, 6], [2, 4, 8], [3, 4, 6], [2, 5, 10], [2, 3, 4], [3, 6, 9]]), m = [q1, q2, q3].reduce((u, v) => u * v / gcd(u, v)), A1 = m / q1, A2 = m / q2, C = m / q3, x = (m / gcd(m, 6)) * nz(-3, 3), k = nz(-6, 6), d = (A1 + A2 - C) * x / m + k; if (A1 + A2 === C || !Number.isInteger(d)) return lcmFractions(l);
        const s = solveLin(A1 + A2, k * m, C, d * m), L = fr(1, q1) + X() + ' + ' + fr(1, q2) + X() + (k < 0 ? ' − ' + -k : ' + ' + k) + ' = ' + fr(1, q3) + X() + (d === 0 ? '' : d < 0 ? ' − ' + -d : ' + ' + d);
        return solQ(p('Solve: ' + L), s.n, s.d, 'x', 'Multiply both sides by ' + m + ', the lowest common multiple of ' + q1 + ', ' + q2 + ' and ' + q3 + '. Then add the ' + X() + '-terms on the left.', p('Multiply by ' + m + ' (the LCM of ' + q1 + ', ' + q2 + ' and ' + q3 + ').') + bal([[L, '× ' + m], [lin(A1, 0) + ' + ' + lin(A2, 0) + (k < 0 ? ' − ' + -k * m : ' + ' + k * m) + ' = ' + lin(C, d * m), 'add the ' + X() + '-terms']].concat(s.rows))); }
      const [q1, q2] = pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 6], [4, 3], [6, 4]]), m = q1 * q2 / gcd(q1, q2), A = m / q1, C = m / q2, a = nz(-8, 8), x = nz(-9, 9), d = A * (x + a) / m - C * x / m; if (!Number.isInteger(d) || d === 0) return lcmFractions(l);
      const s = solveLin(A, A * a, C, d * m), L = fr(1, q1) + '(' + lin(1, a) + ') = ' + fr(1, q2) + X() + (d < 0 ? ' − ' + -d : ' + ' + d);
      return solQ(p('Solve: ' + L), s.n, s.d, 'x', 'Multiply both sides by ' + m + ', the lowest common multiple of ' + q1 + ' and ' + q2 + '. Then expand the brackets.', p('Multiply by ' + m + ' (the LCM of ' + q1 + ' and ' + q2 + ').') + bal([[L, '× ' + m], [A + '(' + lin(1, a) + ') = ' + lin(C, d * m), 'expand the brackets']].concat(s.rows)));
    }
    // (a/q1)x + b = (c/q2)x + d : multiply by lcm
    const q1 = pick([2, 3, 4, 6]), q2 = pick([2, 3, 4, 5, 6].filter(z => z !== q1)), m = q1 * q2 / gcd(q1, q2);
    const a = pick([1, 1, 2, 3].filter(z => gcd(z, q1) === 1)), c = pick([1, 1, 2, 5].filter(z => gcd(z, q2) === 1)), b = nz(-6, 6), d = nz(-6, 6);
    const A = a * m / q1, C = c * m / q2; if (A === C) return G['6.1'][4](l);
    const s = solveLin(A, b * m, C, d * m);
    const head = [fr(a, q1) + X() + ' ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' = ' + fr(c, q2) + X() + ' ' + (d < 0 ? '− ' + -d : '+ ' + d), '× ' + m];
    return solQ(p('Solve: ' + head[0]), s.n, s.d, 'x', 'Multiply both sides by ' + m + ', the lowest common multiple of ' + q1 + ' and ' + q2 + '. Then ' + BAL() + '.', p('Multiply by ' + m + ' (the LCM of ' + q1 + ' and ' + q2 + ').') + bal([head].concat(s.rows)));
  },
  function brackets(l) {
    const k = nz(-6, 6), h = nz(-9, 9), b = ri(-10, 10), c = nz(-5, 5), d = ri(-12, 12);
    if (k === c) return G['6.1'][5](l);
    const s = solveLin(k, k * h + b, c, d);
    const first = (k === -1 ? '−' : neg(k)) + '(' + lin(1, h) + ')' + (b === 0 ? '' : b < 0 ? ' − ' + -b : ' + ' + b) + ' = ' + lin(c, d);
    return solQ(p('Solve: ' + first), s.n, s.d, 'x', 'First remove the brackets: multiply ' + neg(k) + ' by both terms inside. Then ' + BAL() + '.', bal([[first, 'remove brackets']].concat(s.rows)));
  },
  function intersect(l) {
    let x0 = ri(-5, 5), y0 = ri(-6, 6), m1, m2; do { m1 = nz(-4, 4); m2 = nz(-4, 4); } while (m1 === m2 || (l >= 2 && (m1 - m2) % 2 !== 0));
    if (l >= 2) { x0 = (2 * ri(-4, 3) + 1) / 2; y0 = m1 * x0 + ri(-6, 6); }   // spicy: the point of intersection is not on grid points
    const b1 = y0 - m1 * x0, b2 = y0 - m2 * x0, s = solveLin(m1, b1, m2, b2);
    return Object.assign({ type: 'point', ans: [x0, y0], html: p('Calculate the coordinates of the point of intersection of the lines ' + X('k') + ': ' + X('y') + ' = ' + lin(m1, b1) + ' and ' + X('m') + ': ' + X('y') + ' = ' + lin(m2, b2) + '.') + p('<small>Type your answer like (2, −5).</small>'), hint: 'Make the two formulas equal and solve the equation. Then put the ' + X() + ' you found into one of the formulas to find ' + X('y') + '.', steps: bal(s.rows) + p(X('y') + ' = ' + neg(m1) + ' · ' + (x0 < 0 ? '(' + neg(x0) + ')' : x0) + (b1 < 0 ? ' − ' + -b1 : ' + ' + b1) + ' = ' + neg(y0)) + p('The point of intersection is (' + neg(x0) + ', ' + neg(y0) + ').'), noStep: true });
  },
  function rectangleEq(l) {
    const w = ri(3, 20), dd = ri(2, 9), len = w + dd, P = 2 * (w + len);
    if (l >= 2) {   // spicy: the length is a multiple of the width plus a bit
      const k = ri(2, 4), L2 = k * w + dd, P2 = 2 * (w + L2);
      return nu(p('The length of a rectangle is <b>' + dd + ' cm more than ' + ['', '', 'twice', 'three times', 'four times'][k] + ' the width</b>. Its perimeter is <b>' + P2 + ' cm</b>. Use ' + X() + ' for the width. Set up an equation and calculate the <b>length</b> (in cm).'), L2, 'The length is ' + k + X() + ' + ' + dd + '. Perimeter = 2 · width + 2 · length. Do not forget to calculate the length at the end.', p('2' + X() + ' + 2(' + k + X() + ' + ' + dd + ') = ' + P2) + bal([[(2 + 2 * k) + X() + ' + ' + 2 * dd + ' = ' + P2, '− ' + 2 * dd], [(2 + 2 * k) + X() + ' = ' + (P2 - 2 * dd), ': ' + (2 + 2 * k)], [X() + ' = ' + w]]) + p('The length is ' + k + ' · ' + w + ' + ' + dd + ' = ' + L2 + ' cm.'), { noStep: true, eqStep: 'x' });
    }
    return nu(p('A rectangle is <b>' + dd + ' cm</b> longer than it is wide. Its perimeter is <b>' + P + ' cm</b>. Use ' + X() + ' for the width. Set up an equation and calculate the <b>width</b> (in cm).'), w, 'The length is ' + X() + ' + ' + dd + '. Perimeter = 2 · width + 2 · length.', p('2' + X() + ' + 2(' + X() + ' + ' + dd + ') = ' + P) + bal([['2' + X() + ' + 2' + X() + ' + ' + 2 * dd + ' = ' + P, '− ' + 2 * dd], ['4' + X() + ' = ' + (P - 2 * dd), ': 4'], [X() + ' = ' + w]]) + p('The length is ' + len + ' cm and the width is ' + w + ' cm.'), { noStep: true, eqStep: 'x' });
  }
];
XG['6.1'] = [
  function fracBothSides(l) {
    const q = pick([3, 4, 5, 6]), a = pick([1, 2].filter(z => gcd(z, q) === 1)), c = pick([1, 2, 3]), b = nz(-8, 8), d = nz(-8, 8);
    const A = a, C = c * q; if (A === C) return XG['6.1'][0](l);
    const s = solveLin(A, b * q, C, d * q), head = [fr(a, q) + X() + ' ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' = ' + lin(c, d), '× ' + q];
    return solQ(p('Solve: ' + head[0]), s.n, s.d, 'x', 'Multiply BOTH sides (every term!) by ' + q + '.', bal([head].concat(s.rows)));
  },
  function costCompare(l) {
    const f1 = pick([5, 8, 10, 12, 15]), r1 = pick([.2, .25, .3, .4]), f2 = f1 + pick([5, 10, 15, 20]), r2 = r1 - pick([.05, .1, .15].filter(z => z < r1));
    const t = Math.round((f2 - f1) / (r1 - r2) * 1000) / 1000;
    if (!Number.isInteger(t)) return XG['6.1'][1](l);
    return nu(p('Phone plan A costs €' + f1 + ' per month plus €' + r1.toFixed(2) + ' per minute. Plan B costs €' + f2 + ' per month plus €' + r2.toFixed(2) + ' per minute. For how many minutes do both plans cost the <b>same</b>?'), t, 'Write a formula for each plan with ' + X('t') + ' minutes. Make them equal and solve.', p('A: ' + f1 + ' + ' + r1 + X('t') + ' &nbsp; B: ' + f2 + ' + ' + Math.round(r2 * 100) / 100 + X('t')) + bal([[f1 + ' + ' + r1 + X('t') + ' = ' + f2 + ' + ' + Math.round(r2 * 100) / 100 + X('t'), '− ' + Math.round(r2 * 100) / 100 + X('t')], [f1 + ' + ' + Math.round((r1 - r2) * 100) / 100 + X('t') + ' = ' + f2, '− ' + f1], [Math.round((r1 - r2) * 100) / 100 + X('t') + ' = ' + (f2 - f1), ': ' + Math.round((r1 - r2) * 100) / 100], [X('t') + ' = ' + t]]) + p('After ' + t + ' minutes both plans cost the same.'), { noStep: true, eqStep: 't' });
  }
];

/* ======================= 6.2 Inequalities ======================= */
function ineqChoice(html, sym, n, d, hint, steps) {
  const val = fv(n, d, true), opts = ['<', '>', '≤', '≥'].map(s => X() + ' ' + ineqSym[s] + ' ' + val);
  return ch(html, X() + ' ' + ineqSym[sym] + ' ' + val, opts.filter(o => o !== X() + ' ' + ineqSym[sym] + ' ' + val), hint, steps);
}
G['6.2'] = [
  function ineqSimple(l) {
    let a, b, c, sym = pick(['<', '>', '≤', '≥']); do { a = l === 0 ? ri(2, 9) : nz(-9, 9); b = ri(-10, 10); c = ri(-12, 15); } while (a === 1 || a === -1 || (l === 0 && (c - b) % a !== 0));
    const rows = [[lin(a, b) + ' ' + ineqSym[sym] + ' ' + neg(c), b === 0 ? '' : b > 0 ? '− ' + b : '+ ' + -b]];
    if (b !== 0) rows.push([lin(a, 0) + ' ' + ineqSym[sym] + ' ' + neg(c - b), ': ' + (a < 0 ? '(' + neg(a) + ')' : a) + (a < 0 ? ' — reverse the inequality sign!' : '')]); else rows[0][1] = ': ' + (a < 0 ? '(' + neg(a) + ') — reverse the inequality sign!' : a);
    const s2 = a < 0 ? flip(sym) : sym; rows.push([X() + ' ' + ineqSym[s2] + ' ' + fv(c - b, a, true)]);
    return ineqChoice(p('Solve the inequality: ' + rows[0][0]), s2, c - b, a, 'Solve it like an equation. When you multiply or divide by a <b>negative</b> number, you reverse the inequality sign.', bal(rows));
  },
  function ineqBoth(l) {
    let a, b, c, d; do { a = nz(-8, 10); c = nz(-8, 10); b = ri(-12, 12); d = ri(-12, 12); } while (a === c || (l === 0 && ((d - b) % (a - c) !== 0 || a - c < 0)));
    const sym = pick(['<', '>', '≤', '≥']), s = solveLin(a, b, c, d), A = a - c;
    const rows = s.rows.map((r, i) => [r[0].replace(' = ', ' ' + ineqSym[i === s.rows.length - 1 && A < 0 ? flip(sym) : sym] + ' '), r[1]]);
    if (A < 0 && rows.length > 1) rows[rows.length - 2][1] += ' — reverse the inequality sign!';
    return ineqChoice(p('Solve the inequality: ' + rows[0][0]), A < 0 ? flip(sym) : sym, s.n, s.d, 'Get the ' + X() + '-terms on one side. Watch out: dividing by a negative number reverses the sign around.', bal(rows));
  },
  function ineqGraph(l) {
    const x0 = ri(-4, 4), y0 = ri(-4, 4); let m1, m2; do { m1 = nz(-3, 3); m2 = nz(-3, 3); } while (m1 === m2);
    const L1 = [m1, y0 - m1 * x0], L2 = [m2, y0 - m2 * x0], above = Math.random() < .5;
    // l above n where (m1 - m2)(x - x0) > 0
    const sym = (m1 > m2) === above ? '>' : '<';
    return ch(p('The graphs of the lines ' + X('l') + ' and ' + X('n') + ' intersect at ' + X() + ' = ' + neg(x0) + '. For which values of ' + X() + ' is line ' + X('l') + ' <b>' + (above ? 'above' : 'below') + '</b> line ' + X('n') + '?') + linesFig(L1, L2, 'l', 'n'), X() + ' ' + ineqSym[sym] + ' ' + neg(x0), [X() + ' ' + ineqSym[flip(sym)] + ' ' + neg(x0), X() + ' ' + ineqSym[sym] + ' ' + neg(y0 === x0 ? y0 + 1 : y0), X() + ' ' + ineqSym[flip(sym)] + ' ' + neg(y0 === x0 ? y0 + 1 : y0)], 'Look left and right of the point of intersection. Where is the blue line ' + X('l') + ' higher (or lower) than the red line?', 'The lines intersect at (' + neg(x0) + ', ' + neg(y0) + '). ' + (sym === '>' ? 'To the right' : 'To the left') + ' of the point of intersection, line ' + X('l') + ' is ' + (above ? 'above' : 'below') + ' line ' + X('n') + '. So ' + X() + ' ' + ineqSym[sym] + ' ' + neg(x0) + '.');
  },
  function ineqContext(l) {
    if (l >= 2) {   // spicy: the first kilometres are free
      const f1 = pick([20, 25, 30, 40]), r1 = pick([.3, .35, .4, .45]), F = pick([20, 40, 50, 60]), r2 = Math.round((r1 - pick([.1, .15, .2])) * 100) / 100, f2 = f1 + pick([20, 25, 30, 35]), s0 = Math.round((f2 - r2 * F) * 100) / 100, dr = Math.round((r1 - r2) * 100) / 100, t = Math.round((s0 - f1) / dr * 1e6) / 1e6; if (r2 <= 0 || t <= F) return ineqContext(l);
      const ans = Number.isInteger(t) ? t + 1 : Math.ceil(t);
      return nu(p('Car rental A: €' + f1 + ' plus €' + r1.toFixed(2) + ' per km. Car rental B: €' + f2 + ' plus €' + r2.toFixed(2) + ' per km, but the <b>first ' + F + ' km are free</b>. From how many km (whole number, more than ' + F + ') is B <b>cheaper</b> than A?'), ans, 'With B you pay for ' + X('k') + ' − ' + F + ' km. Solve ' + f2 + ' + ' + r2 + '(' + X('k') + ' − ' + F + ') &lt; ' + f1 + ' + ' + r1 + X('k') + '.', bal([[f2 + ' + ' + r2 + '(' + X('k') + ' − ' + F + ') &lt; ' + f1 + ' + ' + r1 + X('k'), 'expand the brackets'], [neg(s0) + ' + ' + r2 + X('k') + ' &lt; ' + f1 + ' + ' + r1 + X('k'), '− ' + r1 + X('k')], [neg(s0) + ' − ' + dr + X('k') + ' &lt; ' + f1, '− ' + s0], ['−' + dr + X('k') + ' &lt; ' + neg(Math.round((f1 - s0) * 100) / 100), ': (−' + dr + ') — reverse the inequality sign!'], [X('k') + ' &gt; ' + Math.round(t * 1000) / 1000]]) + p('So B is cheaper from ' + ans + ' km.'), { noStep: true });
    }
    const f1 = pick([20, 25, 30, 40, 50]), r1 = pick([.3, .35, .4, .45]), f2 = f1 + pick([10, 15, 20, 25]), r2 = Math.round((r1 - pick([.1, .15, .2])) * 100) / 100;
    if (r2 <= 0) return G['6.2'][3](l);
    const t = (f2 - f1) / (r1 - r2), ans = Number.isInteger(Math.round(t * 1e6) / 1e6) ? Math.round(t) + 1 : Math.ceil(t);
    return nu(p('Car rental A: €' + f1 + ' plus €' + r1.toFixed(2) + ' per km. Car rental B: €' + f2 + ' plus €' + r2.toFixed(2) + ' per km. From how many km (whole number) is B <b>cheaper</b> than A?'), ans, 'Solve ' + f2 + ' + ' + r2 + X('k') + ' &lt; ' + f1 + ' + ' + r1 + X('k') + '.', bal([[f2 + ' + ' + r2 + X('k') + ' &lt; ' + f1 + ' + ' + r1 + X('k'), '− ' + r1 + X('k')], [f2 + ' − ' + Math.round((r1 - r2) * 100) / 100 + X('k') + ' &lt; ' + f1, '− ' + f2], ['−' + Math.round((r1 - r2) * 100) / 100 + X('k') + ' &lt; ' + neg(f1 - f2), ': (−' + Math.round((r1 - r2) * 100) / 100 + ') — reverse the inequality sign!'], [X('k') + ' &gt; ' + Math.round(t * 1000) / 1000]]) + p('So B is cheaper from ' + ans + ' km.'), { noStep: true });
  },
  function signTurn(l) {
    const a = nz(-6, 6), sym = pick(['<', '>', '≤', '≥']), c = nz(-20, 20) * Math.abs(a);
    return ch(p('You solve ' + lin(a, 0) + ' ' + ineqSym[sym] + ' ' + neg(c) + ' by dividing both sides by ' + neg(a) + '. Which answer is correct?'), X() + ' ' + ineqSym[a < 0 ? flip(sym) : sym] + ' ' + neg(c / a), [X() + ' ' + ineqSym[a < 0 ? sym : flip(sym)] + ' ' + neg(c / a), X() + ' ' + ineqSym[a < 0 ? flip(sym) : sym] + ' ' + neg(-c / a)], 'Dividing by a negative number reverses the inequality sign. Dividing by a positive number does not.', neg(c) + ' : ' + (a < 0 ? '(' + neg(a) + ')' : a) + ' = ' + neg(c / a) + '. ' + (a < 0 ? 'You divide by a negative number, so ' + ineqSym[sym] + ' becomes ' + ineqSym[flip(sym)] + '.' : 'You divide by a positive number, so the sign stays the same.'));
  }
];
XG['6.2'] = [
  function ineqFrac(l) {
    const q = pick([2, 3, 4]), b = nz(-6, 6), c = nz(-6, 6), sym = pick(['<', '≥']), k = nz(-3, 3);
    // (1/q)(x + b) sym c  -> x + b sym qc -> x sym qc - b ; or with negative factor k: k/q ... keep: −(1/q)x
    const negA = Math.random() < .5, A = negA ? -1 : 1;
    const rows = [[(negA ? '−' : '') + fr(1, q) + X() + ' ' + (b < 0 ? '− ' + -b : '+ ' + b) + ' ' + ineqSym[sym] + ' ' + neg(c), '× ' + q], [lin(A, b * q) + ' ' + ineqSym[sym] + ' ' + neg(c * q), b > 0 ? '− ' + b * q : '+ ' + -b * q], [lin(A, 0) + ' ' + ineqSym[sym] + ' ' + neg(c * q - b * q), negA ? ': (−1) — reverse the inequality sign!' : '']];
    const fs = negA ? flip(sym) : sym, val = (c * q - b * q) * A; if (negA) rows.push([X() + ' ' + ineqSym[fs] + ' ' + neg(val)]);
    return ineqChoice(p('Solve the inequality: ' + rows[0][0]), fs, val, 1, 'Multiply both sides by ' + q + ' first (a positive number, so the sign stays).', bal(rows));
  }
];
XG['6.2'].push(function largestWhole(l) {
  let a, h, c, k; do { a = ri(2, 5); h = nz(-6, 6); c = a + ri(1, 4); k = ri(-20, 20); } while ((a * h - k) % (c - a) === 0);
  // a(x + h) > cx + k  ->  (a − c)x > k − ah  ->  x < (ah − k)/(c − a)
  const bound = (a * h - k) / (c - a), ans = Math.floor(bound), L = a + '(' + lin(1, h) + ')', Rt = lin(c, k);
  const rows = [[L + ' &gt; ' + Rt, 'remove brackets'], [lin(a, a * h) + ' &gt; ' + Rt, '− ' + lin(c, 0) + (a * h > 0 ? ', − ' + a * h : a * h < 0 ? ', + ' + -a * h : '')], [lin(a - c, 0) + ' &gt; ' + neg(k - a * h), ': (' + neg(a - c) + ') — reverse the inequality sign!'], [X() + ' &lt; ' + fv(a * h - k, c - a, true)]];
  return nu(p('What is the <b>largest whole number</b> ' + X() + ' for which ' + L + ' &gt; ' + Rt + '?'), ans, 'Solve the inequality first. You divide by a negative number, so you reverse the inequality sign. Then look for the largest whole number that fits.', bal(rows) + p('The largest whole number below ' + fv(a * h - k, c - a, true) + ' is ' + neg(ans) + '.'));
});

/* ======================= 6.3 Quadratic equations x² = c ======================= */
const fields2 = ['smallest solution: x =', 'largest solution: x ='];
const multi = (html, a, b, hint, steps, extra) => Object.assign({ type: 'multi', fields: fields2, ans: [Math.min(a, b), Math.max(a, b)], html: html + p('<small>Type the smallest solution first.</small>'), hint, steps, noStep: true, ansText: X() + ' = ' + neg(Math.min(a, b)) + ' or ' + X() + ' = ' + neg(Math.max(a, b)) }, extra || {});
const r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000;
const BAL = () => P.cls === '1HVT' ? 'use the balance method' : 'rearrange the equation';
G['6.3'] = [
  function howMany(l) {
    const kind = pick(['pos', 'zero', 'neg']), a = l === 0 ? 1 : pick([1, 2, 3, -1, -2]), q = ri(1, 10);
    // a(x + p)^2 + b = c  ->  (x+p)^2 = (c-b)/a
    const pp = l === 0 ? 0 : nz(-6, 6), rhs = kind === 'pos' ? q * q : kind === 'zero' ? 0 : -q, b = ri(-10, 10), c = a * rhs + b;
    const left = (a === 1 ? '' : a === -1 ? '−' : a) + (pp === 0 ? X() + '²' : '(' + lin(1, pp) + ')²') + (b === 0 ? '' : b < 0 ? ' − ' + -b : ' + ' + b);
    const ans = { pos: '2 solutions', zero: '1 solution', neg: 'no solutions' }[kind];
    return ch(p('How many solutions does this equation have? &nbsp; ' + left + ' = ' + neg(c)), ans, ['2 solutions', '1 solution', 'no solutions'], 'Rewrite it to (something)² = number. A square is never negative.', p(left + ' = ' + neg(c)) + p((pp === 0 ? X() + '²' : '(' + lin(1, pp) + ')²') + ' = ' + neg(rhs)) + p(kind === 'pos' ? 'A positive number: two solutions.' : kind === 'zero' ? 'Equal to 0: one solution.' : 'A square can never be negative: no solutions.'));
  },
  function squareEq(l) {
    const r = LR(l, 2, 12), a = l === 0 ? 1 : pick([1, 2, 3, 5]), b = l === 0 ? 0 : nz(-20, 20), c = a * r * r + b;
    const left = (a === 1 ? '' : a) + X() + '²' + (b === 0 ? '' : b < 0 ? ' − ' + -b : ' + ' + b), rows = [[left + ' = ' + c, b === 0 ? (a === 1 ? '±√' : ': ' + a) : (b > 0 ? '− ' + b : '+ ' + -b)]];
    if (b !== 0) rows.push([(a === 1 ? '' : a) + X() + '² = ' + (c - b), a === 1 ? '±√' : ': ' + a]);
    if (a !== 1) rows.push([X() + '² = ' + r * r, '±√']);
    rows.push([X() + ' = −√' + r * r + ' or ' + X() + ' = √' + r * r]); rows.push([X() + ' = ' + neg(-r) + ' or ' + X() + ' = ' + r]);
    [-r, r].forEach(x => must(a * x * x + b, c));
    return multi(p('Solve: ' + left + ' = ' + c), -r, r, 'Get ' + X() + '² alone on one side. Then take the square root: there is a positive AND a negative solution.', bal(rows));
  },
  function bracketSq(l) {
    const pp = nz(-9, 9), r = LR(l, 1, 9), k = l === 2 ? pick([2, 3]) : 1, m = l === 2 ? nz(-10, 10) : 0, c = k * r * r + m;
    const left = (k === 1 ? '' : k) + '(' + lin(1, pp) + ')²' + (m === 0 ? '' : m < 0 ? ' − ' + -m : ' + ' + m);
    const rows = [[left + ' = ' + neg(c), m !== 0 ? (m > 0 ? '− ' + m : '+ ' + -m) : k !== 1 ? ': ' + k : '±√']];
    if (m !== 0) rows.push([(k === 1 ? '' : k) + '(' + lin(1, pp) + ')² = ' + (c - m), k !== 1 ? ': ' + k : '±√']);
    if (k !== 1) rows.push(['(' + lin(1, pp) + ')² = ' + r * r, '±√']);
    rows.push([lin(1, pp) + ' = ' + neg(-r) + ' or ' + lin(1, pp) + ' = ' + r, pp > 0 ? '− ' + pp : '+ ' + -pp]);
    rows.push([X() + ' = ' + neg(-r - pp) + ' or ' + X() + ' = ' + neg(r - pp)]);
    [-r - pp, r - pp].forEach(x => must(k * (x + pp) ** 2 + m, c));
    return multi(p('Solve: ' + left + ' = ' + neg(c)), -r - pp, r - pp, 'Get the square (the part with brackets) alone. Take the square root (±). Then solve two simple equations.', bal(rows));
  },
  function roundedSq(l) {
    const pp = l === 0 ? 0 : nz(-6, 6); let c; do { c = ri(2, 40); } while (Number.isInteger(Math.sqrt(c)));
    const s = Math.sqrt(c), a = -s - pp, b = s - pp, sq = pp === 0 ? X() + '²' : '(' + lin(1, pp) + ')²';
    const rows = [[sq + ' = ' + c, '±√'], [(pp === 0 ? X() : lin(1, pp)) + ' = −√' + c + ' or ' + (pp === 0 ? X() : lin(1, pp)) + ' = √' + c, pp === 0 ? '' : pp > 0 ? '− ' + pp : '+ ' + -pp]];
    if (pp !== 0) rows.push([X() + ' = −√' + c + ' ' + (pp > 0 ? '− ' + pp : '+ ' + -pp) + ' or ' + X() + ' = √' + c + ' ' + (pp > 0 ? '− ' + pp : '+ ' + -pp)]);
    rows.push([X() + ' ≈ ' + r2(a) + ' or ' + X() + ' ≈ ' + r2(b)]);
    return multi(p('Solve: ' + sq + ' = ' + c + '. Round your answers <b>to the nearest hundredth</b>.'), r2(a), r2(b), 'Take the square root on both sides: ± √' + c + '. Use your calculator at the end.', bal(rows), { tol: .0051, ansText: X() + ' ≈ ' + r2(a) + ' or ' + X() + ' ≈ ' + r2(b) });
  },
  function exactSq(l) {
    let c; do { c = ri(2, 30); } while (Number.isInteger(Math.sqrt(c)));
    const k = l === 0 ? 1 : pick([2, 3]), m = l === 0 ? 0 : ri(1, 9), right = X() + ' = −√' + c + ' or ' + X() + ' = √' + c;
    const left = (k === 1 ? '' : k) + X() + '²' + (m ? ' + ' + m : ''), rhs = k * c + m;
    return ch(p('Solve exactly: ' + left + ' = ' + rhs), right, [X() + ' = √' + c, X() + ' = −' + c / 2 + ' or ' + X() + ' = ' + c / 2, X() + ' = −√' + rhs + ' or ' + X() + ' = √' + rhs].filter(o => o !== right), 'Get ' + X() + '² alone first. Then ±√.', bal([[left + ' = ' + rhs, m ? '− ' + m : k !== 1 ? ': ' + k : '±√']].concat(m ? [[(k === 1 ? '' : k) + X() + '² = ' + k * c, k === 1 ? '±√' : ': ' + k]] : []).concat(k !== 1 ? [[X() + '² = ' + c, '±√']] : []).concat([[right]])));
  }
];
XG['6.3'] = [
  function cubeArea(l) {
    const z = pick([3, 4, 5, 6, 7, 8, 9, 11, 12]), A = 6 * z * z;
    return nu(p('A cube has a total surface area of <b>' + A + ' cm²</b>. Calculate the <b>volume</b> of the cube (in cm³).'), z * z * z, 'A cube has 6 equal square faces: area = 6' + X('z') + '². Solve 6' + X('z') + '² = ' + A + ' to find the edge first.', bal([['6' + X('z') + '² = ' + A, ': 6'], [X('z') + '² = ' + z * z, '±√'], [X('z') + ' = −' + z + ' or ' + X('z') + ' = ' + z]]) + p('A length cannot be negative, so the edge is ' + z + ' cm.') + p('volume = ' + z + '³ = ' + z * z * z + ' cm³'), { noStep: true });
  },
  function negSquare(l) {
    const pp = nz(-6, 6), r = ri(1, 6), k = ri(2, 4), m = ri(1, 20), c = m - k * r * r;
    [-r - pp, r - pp].forEach(x => must(m - k * (x + pp) ** 2, c));
    return multi(p('Solve: ' + m + ' − ' + k + '(' + lin(1, pp) + ')² = ' + neg(c)), -r - pp, r - pp, 'First subtract ' + m + ' on both sides, then divide by −' + k + '.', bal([[m + ' − ' + k + '(' + lin(1, pp) + ')² = ' + neg(c), '− ' + m], ['−' + k + '(' + lin(1, pp) + ')² = ' + neg(c - m), ': (−' + k + ')'], ['(' + lin(1, pp) + ')² = ' + r * r, '±√'], [lin(1, pp) + ' = ' + neg(-r) + ' or ' + lin(1, pp) + ' = ' + r, pp > 0 ? '− ' + pp : '+ ' + -pp], [X() + ' = ' + neg(-r - pp) + ' or ' + X() + ' = ' + neg(r - pp)]]));
  }
];

/* ======================= 6.4 Factorising ======================= */
const quad = (a, b, c, v) => { v = v || 'x'; let s = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + X(v) + '²'; if (b) s += (b < 0 ? ' − ' : ' + ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + X(v); if (c) s += (c < 0 ? ' − ' : ' + ') + Math.abs(c); return s; };
const fac = (r, v) => '(' + lin(1, -r, v) + ')';   // (x − r)
function psTable(P, S) {   // product-sum table (whole number pairs with product P), highlight the pair with sum S
  const rows = []; for (let a = 1; a * a <= Math.abs(P); a++) if (P % a === 0) { const b = P / a; rows.push([a, b]); if (b !== -a) rows.push([-a, -b]); }
  return '<table class="tbl"><tr><th>product ' + neg(P) + '</th><th>sum ' + neg(S) + '</th></tr>' + rows.map(pr => '<tr' + (pr[0] + pr[1] === S ? ' style="background:#fde3d8"' : '') + '><td>' + neg(pr[0]) + ' × ' + neg(pr[1]) + '</td><td>' + neg(pr[0]) + ' + ' + neg(pr[1]) + ' = ' + neg(pr[0] + pr[1]) + '</td></tr>').join('') + '</table>';
}
G['6.4'] = [
  function productZero(l) {
    let r1, r2_; do { r1 = ri(-9, 9); r2_ = ri(-9, 9); } while (r1 === r2_);
    if (l === 2) { const a = pick([2, 3, 5]), b = nz(-12, 12); // (ax − b)(x − r2) = 0 with nice b/a
      const n = b, d = a, frac = n % d === 0; if (!frac) return G['6.4'][0](1);
      return multi(p('Solve: (' + lin(a, -b) + ')' + fac(r2_) + ' = 0'), b / a, r2_, 'A product is 0 when one of the factors is 0.', p(lin(a, -b) + ' = 0 or ' + lin(1, -r2_) + ' = 0') + p(lin(a, 0) + ' = ' + neg(b) + ' or ' + X() + ' = ' + neg(r2_)) + p(X() + ' = ' + neg(b / a) + ' or ' + X() + ' = ' + neg(r2_))); }
    const left = (r1 === 0 ? X() : fac(r1)) + fac(r2_);
    return multi(p('Solve: ' + left + ' = 0'), r1, r2_, 'A product is 0 when one of the factors is 0. Make each factor 0.', p((r1 === 0 ? X() : lin(1, -r1)) + ' = 0 or ' + lin(1, -r2_) + ' = 0') + p(X() + ' = ' + neg(r1) + ' or ' + X() + ' = ' + neg(r2_)));
  },
  function commonFactor(l) {
    const k = l === 0 ? 1 : pick([2, 3, 4, 5, -1, -2, -3]), r = nz(-9, 9), a = k, b = -k * r;   // k x (x - r)
    const K = k === 1 ? '' : k === -1 ? '−' : neg(k), right = K + X() + fac(r);
    const wrongs = [K + X() + fac(-r), K + X() + '(' + lin(1, b) + ')', K + fac(r), X() + '(' + lin(k, -r) + ')'];
    return ch(p('Factorise as far as possible: ' + quad(a, b, 0)), right, wrongs.filter(w => w !== right), 'Look for the highest common factor of both terms (number AND letter). Put it in front of the brackets.', 'Both terms contain ' + (k === 1 ? X() : K + X()) + '. ' + quad(a, b, 0) + ' = ' + right + '.<br>Check by expanding: ' + right + ' = ' + quad(a, b, 0) + '.');
  },
  function commonFactorEq(l) {
    const k = l === 0 ? 1 : pick([2, 3, -1, -2, 4]), r = nz(-9, 9), a = k, b = -k * r, rhs = l === 2 ? nz(-5, 5) : 0;
    const left = l === 2 ? quad(a, b + rhs, 0) + ' = ' + lin(rhs, 0) : quad(a, b, 0) + ' = 0';
    const steps = (l === 2 ? p(quad(a, b, 0) + ' = 0') : '') + p((k === 1 ? '' : k === -1 ? '−' : neg(k)) + X() + fac(r) + ' = 0') + p((k === 1 ? X() : lin(k, 0)) + ' = 0 or ' + lin(1, -r) + ' = 0') + p(X() + ' = 0 or ' + X() + ' = ' + neg(r));
    return multi(p('Solve: ' + left), 0, r, (l === 2 ? 'First make one side 0. ' : '') + 'Take ' + X() + ' (and the common number) outside the brackets. Then a product = 0.', steps);
  },
  function productSum(l) {
    if (l >= 2) {   // spicy: a common factor first, or from the solutions back to the equation
      let u, v; do { u = nz(-9, 9); v = nz(-9, 9); } while (Math.abs(u) === Math.abs(v) || (u < 0 && v < 0) || Math.abs(u * v) > 42); const S = -(u + v), P = u * v;
      if (Math.random() < .35) return { type: 'multi', fields: ['b =', 'c ='], ans: [S, P], noStep: true, html: p('The equation ' + X() + '² + ' + X('b') + X() + ' + ' + X('c') + ' = 0 has the solutions ' + X() + ' = ' + neg(u) + ' and ' + X() + ' = ' + neg(v) + '. Find ' + X('b') + ' and ' + X('c') + '.'), hint: 'Work backwards: which two brackets give these solutions? Expand them.', steps: p(fac(u) + fac(v) + ' = 0') + p('Expand: ' + quad(1, S, P) + ' = 0') + p('So ' + X('b') + ' = ' + neg(S) + ' and ' + X('c') + ' = ' + neg(P) + '.'), ansText: X('b') + ' = ' + neg(S) + ', ' + X('c') + ' = ' + neg(P) };
      const k = pick([2, 3, 4, 5, -1, -2]);
      return multi(p('Solve: ' + quad(k, k * S, k * P) + ' = 0'), u, v, 'First divide both sides by ' + neg(k) + '. Then find two numbers with product ' + neg(P) + ' and sum ' + neg(S) + '.', p('Divide both sides by ' + neg(k) + ': ' + quad(1, S, P) + ' = 0') + psTable(P, S) + p(fac(u) + fac(v) + ' = 0') + p(lin(1, -u) + ' = 0 or ' + lin(1, -v) + ' = 0') + p(X() + ' = ' + neg(u) + ' or ' + X() + ' = ' + neg(v)));
    }
    let r1, r2_; do { r1 = ri(-9, 9); r2_ = ri(-9, 9); } while (r1 === r2_ || r1 === 0 || r2_ === 0 || (l === 0 && (r1 > 0 || r2_ > 0)));
    const S = -(r1 + r2_), P = r1 * r2_;
    [r1, r2_].forEach(x => must(x * x + S * x + P, 0));
    return multi(p('Solve: ' + quad(1, S, P) + ' = 0'), r1, r2_, 'Find two numbers with product ' + neg(P) + ' and sum ' + neg(S) + '. Then write (' + X() + ' + .. )(' + X() + ' + .. ) = 0.', psTable(P, S) + p(fac(r1) + fac(r2_) + ' = 0') + p(lin(1, -r1) + ' = 0 or ' + lin(1, -r2_) + ' = 0') + p(X() + ' = ' + neg(r1) + ' or ' + X() + ' = ' + neg(r2_)));
  },
  function factorTrinomial(l) {
    if (l >= 2) {   // spicy: take out a number first
      let r1, r2_; do { r1 = nz(-8, 8); r2_ = nz(-8, 8); } while (r1 === r2_ || r1 === -r2_); const k = pick([2, 3, 4, 5]), S = -(r1 + r2_), P = r1 * r2_, right = k + fac(r1) + fac(r2_);
      return ch(p('Factorise as far as possible: ' + quad(k, k * S, k * P)), right, [k + fac(-r1) + fac(-r2_), fac(r1) + fac(r2_), k + fac(r1) + fac(-r2_), k + fac(-r1) + fac(r2_)].filter(o => o !== right), 'First take ' + k + ' outside the brackets. Then find two numbers with product ' + neg(P) + ' and sum ' + neg(S) + '.', p(quad(k, k * S, k * P) + ' = ' + k + '(' + quad(1, S, P) + ')') + psTable(P, S) + p(k + '(' + quad(1, S, P) + ') = ' + right));
    }
    let r1, r2_; do { r1 = nz(-9, 9); r2_ = nz(-9, 9); } while (r1 === r2_);
    const S = -(r1 + r2_), P = r1 * r2_, right = fac(r1) + fac(r2_);
    return ch(p('Factorise: ' + quad(1, S, P)), right, [fac(-r1) + fac(-r2_), fac(r1) + fac(-r2_), fac(-r1) + fac(r2_)].filter(o => o !== right), 'Find two numbers with product ' + neg(P) + ' and sum ' + neg(S) + '.', psTable(P, S) + p(quad(1, S, P) + ' = ' + right));
  },
  function rearrange(l) {
    let r1, r2_; do { r1 = nz(-8, 8); r2_ = nz(-8, 8); } while (r1 === r2_);
    const S = -(r1 + r2_), P = r1 * r2_, m = nz(-6, 6), k = ri(-12, 12), e = l >= 2 ? ri(1, 3) : 0;   // spicy: x² on both sides
    // (1+e)x² + (S+m)x + (P+k) = e x² + m x + k
    const left = quad(1 + e, S + m, P + k), right = e ? quad(e, m, k) : lin(m, k);
    [r1, r2_].forEach(x => must((1 + e) * x * x + (S + m) * x + P + k, e * x * x + m * x + k));
    return multi(p('Solve: ' + left + ' = ' + right), r1, r2_, 'First make the right side 0: bring all terms to the left. Then use product-sum.', p(quad(1, S, P) + ' = 0') + psTable(P, S) + p(fac(r1) + fac(r2_) + ' = 0') + p(X() + ' = ' + neg(r1) + ' or ' + X() + ' = ' + neg(r2_)));
  }
];
XG['6.4'] = [
  function areaEq(l) {
    const w = ri(2, 12), dd = ri(1, 8), L = w + dd, A = w * L;
    return nu(p('A rectangle is <b>' + dd + ' cm</b> longer than it is wide. Its area is <b>' + A + ' cm²</b>. Use ' + X() + ' for the width. How wide is the rectangle (in cm)?'), w, X() + '(' + X() + ' + ' + dd + ') = ' + A + '. Make one side 0 and use product-sum.', p(X() + '(' + lin(1, dd) + ') = ' + A) + p(quad(1, dd, -A) + ' = 0') + psTable(-A, dd) + p(fac(w) + fac(-L) + ' = 0') + p(X() + ' = ' + w + ' or ' + X() + ' = ' + neg(-L)) + p('A width cannot be negative, so the width is ' + w + ' cm.'), { noStep: true });
  },
  function vertexFromZeros(l) {
    const a = pick([1, -1]), r = nz(-8, 8) * 2;   // y = a x (x - r): zeros 0 and r, vertex at r/2
    const xv = r / 2, yv = a * xv * (xv - r);
    return Object.assign({ type: 'point', ans: [xv, yv], html: p('The graph of ' + X('y') + ' = ' + quad(a, -a * r, 0) + ' is a parabola. Calculate the coordinates of the <b>vertex</b>.') + p('<small>Type your answer like (3, −9).</small>'), hint: 'First find where the graph crosses the ' + X() + '-axis (' + X('y') + ' = 0). The vertex is exactly in the middle.', steps: p(quad(a, -a * r, 0) + ' = 0') + p((a === -1 ? '−' : '') + X() + fac(r) + ' = 0, so ' + X() + ' = 0 or ' + X() + ' = ' + neg(r)) + p(X() + '<sub>vertex</sub> = (0 + ' + neg(r) + ') : 2 = ' + neg(xv)) + p(X('y') + ' = ' + neg(yv)) + p('The vertex is (' + neg(xv) + ', ' + neg(yv) + ').'), noStep: true });
  }
];

/* ======================= 6.5 The quadratic formula (2VT only; not in the 2 havo programme) ======================= */
const VT = P.cls !== '2HT';
if (VT) {
  const par = n => n < 0 ? '(' + neg(n) + ')' : String(n);
  const Dtxt = (a, b, c) => 'D = ' + X('b') + '² − 4' + X('a') + X('c') + ' = ' + par(b) + '² − 4 · ' + par(a) + ' · ' + par(c) + ' = ' + neg(b * b - 4 * a * c);
  const abcLine = (a, b, c) => X('a') + ' = ' + neg(a) + ', ' + X('b') + ' = ' + neg(b) + ' and ' + X('c') + ' = ' + neg(c);
  const formula = (a, b, D, sgn) => M('(' + (b === 0 ? '' : '-' + par(b)) + (sgn < 0 ? '-' : '+') + 'sqrt(' + D + '))/(2*' + par(a) + ')');
  const solveSteps = (a, b, c, roots, exact) => { const D = b * b - 4 * a * c; return p(abcLine(a, b, c)) + p(Dtxt(a, b, c)) + p(X() + ' = ' + formula(a, b, D, -1) + ' or ' + X() + ' = ' + formula(a, b, D, 1)) + p(X() + (exact ? ' = ' : ' ≈ ') + neg(roots[0]) + ' or ' + X() + (exact ? ' = ' : ' ≈ ') + neg(roots[1])); };
  const nice = x => Math.round(x * 1e6) / 1e6;
  const fracTxt = x => { for (const d of [1, 2, 3, 4, 5, 6, 8]) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? neg(n) : (n < 0 ? '−' : '') + Math.abs(n) / gcd(Math.abs(n), d) + '/' + d / gcd(Math.abs(n), d); } return neg(r2(x)); };
  G['6.5'] = [
    function readABC(l) {
      let a, b, c; do { a = nz(-5, 5); b = ri(-9, 9); c = ri(-9, 9); } while (c === 0 && b === 0);
      const terms = [[a, X() + '²'], [b, X()], [c, '']].filter(t => t[0] !== 0), order = l === 0 ? terms : shuffle(terms);
      const txt = order.map((t, i) => { const v = t[0], s = Math.abs(v) === 1 && t[1] ? t[1] : Math.abs(v) + t[1]; return (i === 0 ? (v < 0 ? '−' : '') : (v < 0 ? ' − ' : ' + ')) + s; }).join('');
      return { type: 'multi', fields: ['a =', 'b =', 'c ='], ans: [a, b, c], html: p('The equation ' + txt + ' = 0 has the form ' + X('a') + X() + '² + ' + X('b') + X() + ' + ' + X('c') + ' = 0. What are ' + X('a') + ', ' + X('b') + ' and ' + X('c') + '?'), hint: X('a') + ' is the number in front of ' + X() + '², ' + X('b') + ' the number in front of ' + X() + ' and ' + X('c') + ' the number without ' + X() + '. Take the sign with it. No term means 0.', steps: p('In the right order: ' + quad(a, b, c) + ' = 0') + p(abcLine(a, b, c)), noStep: true, ansText: abcLine(a, b, c) };
    },
    function discriminant(l) {
      if (l >= 2) {   // spicy: rearrange the equation first
        let a, b, c, d, e; do { a = nz(-5, 5); b = nz(-9, 9); c = nz(-9, 9); d = nz(-6, 6); e = nz(-9, 9); } while (b === d || c === e || Math.abs(b - d) > 10); const B = b - d, C = c - e, D = B * B - 4 * a * C;
        return nu(p('Calculate the discriminant ' + X('D') + ' = ' + X('b') + '² − 4' + X('a') + X('c') + ' of ' + quad(a, b, c) + ' = ' + lin(d, e) + '.'), D, 'First make one side 0. Then write down ' + X('a') + ', ' + X('b') + ' and ' + X('c') + '. Put negative numbers in brackets.', p('Rearrange: ' + quad(a, B, C) + ' = 0') + p(abcLine(a, B, C)) + p(Dtxt(a, B, C)), { needStep: true });
      }
      const a = l === 0 ? pick([1, 2, 3]) : nz(-6, 6), b = ri(-10, 10), c = l === 0 ? ri(-9, 9) : nz(-9, 9), D = b * b - 4 * a * c;
      return nu(p('Calculate ' + X('b') + '² − 4' + X('a') + X('c') + ' (the discriminant ' + X('D') + ') of ' + quad(a, b, c) + ' = 0.'), D, 'First write down ' + X('a') + ', ' + X('b') + ' and ' + X('c') + '. Put negative numbers in brackets.', p(abcLine(a, b, c)) + p(Dtxt(a, b, c)), { needStep: true });
    },
    function numSolutions(l) {
      const kind = pick(['two', 'one', 'none']); let a, b, c;
      if (kind === 'one') { const r = nz(-6, 6), k = l === 0 ? 1 : pick([1, 2, -1, 3]); a = k; b = -2 * k * r; c = k * r * r; }
      else do { a = nz(-5, 5); b = ri(-9, 9); c = nz(-9, 9); } while ((kind === 'two') !== (b * b - 4 * a * c > 0) || b * b - 4 * a * c === 0);
      const D = b * b - 4 * a * c, right = kind === 'two' ? 'two solutions' : kind === 'one' ? 'one solution' : 'no solutions';
      return ch(p('How many solutions does ' + quad(a, b, c) + ' = 0 have?'), right, ['two solutions', 'one solution', 'no solutions'].filter(o => o !== right), 'Calculate the discriminant ' + X('D') + ' = ' + X('b') + '² − 4' + X('a') + X('c') + '. ' + X('D') + ' > 0: two, ' + X('D') + ' = 0: one, ' + X('D') + ' < 0: none.', p(abcLine(a, b, c)) + p(Dtxt(a, b, c) + (D > 0 ? ' > 0' : D < 0 ? ' < 0' : '')) + p('So the equation has ' + right + '.'));
    },
    function abcExact(l) {
      let a, r1, r2_; do { a = l === 0 ? 1 : pick([1, 2, 3, 4, -1, -2]); const dn = l === 0 ? 1 : pick([1, 2, a]); r1 = nz(-6, 6) / dn; r2_ = nz(-6, 6) / (l === 2 ? pick([1, 2, 3]) : 1); } while (r1 === r2_ || !Number.isInteger(a * (r1 + r2_)) || !Number.isInteger(a * r1 * r2_));
      const b = nice(-a * (r1 + r2_)), c = nice(a * r1 * r2_), D = b * b - 4 * a * c, rs = [r1, r2_].sort((x, y) => x - y);
      must(a * r1 * r1 + b * r1 + c, 0);
      return multi(p('Solve by using the quadratic formula: ' + quad(a, b, c) + ' = 0. <small>(Fractions like 1/2 are fine.)</small>'), rs[0], rs[1], X('x') + ' = (−' + X('b') + ' ± √' + X('D') + ') / 2' + X('a') + ' with ' + X('D') + ' = ' + X('b') + '² − 4' + X('a') + X('c') + '.', solveSteps(a, b, c, [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].map(fracTxt), true), { ansText: X() + ' = ' + fracTxt(rs[0]) + ' or ' + X() + ' = ' + fracTxt(rs[1]) });
    },
    function abcRounded(l) {
      let a, b, c, D; do { a = l === 0 ? 1 : nz(-4, 5); b = ri(-9, 9); c = nz(-9, 9); D = b * b - 4 * a * c; } while (D <= 0 || Number.isInteger(Math.sqrt(D)));
      const x1 = (-b - Math.sqrt(D)) / (2 * a), x2 = (-b + Math.sqrt(D)) / (2 * a), rs = [x1, x2].map(r3);
      return multi(p('Solve by using the quadratic formula: ' + quad(a, b, c) + ' = 0. Round your answers <b>to the nearest thousandth</b>.'), rs[0], rs[1], 'Write down ' + X('a') + ', ' + X('b') + ', ' + X('c') + ', calculate ' + X('D') + ', then use ' + X() + ' = (−' + X('b') + ' ± √' + X('D') + ') / 2' + X('a') + '.', solveSteps(a, b, c, rs, false), { tol: .00051, ansText: X() + ' ≈ ' + Math.min(...rs) + ' or ' + X() + ' ≈ ' + Math.max(...rs) });
    },
    function abcRearrange(l) {
      let a, b, c, D; do { a = nz(-4, 5); b = ri(-9, 9); c = nz(-9, 9); D = b * b - 4 * a * c; } while (D <= 0 || Number.isInteger(Math.sqrt(D)));
      const m = nz(-3, 3), k = ri(-6, 6), e = l >= 2 ? nz(-2, 2) : 0;   // a x² + b x + c = 0 written as (a+e) x² + (b+m) x + (c+k) = e x² + m x + k; spicy: x² on both sides
      if (a + e === 0) return abcRearrange(l);
      const left = quad(a + e, b + m, c + k), right = e ? quad(e, m, k) : lin(m, k);
      const x1 = (-b - Math.sqrt(D)) / (2 * a), x2 = (-b + Math.sqrt(D)) / (2 * a), rs = [x1, x2].map(r3);
      must((a + e) * x1 * x1 + (b + m) * x1 + c + k, e * x1 * x1 + m * x1 + k);
      return multi(p('Solve: ' + left + ' = ' + right + '. Round your answers <b>to the nearest thousandth</b>.'), rs[0], rs[1], 'First rearrange the equation to the form ' + X('a') + X() + '² + ' + X('b') + X() + ' + ' + X('c') + ' = 0. Then use the quadratic formula.', p(left + ' = ' + right) + p(quad(a, b, c) + ' = 0') + solveSteps(a, b, c, rs, false), { tol: .00051, ansText: X() + ' ≈ ' + Math.min(...rs) + ' or ' + X() + ' ≈ ' + Math.max(...rs) });
    }
  ];
  XG['6.5'] = [
    function oneSolution(l) {
      const r = ri(2, 9), cc = r * r, pAns = 2 * r;   // x² + p x + c = 0 has one solution when p² = 4c
      return nu(p('For which <b>positive</b> number ' + X('p') + ' does ' + X() + '² + ' + X('p') + X() + ' + ' + cc + ' = 0 have exactly <b>one</b> solution?'), pAns, 'One solution means ' + X('D') + ' = 0.', p(X('D') + ' = ' + X('p') + '² − 4 · 1 · ' + cc + ' = ' + X('p') + '² − ' + 4 * cc) + p(X('p') + '² − ' + 4 * cc + ' = 0, so ' + X('p') + '² = ' + 4 * cc) + p(X('p') + ' = −' + pAns + ' or ' + X('p') + ' = ' + pAns + '. Positive: ' + X('p') + ' = ' + pAns + '.'), { noStep: true });
    },
    function parabolaLine(l) {
      let b, c, D; do { b = nz(-8, 8); c = nz(-12, 12); D = b * b + 4 * c; } while (D <= 0 || Number.isInteger(Math.sqrt(D)));
      // y = x² and y = b x + c  ->  x² − b x − c = 0
      const x1 = (b - Math.sqrt(D)) / 2, x2 = (b + Math.sqrt(D)) / 2, rs = [x1, x2].map(r3);
      return multi(p('Calculate the ' + X() + '-coordinates of the points of intersection of ' + X('y') + ' = ' + X() + '² and ' + X('y') + ' = ' + lin(b, c) + '. Round to the nearest thousandth.'), rs[0], rs[1], 'Make the formulas equal and make one side 0. Then use the quadratic formula.', p(X() + '² = ' + lin(b, c)) + p(quad(1, -b, -c) + ' = 0') + solveSteps(1, -b, -c, rs, false), { tol: .00051, fields: ['smallest x =', 'largest x ='] });
    }
  ];
}

const SECTIONS = [
  { id: '6.1', title: '6.1 Linear equations', sub: 'Rearranging equations, equations with fractions, point of intersection of two lines' },
  { id: '6.2', title: '6.2 Linear inequalities', sub: 'Point of intersection of two lines, linear inequalities, solving linear inequalities' },
  { id: '6.3', title: '6.3 Quadratic equations', sub: 'Equations and graphs, equations of the forms x² = c and (x − b)² = c' },
  { id: '6.4', title: '6.4 Factorising expressions', sub: 'Zero product property, equations of the forms ax² + bx = 0 and x² + bx + c = 0' + (VT ? '' : '. Extra: setting an equation equal to zero (ex. 63, 69, not in your study guide)') }
].concat(VT ? [{ id: '6.5', title: '6.5 (VWO) The quadratic formula', sub: 'Quadratic formula. Extra: the discriminant and the number of solutions (ex. 85-89, not in your study guide)' }] : []);
const GOALS = [
  ['6.1', 'I know the two rules that apply to rearranging equations. I can solve linear equations', ['oneStep', 'bothSides', 'decimals', 'withFractions', 'lcmFractions', 'rectangleEq'], 'Rule 1: add or subtract the same on both sides. Rule 2: multiply or divide both sides by the same number (not 0).'],
  ['6.1', 'I can calculate the point of intersection of two lines', ['intersect'], 'Set the formulas equal and solve. Then calculate y.'],
  ['6.1', 'I can solve a linear equation that contains brackets', ['brackets'], 'Expand the brackets first.'],
  ['6.2', 'I can solve a linear inequality by using graphs and by rearranging it', ['ineqSimple', 'ineqBoth', 'ineqGraph', 'signTurn'], 'Multiplying or dividing both sides by a negative number: reverse the inequality sign.'],
  ['6.2', 'I can set up a linear inequality that corresponds to a real-life situation', ['ineqContext']],
  ['6.3', 'I know that a quadratic equation has zero, one or two solutions', ['howMany']],
  ['6.3', 'I can solve quadratic equations of the forms x² = c and (x − b)² = c', ['squareEq', 'bracketSq', 'roundedSq', 'exactSq'], 'Do not forget the negative solution.'],
  ['6.4', 'I know what the zero product property is. I can solve quadratic equations of the form A · B = 0', ['productZero'], 'A · B = 0 means A = 0 or B = 0.'],
  ['6.4', 'I can solve a quadratic equation by factorising the binomial or the trinomial', ['commonFactor', 'commonFactorEq', 'factorTrinomial', 'productSum', 'rearrange'], 'Product-sum method: two numbers with product c and sum b.']
].concat(VT ? [
  ['6.5', 'I know the quadratic formula and I know what the discriminant is', ['readABC', 'discriminant'], 'D = b² − 4ac'],
  ['6.5', 'I can solve a quadratic equation using the quadratic formula', ['abcExact', 'abcRounded', 'abcRearrange'], 'x = (−b − √D) / 2a or x = (−b + √D) / 2a']
] : []);
// study guides: 2VT stops at ex. 83 (no discriminant/number of solutions), 2HT skips ex. 63 and 69 (rearranging to = 0)
if (VT && G['6.5']) { const i = G['6.5'].findIndex(f => f.name === 'numSolutions'); XG['6.5'].unshift(G['6.5'].splice(i, 1)[0]); }
if (P.cls === '2HT') { const i = G['6.4'].findIndex(f => f.name === 'rearrange'); XG['6.4'].push(G['6.4'].splice(i, 1)[0]); }
/* ======================= 1HVT chapter 6: linear formulas, balance method, gradient, simplifying, intersections ======================= */
if (P.cls === '1HVT') {
  const OG = G['6.1'].slice(), OX = XG['6.1'].slice();
  const safe = f => { const g = function (l) { const sv = G['6.1'], sx = XG['6.1']; G['6.1'] = OG; XG['6.1'] = OX; try { return f(l); } finally { G['6.1'] = sv; XG['6.1'] = sx; } }; Object.defineProperty(g, 'name', { value: f.name }); return g; };
  const byN = n => safe(OG.concat(OX).find(f => f.name === n));
  const par = n => n < 0 ? '(' + neg(n) + ')' : String(n);
  const hv = x => Number.isInteger(x) ? neg(x) : (x < 0 ? '−' : '') + (Math.floor(Math.abs(x)) || '') + '½';   // −1½
  const linH = (m, b) => { let s = m === 0 ? '' : (m === 1 ? '' : m === -1 ? '−' : hv(m)) + X(); if (b !== 0 || m === 0) s += s ? (b < 0 ? ' − ' + Math.abs(b) : ' + ' + b) : neg(b); return s; };
  const fA = (m, b, v) => (m === 0 ? '' : m + '*' + (v || 'x')) + (b === 0 ? (m === 0 ? '0' : '') : '+(' + b + ')');
  const yEq = (m, b) => X('y') + ' = ' + linH(m, b);
  const E1 = [
    function gradIntercept(l) {
      const m = l === 0 ? nz(-6, 6) : pick([-3, -2, -1, 0, 1, 2, 4, 5, -0.5, 1.5]), b = ri(-12, 12), askM = Math.random() < .5;
      const f_ = l === 2 && b !== 0 && m !== 0 ? X('y') + ' = ' + neg(b) + (m < 0 ? ' − ' : ' + ') + (Math.abs(m) === 1 ? '' : hv(Math.abs(m))) + X() : yEq(m, b);
      return nu(p('Line ' + X('k') + ': ' + f_ + '. What is the ' + (askM ? 'gradient' : X('y') + '-intercept') + '?'), askM ? m : b, 'In ' + X('y') + ' = ' + X('m') + X() + ' + ' + X('b') + ', ' + X('m') + ' is the gradient (the number in front of ' + X() + ') and ' + X('b') + ' is the ' + X('y') + '-intercept (the number on its own).', p('Write it as ' + yEq(m, b) + '.') + p(askM ? 'The gradient is ' + hv(m) + (Number.isInteger(m) ? '' : ' = ' + neg(m)) + '.' : 'The ' + X('y') + '-intercept is ' + neg(b) + '.'), { noStep: true });
    },
    function tableValue(l) {
      if (l >= 2) {   // spicy: the difference in height between two lines
        let m1, b1, m2, b2, x, y1, y2; do { m1 = nz(-6, 6); m2 = nz(-6, 6); b1 = ri(-9, 9); b2 = ri(-9, 9); x = ri(-5, 8); y1 = m1 * x + b1; y2 = m2 * x + b2; } while (m1 === m2 || y1 <= y2 || x === 0);
        return nu(p('Line ' + X('k') + ': ' + yEq(m1, b1) + ' and line ' + X('m') + ': ' + yEq(m2, b2) + '. How much higher is line ' + X('k') + ' than line ' + X('m') + ' at ' + X() + ' = ' + neg(x) + '?'), y1 - y2, 'Calculate ' + X('y') + ' for both lines. Then subtract.', X('k') + ': ' + X('y') + ' = ' + neg(m1) + ' · ' + par(x) + (b1 < 0 ? ' − ' + -b1 : ' + ' + b1) + ' = ' + neg(y1) + '<br>' + X('m') + ': ' + X('y') + ' = ' + neg(m2) + ' · ' + par(x) + (b2 < 0 ? ' − ' + -b2 : ' + ' + b2) + ' = ' + neg(y2) + '<br>' + neg(y1) + ' − ' + par(y2) + ' = ' + (y1 - y2), { needStep: true, subs: SB(neg(m1) + ' · ' + par(x) + (b1 < 0 ? ' − ' + -b1 : ' + ' + b1), neg(m2) + ' · ' + par(x) + (b2 < 0 ? ' − ' + -b2 : ' + ' + b2)) });
      }
      const m = l === 0 ? ri(1, 6) : nz(-6, 6), b = ri(-10, 10), x = l === 0 ? ri(0, 6) : ri(-5, 8), y = m * x + b;
      return nu(p('Line ' + X('k') + ': ' + yEq(m, b) + '. Calculate ' + X('y') + ' for ' + X() + ' = ' + neg(x) + '.'), y, 'Replace ' + X() + ' by ' + par(x) + '. Multiply first, then add.', X('y') + ' = ' + neg(m) + ' · ' + par(x) + (b < 0 ? ' − ' + -b : ' + ' + b) + ' = ' + neg(m * x) + (b < 0 ? ' − ' + -b : ' + ' + b) + ' = ' + neg(y));
    },
    function formulaFromTable(l) {
      const m = l === 0 ? ri(1, 5) : nz(-6, 6), b = ri(-9, 12), x0 = l === 2 ? ri(1, 3) : 0, xs = [0, 1, 2, 3, 4].map(i => x0 + i), ys = xs.map(x => m * x + b);
      const right = yEq(m, b), wr = [yEq(b, m), yEq(m, b + m), yEq(-m, b), yEq(m, ys[0])].filter(w => w !== right);
      return ch(p('Which formula belongs to this table?') + '<table class="tbl"><tr><th>' + X() + '</th>' + xs.map(x => '<td>' + x + '</td>').join('') + '</tr><tr><th>' + X('y') + '</th>' + ys.map(y => '<td>' + neg(y) + '</td>').join('') + '</tr></table>', right, wr, 'When ' + X() + ' goes up by 1, how much does ' + X('y') + ' change? That is the gradient. The ' + X('y') + '-intercept is ' + X('y') + ' for ' + X() + ' = 0.', p('When ' + X() + ' goes up by 1, ' + X('y') + ' changes by ' + neg(m) + ', so ' + X('m') + ' = ' + neg(m) + '.') + p((x0 === 0 ? 'For ' + X() + ' = 0, ' + X('y') + ' = ' + neg(b) : 'Go back to ' + X() + ' = 0: ' + neg(ys[0]) + ' − ' + x0 + ' · ' + par(m) + ' = ' + neg(b)) + ', so ' + X('b') + ' = ' + neg(b) + '.') + p('The formula is ' + right + '.'));
    },
    function formulaFromText(l) {   // book 6.1 ex. 17, 18, 20: from a description to y = mx + b
      const up = [['A gym costs €B to join and then €M per month.', 'the number of months', 'the total cost in euros'], ['A plant is B cm tall. It grows M cm per week.', 'the number of weeks', 'the height in cm'], ['There are B litres of water in a tub. Every minute M litres are added.', 'the number of minutes', 'the amount of water in litres'], ['A bike rental costs €B plus €M per hour.', 'the number of hours', 'the price in euros']];
      const down = [['A water tank holds B litres. Every minute M litres flow out.', 'the number of minutes', 'the amount of water in litres'], ['You have €B on a travel card. Every trip costs €M.', 'the number of trips', 'the amount left in euros'], ['A book has B pages. You read M pages per day.', 'the number of days', 'the number of pages left']];
      const dn = l > 0 && Math.random() < .5, c = pick(dn ? down : up), m = ri(2, l === 0 ? 6 : 12), b = dn ? m * ri(8, 20) : ri(3, 40), k = ri(2, 5), sg = dn ? -m : m, later = l === 2;
      let txt = c[0].replace('M', m).replace('B', b), st = p('At the start (' + X() + ' = 0) ' + X('y') + ' is ' + b + ', so ' + X('b') + ' = ' + b + '.');
      if (later) {   // spicy: the start value is not given
        txt = c[0].includes('€B to join') ? 'A gym has joining costs. After that you pay €' + m + ' per month.' : c[0].includes('€B plus') ? 'A bike rental has a fixed price, plus €' + m + ' per hour.' : c[0].includes('tall') ? 'A plant grows ' + m + ' cm per week.' : c[0].includes('tub') ? 'There is already some water in a tub. Every minute ' + m + ' litres are added.' : c[0].includes('tank') ? 'A water tank is emptied. Every minute ' + m + ' litres flow out.' : c[0].includes('card') ? 'You have money on a travel card. Every trip costs €' + m + '.' : 'You read ' + m + ' pages of a book per day.';
        txt += ' For ' + X() + ' = ' + k + ', ' + X('y') + ' = ' + (sg * k + b) + '.';
        st = p('Go back to ' + X() + ' = 0: ' + X('b') + ' = ' + (sg * k + b) + ' − ' + par(sg) + ' · ' + k + ' = ' + b + '.');
      }
      return ex(p(txt) + p('Let ' + X() + ' be ' + c[1] + ' and ' + X('y') + ' be ' + c[2] + '. Give the formula for ' + X('y') + '. <small>Type only the right side, for example 2x − 3.</small>'), fA(sg, b), 'poly', 'What changes every time ' + X() + ' goes up by 1? That is the gradient ' + X('m') + '. The value at the start is ' + X('b') + '.', p('When ' + X() + ' goes up by 1, ' + X('y') + ' goes ' + (dn ? 'down' : 'up') + ' by ' + m + ', so ' + X('m') + ' = ' + neg(sg) + '.') + st + p('The formula is ' + yEq(sg, b) + '.'), { ansText: yEq(sg, b) });
    },
    function upDown(l) {
      const m = pick([-4, -2, -1, -0.5, 0, 0.5, 1, 3]), b = ri(-8, 8), right = m > 0 ? 'increasing' : m < 0 ? 'decreasing' : 'horizontal';
      return ch(p('Is the line ' + yEq(m, b) + ' increasing, decreasing or horizontal?'), right, ['increasing', 'decreasing', 'horizontal', 'vertical'].filter(o => o !== right), 'Look at the gradient: positive means increasing, negative means decreasing, 0 means horizontal.', 'The gradient is ' + hv(m) + (m > 0 ? ', positive: the line is increasing.' : m < 0 ? ', negative: the line is decreasing.' : ': the line is horizontal.'));
    }
  ];
  const E2 = [
    byN('oneStep'),
    function solveFromY(l) {
      if (l >= 2) {   // spicy: make the formula first
        const m = pick([-1, 1]) * ri(2, 6), b = nz(-12, 12), x0 = pick([-3, -2, -1, 1, 2, 3, 4]), y0 = m * x0 + b, x = ri(-6, 9), y = m * x + b; if (x === x0) return solveFromY(l);
        const s = solveLin(m, b, 0, y);
        return nu(p('Line ' + X('k') + ' has gradient ' + neg(m) + ' and passes through (' + neg(x0) + ', ' + neg(y0) + '). For which ' + X() + ' is ' + X('y') + ' = ' + neg(y) + '?'), x, 'First find ' + X('b') + ' in ' + X('y') + ' = ' + lin(m, 0) + ' + ' + X('b') + ' with the point. Then solve the equation with the balance method.', p(neg(m) + ' · ' + par(x0) + ' + ' + X('b') + ' = ' + neg(y0) + ', so ' + X('b') + ' = ' + neg(y0) + ' − ' + par(m * x0) + ' = ' + neg(b)) + bal(s.rows), { needStep: true, subs: SB(neg(m) + ' · ' + par(x0) + ' + b = ' + neg(y0), lin(m, b) + ' = ' + neg(y)) });
      }
      const m = l === 0 ? ri(2, 6) : nz(-6, 6), b = ri(-12, 12), x = ri(-6, 9), y = m * x + b;
      const s = solveLin(m, b, 0, y);
      return solQ(p('Line ' + X('k') + ': ' + yEq(m, b) + '. For which ' + X() + ' is ' + X('y') + ' = ' + neg(y) + '?'), s.n, s.d, 'x', 'Set up the equation ' + lin(m, b) + ' = ' + neg(y) + ' and solve it with the balance method.', bal(s.rows));
    },
    function bracketOne(l) {
      const a = ri(2, 6), h = nz(-9, 9), c = l === 0 ? 0 : nz(-15, 15), x = ri(-8, 8), rhs = a * (x + h) + c;
      const first = a + '(' + lin(1, h) + ')' + (c === 0 ? '' : c < 0 ? ' − ' + -c : ' + ' + c) + ' = ' + neg(rhs);
      const s = solveLin(a, a * h + c, 0, rhs);
      return solQ(p('Solve: ' + first), s.n, s.d, 'x', 'First remove the brackets: multiply ' + a + ' by both terms inside. Then use the balance method.', bal([[first, 'remove brackets']].concat(s.rows)));
    },
  ];
  const E3 = [
    function gradTwoPoints(l) {
      if (l >= 2) {   // spicy: a third point on the same line
        let x1, y1, x2, y2, m, x3; do { x1 = ri(-6, 3); x2 = x1 + ri(2, 6); y1 = ri(-8, 8); m = pick([-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3]); y2 = y1 + m * (x2 - x1); x3 = x2 + ri(2, 8); } while (!Number.isInteger(y2) || !Number.isInteger(m * (x3 - x2)));
        const y3 = y2 + m * (x3 - x2);
        return nu(p('A line passes through the points (' + neg(x1) + ', ' + neg(y1) + ') and (' + neg(x2) + ', ' + neg(y2) + '). The point (' + neg(x3) + ', ' + X('p') + ') is on this line too. Calculate ' + X('p') + '.'), y3, 'First calculate the gradient. Then go from ' + X() + ' = ' + neg(x2) + ' to ' + X() + ' = ' + neg(x3) + '.', X('m') + ' = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x2) + ' − ' + par(x1) + ') = ' + neg(y2 - y1) + ' / ' + (x2 - x1) + ' = ' + neg(m) + '<br>From ' + X() + ' = ' + neg(x2) + ' to ' + X() + ' = ' + neg(x3) + ' is ' + (x3 - x2) + ' steps: ' + X('p') + ' = ' + neg(y2) + ' + ' + (x3 - x2) + ' · ' + par(m) + ' = ' + neg(y3), { needStep: true });
      }
      let x1, y1, x2, y2, m; do { x1 = ri(-6, 4); x2 = x1 + ri(1, 6); y1 = ri(-8, 8); m = l === 0 ? nz(-3, 3) : pick([-3, -2, -1, -0.5, 0.5, 1.5, 2, 3, 0]); y2 = y1 + m * (x2 - x1); } while (!Number.isInteger(y2));
      return nu(p('A line passes through the points (' + neg(x1) + ', ' + neg(y1) + ') and (' + neg(x2) + ', ' + neg(y2) + '). Calculate the gradient.'), m, 'gradient = rise / run = (difference in ' + X('y') + ') / (difference in ' + X() + ').', X('m') + ' = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x2) + ' − ' + par(x1) + ') = ' + neg(y2 - y1) + ' / ' + (x2 - x1) + ' = ' + neg(m), { needStep: true });
    },
    function lineTwoPoints(l) {
      if (l >= 2) {   // spicy: a parallel line through another point
        let x1, y1, x2, y2, m, b, x3, y3, c; do { x1 = ri(-5, 4); x2 = x1 + ri(1, 5); m = pick([-3, -2, 2, 3, 4, -0.5, 0.5]); b = ri(-9, 9); y1 = m * x1 + b; y2 = m * x2 + b; x3 = nz(-6, 6); c = nz(-9, 9); y3 = m * x3 + c; } while (![y1, y2, y3].every(Number.isInteger) || b === c);
        return ex(p('Line ' + X('k') + ' passes through (' + neg(x1) + ', ' + neg(y1) + ') and (' + neg(x2) + ', ' + neg(y2) + '). Line ' + X('m') + ' is <b>parallel</b> to ' + X('k') + ' and passes through (' + neg(x3) + ', ' + neg(y3) + '). Give the formula of line ' + X('m') + '. <small>Type only the right side, for example 2x − 3.</small>'), fA(m, c), 'poly', 'Parallel lines have the same gradient. First calculate the gradient of ' + X('k') + '. Then substitute the point of line ' + X('m') + ' to find ' + X('b') + '.', p('gradient = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x2) + ' − ' + par(x1) + ') = ' + neg(y2 - y1) + ' / ' + (x2 - x1) + ' = ' + hv(m)) + p(X('y') + ' = ' + linH(m, 0) + ' + ' + X('b') + ' through (' + neg(x3) + ', ' + neg(y3) + '): ' + neg(y3) + ' = ' + hv(m) + ' · ' + par(x3) + ' + ' + X('b')) + p(neg(y3) + ' = ' + neg(m * x3) + ' + ' + X('b') + ', so ' + X('b') + ' = ' + neg(c)) + p('The formula is ' + yEq(m, c) + '.'), { keys: ['(', ')', '/'], ansText: yEq(m, c), needStep: true, subs: SB(neg(y3) + ' = ' + neg(m) + ' · ' + par(x3) + ' + b') });
      }
      let x1, y1, x2, y2, m, b; do { x1 = ri(-5, 4); x2 = x1 + ri(1, 5); m = l === 0 ? nz(-3, 3) : pick([-3, -2, -1, 1, 2, 3, 4, -0.5, 0.5]); b = ri(-9, 9); y1 = m * x1 + b; y2 = m * x2 + b; } while (!Number.isInteger(y1) || !Number.isInteger(y2));
      const q = ex(p('Line ' + X('k') + ' passes through (' + neg(x1) + ', ' + neg(y1) + ') and (' + neg(x2) + ', ' + neg(y2) + '). Give the formula of ' + X('k') + '. <small>Type only the right side, for example 2x − 3.</small>'), fA(m, b), 'poly', 'First calculate the gradient ' + X('m') + '. Then substitute one point in ' + X('y') + ' = ' + X('m') + X() + ' + ' + X('b') + ' to find ' + X('b') + '.', p(X('m') + ' = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x2) + ' − ' + par(x1) + ') = ' + neg(y2 - y1) + ' / ' + (x2 - x1) + ' = ' + hv(m)) + p(X('y') + ' = ' + linH(m, 0) + ' + ' + X('b') + ' through (' + neg(x1) + ', ' + neg(y1) + '): ' + neg(y1) + ' = ' + hv(m) + ' · ' + par(x1) + ' + ' + X('b')) + p(neg(y1) + ' = ' + neg(m * x1) + ' + ' + X('b') + ', so ' + X('b') + ' = ' + neg(b)) + p('The formula is ' + yEq(m, b) + '.'), { keys: ['(', ')', '/'], ansText: yEq(m, b) });
      return q;
    },
    function gradFromGraph(l) {
      const run = pick([1, 2, 2, 3]), rise = nz(-4, 4), m = rise / run, b = ri(-4, 4);
      if (!Number.isInteger(m * 2) || Math.abs(m) > 3) return E3[2](l);
      const c = NX.clipLine([0, b], [1, m], -7, 7, -7, 7), fig = '<div style="max-width:280px">' + NX.gridSVG({ xmin: -7, xmax: 7, ymin: -7, ymax: 7, u: 16, segs: c ? [{ a: c.a, b: c.b, color: '#d1471f' }] : [] }) + '</div>';
      return nu(p('Read the gradient of this line. <small>Look for two points of the line on grid points.</small>') + fig, m, 'Go from one grid point on the line to the next. gradient = steps up (or down) / steps to the right.', 'From (0, ' + neg(b) + ') to (' + run + ', ' + neg(b + rise) + '): ' + (rise > 0 ? 'up ' + rise : 'down ' + -rise) + ' and ' + run + ' to the right.<br>gradient = ' + neg(rise) + ' / ' + run + ' = ' + neg(m), { needStep: true });
    },
    function onLine(l) {
      const m = nz(-5, 5), b = ri(-9, 9), x = ri(-5, 6), on = Math.random() < .5, y = m * x + b + (on ? 0 : pick([-2, -1, 1, 3]));
      return ch(p('Does the point (' + neg(x) + ', ' + neg(y) + ') lie on the line ' + yEq(m, b) + '?'), on ? 'yes' : 'no', [on ? 'no' : 'yes'], 'Substitute ' + X() + ' = ' + neg(x) + ' and compare the result with ' + neg(y) + '.', X('y') + ' = ' + neg(m) + ' · ' + par(x) + (b < 0 ? ' − ' + -b : ' + ' + b) + ' = ' + neg(m * x + b) + (on ? '. This is ' + neg(y) + ': yes.' : ', not ' + neg(y) + ': no.'));
    }
  ];
  const E4 = [
    function collect(l) {
      const v = pick(['a', 'b', 'x', 'p']), a1 = ri(1, 9), a2 = l === 0 ? ri(1, 6) : nz(-9, 9), c1 = nz(-9, 9), c2 = nz(-9, 9);
      if (a1 + a2 === 0) return E4[0](l);
      const s = lin(a1, c1, v) + (a2 < 0 ? ' − ' : ' + ') + (Math.abs(a2) === 1 ? '' : Math.abs(a2)) + X(v) + (c2 < 0 ? ' − ' + -c2 : ' + ' + c2), r = lin(a1 + a2, c1 + c2, v);
      return ex(p('Simplify: ' + s + '. <small>Type the answer, for example 5' + v + ' + 2.</small>'), fA(a1 + a2, c1 + c2, v), 'poly', 'Add the terms with ' + X(v) + ' and add the numbers.', s + ' = ' + lin(a1, 0, v) + (a2 < 0 ? ' − ' : ' + ') + (Math.abs(a2) === 1 ? '' : Math.abs(a2)) + X(v) + (c1 < 0 ? ' − ' + -c1 : ' + ' + c1) + (c2 < 0 ? ' − ' + -c2 : ' + ' + c2) + ' = ' + r, { keys: ['(', ')'], ansText: r });
    },
    byN('bothSides'), byN('brackets'), byN('withFractions'), byN('lcmFractions'),
    function collectSolve(l) {
      if (l >= 2) {   // spicy: terms to collect on both sides
        let a1, a2, a3, c1, c2, c3, x; do { a1 = ri(2, 8); a2 = nz(-5, 5); a3 = nz(-6, 6); c1 = nz(-9, 9); c2 = nz(-9, 9); x = nz(-6, 8); c3 = (a1 + a2 - a3) * x + c1 + c2; } while (a1 + a2 === 0 || Math.abs(a1 + a2 - a3) < 2 || c3 === 0);
        const e = nz(-7, 7), t = (a, first) => (a < 0 ? (first ? '−' : ' − ') : first ? '' : ' + ') + (Math.abs(a) === 1 ? '' : Math.abs(a)) + X(), n_ = c => (c < 0 ? ' − ' : ' + ') + Math.abs(c), L = t(a1, true) + n_(c1) + t(a2) + n_(c2) + ' = ' + (c3 - e ? neg(c3 - e) + t(a3) : t(a3, true)) + n_(e), s = solveLin(a1 + a2, c1 + c2, a3, c3);
        return solQ(p('Solve: ' + L), s.n, s.d, 'x', 'First simplify both sides: add the ' + X() + '-terms and add the numbers.', bal([[L, 'simplify']].concat(s.rows)));
      }
      const a1 = ri(2, 8), a2 = nz(-5, 5), c1 = nz(-9, 9), c2 = nz(-9, 9), x = ri(-6, 8); if (a1 + a2 === 0) return E4[5](l);
      const rhs = (a1 + a2) * x + c1 + c2, L = lin(a1, c1) + (a2 < 0 ? ' − ' : ' + ') + (Math.abs(a2) === 1 ? '' : Math.abs(a2)) + X() + (c2 < 0 ? ' − ' + -c2 : ' + ' + c2);
      const s = solveLin(a1 + a2, c1 + c2, 0, rhs);
      return solQ(p('Solve: ' + L + ' = ' + neg(rhs)), s.n, s.d, 'x', 'First simplify the left side: add the ' + X() + '-terms and add the numbers.', bal([[L + ' = ' + neg(rhs), 'simplify']].concat(s.rows)));
    }
  ];
  const E5 = [
    byN('intersect'),
    function checkSol(l) {
      let a, b, c, d; do { a = nz(-6, 8); c = nz(-6, 8); b = ri(-12, 12); d = ri(-12, 12); } while (a === c || (d - b) % (a - c) !== 0);
      const x = (d - b) / (a - c), ok = Math.random() < .5, t = ok ? x : x + pick([-2, -1, 1, 2]);
      const L = a * t + b, R = c * t + d;
      return ch(p('Is ' + X() + ' = ' + neg(t) + ' a solution of ' + lin(a, b) + ' = ' + lin(c, d) + '?'), ok ? 'yes' : 'no', [ok ? 'no' : 'yes'], 'Substitute ' + X() + ' = ' + neg(t) + ' on both sides. A solution makes both sides equal.', 'left: ' + neg(a) + ' · ' + par(t) + (b < 0 ? ' − ' + -b : ' + ' + b) + ' = ' + neg(L) + '<br>right: ' + neg(c) + ' · ' + par(t) + (d < 0 ? ' − ' + -d : ' + ' + d) + ' = ' + neg(R) + '<br>' + (ok ? 'Both sides are equal: yes.' : 'The sides are not equal: no.'));
    },
    function patternEq(l) {
      const k = ri(2, 6), s0 = ri(1, 6), n = ri(8, 40), tot = k * n + s0;
      if (l >= 2) {   // spicy: two patterns, x on both sides
        const k1 = ri(2, 4), k2 = k1 + ri(1, 3), n2 = ri(4, 15), s2 = ri(1, 8), s1 = s2 + (k2 - k1) * n2, d2 = k2 * n2 + s2;
        return nu(p('Pattern A: figure ' + X('f') + ' has ' + X('d') + ' = ' + k1 + X('f') + ' + ' + s1 + ' dots. Pattern B: figure ' + X('f') + ' has ' + X('d') + ' = ' + k2 + X('f') + ' + ' + s2 + ' dots. For which figure do A and B have the <b>same</b> number of dots?'), n2, 'Solve ' + k1 + X('f') + ' + ' + s1 + ' = ' + k2 + X('f') + ' + ' + s2 + ' with the balance method.', bal([[k1 + X('f') + ' + ' + s1 + ' = ' + k2 + X('f') + ' + ' + s2, '− ' + k1 + X('f')], [s1 + ' = ' + (k2 - k1 === 1 ? '' : k2 - k1) + X('f') + ' + ' + s2, '− ' + s2], [(s1 - s2) + ' = ' + (k2 - k1 === 1 ? '' : k2 - k1) + X('f'), k2 - k1 === 1 ? '' : ': ' + (k2 - k1)], [X('f') + ' = ' + n2]]) + p('Check: both have ' + d2 + ' dots.'), { noStep: true, eqStep: 'f' });
      }
      return nu(p('In a pattern, figure ' + X('f') + ' has ' + X('d') + ' = ' + k + X('f') + ' + ' + s0 + ' dots. Which figure has ' + tot + ' dots?'), n, 'Solve ' + k + X('f') + ' + ' + s0 + ' = ' + tot + ' with the balance method.', bal([[k + X('f') + ' + ' + s0 + ' = ' + tot, '− ' + s0], [k + X('f') + ' = ' + (tot - s0), ': ' + k], [X('f') + ' = ' + n]]), { noStep: true, eqStep: 'f' });
    }
  ];
  const X1 = [
    function taxiStart(l) {
      const rate = pick([1.6, 1.8, 2.2, 2.4, 2.5]), st = pick([3.5, 4, 4.5, 5, 6]), k1 = ri(3, 9), k2 = k1 + ri(2, 8), c1 = Math.round((st + rate * k1) * 100) / 100, c2 = Math.round((st + rate * k2) * 100) / 100;
      return nu(p('A taxi charges a fixed starting price plus a price per km. A ride of ' + k1 + ' km costs €' + c1.toFixed(2) + ' and a ride of ' + k2 + ' km costs €' + c2.toFixed(2) + '. What is the <b>starting price</b> (in €)?'), st, 'First calculate the price per km: the difference in price divided by the difference in km.', 'price per km = (' + c2.toFixed(2) + ' − ' + c1.toFixed(2) + ') : (' + k2 + ' − ' + k1 + ') = ' + rate.toFixed(2) + '<br>starting price = ' + c1.toFixed(2) + ' − ' + k1 + ' · ' + rate.toFixed(2) + ' = ' + st.toFixed(2), { tol: .001 });
    },
    function tableFar(l) {
      const m = nz(-6, 6), b = ri(-12, 12), xs = [ri(-3, 1)]; xs.push(xs[0] + ri(2, 4)); xs.push(xs[1] + ri(3, 6)); const X3 = ri(15, 40);
      return nu(p('The table belongs to a linear formula. Calculate the missing value.') + '<table class="tbl"><tr><th>' + X() + '</th>' + xs.concat([X3]).map(x => '<td>' + neg(x) + '</td>').join('') + '</tr><tr><th>' + X('y') + '</th>' + xs.map(x => '<td>' + neg(m * x + b) + '</td>').join('') + '<td>?</td></tr></table>', m * X3 + b, 'The steps in ' + X() + ' are not equal. First find how much ' + X('y') + ' changes when ' + X() + ' goes up by 1.', 'gradient = (' + neg(m * xs[1] + b) + ' − ' + par(m * xs[0] + b) + ') : (' + xs[1] + ' − ' + par(xs[0]) + ') = ' + neg(m) + '<br>' + yEq(m, b) + '<br>' + X() + ' = ' + X3 + ': ' + X('y') + ' = ' + neg(m) + ' · ' + X3 + (b < 0 ? ' − ' + -b : ' + ' + b) + ' = ' + neg(m * X3 + b));
    }
  ];
  const X2 = [
    function bracketsBoth(l) {
      let a, h, c, k, d, x; do { a = ri(2, 6); c = ri(2, 6); h = nz(-7, 7); k = nz(-7, 7); x = ri(-6, 8); d = a * (x + h) - c * (x + k); } while (a === c || d === 0);
      const L = a + '(' + lin(1, h) + ')', Rt = c + '(' + lin(1, k) + ')' + (d < 0 ? ' − ' + -d : ' + ' + d), s = solveLin(a, a * h, c, c * k + d);
      return solQ(p('Solve: ' + L + ' = ' + Rt), s.n, s.d, 'x', 'Remove both pairs of brackets first. Then get the ' + X() + '-terms on one side.', bal([[L + ' = ' + Rt, 'remove brackets']].concat(s.rows)));
    },
    function ageEq(l) {
      const b = ri(4, 12), k = pick([3, 4, 5]), t = ri(2, 15), a = k * b; if ((a + t) % (b + t) !== 0) return X2[1](l); const m = (a + t) / (b + t); if (m < 2 || m === k) return X2[1](l);
      return nu(p('Mum is ' + k + ' times as old as Ben. In ' + t + ' years she will be ' + m + ' times as old as Ben. How old is Ben now?'), b, 'Call Ben\'s age ' + X('b') + '. Then Mum is ' + k + X('b') + '. Write both ages in ' + t + ' years.', bal([[k + X('b') + ' + ' + t + ' = ' + m + '(' + X('b') + ' + ' + t + ')', 'remove brackets'], [k + X('b') + ' + ' + t + ' = ' + m + X('b') + ' + ' + m * t, '− ' + m + X('b') + ', − ' + t], [lin(k - m, 0, 'b') + ' = ' + (m * t - t), (k - m === 1 ? '' : ': ' + (k - m))]].concat(k - m === 1 ? [] : [[X('b') + ' = ' + b]])) + p('Check: Ben ' + b + ', Mum ' + a + '. In ' + t + ' years: ' + (b + t) + ' and ' + (a + t) + ' = ' + m + ' · ' + (b + t) + '.'));
    }
  ];
  const X3 = [
    function parallelThrough(l) {
      const m = nz(-4, 4), b0 = ri(-8, 8), x0 = nz(-5, 5), y0 = ri(-9, 9), b = y0 - m * x0; if (b === b0) return X3[0](l);
      return ex(p('Line ' + X('k') + ' is parallel to the line ' + yEq(m, b0) + ' and passes through the point (' + neg(x0) + ', ' + neg(y0) + '). Give the formula of ' + X('k') + '. <small>Type only the right side, for example 2x − 3.</small>'), fA(m, b), 'poly', 'Parallel lines have the same gradient. Then substitute the point to find ' + X('b') + '.', 'gradient = ' + neg(m) + '<br>' + neg(y0) + ' = ' + neg(m) + ' · ' + par(x0) + ' + ' + X('b') + ' → ' + X('b') + ' = ' + neg(b) + '<br>' + yEq(m, b), { ansText: yEq(m, b) });
    },
    function threePoints(l) {
      let x1, x2, m, b; do { x1 = ri(-4, 3); x2 = x1 + ri(1, 4); m = pick([-3, -2, -1, 1, 2, 3, 4, -0.5, 0.5, 1.5]); b = ri(-8, 8); } while (!Number.isInteger(m * x1) || !Number.isInteger(m * x2));
      const x3 = x2 + ri(3, 9) * 2, y1 = m * x1 + b, y2 = m * x2 + b, y3 = m * x3 + b;
      return nu(p('The points (' + neg(x1) + ', ' + neg(y1) + '), (' + neg(x2) + ', ' + neg(y2) + ') and (' + x3 + ', ' + X('p') + ') lie on one straight line. Calculate ' + X('p') + '.'), y3, 'Calculate the gradient with the first two points. Then go on to ' + X() + ' = ' + x3 + '.', 'gradient = (' + neg(y2) + ' − ' + par(y1) + ') : (' + neg(x2) + ' − ' + par(x1) + ') = ' + hv(m) + '<br>from ' + X() + ' = ' + neg(x2) + ' to ' + X() + ' = ' + x3 + ' is ' + (x3 - x2) + ' steps: ' + X('p') + ' = ' + neg(y2) + ' + ' + (x3 - x2) + ' · ' + par(m) + ' = ' + neg(y3));
    }
  ];
  const X4 = [
    byN('fracBothSides'),
    function twoFractions(l) {
      const q1 = pick([2, 3, 4]), q2 = pick([3, 5, 6].filter(z => z !== q1 && z % q1 !== 0 && q1 % z !== 0)), a = nz(-6, 6), b = nz(-6, 6), c = nz(-4, 4), Lc = q1 * q2 / gcd(q1, q2);
      // (x + a)/q1 − (x + b)/q2 = c
      const A = Lc / q1 - Lc / q2, B = Lc / q1 * a - Lc / q2 * b; if (A === 0) return X4[1](l); const s = solveLin(A, B, 0, c * Lc);
      const head = fr(lin(1, a), q1) + ' − ' + fr(lin(1, b), q2) + ' = ' + neg(c);
      return solQ(p('Solve: ' + head), s.n, s.d, 'x', 'Multiply every term by ' + Lc + ' (the LCM of ' + q1 + ' and ' + q2 + '). Watch the minus sign before the second fraction.', bal([[head, '× ' + Lc], [(Lc / q1) + '(' + lin(1, a) + ') − ' + (Lc / q2) + '(' + lin(1, b) + ') = ' + neg(c * Lc), 'remove brackets']].concat(s.rows)));
    }
  ];
  const X5 = [   // rectangle perimeter equations (ex 82-84) are not in the 2026-27 1HVT study guide: challenge only (Frank's guide of 12 Nov 2026)
    byN('costCompare'), byN('rectangleEq'),
    function candles(l) {
      const t = ri(4, 12), r1 = pick([2, 2.5, 3, 1.5]), r2 = pick([0.5, 1, 1.2, 0.8].filter(z => z < r1)), h2 = pick([15, 18, 20, 24]), h1 = Math.round((h2 + (r1 - r2) * t) * 10) / 10; if (h1 - r1 * t <= 0) return X5[1](l);
      return nu(p('Candle A is ' + h1 + ' cm long and burns ' + r1 + ' cm per hour. Candle B is ' + h2 + ' cm long and burns ' + r2 + ' cm per hour. You light them at the same time. After how many hours are they equally long?'), t, 'Write a formula for each candle: length = start − burn · ' + X('t') + '. Make the formulas equal.', bal([[h1 + ' − ' + r1 + X('t') + ' = ' + h2 + ' − ' + r2 + X('t'), '+ ' + r1 + X('t') + ', − ' + h2], [Math.round((h1 - h2) * 10) / 10 + ' = ' + Math.round((r1 - r2) * 10) / 10 + X('t'), ': ' + Math.round((r1 - r2) * 10) / 10], [X('t') + ' = ' + t]]), { tol: .001 });
    }
  ];
  G['6.1'] = E1; G['6.2'] = E2; G['6.3'] = E3; G['6.4'] = E4; G['6.5'] = E5;
  XG['6.1'] = X1; XG['6.2'] = X2; XG['6.3'] = X3; XG['6.4'] = X4; XG['6.5'] = X5;
  SECTIONS.splice(0, SECTIONS.length,
    { id: '6.1', title: '6.1 Linear formulas', sub: 'Linear relationships, deriving a formula from a graph, a table or a description' },
    { id: '6.2', title: '6.2 Equations', sub: 'Equations, the balance model, solving equations' },
    { id: '6.3', title: '6.3 Lines', sub: 'Types of lines, setting up a formula for a line' },
    { id: '6.4', title: '6.4 Solving equations', sub: 'Simplifying expressions, unknown variable on both sides, equations with fractions' },
    { id: '6.5', title: '6.5 Applying equations', sub: 'When does a formula have a certain result? When do two formulas have the same result? Setting up equations' });
  GOALS.splice(0, GOALS.length,
    ['6.1', 'I know the gradient-intercept form y = mx + b and I can set up a formula from a graph, a table or a description', ['gradIntercept', 'tableValue', 'formulaFromTable', 'formulaFromText', 'upDown'], 'y = mx + b: m is the gradient, b is the y-intercept.'],
    ['6.2', 'I can solve an equation by rearranging it, also with brackets', ['oneStep', 'solveFromY', 'bracketOne'], 'Maintain the balance: do the same on both sides.'],
    ['6.3', 'I can tell increasing, decreasing, horizontal and vertical lines apart and set up a formula for a line through two points', ['gradTwoPoints', 'lineTwoPoints', 'gradFromGraph', 'onLine'], 'gradient = rise over run'],
    ['6.4', 'I can simplify expressions and solve equations with the unknown variable on both sides or with fractions', ['collect', 'bothSides', 'brackets', 'withFractions', 'lcmFractions', 'collectSolve'], 'Multiply both sides by the LCM to get rid of the fractions.'],
    ['6.5', 'I can calculate when a formula has a certain result and when two formulas have the same result (the point of intersection)', ['intersect', 'checkSol', 'patternEq'], 'Two formulas have the same result: make them equal.']);
}
  /* ---------- lessons (generated from the 2026-27 study guides) ---------- */
  const __has = (L, g) => (L[g[0]] || []).some(f => f.name === g[1]);
  const __LESSONS = ({
    "1HVT": [
      {"id": "D1", "title": "Lesson · 6.1 A Linear formulas", "sub": "Thu 28 Jan · ex 1, 2, 6, 7, 8 + review 4.3 ex 54", "date": "2027-01-28", "gens": [["6.1", "gradIntercept"], ["6.1", "upDown"]], "xg": [["6.1", "taxiStart"], ["6.1", "tableFar"]]},
      {"id": "D2", "title": "Lesson · 6.1 B Linear formulas", "sub": "Fri 29 Jan · ex 9, 10, 11, 12 + review 4.3 ex 58", "date": "2027-01-29", "gens": [["6.1", "tableValue"], ["6.1", "gradIntercept"], ["6.1", "upDown"]], "xg": [["6.1", "taxiStart"], ["6.1", "tableFar"]]},
      {"id": "D3", "title": "Lesson · 6.1 C Linear formulas", "sub": "Tue 2 Feb · ex 13, 14, 15, 16 + review 4.4 ex 71", "date": "2027-02-02", "gens": [["6.3", "gradFromGraph"], ["6.1", "formulaFromTable"], ["6.1", "tableValue"]], "xg": [["6.1", "taxiStart"], ["6.1", "tableFar"]]},
      {"id": "D4", "title": "Lesson · 6.1 D Linear formulas", "sub": "Wed 3 Feb · ex 17, 18, 20 + review 4.4 ex 73", "date": "2027-02-03", "gens": [["6.1", "formulaFromText"], ["6.1", "formulaFromTable"], ["6.1", "tableValue"]], "xg": [["6.1", "taxiStart"], ["6.1", "tableFar"]]},
      {"id": "D5", "title": "Lesson · 6.2 A Equations", "sub": "Thu 4 Feb · ex 23, 24, 25, 26, 27 + review 4.5 ex 83", "date": "2027-02-04", "gens": [["6.5", "checkSol"], ["6.2", "solveFromY"], ["6.2", "oneStep"]], "xg": [["6.2", "bracketsBoth"], ["6.2", "ageEq"]]},
      {"id": "D6", "title": "Lesson · 6.2 B Equations", "sub": "Fri 5 Feb · ex 28, 29, 30, 31, 32 + review 4.5 ex 90", "date": "2027-02-05", "gens": [["6.2", "oneStep"], ["6.2", "solveFromY"]], "xg": [["6.2", "bracketsBoth"], ["6.2", "ageEq"]]},
      {"id": "D7", "title": "Lesson · 6.2 C Equations", "sub": "Tue 9 Feb · ex 33, 34, 35", "date": "2027-02-09", "gens": [["6.2", "oneStep"], ["6.2", "bracketOne"]], "xg": [["6.2", "bracketsBoth"], ["6.2", "ageEq"]]},
      {"id": "D8", "title": "Lesson · 6.3 A Lines", "sub": "Wed 10 Feb · ex 41, 42, 43, 44, 46", "date": "2027-02-10", "gens": [["6.1", "upDown"], ["6.1", "gradIntercept"], ["6.3", "gradFromGraph"]], "xg": [["6.3", "parallelThrough"], ["6.3", "threePoints"]]},
      {"id": "D9", "title": "Lesson · 6.3 B Lines", "sub": "Thu 11 Feb · ex 47, 48, 49", "date": "2027-02-11", "gens": [["6.3", "gradTwoPoints"], ["6.3", "lineTwoPoints"]], "xg": [["6.3", "parallelThrough"], ["6.3", "threePoints"]]},
      {"id": "D10", "title": "Lesson · 6.3 C Lines", "sub": "Fri 12 Feb · ex 50, 51, 52", "date": "2027-02-12", "gens": [["6.3", "gradFromGraph"], ["6.3", "lineTwoPoints"], ["6.3", "onLine"]], "xg": [["6.3", "parallelThrough"], ["6.3", "threePoints"]]},
      {"id": "D11", "title": "Lesson · 6.4 A Solving equations", "sub": "Tue 16 Feb · ex 58, 59, 60, 61, 62, 63", "date": "2027-02-16", "gens": [["6.4", "collect"], ["6.4", "collectSolve"], ["6.4", "bothSides"]], "xg": [["6.4", "fracBothSides"], ["6.4", "twoFractions"]]},
      {"id": "D12", "title": "Lesson · 6.4 B Solving equations", "sub": "Wed 17 Feb · ex 64, 65, 66, 67, 68", "date": "2027-02-17", "gens": [["6.4", "bothSides"], ["6.4", "withFractions"], ["6.4", "lcmFractions"]], "xg": [["6.4", "fracBothSides"], ["6.4", "twoFractions"]]},
      {"id": "D13", "title": "Lesson · 6.5 A Applying equations", "sub": "Thu 18 Feb · ex 75, 76, 77, 78", "date": "2027-02-18", "gens": [["6.2", "solveFromY"], ["6.5", "intersect"], ["6.5", "patternEq"]], "xg": [["6.5", "costCompare"], ["6.5", "rectangleEq"], ["6.5", "candles"]]},
      {"id": "D14", "title": "Lesson · 6.5 B Applying equations", "sub": "Fri 19 Feb · ex 79, 80, 81", "date": "2027-02-19", "gens": [["6.5", "intersect"], ["6.2", "solveFromY"], ["6.5", "checkSol"]], "xg": [["6.5", "costCompare"], ["6.5", "rectangleEq"], ["6.5", "candles"]]},
      {"id": "D15", "title": "Test prep · chapter 6", "sub": "Tue 2 Mar", "date": "2027-03-02", "gens": [["6.1", "gradIntercept"], ["6.1", "tableValue"], ["6.1", "formulaFromTable"], ["6.1", "formulaFromText"], ["6.1", "upDown"], ["6.2", "oneStep"], ["6.2", "solveFromY"], ["6.2", "bracketOne"], ["6.3", "gradTwoPoints"], ["6.3", "lineTwoPoints"], ["6.3", "gradFromGraph"], ["6.3", "onLine"], ["6.4", "collect"], ["6.4", "bothSides"], ["6.4", "brackets"], ["6.4", "withFractions"], ["6.4", "lcmFractions"], ["6.4", "collectSolve"], ["6.5", "intersect"], ["6.5", "checkSol"], ["6.5", "patternEq"]], "xg": [["6.1", "taxiStart"], ["6.1", "tableFar"], ["6.2", "bracketsBoth"], ["6.2", "ageEq"], ["6.3", "parallelThrough"], ["6.3", "threePoints"], ["6.4", "fracBothSides"], ["6.4", "twoFractions"], ["6.5", "costCompare"], ["6.5", "rectangleEq"], ["6.5", "candles"]], "rev": true}
    ],
    "2HT": [
      {"id": "D1", "title": "Lesson · 6.1 A Linear equations", "sub": "Wed 3 Feb · ex 6, 7, 8, 9 + review 4.4 ex 56", "date": "2027-02-03", "gens": [["6.1", "oneStep"], ["6.1", "bothSides"], ["6.1", "decimals"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D2", "title": "Lesson · 6.1 B Linear equations", "sub": "Thu 4 Feb · ex 10, 11, 12, 13 + review 4.4 ex 59", "date": "2027-02-04", "gens": [["6.1", "rectangleEq"], ["6.1", "withFractions"], ["6.1", "lcmFractions"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D3", "title": "Lesson · 6.1 C Linear equations", "sub": "Fri 5 Feb · ex 15, 16, 17 + review 4.5 ex 71", "date": "2027-02-05", "gens": [["6.1", "intersect"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D4", "title": "Lesson · 6.1 D Linear equations", "sub": "Wed 10 Feb · ex 19, 20 + review 4.5 ex 75", "date": "2027-02-10", "gens": [["6.1", "brackets"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D5", "title": "Lesson · 6.2 A Linear inequalities", "sub": "Thu 11 Feb · ex 25, 26, 27, 28", "date": "2027-02-11", "gens": [["6.1", "intersect"], ["6.2", "ineqGraph"]], "xg": [["6.2", "ineqFrac"], ["6.2", "largestWhole"]]},
      {"id": "D6", "title": "Lesson · 6.2 B Linear inequalities", "sub": "Fri 12 Feb · ex 29, 30, 31, 32", "date": "2027-02-12", "gens": [["6.2", "ineqGraph"], ["6.2", "ineqSimple"]], "xg": [["6.2", "ineqFrac"], ["6.2", "largestWhole"]]},
      {"id": "D7", "title": "Lesson · 6.2 C Linear inequalities", "sub": "Wed 17 Feb · ex 33, 34, 35", "date": "2027-02-17", "gens": [["6.2", "ineqSimple"], ["6.2", "ineqBoth"], ["6.2", "signTurn"]], "xg": [["6.2", "ineqFrac"], ["6.2", "largestWhole"]]},
      {"id": "D8", "title": "Test prep · 6.1 & 6.2", "sub": "Thu 18 Feb", "date": "2027-02-18", "gens": [["6.1", "oneStep"], ["6.1", "bothSides"], ["6.1", "decimals"], ["6.1", "withFractions"], ["6.1", "lcmFractions"], ["6.1", "brackets"], ["6.1", "intersect"], ["6.1", "rectangleEq"], ["6.2", "ineqSimple"], ["6.2", "ineqBoth"], ["6.2", "ineqGraph"], ["6.2", "signTurn"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"], ["6.2", "ineqFrac"], ["6.2", "largestWhole"]], "rev": true},
      {"id": "D9", "title": "Lesson · 6.3 A Quadratic equations", "sub": "Wed 3 Mar · ex 41, 42, 43, 44abc, 45", "date": "2027-03-03", "gens": [["6.3", "howMany"], ["6.3", "squareEq"]], "xg": [["6.3", "cubeArea"], ["6.3", "negSquare"]]},
      {"id": "D10", "title": "Lesson · 6.3 B Quadratic equations", "sub": "Thu 4 Mar · ex 46, 47, 48, 51", "date": "2027-03-04", "gens": [["6.3", "squareEq"], ["6.3", "bracketSq"], ["6.3", "exactSq"]], "xg": [["6.3", "cubeArea"], ["6.3", "negSquare"]]},
      {"id": "D11", "title": "Lesson · 6.4 A Factorising expressions", "sub": "Fri 5 Mar · ex 56, 57, 58", "date": "2027-03-05", "gens": [["6.4", "productZero"]], "xg": [["6.4", "areaEq"], ["6.4", "vertexFromZeros"]]},
      {"id": "D12", "title": "Lesson · 6.4 B Factorising expressions", "sub": "Thu 11 Mar · ex 60, 61, 62", "date": "2027-03-11", "gens": [["6.4", "commonFactor"], ["6.4", "commonFactorEq"]], "xg": [["6.4", "areaEq"], ["6.4", "vertexFromZeros"]]},
      {"id": "D13", "title": "Lesson · 6.4 C Factorising expressions", "sub": "Fri 12 Mar · ex 65, 66, 67, 68", "date": "2027-03-12", "gens": [["6.4", "factorTrinomial"], ["6.4", "productSum"]], "xg": [["6.4", "areaEq"], ["6.4", "vertexFromZeros"]]}
    ],
    "2VT": [
      {"id": "D1", "title": "Lesson · 6.1 A Linear equations", "sub": "Fri 29 Jan · ex 7, 8, 9, 10 + review 4.4 ex 56", "date": "2027-01-29", "gens": [["6.1", "oneStep"], ["6.1", "bothSides"], ["6.1", "decimals"], ["6.1", "rectangleEq"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D2", "title": "Lesson · 6.1 B Linear equations", "sub": "Tue 2 Feb · ex 11, 12, 13, 14 + review 4.4 ex 59", "date": "2027-02-02", "gens": [["6.1", "withFractions"], ["6.1", "lcmFractions"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D3", "title": "Lesson · 6.1 C Linear equations", "sub": "Wed 3 Feb · ex 15, 16, 17, 18 + review 4.5 ex 71", "date": "2027-02-03", "gens": [["6.1", "intersect"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D4", "title": "Lesson · 6.1 D Linear equations", "sub": "Fri 5 Feb · ex 19, 20, 22 + review 4.5 ex 75", "date": "2027-02-05", "gens": [["6.1", "brackets"], ["6.1", "intersect"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"]]},
      {"id": "D5", "title": "Lesson · 6.2 A Linear inequalities", "sub": "Tue 9 Feb · ex 25, 27, 29, 31", "date": "2027-02-09", "gens": [["6.1", "intersect"], ["6.2", "ineqGraph"]], "xg": [["6.2", "ineqFrac"], ["6.2", "largestWhole"]]},
      {"id": "D6", "title": "Lesson · 6.2 B Linear inequalities", "sub": "Wed 10 Feb · ex 33, 34, 35, 36", "date": "2027-02-10", "gens": [["6.2", "ineqSimple"], ["6.2", "ineqBoth"], ["6.2", "signTurn"], ["6.2", "ineqContext"]], "xg": [["6.2", "ineqFrac"], ["6.2", "largestWhole"]]},
      {"id": "D7", "title": "Lesson · 6.2 C Linear inequalities", "sub": "Fri 12 Feb · ex 37, 38", "date": "2027-02-12", "gens": [["6.2", "ineqBoth"], ["6.2", "ineqContext"]], "xg": [["6.2", "ineqFrac"], ["6.2", "largestWhole"]]},
      {"id": "D8", "title": "Test prep · 6.1 & 6.2", "sub": "Tue 16 Feb", "date": "2027-02-16", "gens": [["6.1", "oneStep"], ["6.1", "bothSides"], ["6.1", "decimals"], ["6.1", "withFractions"], ["6.1", "lcmFractions"], ["6.1", "brackets"], ["6.1", "intersect"], ["6.1", "rectangleEq"], ["6.2", "ineqSimple"], ["6.2", "ineqBoth"], ["6.2", "ineqGraph"], ["6.2", "ineqContext"], ["6.2", "signTurn"]], "xg": [["6.1", "fracBothSides"], ["6.1", "costCompare"], ["6.2", "ineqFrac"], ["6.2", "largestWhole"]], "rev": true},
      {"id": "D9", "title": "Lesson · 6.3 A Quadratic equations", "sub": "Fri 19 Feb · ex 41, 42, 43, 44", "date": "2027-02-19", "gens": [["6.3", "howMany"], ["6.3", "squareEq"]], "xg": [["6.3", "cubeArea"], ["6.3", "negSquare"]]},
      {"id": "D10", "title": "Lesson · 6.3 B Quadratic equations", "sub": "Tue 2 Mar · ex 46, 47, 48, 50, 51", "date": "2027-03-02", "gens": [["6.3", "squareEq"], ["6.3", "bracketSq"], ["6.3", "roundedSq"], ["6.3", "exactSq"]], "xg": [["6.3", "cubeArea"], ["6.3", "negSquare"]]},
      {"id": "D11", "title": "Lesson · 6.4 A Factorising expressions", "sub": "Wed 3 Mar · ex 56, 60, 61, 62, 63", "date": "2027-03-03", "gens": [["6.4", "productZero"], ["6.4", "commonFactor"], ["6.4", "commonFactorEq"], ["6.4", "rearrange"]], "xg": [["6.4", "areaEq"], ["6.4", "vertexFromZeros"]]},
      {"id": "D12", "title": "Lesson · 6.4 B Factorising expressions", "sub": "Fri 5 Mar · ex 65, 66, 67, 68, 69", "date": "2027-03-05", "gens": [["6.4", "factorTrinomial"], ["6.4", "productSum"], ["6.4", "rearrange"]], "xg": [["6.4", "areaEq"], ["6.4", "vertexFromZeros"]]},
      {"id": "D13", "title": "Lesson · 6.5 A The quadratic formula", "sub": "Tue 9 Mar · ex 77, 78, 79, 80", "date": "2027-03-09", "gens": [["6.5", "readABC"], ["6.5", "discriminant"], ["6.5", "abcExact"]], "xg": [["6.5", "oneSolution"], ["6.5", "parabolaLine"]]},
      {"id": "D14", "title": "Lesson · 6.5 B The quadratic formula", "sub": "Fri 12 Mar · ex 81, 82, 83", "date": "2027-03-12", "gens": [["6.5", "abcRounded"], ["6.5", "abcRearrange"]], "xg": [["6.5", "oneSolution"], ["6.5", "parabolaLine"]]},
      {"id": "D15", "title": "Test prep · 6.3–6.5", "sub": "Tue 16 Mar", "date": "2027-03-16", "gens": [["6.3", "howMany"], ["6.3", "squareEq"], ["6.3", "bracketSq"], ["6.3", "roundedSq"], ["6.3", "exactSq"], ["6.4", "productZero"], ["6.4", "commonFactor"], ["6.4", "commonFactorEq"], ["6.4", "productSum"], ["6.4", "factorTrinomial"], ["6.4", "rearrange"], ["6.5", "readABC"], ["6.5", "discriminant"], ["6.5", "numSolutions"], ["6.5", "abcExact"], ["6.5", "abcRounded"], ["6.5", "abcRearrange"]], "xg": [["6.3", "cubeArea"], ["6.3", "negSquare"], ["6.4", "areaEq"], ["6.4", "vertexFromZeros"], ["6.5", "oneSolution"], ["6.5", "parabolaLine"]], "rev": true}
    ]
  }[P.cls] || []).map(o => Object.assign({}, o, { gens: o.gens.filter(g => __has(G, g)), xg: [...new Set(o.gens.map(g => g[0]))].reduce((a, s) => a.concat((XG[s] || []).map(f => [s, f.name])), []) })).filter(o => o.gens.length);
  /* ---------- end lessons ---------- */
return { key: 'nx-' + P.cls.toLowerCase() + '-ch6-v1', SECTIONS, LESSONS: __LESSONS, G, XG, TEST: { skip: ['signTurn', 'readABC', 'gradIntercept', 'upDown', 'checkSol', 'onLine'].concat((/* not in the study guide of this class: free practice only (checked 2026-12-22) */ { '2HT': ['ineqContext'] })[P.cls] || []) }, defaultMode: __LESSONS.length ? 'lesson' : 'para', GOALS };

})(NX, {"cls": "2VT"});
window.Ch3 = NX.engine(__def); window.Ch3.GOALS = __def.GOALS;

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};