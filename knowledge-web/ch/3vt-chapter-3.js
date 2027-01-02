(window.KWC=window.KWC||{})["3vt-chapter-3"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"asymptotes": "3.3 ex. 48, 52", "axisPoints": "3.1 ex. 12", "bridgeArch": "3.4 ex. 69", "cannonball": "3.2 ex. 34", "dayOfWeek": "3.5 ex. 80", "evenOdd": "3.5 ex. 75, 76", "fSolve": "3.1 ex. 10, 11", "fValue": "3.1 ex. 9, 10", "factoredFind": "3.2 ex. 31", "factoredVertex": "3.2 ex. 32", "factoredZeros": "3.2 ex. 26", "farValue": "3.5 ex. 79", "frequency": "3.5 ex. 86", "gradientTwoPoints": "3.1 ex. 14, 16", "heartbeat": "3.5 ex. 86", "interceptCount": "3.2 ex. 35", "inverseFormula": "3.3 ex. 50", "inverseTable": "3.3 ex. 49", "isDirect": "3.3 ex. 54", "lineFromGraph": "3.1 ex. 15", "lineTwoPoints": "3.1 ex. 16", "maxOrMin": "3.2 ex. 25", "multiplyX": "3.4 ex. 61, 62", "nthLowest": "3.5 ex. 81", "parallelThrough": "3.1 ex. 21", "powerValue": "3.3 ex. 39, 41", "readABC": "3.2 ex. 23", "readPeriodic": "3.5 ex. 78, 82", "rootEndpoint": "3.3 ex. 45, 47", "shiftRight": "3.4 ex. 70, 71", "shiftThroughPoint": "3.4 ex. 60", "shiftUp": "3.4 ex. 57, 59", "shoeSize": "3.1 ex. 19", "skateTour": "3.3 ex. 50", "sqrtStart": "3.3 ex. 45, 47", "sqrtValue": "3.3 ex. 45", "symmetryPartner": "3.2 ex. 29", "tankDrain": "3.1 ex. 18", "transformFunc": "3.4 ex. 64, 65", "tsunami": "3.3 ex. 55", "valueAt": "3.2 ex. 23", "vertexAbc": "3.2 ex. 24", "vertexAfter": "3.4 ex. 66", "vertexFormFind": "3.2 ex. 30", "vertexFormZeros": "3.2 ex. 33", "verticalLine": "3.1 ex. 20", "wheelHeight": "3.5 ex. 84", "whichRelation": "3.3 ex. 54", "whichTransform": "3.4 ex. 68"};
/* 3VT Chapter 3: functions.  */
const __def = (function (NX, P) {
const { ri, pick, shuffle, gcd, M } = NX;
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps, keys: [] }, extra || {}); };
const ex = (html, ans, form, hint, steps, extra) => Object.assign({ type: 'expr', html, ans, form, hint, steps }, extra || {});
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const pt = (html, x, y, hint, steps, extra) => Object.assign({ type: 'point', ans: [x, y], html: html + p('<small>Type a point like (3, −2).</small>'), hint, steps, noStep: true }, extra || {});
const mu = (html, fields, ans, hint, steps, extra) => Object.assign({ type: 'multi', fields, ans, html, hint, steps, noStep: true }, extra || {});
const p = x => '<p>' + x + '</p>';
const SB = (...a) => a.map(t => { t = t.replace(/<sup>(.*?)<\/sup>/g, '^$1').replace(/<[^>]*>/g, '').replace(/²/g, '^2').replace(/−/g, '-').replace(/·/g, '*'); return { t, p: t, alt: [t] }; });   // substitution lines that the student must show
const G = {}, XG = {};

/* ---------- helpers ---------- */
const nz = (a, b) => { let v = 0; while (v === 0) v = ri(a, b); return v; };
const rd = (x, d) => Math.round(x * Math.pow(10, d === undefined ? 6 : d)) / Math.pow(10, d === undefined ? 6 : d);
const must = (a, b) => { if (!(Math.abs(a - b) < 1e-6)) throw new Error('consistency check failed: ' + a + ' vs ' + b); };
const neg = n => (n < 0 ? '−' : '') + String(rd(Math.abs(n)));
const par = n => n < 0 ? '(' + neg(n) + ')' : neg(n);
const X = v => '<i>' + (v || 'x') + '</i>';
const Y = '<i>y</i>';
const P2 = (x, y) => '(' + neg(x) + ', ' + neg(y) + ')';
function poly(terms) {   // [[coef, 'x²'], [coef, 'x'], [coef, '']] -> "3x² − x + 2"
  let s = '';
  terms.forEach(t => { const c = rd(t[0]), v = t[1]; if (c === 0) return; const ab = Math.abs(c), body = v && ab === 1 ? v : neg(ab) + v; s += s === '' ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body; });
  return s === '' ? '0' : s;
}
const lin = (m, b) => poly([[m, X()], [b, '']]);
const quad = (a, b, c) => poly([[a, X() + '²'], [b, X()], [c, '']]);
const fx = (a, b, c) => x => a * x * x + b * x + c;
const sub = (a, b, c, x) => [[a, par(x) + '²'], [b, par(x)], [c, '']].filter(t => t[0] !== 0).map((t, i) => { const c_ = t[0]; const s = (Math.abs(c_) === 1 && t[1] ? '' : neg(Math.abs(c_)) + (t[1] ? ' · ' : '')) + t[1]; return (i === 0 ? (c_ < 0 ? '−' : '') : (c_ < 0 ? ' − ' : ' + ')) + s; }).join('');
const aq = (a, b, c) => [[a, '*x^2'], [b, '*x'], [c, '']].filter(t => rd(t[0]) !== 0).map(t => '(' + rd(t[0]) + ')' + t[1]).join('+') || '0';
const U = n => Math.abs(n) + (Math.abs(n) === 1 ? ' unit' : ' units');
const svgWrap = (h, px) => '<div style="max-width:' + (px || 320) + 'px">' + h + '</div>';
/* a curve as many short segments, for gridSVG */
function curve(f, xmin, xmax, ymin, ymax, color, step) {
  const segs = []; step = step || 0.1; let prev = null;
  for (let x = xmin; x <= xmax + 1e-9; x += step) { const y = f(x); const ok = isFinite(y) && y >= ymin - 1 && y <= ymax + 1; if (ok && prev) segs.push({ a: prev, b: [x, y], color: color || '#d1471f' }); prev = ok ? [x, y] : null; }
  return segs;
}
const grid = (o, px) => svgWrap(NX.gridSVG(Object.assign({ u: 18 }, o)), px || 320);
const lineSeg = (m, b, r, color) => { const c = NX.clipLine([0, b], [1, m], -r, r, -r, r); return c ? [{ a: c.a, b: c.b, color: color || '#1b5fa8' }] : []; };

/* ======================= 3.1 Linear relationships ======================= */
G['3.1'] = [
  function axisPoints(l) {
    if (l >= 2) {   // spicy: the triangle between the line and the axes
      let m, x0, b; do { m = pick([-4, -3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, 4]); x0 = nz(-8, 8); b = -m * x0; } while (!Number.isInteger(b) || Math.abs(b) > 20); const S = Math.abs(x0 * b) / 2;
      return nu(p('The line ' + Y + ' = ' + lin(m, b) + ' intersects the ' + X() + '-axis at A and the ' + X('y') + '-axis at B. O is the origin (0, 0). Calculate the <b>area</b> of triangle OAB.'), S, 'Calculate the two points of intersection first. Triangle OAB has a right angle at O.', p('B: ' + X() + ' = 0 gives ' + Y + ' = ' + neg(b) + ', so OB = ' + Math.abs(b) + '.') + p('At A, ' + Y + ' = 0:') + p(lin(m, b) + ' = 0') + p(lin(m, 0) + ' = ' + neg(-b)) + p(X() + ' = ' + neg(x0) + ', so OA = ' + Math.abs(x0) + '.') + p('Area = ½ · ' + Math.abs(x0) + ' · ' + Math.abs(b) + ' = ' + rd(S)), { needStep: true, subs: SB(lin(m, b) + ' = 0') });
    }
    let m, b; do { m = l === 0 ? nz(-5, 5) : pick([-4, -3, -2, -0.5, 0.5, 2, 3, 4, 5, 1.5]); b = l === 0 ? m * nz(-5, 5) : nz(-12, 12); } while (!Number.isInteger(rd(-b / m * 100, 6)) || b === 0);
    const x0 = rd(-b / m), which = pick(['x', 'y']), f = Math.random() < .5 ? lin(m, b) : poly([[b, ''], [m, X()]]);
    if (which === 'y') return pt(p('Where does the graph of ' + Y + ' = ' + f + ' intersect the <b>' + X('y') + '-axis</b>?'), 0, b, 'On the ' + X('y') + '-axis ' + X() + ' = 0.', p(X() + ' = 0 gives ' + Y + ' = ' + b + '.') + p('The point of intersection is ' + P2(0, b) + '.'));
    return pt(p('Where does the graph of ' + Y + ' = ' + f + ' intersect the <b>' + X() + '-axis</b>?'), x0, 0, 'On the ' + X() + '-axis ' + Y + ' = 0. Solve ' + f + ' = 0.', p(f + ' = 0 gives ' + neg(m) + X() + ' = ' + neg(-b) + ', so ' + X() + ' = ' + neg(-b) + ' : ' + par(m) + ' = ' + neg(x0) + '.') + p('The point of intersection is ' + P2(x0, 0) + '.'));
  },
  function gradientTwoPoints(l) {
    if (l >= 2) {   // spicy: reversed: the gradient is given
      let m, x1, y1, dx, y2; do { m = pick([-3, -2.5, -1.5, -0.75, -0.5, 0.25, 0.5, 0.75, 1.5, 2.5, 4]); x1 = ri(-8, 6); y1 = ri(-10, 10); dx = pick([4, 8, 12, -4, -8]); y2 = y1 + m * dx; } while (Math.abs(y2) > 40 || y2 === y1);
      return nu(p('A line has gradient ' + X('m') + ' = ' + neg(m) + ' and passes through A' + P2(x1, y1) + ' and B(' + X('p') + ', ' + neg(y2) + '). Calculate ' + X('p') + '.'), x1 + dx, 'First calculate Δ' + X('y') + '. Then use ' + X('m') + ' = Δ' + X('y') + ' / Δ' + X() + ' to find Δ' + X() + '.', p('change in ' + X('y') + ': ' + neg(y2) + ' − ' + par(y1) + ' = ' + neg(y2 - y1)) + p('change in ' + X() + ': ' + neg(y2 - y1) + ' / ' + par(m) + ' = ' + neg(dx)) + p(X('p') + ' = ' + neg(x1) + ' + ' + par(dx) + ' = ' + neg(x1 + dx)), { needStep: true, subs: [] });
    }
    let x1, y1, x2, y2; do { x1 = ri(-8, 8); x2 = ri(-8, 8); y1 = ri(-10, 10); y2 = ri(-10, 10); } while (x1 === x2 || (l < 2 && (y2 - y1) % (x2 - x1) !== 0) || (l === 2 && !Number.isInteger(rd((y2 - y1) / (x2 - x1) * 100, 6))));
    const m = (y2 - y1) / (x2 - x1);
    return nu(p('A line passes through A' + P2(x1, y1) + ' and B' + P2(x2, y2) + '. Calculate the gradient ' + X('m') + '.'), rd(m), X('m') + ' = Δ' + X('y') + ' / Δ' + X() + ' = (' + X('y') + '<sub>B</sub> − ' + X('y') + '<sub>A</sub>) / (' + X() + '<sub>B</sub> − ' + X() + '<sub>A</sub>).', X('m') + ' = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x2) + ' − ' + par(x1) + ') = ' + neg(y2 - y1) + ' / ' + neg(x2 - x1) + ' = ' + neg(m));
  },
  function lineTwoPoints(l) {
    if (l >= 2) {   // spicy: also where the line intersects the x-axis
      let x1, y1, x2, y2, m, x0; do { m = pick([-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3, 4]); x0 = nz(-9, 9); x1 = ri(-6, 6); x2 = x1 + pick([2, 4, 6]); y1 = m * (x1 - x0); y2 = m * (x2 - x0); } while (![y1, y2, m * x0].every(Number.isInteger) || y1 === 0 || y2 === 0 || x1 === 0 || x2 === 0 || Math.abs(y1) > 30 || Math.abs(y2) > 30 || y1 * y2 < 0 && x1 * x2 < 0); const b = -m * x0;
      return nu(p('A line passes through ' + P2(x1, y1) + ' and ' + P2(x2, y2) + '. Calculate the ' + X() + '-coordinate of the point where this line intersects the <b>' + X() + '-axis</b>.'), x0, 'First find the formula ' + Y + ' = ' + X('m') + X() + ' + ' + X('b') + ' of the line. Then solve ' + Y + ' = 0.', p(X('m') + ' = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x2) + ' − ' + par(x1) + ') = ' + neg(y2 - y1) + ' / ' + (x2 - x1) + ' = ' + neg(m)) + p(neg(y1) + ' = ' + neg(m) + ' · ' + par(x1) + ' + ' + X('b') + ', so ' + X('b') + ' = ' + neg(b)) + p(lin(m, b) + ' = 0') + p(lin(m, 0) + ' = ' + neg(-b)) + p(X() + ' = ' + neg(x0)), { needStep: true, subs: SB(neg(y1) + ' = ' + neg(m) + ' · ' + par(x1) + ' + b') });
    }
    let x1, y1, x2, y2, m; do { x1 = ri(-6, 8); x2 = ri(-6, 10); m = l === 0 ? nz(-4, 4) : pick([-3, -2, -1, -0.5, 0.5, 1, 2, 3, 1.5, -1.5, 0.25]); y1 = ri(-10, 10); y2 = y1 + m * (x2 - x1); } while (x1 === x2 || !Number.isInteger(y2) || Math.abs(y2) > 30);
    const b = rd(y1 - m * x1);
    return mu(p('Find the formula ' + Y + ' = ' + X('m') + X() + ' + ' + X('b') + ' of the line through ' + P2(x1, y1) + ' and ' + P2(x2, y2) + '.'), ['m =', 'b ='], [m, b], 'First the gradient ' + X('m') + ' = Δ' + X('y') + ' / Δ' + X() + '. Then substitute one point to find ' + X('b') + '.', p(X('m') + ' = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x2) + ' − ' + par(x1) + ') = ' + neg(y2 - y1) + ' / ' + neg(x2 - x1) + ' = ' + neg(m)) + p('Substitute ' + P2(x1, y1) + ': ' + neg(y1) + ' = ' + neg(m) + ' · ' + par(x1) + ' + ' + X('b') + ', so ' + X('b') + ' = ' + neg(y1) + ' − ' + par(rd(m * x1)) + ' = ' + neg(b) + '.') + p('The formula is ' + Y + ' = ' + lin(m, b) + '.'), { ansText: Y + ' = ' + lin(m, b) });
  },
  function parallelThrough(l) {
    if (l >= 2) {   // spicy: first the gradient of the other line
      let m, x1, y1, dx, x0, y0, b; do { m = pick([-3, -2, -1.5, -0.5, 0.5, 1.5, 2, 3]); x1 = ri(-7, 4); y1 = ri(-10, 10); dx = pick([2, 4, 6]); x0 = nz(-8, 8); y0 = ri(-10, 10); b = rd(y0 - m * x0); } while (b === rd(y1 - m * x1) || Math.abs(y1 + m * dx) > 20); const y2 = y1 + m * dx;
      return nu(p('Line ' + X('k') + ' passes through ' + P2(x1, y1) + ' and ' + P2(x1 + dx, y2) + '. Line ' + X('l') + ' is parallel to ' + X('k') + ' and passes through ' + P2(x0, y0) + '. The formula of ' + X('l') + ' is ' + Y + ' = ' + X('m') + X() + ' + ' + X('b') + '. Calculate ' + X('b') + '.'), b, 'Parallel lines have the same gradient. First calculate the gradient of ' + X('k') + '. Then substitute the point of ' + X('l') + '.', p(X('m') + ' = (' + neg(y2) + ' − ' + par(y1) + ') / (' + neg(x1 + dx) + ' − ' + par(x1) + ') = ' + neg(m * dx) + ' / ' + dx + ' = ' + neg(m)) + p(neg(y0) + ' = ' + neg(m) + ' · ' + par(x0) + ' + ' + X('b') + ', so ' + X('b') + ' = ' + neg(y0) + ' − ' + par(rd(m * x0)) + ' = ' + neg(b)), { needStep: true, subs: SB(neg(y0) + ' = ' + neg(m) + ' · ' + par(x0) + ' + b') });
    }
    const m = l === 0 ? nz(-5, 5) : pick([-3, -2, -0.5, 0.5, 2, 3, -0.25, 1.5]), c = nz(-9, 9); let x0, y0, b; do { x0 = ri(-8, 8); y0 = ri(-10, 10); b = rd(y0 - m * x0); } while (b === c || !Number.isInteger(b * 4));
    return nu(p('Line ' + X('l') + ' is parallel to ' + Y + ' = ' + lin(m, c) + ' and passes through ' + P2(x0, y0) + '. The formula of ' + X('l') + ' is ' + Y + ' = ' + neg(m) + X() + ' + ' + X('b') + '. Calculate ' + X('b') + '.'), b, 'Parallel lines have the same gradient. Substitute the point to find ' + X('b') + '.', p('Parallel, so ' + X('m') + ' = ' + neg(m) + '.') + p(neg(y0) + ' = ' + neg(m) + ' · ' + par(x0) + ' + ' + X('b') + ', so ' + X('b') + ' = ' + neg(y0) + ' − ' + par(rd(m * x0)) + ' = ' + neg(b)), { noStep: true });
  },
  function lineFromGraph(l) {
    if (l >= 2) {   // spicy: the y-axis is not in the picture
      const m = pick([-2.5, -2, -1.5, -0.5, 0.5, 1.5, 2, 2.5]), x0 = pick([4, 6]), y0 = nz(-3, 3), b = rd(y0 - m * x0), x2 = x0 + 2, y2 = y0 + 2 * m, c = NX.clipLine([0, b], [1, m], 1, 10, -8, 8);
      return mu(p('The graph shows a line through two grid points. The ' + X('y') + '-axis is <b>not</b> in the picture. Give the formula ' + Y + ' = ' + X('m') + X() + ' + ' + X('b') + ' of the line.') + grid({ xmin: 1, xmax: 10, ymin: -8, ymax: 8, segs: c ? [{ a: c.a, b: c.b, color: '#1b5fa8' }] : [], pts: [{ x: x0, y: y0 }, { x: x2, y: y2 }] }), ['m =', 'b ='], [m, b], 'Read two grid points and calculate ' + X('m') + '. Then substitute one of the points to find ' + X('b') + '.', p('Points ' + P2(x0, y0) + ' and ' + P2(x2, y2) + '.') + p(X('m') + ' = ' + neg(2 * m) + ' / 2 = ' + neg(m)) + p(neg(y0) + ' = ' + neg(m) + ' · ' + x0 + ' + ' + X('b') + ', so ' + X('b') + ' = ' + neg(y0) + ' − ' + par(m * x0) + ' = ' + neg(b)), { ansText: X('m') + ' = ' + neg(m) + ', ' + X('b') + ' = ' + neg(b), subs: SB(neg(y0) + ' = ' + neg(m) + ' · ' + x0 + ' + b') });
    }
    let m, b, x1, x2; do { m = pick(l === 0 ? [-2, -1, 1, 2, 3] : [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 1 / 3, -1 / 3]); b = ri(-5, 5); x1 = pick([-6, -4, -3, -2, 0]); x2 = x1 + (Math.abs(m) < 1 ? 6 : Math.abs(m) === 1.5 ? 4 : 2); } while (!Number.isInteger(rd(m * x1 + b)) || !Number.isInteger(rd(m * x2 + b)) || Math.abs(m * x1 + b) > 7 || Math.abs(m * x2 + b) > 7);
    const y1 = rd(m * x1 + b), y2 = rd(m * x2 + b), mm = rd(m, 4);
    return mu(p('The graph shows a line through two grid points. Give its formula ' + Y + ' = ' + X('m') + X() + ' + ' + X('b') + '. <small>(Round ' + X('m') + ' to 2 decimals if needed.)</small>') + grid({ xmin: -8, xmax: 8, ymin: -8, ymax: 8, segs: lineSeg(m, b, 8), pts: [{ x: x1, y: y1 }, { x: x2, y: y2 }] }), ['m =', 'b ='], [rd(m, 2), b], 'Read two grid points. ' + X('m') + ' = Δ' + X('y') + ' / Δ' + X() + '. ' + X('b') + ' is where the line crosses the ' + X('y') + '-axis.', p('Points ' + P2(x1, y1) + ' and ' + P2(x2, y2) + '.') + p(X('m') + ' = ' + neg(y2 - y1) + ' / ' + neg(x2 - x1) + (rd(mm, 2) === mm ? ' = ' : ' ≈ ') + neg(rd(mm, 2))) + p('The line crosses the ' + X('y') + '-axis at ' + P2(0, b) + ', so ' + X('b') + ' = ' + neg(b) + '.'), { tol: .006, ansText: X('m') + ' = ' + neg(rd(m, 2)) + ', ' + X('b') + ' = ' + neg(b) });
  },
  function verticalLine(l) {
    const a = nz(-7, 7), b1 = ri(-6, 6), b2 = b1 + ri(1, 6), vert = Math.random() < .5;
    const A = vert ? [a, b1] : [b1, a], B = vert ? [a, b2] : [b2, a], right = vert ? X() + ' = ' + neg(a) : Y + ' = ' + neg(a);
    return ch(p('Which equation belongs to the line through ' + P2(A[0], A[1]) + ' and ' + P2(B[0], B[1]) + '?'), right, [vert ? Y + ' = ' + neg(a) : X() + ' = ' + neg(a), Y + ' = ' + neg(a) + X(), Y + ' = ' + lin(1, a)].filter(o => o !== right), 'Look at which coordinate stays the same.', vert ? 'The ' + X() + '-coordinate is ' + neg(a) + ' for both points: a vertical line, ' + right + '.' : 'The ' + X('y') + '-coordinate is ' + neg(a) + ' for both points: a horizontal line, ' + right + '. The gradient is 0.');
  }
];
XG['3.1'] = [
  function tankDrain(l) {
    const V0 = pick([600, 800, 1000, 1200, 1500]), r = pick([25, 40, 50, 60, 75]), t = rd(V0 / r, 2);
    return nu(p('A tank holds ' + V0 + ' litres of water. Every hour ' + r + ' litres run out. The formula is ' + X('V') + ' = ' + V0 + ' − ' + r + X('t') + '. After how many hours is the tank empty? <small>(Round your answer to 2 decimal places if needed.)</small>'), t, 'Empty means ' + X('V') + ' = 0. Solve ' + V0 + ' − ' + r + X('t') + ' = 0.', V0 + ' − ' + r + X('t') + ' = 0 gives ' + r + X('t') + ' = ' + V0 + ', so ' + X('t') + ' = ' + V0 + ' : ' + r + ' ≈ ' + t + ' hours.', { noStep: true, tol: .006 });
  },
  function shoeSize(l) {
    const a1 = 38, a2 = 46, u1 = 5, u2 = 11, m = (u2 - u1) / (a2 - a1), b = u1 - m * a1, eu = pick([40, 42, 43, 44]);
    return nu(p('A UK shoe size depends linearly on the EU shoe size. EU 38 is UK 5 and EU 46 is UK 11. Which UK size belongs to EU ' + eu + '?'), rd(m * eu + b, 2), 'Make the formula ' + X('UK') + ' = ' + X('m') + ' · ' + X('EU') + ' + ' + X('b') + ' first.', p(X('m') + ' = (11 − 5) / (46 − 38) = 6/8 = 0.75') + p('5 = 0.75 · 38 + ' + X('b') + ', so ' + X('b') + ' = 5 − 28.5 = −23.5') + p(X('UK') + ' = 0.75 · ' + eu + ' − 23.5 = ' + rd(m * eu + b, 2)), { tol: .01 });
  }
];

/* ======================= 3.2 Quadratic relationships ======================= */
const vtxNice = l => { let a, b, c; do { a = l === 0 ? pick([1, -1]) : pick([1, -1, 2, -2, 3, 0.5]); const xv = l === 2 ? nz(-8, 8) / 2 : nz(-5, 5); b = rd(-2 * a * xv); c = ri(-10, 10); } while (!Number.isInteger(b * 2)); return [a, b, c]; };
G['3.2'] = [
  function readABC(l) {
    let a, b, c; do { a = pick([1, -1, 2, -3, 0.5, -7, 4]); b = ri(-8, 8); c = ri(-12, 12); } while (b === 0 && c === 0);
    const terms = shuffle([[a, X() + '²'], [b, X()], [c, '']].filter(t => t[0] !== 0));
    return mu(p('The formula ' + Y + ' = ' + poly(terms) + ' has the form ' + Y + ' = ' + X('a') + X() + '² + ' + X('b') + X() + ' + ' + X('c') + '. What are ' + X('a') + ', ' + X('b') + ' and ' + X('c') + '?'), ['a =', 'b =', 'c ='], [a, b, c], X('a') + ' belongs to ' + X() + '², ' + X('b') + ' to ' + X() + ' and ' + X('c') + ' is the number without ' + X() + '. A missing term means 0.', p(Y + ' = ' + quad(a, b, c)) + p(X('a') + ' = ' + neg(a) + ', ' + X('b') + ' = ' + neg(b) + ' and ' + X('c') + ' = ' + neg(c)), { ansText: X('a') + ' = ' + neg(a) + ', ' + X('b') + ' = ' + neg(b) + ', ' + X('c') + ' = ' + neg(c) });
  },
  function maxOrMin(l) {
    const a = pick([3, 2, 0.5, 0.01, -1, -4, -0.2, -3]), b = ri(-6, 6), c = ri(-9, 9), up = a > 0;
    const right = up ? 'opens upwards, so it has a lowest point (minimum)' : 'opens downwards, so it has a highest point (maximum)';
    return ch(p('What do you know about the graph of ' + Y + ' = ' + quad(a, b, c) + '?'), right, ['opens upwards, so it has a highest point (maximum)', 'opens downwards, so it has a lowest point (minimum)', up ? 'opens downwards, so it has a highest point (maximum)' : 'opens upwards, so it has a lowest point (minimum)'], 'Look at the sign of ' + X('a') + ', the number in front of ' + X() + '².', X('a') + ' = ' + neg(a) + (up ? ' > 0' : ' < 0') + ', so the parabola ' + right + '.');
  },
  function valueAt(l) {
    if (l >= 2) {   // spicy: c is missing, find it with a point
      const a = pick([-3, -2, -1, 0.5, 1, 2, 3]), b = nz(-6, 6), c = nz(-12, 12), x1 = pick([-4, -2, 2, 4]), x2 = pick([-6, -3, -1, 3, 5, 6]), y1 = rd(fx(a, b, c)(x1)), y2 = rd(fx(a, b, c)(x2)), T = x => sub(a, b, 0, x), v = x => rd(a * x * x + b * x);
      return nu(p('The parabola ' + Y + ' = ' + quad(a, b, 0) + ' + ' + X('c') + ' passes through ' + P2(x1, y1) + '. Calculate ' + Y + ' for ' + X() + ' = ' + neg(x2) + '.'), y2, 'First substitute the point ' + P2(x1, y1) + ' to find ' + X('c') + '. Then substitute ' + X() + ' = ' + neg(x2) + '.', p(T(x1) + ' + ' + X('c') + ' = ' + neg(y1)) + p(neg(v(x1)) + ' + ' + X('c') + ' = ' + neg(y1) + ', so ' + X('c') + ' = ' + neg(c)) + p(Y + ' = ' + sub(a, b, c, x2) + ' = ' + neg(y2)), { needStep: true, subs: SB(T(x1) + ' + c = ' + neg(y1), sub(a, b, c, x2)) });
    }
    const [a, b, c] = l === 0 ? [pick([1, 2, -1]), ri(-5, 5), ri(-9, 9)] : [pick([-4, -2, 3, 0.5, -1]), ri(-6, 6), ri(-12, 12)], x = l === 0 ? ri(-3, 4) : nz(-5, 6), y = rd(fx(a, b, c)(x));
    const parts = [[a, a * x * x], [b, b * x], [c, c]].filter(t => t[0] !== 0).map(t => t[1]);
    return nu(p('Calculate ' + Y + ' for ' + X() + ' = ' + neg(x) + ' if ' + Y + ' = ' + quad(a, b, c) + '.'), y, (x < 0 ? 'Put ' + neg(x) + ' in brackets. ' : 'Replace ' + X() + ' by ' + x + '. ') + 'Square first.', Y + ' = ' + sub(a, b, c, x) + ' = ' + parts.map((v, i) => i === 0 ? neg(v) : (v < 0 ? ' − ' : ' + ') + neg(Math.abs(v))).join('') + ' = ' + neg(y));
  },
  function vertexAbc(l) {
    const [a, b, c] = vtxNice(l), xv = rd(-b / (2 * a)), yv = rd(fx(a, b, c)(xv));
    return pt(p('Calculate the coordinates of the vertex of the graph of ' + Y + ' = ' + quad(a, b, c) + '.'), xv, yv, X() + '<sub>vertex</sub> = −' + X('b') + ' / 2' + X('a') + '. Then substitute to find ' + Y + '<sub>vertex</sub>.', p(X() + '<sub>vertex</sub> = −' + par(b) + ' / (2 · ' + par(a) + ') = ' + neg(xv)) + p(Y + '<sub>vertex</sub> = ' + sub(a, b, c, xv) + ' = ' + neg(yv)) + p('The vertex is ' + P2(xv, yv) + '.'));
  },
  function factoredZeros(l) {
    const a = l === 0 ? 1 : pick([2, 3, -1, -2, 0.5]); let r1, r2; do { r1 = ri(-9, 9); r2 = ri(-9, 9); } while (r1 === r2);
    const f = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + '(' + lin(1, -r1) + ')(' + lin(1, -r2) + ')', rs = [r1, r2].sort((u, v) => u - v);
    return mu(p('Where does the graph of ' + Y + ' = ' + f + ' intersect the ' + X() + '-axis? Give both ' + X() + '-coordinates.'), ['smallest x =', 'largest x ='], rs, 'A product is 0 when one of the factors is 0.', p(f + ' = 0') + p(lin(1, -r1) + ' = 0 or ' + lin(1, -r2) + ' = 0') + p(X() + ' = ' + neg(r1) + ' or ' + X() + ' = ' + neg(r2)), { ansText: X() + ' = ' + neg(rs[0]) + ' and ' + X() + ' = ' + neg(rs[1]) });
  },
  function factoredVertex(l) {
    const a = l === 0 ? pick([1, -1]) : pick([2, 3, -1, -2, 0.5, -3]); let r1, r2; do { r1 = ri(-9, 9); r2 = ri(-9, 9); } while (r1 === r2 || (l < 2 && (r1 + r2) % 2 !== 0));
    const xv = (r1 + r2) / 2, yv = rd(a * (xv - r1) * (xv - r2)), f = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + '(' + lin(1, -r1) + ')(' + lin(1, -r2) + ')';
    return pt(p('Calculate the vertex of the graph of ' + Y + ' = ' + f + '.'), xv, yv, 'The graph crosses the ' + X() + '-axis at ' + X() + ' = ' + neg(r1) + ' and ' + X() + ' = ' + neg(r2) + '. The vertex is exactly in the middle.', p(X() + '<sub>vertex</sub> = (' + neg(r1) + ' + ' + par(r2) + ') / 2 = ' + neg(xv)) + p(Y + '<sub>vertex</sub> = ' + (a === 1 ? '' : a === -1 ? '−' : neg(a)) + '(' + neg(xv) + ' − ' + par(r1) + ')(' + neg(xv) + ' − ' + par(r2) + ') = ' + neg(yv)) + p('The vertex is ' + P2(xv, yv) + '.'));
  },
  function interceptCount(l) {
    const a = pick([3.5, 2, 1, 0.5, -0.01, -1, -2, 25]), pp = nz(-9, 9), q = pick([-8, -5, -2, 0, 3, 7, 1]), up = a > 0;
    const n = q === 0 ? 1 : (up && q < 0) || (!up && q > 0) ? 2 : 0, f = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + '(' + lin(1, -pp) + ')²' + (q ? (q < 0 ? ' − ' : ' + ') + Math.abs(q) : '');
    const right = n === 0 ? 'no points' : n === 1 ? 'one point' : 'two points';
    return ch(p('The graph of ' + Y + ' = ' + f + (l >= 2 ? '' : ' has vertex ' + P2(pp, q) + '.') + (l >= 2 ? '. ' : ' ') + 'In how many points does it intersect the ' + X() + '-axis?'), right, ['no points', 'one point', 'two points'].filter(o => o !== right), 'Opens it upwards or downwards? Is the vertex above, on or below the ' + X() + '-axis?', 'The parabola opens ' + (up ? 'upwards' : 'downwards') + ' (' + X('a') + ' = ' + neg(a) + ') and the vertex ' + P2(pp, q) + ' lies ' + (q === 0 ? 'on' : q > 0 ? 'above' : 'below') + ' the ' + X() + '-axis, so ' + right + '.');
  }
];
XG['3.2'] = [
  function symmetryPartner(l) {
    const s = nz(-6, 8), d = ri(1, 9), y0 = ri(-15, 15), x1 = s - d;
    return pt(p('A parabola has line of symmetry ' + X() + ' = ' + neg(s) + '. Point ' + P2(x1, y0) + ' lies on the graph. Which other point on the graph has the same height?'), s + d, y0, 'The line of symmetry is exactly in the middle of the two points.', p(P2(x1, y0) + ' is ' + d + ' to the left of ' + X() + ' = ' + neg(s) + '.') + p('The other point is ' + d + ' to the right: ' + X() + ' = ' + neg(s) + ' + ' + d + ' = ' + neg(s + d) + '. The point is ' + P2(s + d, y0) + '.'));
  },
  function cannonball(l) {
    const D = pick([60, 80, 100, 120]), k = pick([0.01, 0.02, 0.005]), xv = D / 2, h = rd(k * xv * (D - xv));
    return nu(p('A cannonball follows ' + X('h') + ' = ' + k + X('d') + '(' + D + ' − ' + X('d') + '), with ' + X('d') + ' the distance and ' + X('h') + ' the height in metres. How high does the cannonball get?'), h, 'The ball is at ' + X('h') + ' = 0 for ' + X('d') + ' = 0 and ' + X('d') + ' = ' + D + '. The top is in the middle.', p(X('d') + '<sub>top</sub> = (0 + ' + D + ') / 2 = ' + xv) + p(X('h') + ' = ' + k + ' · ' + xv + ' · (' + D + ' − ' + xv + ') = ' + h + ' m'));
  }
];

/* ======================= 3.3 Other relationships ======================= */
G['3.3'] = [
  function isDirect(l) {
    const k = nz(-6, 9), c = nz(-5, 5), kind = pick(['yes1', 'yes2', 'no']);
    let f, right, st;
    if (kind === 'yes1') { const a = nz(2, 5), b = ri(1, 4); f = a + '(' + lin(b, -c) + ') + ' + neg(a * c).replace('−', '− '); right = 'Yes, with constant ' + neg(a * b); st = Y + ' = ' + lin(a * b, -a * c) + ' + ' + neg(a * c) + ' = ' + neg(a * b) + X() + '. This has the form ' + Y + ' = ' + X('k') + X() + '.'; f = a + '(' + lin(b, -c) + ')' + (a * c < 0 ? ' − ' : ' + ') + Math.abs(a * c); }
    else if (kind === 'yes2') { const a = nz(-7, 7), b = nz(-5, 5); if (a + b === 0) return G['3.3'][0](l); f = poly([[a, X()], [b, X()]]); right = 'Yes, with constant ' + neg(a + b); st = Y + ' = ' + neg(a + b) + X() + ', the form ' + Y + ' = ' + X('k') + X() + '.'; }
    else { f = lin(k, c); right = 'No, it is not directly proportional'; st = 'There is a constant term ' + neg(c) + ', so the graph does not pass through (0, 0). Not directly proportional.'; }
    const wr = ['No, it is not directly proportional', 'Yes, with constant ' + neg(k), 'Yes, with constant ' + neg(k + 1), 'Yes, with constant ' + neg(c)].filter(o => o !== right);
    return ch(p('Is ' + Y + ' = ' + f + ' a directly proportional relationship? If so, what is the constant of proportionality?'), right, wr.slice(0, 3), 'Simplify the formula. Directly proportional means ' + Y + ' = ' + X('k') + X() + ' (no extra number).', st);
  },
  function inverseTable(l) {
    if (l >= 2) {   // spicy: a story, with one more step
      let k, a, b, d, c; do { k = pick([48, 60, 72, 80, 90, 96, 120, 144, 180]); a = ri(3, 12); d = ri(2, 20); c = k / d; b = k / a; } while (!Number.isInteger(c) || !Number.isInteger(b) || c <= a || c > 30);
      const S = pick([['machines', 'hours', 'print all the books'], ['workers', 'days', 'build a wall'], ['pumps', 'hours', 'empty a pool']]);
      return nu(p(a + ' ' + S[0] + ' need ' + b + ' ' + S[1] + ' to ' + S[2] + '. All ' + S[0] + ' work equally fast. How many <b>extra</b> ' + S[0] + ' do you need to be ready in ' + d + ' ' + S[1] + '?'), c - a, 'The number of ' + S[0] + ' and the number of ' + S[1] + ' are inversely proportional: their product is always the same.', p(X('k') + ' = ' + a + ' · ' + b + ' = ' + k) + p(k + ' : ' + d + ' = ' + c + ' ' + S[0]) + p('extra: ' + c + ' − ' + a + ' = ' + (c - a)), { needStep: true });
    }
    const k = pick([12, 18, 24, 36, 60, 100, 225, 10]), xs = []; for (let d = 1; d <= k && xs.length < 6; d++) if (k % d === 0) xs.push(d);
    const pick4 = shuffle(xs).slice(0, 4).sort((a, b) => a - b), miss = ri(0, 3), ys = pick4.map(x => k / x);
    return nu(p(X('x') + ' and ' + Y + ' are inversely proportional. Calculate the missing value.') + '<table class="tbl"><tr><th>' + X() + '</th>' + pick4.map(x => '<td>' + x + '</td>').join('') + '</tr><tr><th>' + Y + '</th>' + ys.map((y, i) => '<td>' + (i === miss ? '?' : y) + '</td>').join('') + '</tr></table>', ys[miss], 'Inversely proportional: ' + X() + ' · ' + Y + ' is always the same number ' + X('k') + '.', p(X('k') + ' = ' + pick4[(miss + 1) % 4] + ' · ' + ys[(miss + 1) % 4] + ' = ' + k) + p('? = ' + k + ' : ' + pick4[miss] + ' = ' + ys[miss]));
  },
  function inverseFormula(l) {
    if (l >= 2) {   // spicy: reversed: y changes, and x is asked
      let k, x0, y0, y1, d; do { k = pick([12, 20, 24, 30, 36, 40, 48, 60, 72, 90]); x0 = pick([2, 2.5, 3, 4, 5, 6, 8]); y0 = k / x0; y1 = pick([1.5, 2, 2.4, 3, 4, 5, 6, 7.5, 8, 10, 12]); d = rd(y1 - y0); } while (!Number.isInteger(y0 * 10) || d === 0 || rd(k / y1, 2) !== rd(k / y1) || k / y1 === x0);
      return nu(p(X('y') + ' is inversely proportional to ' + X() + '. For ' + X() + ' = ' + x0 + ' you get ' + Y + ' = ' + rd(y0) + '. For which ' + X() + ' is ' + Y + ' <b>' + Math.abs(d) + (d > 0 ? ' more' : ' less') + '</b> than that?'), rd(k / y1), 'First calculate ' + X('k') + ' = ' + X() + ' · ' + Y + ' and the new value of ' + Y + '. Then use ' + X() + ' · ' + Y + ' = ' + X('k') + ' again.', p(X('k') + ' = ' + x0 + ' · ' + rd(y0) + ' = ' + k) + p('new ' + Y + ' = ' + rd(y0) + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + ' = ' + y1) + p(X() + ' = ' + k + ' / ' + y1 + ' = ' + rd(k / y1)), { needStep: true });
    }
    const k = pick([10, 12, 20, 24, 36, 48, 225, 0.6]), x0 = pick([2, 4, 5, 0.5, 10]), y0 = rd(k / x0), x1 = pick([3, 8, 6, 1.5, 0.1]), y1 = rd(k / x1, 4);
    return nu(p(X('y') + ' is inversely proportional to ' + X() + '. For ' + X() + ' = ' + x0 + ' you get ' + Y + ' = ' + y0 + '. Calculate ' + Y + ' for ' + X() + ' = ' + x1 + '. <small>(Round your answer to 2 decimal places if needed.)</small>'), rd(y1, 2), 'First ' + X('k') + ' = ' + X() + ' · ' + Y + '. The formula is ' + Y + ' = ' + X('k') + ' / ' + X() + '.', p(X('k') + ' = ' + x0 + ' · ' + y0 + ' = ' + k) + p(Y + ' = ' + k + ' / ' + x1 + (Number.isInteger(y1 * 100) ? ' = ' : ' ≈ ') + rd(y1, 2)), { tol: .006, needStep: true });
  },
  function whichRelation(l) {
    const R = [['linear', () => Y + ' = ' + lin(nz(-5, 5), nz(-9, 9))], ['directly proportional', () => Y + ' = ' + neg(nz(-9, 9)) + X()], ['inversely proportional', () => Y + ' = ' + ri(2, 30) + ' / ' + X()], ['quadratic', () => Y + ' = ' + quad(nz(-3, 3), ri(-6, 6), ri(-9, 9))], ['square root', () => Y + ' = √(' + lin(1, -ri(1, 9)) + ')' + ' + ' + ri(1, 5)]];
    const r = pick(R), right = r[0];
    return ch(p('What kind of relationship is ' + r[1]() + '?'), right, shuffle(R.map(x => x[0]).filter(x => x !== right)).slice(0, 3), 'Look at the form: ' + X() + ' in a square root, ' + X() + '², ' + X() + ' in the denominator, or only ' + X() + '.', 'The formula is ' + right + '.');
  },
  function sqrtStart(l) {
    const a = ri(-6, 9), b = ri(-5, 5), f = '√(' + lin(1, -a) + ')' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '');
    if (l >= 2) {   // spicy: a number in front of x under the root, and a factor in front of the root
      const k = pick([2, 3, 4]), c = pick([-3, -2, 2, 3]), f2 = (c === -1 ? '−' : neg(c)) + '√(' + lin(k, -k * a) + ')' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '');
      return pt(p('Determine the coordinates of the endpoint of the graph of ' + Y + ' = ' + f2 + '.'), a, b, 'The endpoint is where the number under the root is 0.', p(lin(k, -k * a) + ' = 0 gives ' + lin(k, 0) + ' = ' + neg(k * a) + ', so ' + X() + ' = ' + neg(a) + '.') + p(Y + ' = ' + neg(c) + ' · √0' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '') + ' = ' + neg(b) + '. The endpoint is ' + P2(a, b) + '.'));
    }
    return pt(p('Determine the coordinates of the endpoint of the graph of ' + Y + ' = ' + f + '.'), a, b, 'The endpoint is where the number under the root is 0.', p(lin(1, -a) + ' = 0 gives ' + X() + ' = ' + neg(a) + '.') + p(Y + ' = √0' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '') + ' = ' + neg(b) + '. The endpoint is ' + P2(a, b) + '.'));
  },
  function sqrtValue(l) {
    if (l >= 2) {   // spicy: how much does y grow
      const a = ri(-6, 9), k = pick([1, 2, 3, 0.5]), b = nz(-6, 6), s1 = ri(0, 4), s2 = s1 + ri(2, 4), x1 = a + s1 * s1, x2 = a + s2 * s2, B = (b < 0 ? ' − ' : ' + ') + Math.abs(b), K = k === 1 ? '' : k, KK = k === 1 ? '' : k + ' · ', y = s => rd(k * s + b), T = x => KK + '√(' + neg(x) + ' − ' + par(a) + ')' + B; if (a === 0) return sqrtValue(l);
      return nu(p('Given ' + Y + ' = ' + K + '√(' + lin(1, -a) + ')' + B + '. How much does ' + Y + ' increase when ' + X() + ' goes from ' + neg(x1) + ' to ' + neg(x2) + '?'), rd(y(s2) - y(s1)), 'Calculate ' + Y + ' for both values of ' + X() + '. Then subtract.', p(X() + ' = ' + neg(x1) + ': ' + Y + ' = ' + T(x1) + ' = ' + KK + s1 + B + ' = ' + neg(y(s1))) + p(X() + ' = ' + neg(x2) + ': ' + Y + ' = ' + T(x2) + ' = ' + KK + s2 + B + ' = ' + neg(y(s2))) + p(neg(y(s2)) + ' − ' + par(y(s1)) + ' = ' + neg(rd(y(s2) - y(s1)))), { needStep: true, subs: SB(T(x1), T(x2)) });
    }
    const a = ri(-5, 9), b = ri(-6, 6), s = ri(0, 7), x = a + s * s, f = '√(' + lin(1, -a) + ')' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '');
    return nu(p('Calculate ' + Y + ' for ' + X() + ' = ' + neg(x) + ' if ' + Y + ' = ' + f + '.'), s + b, 'First the number under the root, then the root.', Y + ' = √(' + neg(x) + ' − ' + par(a) + ')' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '') + ' = √' + s * s + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '') + ' = ' + s + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '') + ' = ' + neg(s + b));
  }
];
XG['3.3'] = [
  function tsunami(l) {
    const d = pick([1000, 2500, 3300, 4000]), v = rd(Math.sqrt(9.8 * d), 0);
    return nu(p('The speed of a tsunami is ' + X('v') + ' = √(9.8' + X('d') + '), with ' + X('d') + ' the depth of the sea in metres and ' + X('v') + ' in m/s. Calculate the speed at a depth of ' + d + ' m. Round your answer to a whole number.'), v, 'Substitute ' + X('d') + ' = ' + d + '.', X('v') + ' = √(9.8 · ' + d + ') = √' + rd(9.8 * d) + ' ≈ ' + v + ' m/s', { tol: .51 });
  },
  function skateTour(l) {
    const v0 = pick([20, 25, 16]), t0 = pick([10, 8, 12]), dist = v0 * t0, t1 = pick([5, 8, 10, 12, 16, 20].filter(t => t !== t0 && dist / t <= 32 && dist / t >= 8)), v1 = rd(dist / t1, 2);
    return nu(p('Skating a tour at ' + v0 + ' km/h takes ' + t0 + ' hours. Time and speed are inversely proportional. What average speed (km/h) do you need to do the tour in ' + t1 + ' hours?'), v1, 'speed · time = the length of the tour, always the same.', p('length = ' + v0 + ' · ' + t0 + ' = ' + dist + ' km') + p(X('v') + ' = ' + dist + ' / ' + t1 + ' = ' + v1 + ' km/h'), { tol: .01 });
  }
];

/* ======================= 3.4 Transformations ======================= */
G['3.4'] = [
  function shiftUp(l) {
    const a = pick([0.5, 1, 2, -1, 3]), b = l === 0 ? 0 : ri(-4, 4), c = ri(-6, 6), k = nz(-9, 9);
    return ex(p('The graph of ' + Y + ' = ' + quad(a, b, c) + ' is translated ' + U(k) + ' ' + (k > 0 ? 'up' : 'down') + '. Give the new formula. <small>Type only the right side, like 0.5x^2 + 3.</small>'), aq(a, b, c + k), 'poly', 'Up: add to the formula. Down: subtract.', Y + ' = ' + quad(a, b, c) + (k > 0 ? ' + ' : ' − ') + Math.abs(k) + ' = ' + quad(a, b, c + k), { keys: ['^', '(', ')'], ansText: Y + ' = ' + quad(a, b, c + k) });
  },
  function shiftRight(l) {
    const a = pick([1, 2, 3, -1, 0.5]), h = nz(-6, 6), q = l === 0 ? 0 : ri(-6, 6);
    const base = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + X() + '²' + (q ? (q < 0 ? ' − ' : ' + ') + Math.abs(q) : ''), res = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + '(' + lin(1, -h) + ')²' + (q ? (q < 0 ? ' − ' : ' + ') + Math.abs(q) : '');
    return ex(p('The graph of ' + Y + ' = ' + base + ' is translated ' + U(h) + ' to the ' + (h > 0 ? 'right' : 'left') + '. Give the new formula. <small>Type only the right side, like 2(x − 3)^2 + 1.</small>'), a + '*(x-(' + h + '))^2+(' + q + ')', null, 'To the right: replace ' + X() + ' by (' + X() + ' − number). To the left: (' + X() + ' + number).', Y + ' = ' + res, { keys: ['^', '(', ')'], ansText: Y + ' = ' + res });
  },
  function multiplyX(l) {
    const a = pick([0.5, 1, 2, -1]), b = ri(-4, 4), c = ri(-6, 6), k = pick([2, 3, 4, 5, -1, -2, -4, 0.5]);
    return ex(p('The graph of ' + Y + ' = ' + quad(a, b, c) + ' is multiplied by ' + neg(k) + ' with respect to the ' + X() + '-axis. Give the new formula without brackets. <small>Type only the right side.</small>'), aq(a * k, b * k, c * k), 'poly', 'Multiply the whole formula by ' + neg(k) + ': every ' + Y + '-value becomes ' + neg(k) + ' times as big.', Y + ' = ' + neg(k) + '(' + quad(a, b, c) + ') = ' + quad(rd(a * k), rd(b * k), rd(c * k)), { keys: ['^', '(', ')'], ansText: Y + ' = ' + quad(rd(a * k), rd(b * k), rd(c * k)) });
  },
  function vertexAfter(l) {
    const a = pick([1, 2, 3, -1, -2]), h = nz(-6, 6), q = nz(-8, 8), order = l === 2 && Math.random() < .5;
    if (order) { const k = pick([2, 3, -1, -2]); return pt(p('The graph of ' + Y + ' = ' + X() + '² is translated ' + Math.abs(h) + ' to the ' + (h > 0 ? 'right' : 'left') + ', then ' + Math.abs(q) + ' ' + (q > 0 ? 'up' : 'down') + ', and then multiplied by ' + neg(k) + ' with respect to the ' + X() + '-axis. What is the vertex now?'), h, rd(k * q), 'Translating moves the vertex. Multiplying with respect to the ' + X() + '-axis multiplies the ' + Y + '-coordinate.', p(Y + ' = (' + lin(1, -h) + ')²' + (q < 0 ? ' − ' : ' + ') + Math.abs(q) + ' has vertex ' + P2(h, q) + '.') + p('Multiplying by ' + neg(k) + ': ' + Y + ' = ' + neg(k) + '((' + lin(1, -h) + ')²' + (q < 0 ? ' − ' : ' + ') + Math.abs(q) + '), vertex ' + P2(h, rd(k * q)) + '.')); }
    return pt(p('The graph of ' + Y + ' = ' + (a === 1 ? '' : a === -1 ? '−' : a) + X() + '² is translated ' + U(h) + ' to the ' + (h > 0 ? 'right' : 'left') + ' and ' + U(q) + ' ' + (q > 0 ? 'up' : 'down') + '. What is the vertex of the new graph?'), h, q, 'The vertex of ' + Y + ' = ' + X('a') + X() + '² is (0, 0). Move it the same way.', p('(0, 0) moves to ' + P2(h, q) + '.') + p('The new formula is ' + Y + ' = ' + (a === 1 ? '' : a === -1 ? '−' : a) + '(' + lin(1, -h) + ')²' + (q < 0 ? ' − ' : ' + ') + Math.abs(q) + '.'));
  },
  function whichTransform(l) {
    const m = pick([2, 3, -0.5, 0.5]), b = nz(-5, 5), kind = pick(['up', 'mult']), k = kind === 'up' ? nz(-6, 6) : pick([2, 3, -1, -3]);
    if (l >= 2) {   // spicy: a parabola, shifted to the left or right
      const h = nz(-5, 5), c = nz(-6, 6), sq = hh => '(' + lin(1, -hh) + ')²', from = X() + '²' + (c < 0 ? ' − ' : ' + ') + Math.abs(c), to = sq(h) + (c < 0 ? ' − ' : ' + ') + Math.abs(c);
      const r2_ = 'translate ' + U(h) + ' to the ' + (h > 0 ? 'right' : 'left'), w2 = ['translate ' + U(h) + ' to the ' + (h > 0 ? 'left' : 'right'), 'translate ' + U(h * h) + ' up', 'translate ' + U(h) + ' ' + (h > 0 ? 'down' : 'up')];
      return ch(p('Which transformation changes ' + Y + ' = ' + from + ' into ' + Y + ' = ' + to + '?'), r2_, w2, 'Where is the vertex before and after?', 'The vertex moves from ' + P2(0, c) + ' to ' + P2(h, c) + ': ' + r2_ + '.');
    }
    const nm = kind === 'up' ? rd(m) : rd(m * k), nb = kind === 'up' ? b + k : rd(b * k);
    const right = kind === 'up' ? 'translate ' + U(k) + ' ' + (k > 0 ? 'up' : 'down') : 'multiply by ' + neg(k) + ' with respect to the ' + X() + '-axis';
    const wr = ['translate ' + U(k) + ' ' + (k > 0 ? 'down' : 'up'), 'multiply by ' + neg(kind === 'up' ? k : -k) + ' with respect to the ' + X() + '-axis', 'translate ' + U(k) + ' to the right', 'multiply by ' + neg(k) + ' with respect to the ' + X() + '-axis', 'translate ' + U(k) + ' ' + (k > 0 ? 'up' : 'down')].filter(o => o !== right);
    return ch(p('Which transformation changes ' + Y + ' = ' + lin(m, b) + ' into ' + Y + ' = ' + lin(nm, nb) + '?'), right, shuffle(wr).slice(0, 3), 'Did only the number change (translation up/down), or did both numbers change by the same factor (multiplying)?', kind === 'up' ? 'The gradient stays ' + neg(m) + '; ' + neg(b) + ' becomes ' + neg(nb) + ': ' + right + '.' : 'Both numbers are multiplied by ' + neg(k) + ': ' + neg(k) + '(' + lin(m, b) + ') = ' + lin(nm, nb) + '.');
  }
];
XG['3.4'] = [
  function bridgeArch(l) {
    let a, w, top, xv, rise, base; do { a = pick([-0.01, -0.02, -0.04, -0.05]); w = pick([100, 50, 80, 60]); top = pick([25, 30, 40, 45]); xv = w / 2; rise = rd(-a * xv * xv); base = rd(top - rise); } while (base < 2);
    return nu(p('A bridge arch has the formula ' + X('h') + ' = ' + neg(a) + X() + '² + ' + rd(-a * w) + X() + ' + ' + base + ', with ' + X('h') + ' the height above the water in m. How high is the top of the arch?'), top, 'Find ' + X() + '<sub>vertex</sub> = −' + X('b') + ' / 2' + X('a') + ' first.', p(X() + '<sub>vertex</sub> = −' + rd(-a * w) + ' / (2 · ' + par(a) + ') = ' + xv) + p(X('h') + ' = ' + neg(a) + ' · ' + xv + '² + ' + rd(-a * w) + ' · ' + xv + ' + ' + base + ' = ' + top + ' m'));
  }
];
XG['3.4'].push(function shiftThroughPoint(l) {
  const a = pick([1, 2, -1, 0.5, 3]), h = nz(-5, 5), x0 = h + nz(-3, 3), q = nz(-12, 12), y0 = rd(a * (x0 - h) * (x0 - h) + q);
  const base = (a === 1 ? '' : a === -1 ? '−' : neg(a)) + X() + '²';
  return nu(p('The graph of ' + Y + ' = ' + base + ' is translated ' + U(h) + ' to the ' + (h > 0 ? 'right' : 'left') + ' and then a number of units up or down. The new graph passes through the point ' + P2(x0, y0) + '. How many units was it translated <b>up</b>? <small>(Give a negative number if it went down.)</small>'), q, 'Write the new formula with an unknown ' + X('q') + ': ' + Y + ' = ' + (a === 1 ? '' : a === -1 ? '−' : neg(a)) + '(' + lin(1, -h) + ')² + ' + X('q') + '. Substitute the point.', p(Y + ' = ' + (a === 1 ? '' : a === -1 ? '−' : neg(a)) + '(' + lin(1, -h) + ')² + ' + X('q')) + p(neg(y0) + ' = ' + (a === 1 ? '' : neg(a) + ' · ') + '(' + neg(x0) + (h > 0 ? ' − ' + h : ' + ' + -h) + ')² + ' + X('q') + ' = ' + neg(rd(a * (x0 - h) * (x0 - h))) + ' + ' + X('q')) + p(X('q') + ' = ' + neg(q)));
});

/* ======================= 3.5 Periodic relationships ======================= */
function periodicFig(pattern, period, eq) {   // pattern: points [x, y] over one period starting at x = 0
  const segs = [], xmin = -2, xmax = 16; let ymax = 0, ymin = 0; pattern.forEach(q => { ymax = Math.max(ymax, q[1]); ymin = Math.min(ymin, q[1]); });
  for (let s = -period * 2; s < xmax + period; s += period) for (let i = 0; i < pattern.length - 1; i++) { const A = [pattern[i][0] + s, pattern[i][1]], B = [pattern[i + 1][0] + s, pattern[i + 1][1]]; if (B[0] < xmin || A[0] > xmax) continue; segs.push({ a: A, b: B, color: '#d1471f' }); }
  return grid({ xmin, xmax, ymin: Math.min(-1, ymin - 1), ymax: ymax + 1, segs, u: 18 }, 360);
}
G['3.5'] = [
  function readPeriodic(l) {
    if (l >= 2) {   // spicy: a value far outside the picture
      const period = pick([4, 6]), eq = ri(2, 4), amp = ri(1, 3), hi = eq + amp, lo = eq - amp, h = period / 2, pat = [[0, eq], [h / 2, hi], [h, eq], [h * 1.5, lo], [period, eq]], q = ri(0, 3), n = ri(11, 40), x = n * period + q * h / 2, r = q * h / 2, y = [eq, hi, eq, lo][q];
      return mu(p('The graph is periodic. Give the period, the amplitude, and ' + Y + ' for ' + X() + ' = ' + x + '.') + periodicFig(pat, period, eq), ['period =', 'amplitude =', 'y at x = ' + x + ':'], [period, amp, y], 'Subtract whole periods from ' + x + ', until you have an ' + X() + ' that you can see in the graph.', p('One pattern runs from ' + X() + ' = 0 to ' + X() + ' = ' + period + ', so the period is ' + period + '.') + p('Amplitude = (' + hi + ' − ' + neg(lo) + ') / 2 = ' + amp + '.') + p(x + ' = ' + n + ' · ' + period + ' + ' + r + ', so ' + Y + ' is the same as at ' + X() + ' = ' + r + ': ' + Y + ' = ' + neg(y) + '.'), { ansText: 'period ' + period + ', amplitude ' + amp + ', y = ' + neg(y) });
    }
    const period = pick([4, 5, 6]), eq = ri(2, 4), amp = ri(1, 3), hi = eq + amp, lo = eq - amp;
    const half = period / 2, pattern = period === 5 ? [[0, eq], [1.25, hi], [2.5, eq], [3.75, lo], [5, eq]] : [[0, eq], [half / 2, hi], [half, eq], [half * 1.5, lo], [period, eq]];
    return mu(p('The graph is periodic. Give the period, the equilibrium and the amplitude.') + periodicFig(pattern, period, eq), ['period =', 'equilibrium =', 'amplitude ='], [period, eq, amp], 'Period: the length of one full pattern. Equilibrium: halfway between highest and lowest value. Amplitude: highest value − equilibrium.', p('One pattern runs from ' + X() + ' = 0 to ' + X() + ' = ' + period + ', so the period is ' + period + '.') + p('Highest ' + hi + ', lowest ' + lo + ': equilibrium = (' + hi + ' + ' + lo + ') / 2 = ' + eq + '.') + p('Amplitude = ' + hi + ' − ' + eq + ' = ' + amp + '.'), { ansText: 'period ' + period + ', equilibrium ' + eq + ', amplitude ' + amp });
  },
  function farValue(l) {
    if (l >= 2) {   // spicy: the period is not given
      const period = pick([3, 4, 5]), vals = []; while (vals.length < period) { const v = ri(-6, 9); if (!vals.includes(v)) vals.push(v); }
      const N = period * 2 + ri(1, period - 1), n = ri(8, 40), r = ri(0, period - 1), x = (n * period + r) * (Math.random() < .4 ? -1 : 1), rr = ((x % period) + period) % period, c = Math.floor(x / period), xs = Array.from({ length: N }, (_, i) => i);
      return nu(p('This table belongs to a periodic graph.') + '<table class="tbl"><tr><th>' + X() + '</th>' + xs.map(i => '<td>' + i + '</td>').join('') + '</tr><tr><th>' + Y + '</th>' + xs.map(i => '<td>' + neg(vals[i % period]) + '</td>').join('') + '</tr></table>' + p('What is ' + Y + ' at ' + X() + ' = ' + neg(x) + '?'), vals[rr], 'After how many steps do the values start again? That is the period. Then subtract (or add) whole periods.', p('The values start again after ' + period + ' steps, so the period is ' + period + '.') + p(neg(x) + ' = ' + neg(c) + ' · ' + period + ' + ' + rr) + p('So ' + Y + ' is the same as at ' + X() + ' = ' + rr + ': ' + Y + ' = ' + neg(vals[rr]) + '.'), { noStep: true });
    }
    const period = pick([4, 5, 6, 7, 8]), vals = Array.from({ length: period }, () => ri(-5, 9)), n = l === 0 ? ri(2, 9) : ri(11, 60), r = ri(0, period - 1), x = n * period + r * (l === 2 && Math.random() < .5 ? -1 : 1);
    const rr = ((x % period) + period) % period;
    return nu(p('A periodic graph has period ' + period + '. Over one period you have:') + '<table class="tbl"><tr><th>' + X() + '</th>' + vals.map((v, i) => '<td>' + i + '</td>').join('') + '</tr><tr><th>' + Y + '</th>' + vals.map(v => '<td>' + neg(v) + '</td>').join('') + '</tr></table>' + p('What is ' + Y + ' at ' + X() + ' = ' + x + '?'), vals[rr], 'Subtract whole periods: ' + x + ' = … · ' + period + ' + remainder.', p(neg(x) + ' = ' + Math.floor(x / period) + ' · ' + period + ' + ' + rr) + p('So ' + Y + ' is the same as at ' + X() + ' = ' + rr + ': ' + Y + ' = ' + neg(vals[rr]) + '.'), { noStep: true });
  },
  function dayOfWeek(l) {
    const D = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], s = ri(0, 6), n = l === 0 ? ri(8, 30) : ri(40, 1000), e = (s + n) % 7;
    return ch(p('Today is ' + D[s] + '. Which day of the week is it in ' + n + ' days?'), D[e], D.filter(d => d !== D[e]), 'A week has 7 days: the days repeat with period 7.', p(n + ' = ' + Math.floor(n / 7) + ' · 7 + ' + n % 7) + p('Whole weeks change nothing. ' + D[s] + ' + ' + n % 7 + ' days = ' + D[e] + '.'));
  },
  function frequency(l) {
    const ms = pick([2, 2.5, 4, 5, 0.5, 1.25, 8]), f = rd(1000 / ms, 2);
    if (l >= 2) {   // spicy: the other way round, from frequency to period in ms
      const hz = pick([440, 262, 330, 50, 120, 880]), per = rd(1000 / hz, 2);
      return nu(p('A tone has a frequency of ' + hz + ' Hz. Calculate the period in ms (milliseconds). <small>(Round your answer to 2 decimal places.)</small>'), per, 'period = 1 / frequency gives seconds. 1 s = 1000 ms.', 'period = 1 / ' + hz + ' ≈ ' + rd(1 / hz, 5) + ' s<br>= ' + rd(1 / hz, 5) + ' · 1000 ≈ ' + per + ' ms', { tol: .006 });
    }
    return nu(p('A tuning fork vibrates with a period of ' + ms + ' ms (milliseconds). Calculate the frequency in Hz (vibrations per second).'), f, '1 s = 1000 ms. Frequency = 1 / period (period in seconds).', 'period = ' + ms + ' ms = ' + rd(ms / 1000) + ' s<br>frequency = 1 / ' + rd(ms / 1000) + ' = ' + f + ' Hz', { tol: .01 });
  },
  function heartbeat(l) {
    const T = pick([0.75, 0.8, 0.9, 1.2, 0.6]), bpm = rd(60 / T, 0);
    if (l >= 2) {   // spicy: from beats per minute back to the period
      const b2 = pick([55, 64, 72, 84, 96, 110]), T2 = rd(60 / b2, 2);
      return nu(p('A heart beats ' + b2 + ' times per minute. What is the period of the heartbeat in seconds? Round to 2 decimals.'), T2, 'One minute is 60 seconds, shared by ' + b2 + ' beats.', '60 : ' + b2 + ' ≈ ' + T2 + ' s', { tol: .006 });
    }
    return nu(p('The period of a heartbeat is ' + T + ' s. How many heartbeats is that per minute? Round to a whole number.'), bpm, 'One minute is 60 seconds. How many periods fit in 60 s?', '60 : ' + T + ' ≈ ' + bpm + ' beats per minute', { tol: .51 });
  }
];
XG['3.5'] = [
  function wheelHeight(l) {
    const period = pick([4, 8, 10]), eq = pick([31.5, 40, 25]), amp = pick([28.5, 20, 15]), t = ri(20, 300), start = pick(['top', 'equilibrium']);
    const r = ((t % period) + period) % period, q = r / period;
    if (![0, 0.25, 0.5, 0.75].includes(q)) return XG['3.5'][0](l);
    const heights = start === 'top' ? [eq + amp, eq, eq - amp, eq] : [eq, eq + amp, eq, eq - amp], h = heights[q * 4];
    return nu(p('A valve on a wheel moves up and down. Period ' + period + ' s, equilibrium ' + eq + ' cm, amplitude ' + amp + ' cm. At ' + X('t') + ' = 0 the valve is at ' + (start === 'top' ? 'its highest point' : 'the equilibrium, going up') + '. How high is the valve at ' + X('t') + ' = ' + t + '?'), h, 'Subtract whole periods. A quarter period later it is at the next "special" point.', p(neg(t) + ' = ' + Math.floor(t / period) + ' · ' + period + ' + ' + r) + p('So the height is the same as at ' + X('t') + ' = ' + r + ' (' + q * 4 + ' quarter period' + (q * 4 === 1 ? '' : 's') + '): ' + h + ' cm.'), { noStep: true });
  }
];
XG['3.5'].push(function nthLowest(l) {
  const T = pick([8, 10, 12, 15, 20, 24, 30]), n = ri(2, 6), start = pick(['highest', 'equilibrium']), first = start === 'highest' ? T / 2 : T * 3 / 4, t = rd(first + (n - 1) * T, 2), nth = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth'][n];
  return nu(p('A cabin of a Ferris wheel goes round once every ' + T + ' minutes. At ' + X('t') + ' = 0 the cabin is at the ' + (start === 'highest' ? 'highest point' : 'equilibrium (the height of the axle), going up') + '. At which time ' + X('t') + ' (in minutes) is the cabin at the <b>lowest</b> point for the <b>' + nth + '</b> time?'), t, 'Find the first time it is at the lowest point. After that, it is there again every ' + T + ' minutes.', p('first time at the lowest point: ' + (start === 'highest' ? '½' : '¾') + ' · ' + T + ' = ' + rd(first, 2)) + p('the ' + nth + ' time: ' + rd(first, 2) + ' + ' + (n - 1) + ' · ' + T + ' = ' + t), { tol: .01, needStep: true });
});

/* ======================= 3VT extras (function notation, power / rational functions, even and odd) ======================= */
const VT = P.cls === '3VT';
const F = (f, x) => X(f) + '(' + x + ')';
const aTxt = a => a === 1 ? '' : a === -1 ? '−' : neg(a);
const sq = (h, q) => '(' + lin(1, -h) + ')²' + (q ? (q < 0 ? ' − ' : ' + ') + neg(Math.abs(q)) : '');
if (VT) {
  G['3.1'].unshift(
    function fValue(l) {
      if (l >= 2) {   // spicy: b is missing, find it first
        const m = pick([-4, -3, -2, -0.5, 0.5, 2, 3, 5]), b = nz(-12, 12), x1 = 2 * nz(-4, 4), x2 = 2 * nz(-5, 5), y1 = m * x1 + b, y2 = m * x2 + b; if (x1 === x2) return fValue(l);
        return nu(p('Given ' + F('f', X()) + ' = ' + lin(m, 0) + ' + ' + X('b') + ' and ' + F('f', neg(x1)) + ' = ' + neg(y1) + '. Calculate ' + F('f', neg(x2)) + '.'), y2, 'Use ' + F('f', neg(x1)) + ' = ' + neg(y1) + ' to find ' + X('b') + '. Then calculate ' + F('f', neg(x2)) + '.', p(neg(m) + ' · ' + par(x1) + ' + ' + X('b') + ' = ' + neg(y1)) + p(neg(m * x1) + ' + ' + X('b') + ' = ' + neg(y1) + ', so ' + X('b') + ' = ' + neg(b)) + p(F('f', neg(x2)) + ' = ' + neg(m) + ' · ' + par(x2) + (b < 0 ? ' − ' : ' + ') + Math.abs(b) + ' = ' + neg(y2)), { needStep: true, subs: SB(neg(m) + ' · ' + par(x1) + ' + b = ' + neg(y1), neg(m) + ' · ' + par(x2) + (b < 0 ? ' − ' : ' + ') + Math.abs(b)) });
      }
      const m = l === 0 ? nz(-6, 6) : pick([-4, -3, -0.5, 0.5, 2, 5, 1.5, -2.5]), b = nz(-12, 12), x = l === 0 ? ri(-5, 8) : nz(-10, 10), y = rd(m * x + b);
      return nu(p('Given ' + F('f', X()) + ' = ' + lin(m, b) + '. Calculate ' + F('f', neg(x)) + '.'), y, 'Replace ' + X() + ' by ' + par(x) + '.', F('f', neg(x)) + ' = ' + neg(m) + ' · ' + par(x) + (b < 0 ? ' − ' : ' + ') + Math.abs(b) + ' = ' + neg(rd(m * x)) + (b < 0 ? ' − ' : ' + ') + Math.abs(b) + ' = ' + neg(y), { needStep: true });
    },
    function fSolve(l) {
      if (l >= 2) {   // spicy: two functions
        let m, b, n, c, x; do { m = nz(-6, 6); n = nz(-6, 6); b = nz(-12, 12); x = nz(-9, 9); c = (m - n) * x + b; } while (Math.abs(m - n) < 2 || c === 0 || Math.abs(c) > 40);
        return nu(p('Given ' + F('f', X()) + ' = ' + lin(m, b) + ' and ' + F('g', X()) + ' = ' + lin(n, c) + '. For which ' + X() + ' is ' + F('f', X()) + ' = ' + F('g', X()) + '?'), x, 'Write the equation ' + lin(m, b) + ' = ' + lin(n, c) + ' and solve it with the balance method.', p(lin(m, b) + ' = ' + lin(n, c)) + p(lin(m - n, b) + ' = ' + neg(c)) + p(lin(m - n, 0) + ' = ' + neg(c - b)) + p(X() + ' = ' + neg(c - b) + ' : ' + par(m - n)) + p(X() + ' = ' + neg(x)), { noStep: true, eqStep: 'x', subs: [] });
      }
      let m, b, c, x; do { m = nz(-6, 6); b = nz(-12, 12); x = l === 2 ? nz(-16, 16) / 4 : nz(-9, 9); c = rd(m * x + b); } while (m === 1 || !Number.isInteger(c));
      return nu(p('Given ' + F('f', X()) + ' = ' + lin(m, b) + '. Solve ' + F('f', X()) + ' = ' + neg(c) + '.'), x, 'Write the equation ' + lin(m, b) + ' = ' + neg(c) + ' and solve it.', p(lin(m, b) + ' = ' + neg(c)) + p(lin(m, 0) + ' = ' + neg(rd(c - b))) + p(X() + ' = ' + neg(rd(c - b)) + ' : ' + par(m) + ' = ' + neg(x)), { noStep: true, eqStep: 'x' });
    }
  );
  G['3.2'].push(
    function vertexFormFind(l) {
      if (l >= 2) {   // spicy: then calculate another value
        const a = pick([-3, -2, -1, -0.5, 0.5, 2, 3]), h = nz(-6, 6), q = nz(-9, 9), d = pick([2, -2, 4, -4]), x0 = h + d, y0 = rd(a * d * d + q), e = pick([-6, -5, -3, 3, 5, 6]), x1 = h + e, y1 = rd(a * e * e + q), Q = (q < 0 ? ' − ' : ' + ') + Math.abs(q);
        return nu(p('A parabola has vertex ' + P2(h, q) + ' and passes through ' + P2(x0, y0) + '. The formula is ' + F('f', X()) + ' = ' + X('a') + sq(h, q) + '. Calculate ' + F('f', neg(x1)) + '.'), y1, 'First substitute the point ' + P2(x0, y0) + ' to find ' + X('a') + '. Then calculate ' + F('f', neg(x1)) + '.', p(X('a') + '(' + neg(x0) + ' − ' + par(h) + ')²' + Q + ' = ' + neg(y0)) + p(d * d + X('a') + ' = ' + neg(rd(y0 - q)) + ', so ' + X('a') + ' = ' + neg(a)) + p(F('f', neg(x1)) + ' = ' + neg(a) + ' · (' + neg(x1) + ' − ' + par(h) + ')²' + Q + ' = ' + neg(y1)), { needStep: true, subs: SB('a*(' + neg(x0) + ' − ' + par(h) + ')²' + Q + ' = ' + neg(y0), neg(a) + ' · (' + neg(x1) + ' − ' + par(h) + ')²' + Q) });
      }
      const a = l === 0 ? pick([1, -1, 2, -2]) : pick([-3, -2, -0.5, 0.5, 2, 3, 0.25]), h = nz(-6, 6), q = ri(-9, 9), d = pick([2, -2, 3, -3, 4]), x0 = h + d, y0 = rd(a * d * d + q);
      return nu(p('A parabola has vertex ' + P2(h, q) + ' and passes through ' + P2(x0, y0) + '. The formula is ' + F('f', X()) + ' = ' + X('a') + sq(h, q) + '. Calculate ' + X('a') + '.'), a, 'Use the vertex form ' + F('f', X()) + ' = ' + X('a') + '(' + X() + ' − ' + X('p') + ')² + ' + X('q') + '. Then substitute the point.', p(F('f', neg(x0)) + ' = ' + neg(y0)) + p(X('a') + '(' + neg(x0) + ' − ' + par(h) + ')²' + (q ? (q < 0 ? ' − ' : ' + ') + Math.abs(q) : '') + ' = ' + neg(y0)) + p(neg(d * d) + X('a') + (q ? (q < 0 ? ' − ' : ' + ') + Math.abs(q) : '') + ' = ' + neg(y0)) + p(neg(d * d) + X('a') + ' = ' + neg(rd(y0 - q))) + p(X('a') + ' = ' + neg(rd(y0 - q)) + ' : ' + d * d + ' = ' + neg(a)), { noStep: true });
    },
    function factoredFind(l) {
      if (l >= 2) {   // spicy: then calculate the maximum or minimum
        let r1, r2, x0, a; do { r1 = ri(-8, 6); r2 = r1 + 2 * ri(1, 4); x0 = ri(-9, 9); a = pick([-3, -2, -1, -0.5, 0.5, 1, 2, 3]); } while (x0 === r1 || x0 === r2 || 2 * x0 === r1 + r2 || r1 === 0 || r2 === 0);
        const k = (x0 - r1) * (x0 - r2), y0 = rd(a * k), fac = r => '(' + lin(1, -r) + ')', xv = (r1 + r2) / 2, yv = rd(a * (xv - r1) * (xv - r2)), kd = a > 0 ? 'minimum' : 'maximum';
        return nu(p('A parabola intersects the ' + X() + '-axis at ' + P2(r1, 0) + ' and ' + P2(r2, 0) + ' and passes through ' + P2(x0, y0) + '. The formula is ' + F('f', X()) + ' = ' + X('a') + fac(r1) + fac(r2) + '. Calculate the <b>' + kd + '</b> value of ' + X('f') + '.'), yv, 'First substitute ' + P2(x0, y0) + ' to find ' + X('a') + '. The vertex is in the middle between the two zeros.', p(X('a') + '(' + neg(x0) + ' − ' + par(r1) + ')(' + neg(x0) + ' − ' + par(r2) + ') = ' + neg(y0)) + p(neg(k) + X('a') + ' = ' + neg(y0) + ', so ' + X('a') + ' = ' + neg(a)) + p(X() + '<sub>vertex</sub> = (' + neg(r1) + ' + ' + par(r2) + ') / 2 = ' + neg(xv)) + p(F('f', neg(xv)) + ' = ' + neg(a) + ' · (' + neg(xv) + ' − ' + par(r1) + ') · (' + neg(xv) + ' − ' + par(r2) + ') = ' + neg(yv)), { needStep: true, subs: SB('a*(' + neg(x0) + ' − ' + par(r1) + ')*(' + neg(x0) + ' − ' + par(r2) + ') = ' + neg(y0), neg(a) + ' · (' + neg(xv) + ' − ' + par(r1) + ') · (' + neg(xv) + ' − ' + par(r2) + ')') });
      }
      let r1, r2, x0, a; do { r1 = ri(-8, 6); r2 = r1 + ri(2, 9); x0 = ri(-9, 9); a = l === 0 ? pick([1, -1, 2, -2]) : pick([-3, -2, -0.5, 0.5, 2, 3, 0.1]); } while (x0 === r1 || x0 === r2);
      const k = (x0 - r1) * (x0 - r2), y0 = rd(a * k), fac = r => '(' + lin(1, -r) + ')';
      return nu(p('A parabola intersects the ' + X() + '-axis at ' + P2(r1, 0) + ' and ' + P2(r2, 0) + ' and passes through ' + P2(x0, y0) + '. The formula is ' + F('f', X()) + ' = ' + X('a') + fac(r1) + fac(r2) + '. Calculate ' + X('a') + '.'), a, 'Substitute the point ' + P2(x0, y0) + ' in the factored form.', p(X('a') + '(' + neg(x0) + ' − ' + par(r1) + ')(' + neg(x0) + ' − ' + par(r2) + ') = ' + neg(y0)) + p(X('a') + ' · ' + par(x0 - r1) + ' · ' + par(x0 - r2) + ' = ' + neg(y0)) + p(neg(k) + X('a') + ' = ' + neg(y0)) + p(X('a') + ' = ' + neg(y0) + ' : ' + par(k) + ' = ' + neg(a)), { noStep: true });
    },
    function vertexFormZeros(l) {
      const a = l === 0 ? pick([1, -1]) : pick([1, -1, 2, -2, 3, 0.5, -4]), h = ri(-6, 6), r = ri(1, 6), q = rd(-a * r * r);
      return mu(p('Calculate where the graph of ' + F('f', X()) + ' = ' + aTxt(a) + sq(h, q) + ' intersects the ' + X() + '-axis. Give both ' + X() + '-coordinates.'), ['smallest x =', 'largest x ='], [h - r, h + r], 'Solve ' + F('f', X()) + ' = 0. Get the square on its own first.', p(aTxt(a) + sq(h, q) + ' = 0') + (a === 1 ? '' : p(aTxt(a) + sq(h, 0) + ' = ' + neg(-q))) + p(sq(h, 0) + ' = ' + r * r) + p(lin(1, -h) + ' = −' + r + ' or ' + lin(1, -h) + ' = ' + r) + p(X() + ' = ' + neg(h - r) + ' or ' + X() + ' = ' + neg(h + r)), { ansText: X() + ' = ' + neg(h - r) + ' and ' + X() + ' = ' + neg(h + r) });
    }
  );
  G['3.3'].push(
    function powerValue(l) {
      if (l >= 2) {   // spicy: find a first
        const a = pick([-4, -3, -2, -0.5, 0.5, 3, 4, 5]), n = pick([3, 4, 5]), x1 = pick([-2, 2, -1]), x2 = pick([-3, 3, -4, 4].filter(x => n < 5 || Math.abs(x) < 4)), y1 = rd(a * x1 ** n), y2 = rd(a * x2 ** n), E = '<sup>' + n + '</sup>';
        return nu(p('Given the power function ' + F('f', X()) + ' = ' + X('a') + X() + E + ' and ' + F('f', neg(x1)) + ' = ' + neg(y1) + '. Calculate ' + F('f', neg(x2)) + '.'), y2, 'Use ' + F('f', neg(x1)) + ' = ' + neg(y1) + ' to find ' + X('a') + '. Then calculate ' + F('f', neg(x2)) + '.', p(X('a') + ' · ' + par(x1) + E + ' = ' + neg(y1)) + p(neg(x1 ** n) + X('a') + ' = ' + neg(y1) + ', so ' + X('a') + ' = ' + neg(a)) + p(F('f', neg(x2)) + ' = ' + neg(a) + ' · ' + par(x2) + E + ' = ' + neg(a) + ' · ' + par(x2 ** n) + ' = ' + neg(y2)), { needStep: true, subs: SB('a · ' + par(x1) + E + ' = ' + neg(y1), neg(a) + ' · ' + par(x2) + E) });
      }
      const a = l === 0 ? pick([1, 2, -1]) : pick([2, 3, -2, 0.5, -0.25, 4]), n = l === 0 ? pick([3, 4]) : pick([3, 4, 5, 6]), x = n > 4 ? pick([-2, -1, 2]) : nz(-3, 3), y = rd(a * Math.pow(x, n));
      return nu(p('Given the power function ' + F('f', X()) + ' = ' + aTxt(a) + X() + '<sup>' + n + '</sup>. Calculate ' + F('f', neg(x)) + '.'), y, 'Calculate the power first, then multiply by ' + neg(a) + '.', F('f', neg(x)) + ' = ' + (a === 1 ? '' : a === -1 ? '−' : neg(a) + ' · ') + par(x) + '<sup>' + n + '</sup> = ' + (a === 1 ? '' : a === -1 ? '−' : neg(a) + ' · ') + par(Math.pow(x, n)) + ' = ' + neg(y), { needStep: a !== 1 });
    },
    function asymptotes(l) {
      const a = nz(-12, 12), h = ri(-7, 7), q = ri(-6, 6), k = l >= 2 ? pick([2, 3]) : 1, den = h === 0 ? lin(k, 0) : lin(k, -k * h);   // spicy: a number in front of x
      return mu(p('Give the equations of the asymptotes of the graph of ' + F('f', X()) + ' = ' + neg(a) + ' / (' + den + ')' + (q ? (q < 0 ? ' − ' : ' + ') + Math.abs(q) : '') + '.'), ['vertical: x =', 'horizontal: y ='], [h, q], 'Vertical asymptote: where the denominator is 0. Horizontal asymptote: the fraction gets close to 0, so ' + X('y') + ' gets close to the number that is added.', p('Denominator ' + den + ' = 0 gives ' + X() + ' = ' + neg(h) + ': vertical asymptote ' + X() + ' = ' + neg(h) + '.') + p('The fraction is never 0, so ' + F('f', X()) + ' never reaches ' + neg(q) + ': horizontal asymptote ' + X('y') + ' = ' + neg(q) + '.'), { ansText: X() + ' = ' + neg(h) + ' and ' + X('y') + ' = ' + neg(q) });
    },
    function rootEndpoint(l) {
      const c = l === 0 ? 1 : pick([2, 3, -1, -2, 4]), e = ri(-6, 6), d = rd(-c * e), k = pick([1, 2, 3, -1, -2, 0.5]), q = ri(-8, 8);
      const inside = poly([[c, X()], [d, '']]), f = (q ? neg(q) + (k < 0 ? ' − ' : ' + ') : (k < 0 ? '−' : '')) + (Math.abs(k) === 1 ? '' : neg(Math.abs(k))) + '√(' + inside + ')';
      return pt(p('What are the coordinates of the endpoint of the graph of ' + F('f', X()) + ' = ' + f + '?'), e, q, 'The graph ends where the number under the root is 0.', p(inside + ' = 0 gives ' + X() + ' = ' + neg(e) + '.') + p(F('f', neg(e)) + ' = ' + neg(q) + ' + ' + neg(k) + ' · √0 = ' + neg(q) + '. The endpoint is ' + P2(e, q) + '.') + p(X() + ' must make ' + inside + ' ≥ 0, so ' + X() + (c > 0 ? ' ≥ ' : ' ≤ ') + neg(e) + '.'));
    }
  );
  G['3.4'].push(
    function transformFunc(l) {
      const a = nz(-9, 9), q = nz(-5, 5), k = pick([2, 3, 4, -1, -2, 0.5]), add = nz(-6, 6), mult = Math.random() < .5, type = pick(['rat', 'root']);
      if (a + (mult && l < 2 ? k : add) === 0 || (l >= 2 && k * a + add === 0)) return transformFunc(l);   // no option such as 0√x
      const fmt = (A, Q) => type === 'rat' ? neg(A) + ' / ' + X() + (Q ? (Q < 0 ? ' − ' : ' + ') + neg(Math.abs(Q)) : '') : (A === 1 ? '' : A === -1 ? '−' : neg(A)) + '√' + X() + (Q ? (Q < 0 ? ' − ' : ' + ') + neg(Math.abs(Q)) : '');
      if (l >= 2) {   // spicy: first multiply, then add
        const R2 = fmt(rd(k * a), rd(k * q + add)), W2 = [fmt(rd(k * a), rd(k * (q + add))), fmt(rd(k * a), rd(q + add)), fmt(rd(k * a + add), rd(k * q))].filter(w => w !== R2);
        return ch(p('Given ' + F('f', X()) + ' = ' + fmt(a, q) + ' and ' + F('g', X()) + ' = ' + neg(k) + ' · ' + F('f', X()) + (add < 0 ? ' − ' : ' + ') + Math.abs(add) + '. Which formula belongs to ' + X('g') + '?'), F('g', X()) + ' = ' + R2, W2.map(w => F('g', X()) + ' = ' + w), 'First multiply every term of ' + F('f', X()) + ' by ' + neg(k) + '. Then add ' + neg(add) + ' to the number at the end.', F('g', X()) + ' = ' + neg(k) + '(' + fmt(a, q) + ')' + (add < 0 ? ' − ' : ' + ') + Math.abs(add) + ' = ' + fmt(rd(k * a), rd(k * q)) + (add < 0 ? ' − ' : ' + ') + Math.abs(add) + ' = ' + R2);
      }
      const right = mult ? fmt(rd(k * a), rd(k * q)) : fmt(a, q + add), wr = mult ? [fmt(rd(k * a), q), fmt(a, rd(k * q)), fmt(rd(a + k), rd(q + k))] : [fmt(rd(a + add), q), fmt(a, rd(q - add)), fmt(rd(a + add), rd(q + add))];
      const how = mult ? F('g', X()) + ' = ' + neg(k) + ' · ' + F('f', X()) : F('g', X()) + ' = ' + F('f', X()) + (add < 0 ? ' − ' : ' + ') + Math.abs(add);
      return ch(p('Given ' + F('f', X()) + ' = ' + fmt(a, q) + ' and ' + how + '. Which formula belongs to ' + X('g') + '?'), F('g', X()) + ' = ' + right, wr.filter(w => w !== right).map(w => F('g', X()) + ' = ' + w), mult ? 'Multiply every term of ' + F('f', X()) + ' by ' + neg(k) + '.' : 'Only the number at the end changes.', mult ? F('g', X()) + ' = ' + neg(k) + '(' + fmt(a, q) + ') = ' + right : F('g', X()) + ' = ' + fmt(a, q) + (add < 0 ? ' − ' : ' + ') + Math.abs(add) + ' = ' + right);
    }
  );
  G['3.5'].unshift(
    function evenOdd(l) {
      const a = nz(-5, 5), c = nz(-9, 9), T = [
        [() => aTxt(a) + X() + '<sup>' + pick([2, 4, 6]) + '</sup>', 'even', 'only even powers of ' + X() + ', so ' + F('f', '−' + X()) + ' = ' + F('f', X()) + '.'],
        [() => aTxt(a) + X() + '<sup>' + pick([3, 5]) + '</sup>', 'odd', 'only odd powers of ' + X() + ', so ' + F('f', '−' + X()) + ' = −' + F('f', X()) + '.'],
        [() => aTxt(a) + X() + '²' + (c < 0 ? ' − ' : ' + ') + Math.abs(c), 'even', F('f', '−' + X()) + ' = ' + aTxt(a) + '(−' + X() + ')²' + (c < 0 ? ' − ' : ' + ') + Math.abs(c) + ' = ' + F('f', X()) + '.'],
        [() => aTxt(a) + X() + '³' + (c < 0 ? ' − ' : ' + ') + Math.abs(c), 'neither', 'the number ' + neg(c) + ' does not change sign: ' + F('f', '−' + X()) + ' is not ' + F('f', X()) + ' and not −' + F('f', X()) + '.'],
        [() => neg(a) + ' / ' + X(), 'odd', F('f', '−' + X()) + ' = ' + neg(a) + ' / (−' + X() + ') = −' + F('f', X()) + '.'],
        [() => X() + '³ + ' + X() + '⁵', 'odd', F('f', '−' + X()) + ' = −' + X() + '³ − ' + X() + '⁵ = −' + F('f', X()) + '.'],
        [() => X() + '³ + ' + X() + '²', 'neither', 'one odd and one even power: for example ' + F('f', '1') + ' = 2 and ' + F('f', '−1') + ' = 0.'],
        [() => aTxt(a) + X() + '⁴ − ' + X() + '²', 'even', 'only even powers of ' + X() + ', so ' + F('f', '−' + X()) + ' = ' + F('f', X()) + '.']
      ], T2 = [   // spicy: work out brackets or a fraction first
        [() => X() + '(' + X() + '² + ' + Math.abs(c) + ')', 'odd', F('f', '−' + X()) + ' = −' + X() + '((−' + X() + ')² + ' + Math.abs(c) + ') = −' + F('f', X()) + '.'],
        [() => '(' + X() + ' − ' + Math.abs(c) + ')²', 'neither', 'for example ' + F('f', '1') + ' = ' + (1 - Math.abs(c)) ** 2 + ' and ' + F('f', '−1') + ' = ' + (1 + Math.abs(c)) ** 2 + ': not equal and not opposite.'],
        [() => '(' + X() + ' + ' + Math.abs(c) + ')(' + X() + ' − ' + Math.abs(c) + ')', 'even', 'this is ' + X() + '² − ' + c * c + ': only even powers, so ' + F('f', '−' + X()) + ' = ' + F('f', X()) + '.'],
        [() => neg(a) + ' / ' + X() + '²', 'even', F('f', '−' + X()) + ' = ' + neg(a) + ' / (−' + X() + ')² = ' + F('f', X()) + '.'],
        [() => X() + ' / (' + X() + '² + ' + Math.abs(c) + ')', 'odd', F('f', '−' + X()) + ' = −' + X() + ' / (' + X() + '² + ' + Math.abs(c) + ') = −' + F('f', X()) + '.'],
        [() => X() + '² · ' + X() + '³', 'odd', 'this is ' + X() + '⁵: an odd power, so ' + F('f', '−' + X()) + ' = −' + F('f', X()) + '.'],
        [() => '(' + X() + '² + ' + Math.abs(c) + ')' + '³', 'even', F('f', '−' + X()) + ' = ((−' + X() + ')² + ' + Math.abs(c) + ')³ = ' + F('f', X()) + '.']
      ], t = pick(l >= 2 ? T2 : T), right = t[1] === 'even' ? 'even: symmetric in the y-axis' : t[1] === 'odd' ? 'odd: point symmetric in the origin' : 'neither even nor odd';
      return ch(p('Is ' + F('f', X()) + ' = ' + t[0]() + ' even, odd or neither?'), right, ['even: symmetric in the y-axis', 'odd: point symmetric in the origin', 'neither even nor odd'].filter(o => o !== right), 'Calculate ' + F('f', '−' + X()) + '. Even: ' + F('f', '−' + X()) + ' = ' + F('f', X()) + '. Odd: ' + F('f', '−' + X()) + ' = −' + F('f', X()) + '.', right.charAt(0).toUpperCase() + right.slice(1) + ': ' + t[2]);
    }
  );
}

/* ======================= 3HT: no horizontal translations in ch3 (Frank, 25 Nov 2026) ======================= */
/* The H3-TTO book's 3.4 practice (ex 52-62) only translates up/down and multiplies with respect to the x-axis.
   Left/right translations are only in 'Exploring & investigating' (ex 65-66), which 3HT skips. 3VT keeps them. */
if (!VT) {
  const sgn = n => (n < 0 ? ' − ' : ' + ') + neg(Math.abs(n));
  const upDown = q => 'translated ' + U(q) + ' ' + (q > 0 ? 'up' : 'down');
  const niceVertex = l => {   // y = ax² + bx + c with a whole-number vertex
    const a = l === 0 ? pick([1, -1, 2]) : pick([1, -1, 2, -2, 0.5, 3]), xv = l === 0 ? 0 : nz(-4, 4), yv = ri(-6, 6);
    return { a, b: rd(-2 * a * xv), c: rd(a * xv * xv + yv), xv, yv };
  };
  const idx = G['3.4'].findIndex(f => f.name === 'shiftRight');
  G['3.4'].splice(idx, 1);
  const iMul = G['3.4'].findIndex(f => f.name === 'multiplyX');
  G['3.4'].splice(iMul + 1, 0, function multiplyShift(l) {   // ex 59-61: multiply, then translate up/down
    let a, b, c, k, q;
    do { a = pick([0.5, 1, 2, -1, 1.5]); b = l === 0 ? 0 : ri(-4, 4); c = ri(-6, 6); k = l === 0 ? pick([2, 3, 4, -1]) : pick([2, 3, 4, 5, -1, -2, -4, 0.5, -0.5]); q = nz(-9, 9); } while (rd(k * c + q) === 0 && l >= 2);
    const swap = l >= 2;   // spicy: translate first, then multiply (order matters)
    if (swap) {
      const r = [a * k, b * k, (c + q) * k].map(v => rd(v));
      return ex(p('The graph of ' + Y + ' = ' + quad(a, b, c) + ' is first ' + upDown(q) + ' and then multiplied by ' + neg(k) + ' with respect to the ' + X() + '-axis. Give the new formula without brackets. <small>Type only the right side.</small>'), aq(r[0], r[1], r[2]), 'poly', 'Do the steps in the given order: first ' + (q > 0 ? 'add' : 'subtract') + ' ' + Math.abs(q) + ', then multiply the whole formula by ' + neg(k) + '.', p(Y + ' = ' + quad(a, b, c) + sgn(q) + ' = ' + quad(a, b, c + q)) + p(Y + ' = ' + neg(k) + '(' + quad(a, b, c + q) + ') = ' + quad(r[0], r[1], r[2])), { keys: ['^', '(', ')'], ansText: Y + ' = ' + quad(r[0], r[1], r[2]) });
    }
    const r = [a * k, b * k, c * k + q].map(v => rd(v)), m = [a * k, b * k, c * k].map(v => rd(v));
    return ex(p('The graph of ' + Y + ' = ' + quad(a, b, c) + ' is first multiplied by ' + neg(k) + ' with respect to the ' + X() + '-axis and then ' + upDown(q) + '. Give the new formula without brackets. <small>Type only the right side.</small>'), aq(r[0], r[1], r[2]), 'poly', 'First multiply the whole formula by ' + neg(k) + ', then ' + (q > 0 ? 'add' : 'subtract') + ' ' + Math.abs(q) + '.', p(Y + ' = ' + neg(k) + '(' + quad(a, b, c) + ') = ' + quad(m[0], m[1], m[2])) + p(Y + ' = ' + quad(m[0], m[1], m[2]) + sgn(q) + ' = ' + quad(r[0], r[1], r[2])), { keys: ['^', '(', ')'], ansText: Y + ' = ' + quad(r[0], r[1], r[2]) });
  });
  const iV = G['3.4'].findIndex(f => f.name === 'vertexAfter');
  G['3.4'][iV] = function vertexAfter(l) {   // vertex after translating up/down (and multiplying)
    const P_ = niceVertex(l), q = nz(-8, 8), f0 = quad(P_.a, P_.b, P_.c), vx = 'x<sub>vertex</sub>';
    const find = P_.xv === 0 && P_.b === 0 ? p('The vertex of ' + Y + ' = ' + f0 + ' is ' + P2(0, P_.yv) + '.') : p('<i>' + vx + '</i> = −' + X('b') + ' / 2' + X('a') + ' = ' + neg(-P_.b) + ' / ' + par(2 * P_.a) + ' = ' + neg(P_.xv)) + p(Y + ' = ' + neg(P_.yv) + ', so the vertex is ' + P2(P_.xv, P_.yv) + '.');
    if (l >= 2) {
      const k = pick([2, 3, -1, -2, 0.5]), yk = rd(k * P_.yv + q);
      return pt(p('The graph of ' + Y + ' = ' + f0 + ' is multiplied by ' + neg(k) + ' with respect to the ' + X() + '-axis and then ' + upDown(q) + '. What is the vertex of the new graph?'), P_.xv, yk, 'Find the vertex first. Multiplying with respect to the ' + X() + '-axis multiplies the ' + Y + '-coordinate; translating up or down adds to it. The ' + X() + '-coordinate stays the same.', find + p('Multiplying by ' + neg(k) + ': ' + P2(P_.xv, rd(k * P_.yv)) + '.') + p('Then ' + upDown(q) + ': ' + P2(P_.xv, yk) + '.'));
    }
    return pt(p('The graph of ' + Y + ' = ' + f0 + ' is ' + upDown(q) + '. What is the vertex of the new graph?'), P_.xv, P_.yv + q, l === 0 ? 'The vertex of ' + Y + ' = ' + X('a') + X() + '² + ' + X('c') + ' is (0, ' + X('c') + '). Up or down only changes the ' + Y + '-coordinate.' : 'Find the vertex with ' + vx + ' = −b / 2a first. Up or down only changes the ' + Y + '-coordinate.', find + p('Translating ' + (q > 0 ? 'up' : 'down') + ' ' + Math.abs(q) + ': ' + P2(P_.xv, P_.yv + q) + '.'));
  };
  const iW = G['3.4'].findIndex(f => f.name === 'whichTransform');
  const wt0 = G['3.4'][iW];
  G['3.4'][iW] = function whichTransform(l) {
    if (l < 2) { let o; do { o = wt0(1); } while (o.opts.some(t => /right|left/.test(t))); return o; }
    // spicy: two transformations, the order matters
    let a, b, c, k, q; do { a = pick([1, -1, 2, 0.5]); b = ri(-4, 4); c = nz(-6, 6); k = pick([2, 3, -1, -2, 4]); q = nz(-6, 6); } while (k === 1);
    const to = quad(a * k, b * k, c * k + q);
    const tr = qq => 'translate ' + U(qq) + ' ' + (qq > 0 ? 'up' : 'down'), mu_ = 'multiply by ' + neg(k) + ' with respect to the ' + X() + '-axis';
    const right = 'first ' + mu_ + ', then ' + tr(q);
    const w = ['first ' + tr(q) + ', then ' + mu_, 'first ' + mu_ + ', then ' + tr(-q), 'first multiply by ' + neg(-k) + ' with respect to the ' + X() + '-axis, then ' + tr(q)];
    return ch(p('Which transformations, in this order, change ' + Y + ' = ' + quad(a, b, c) + ' into ' + Y + ' = ' + to + '?'), right, w, 'Every number is multiplied by the same factor, except the last one. Try each option.', p(neg(k) + '(' + quad(a, b, c) + ') = ' + quad(a * k, b * k, c * k)) + p(quad(a * k, b * k, c * k) + sgn(q) + ' = ' + to + ': ' + right + '.'));
  };
  const iX = XG['3.4'].findIndex(f => f.name === 'shiftThroughPoint');
  XG['3.4'][iX] = function shiftThroughPoint(l) {   // multiply, then an unknown translation up/down through a point
    const a = pick([1, 2, -1, 0.5]), b = ri(-4, 4), c = ri(-5, 5), k = pick([2, 3, -2, -1, 4]), x0 = nz(-4, 4), q = nz(-12, 12);
    const m = [a * k, b * k, c * k].map(v => rd(v)), ym = rd(m[0] * x0 * x0 + m[1] * x0 + m[2]), y0 = rd(ym + q);
    return nu(p('The graph of ' + Y + ' = ' + quad(a, b, c) + ' is multiplied by ' + neg(k) + ' with respect to the ' + X() + '-axis and then translated a number of units up or down. The new graph passes through the point ' + P2(x0, y0) + '. How many units was it translated <b>up</b>? <small>(Give a negative number if it went down.)</small>'), q, 'Write the new formula with an unknown ' + X('q') + ': ' + Y + ' = ' + quad(m[0], m[1], m[2]) + ' + ' + X('q') + '. Substitute the point.', p(Y + ' = ' + neg(k) + '(' + quad(a, b, c) + ') + ' + X('q') + ' = ' + quad(m[0], m[1], m[2]) + ' + ' + X('q')) + p(neg(y0) + ' = ' + sub(m[0], m[1], m[2], x0) + ' + ' + X('q') + ' = ' + neg(ym) + ' + ' + X('q')) + p(X('q') + ' = ' + neg(y0) + ' − ' + par(ym) + ' = ' + neg(q)));
  };
}

const SECTIONS = VT ? [
  { id: '3.1', title: '3.1 Functions', sub: 'Functions and function values, setting up a linear function' },
  { id: '3.2', title: '3.2 Quadratic functions', sub: 'General form, vertex formula, vertex form, factored form' },
  { id: '3.3', title: '3.3 Different types of functions', sub: 'Power functions, square root functions, rational functions' },
  { id: '3.4', title: '3.4 Translating, stretching and compressing graphs', sub: 'Translating vertically and horizontally, multiplying with respect to the x-axis' },
  { id: '3.5', title: '3.5 Symmetry', sub: 'Even and odd functions, periodic relationships' }
] : [
  { id: '3.1', title: '3.1 Linear relationships', sub: 'Points of intersection with the axes, gradient-intercept form, setting up a formula for a line' },
  { id: '3.2', title: '3.2 Quadratic relationships', sub: 'Vertex formula, vertex form, factored form' },
  { id: '3.3', title: '3.3 Different types of relationships', sub: 'Directly proportional, inversely proportional and square root relationships' },
  { id: '3.4', title: '3.4 Translating, stretching and compressing graphs', sub: 'Translating vertically, multiplying with respect to the x-axis' },
  { id: '3.5', title: '3.5 Periodic relationships', sub: 'Period, equilibrium, amplitude' }
];
const GOALS = [
  ['3.1', 'I can calculate the points of intersection with the axes and set up a formula for a line', ['axisPoints', 'gradientTwoPoints', 'lineTwoPoints', 'parallelThrough', 'lineFromGraph', 'verticalLine'], 'm = Δy / Δx; then substitute a point to find b.'],
  ['3.2', 'I can calculate the coordinates of the vertex and the points of intersection with the axes of a parabola', ['readABC', 'maxOrMin', 'valueAt', 'vertexAbc', 'factoredZeros', 'factoredVertex', 'interceptCount'], 'Vertex formula: x_vertex = −b / 2a'],
  ['3.3', 'I know what directly proportional, inversely proportional and square root relationships are and I can use them', ['isDirect', 'inverseTable', 'inverseFormula', 'whichRelation', 'sqrtStart', 'sqrtValue'], 'Directly proportional: y = a · x. Inversely proportional: x · y = a. Square root: the endpoint is where the number under the root is 0.'],
  ['3.4', 'I can set up a formula for a graph that has been translated vertically or multiplied by a number with respect to the x-axis', VT ? ['shiftUp', 'shiftRight', 'multiplyX', 'vertexAfter', 'whichTransform'] : ['shiftUp', 'multiplyX', 'multiplyShift', 'vertexAfter', 'whichTransform'], VT ? 'To the right by 3: replace x by (x − 3).' : 'Up 3: add 3 to the formula. Multiply by 2: multiply the whole formula by 2.'],
  ['3.5', 'I can determine the period, equilibrium and amplitude of a periodic relationship', ['readPeriodic', 'farValue', 'dayOfWeek', 'frequency', 'heartbeat'], 'Subtract whole periods.']
];
if (VT) {
  const add = { '3.1': ['fValue', 'fSolve'], '3.2': ['vertexFormFind', 'factoredFind', 'vertexFormZeros'], '3.3': ['powerValue', 'asymptotes', 'rootEndpoint'], '3.4': ['transformFunc'], '3.5': ['evenOdd'] };
  GOALS.forEach(g => { g[2] = add[g[0]].concat(g[2]); });
  GOALS[0][1] = 'I know what a function is. I can calculate function values and set up a linear function';
  GOALS[2][1] = 'I know power functions, square root functions and rational functions and their graphs (endpoint, asymptotes)';
  GOALS[3][1] = 'I can set up a function for a graph that has been translated or multiplied by a number with respect to the x-axis';
  GOALS[4][1] = 'I know what even and odd functions are and I can determine the period, equilibrium and amplitude of a periodic relationship';
}
  /* ---------- lessons (generated from the 2026-27 study guides) ---------- */
  const __has = (L, g) => (L[g[0]] || []).some(f => f.name === g[1]);
  const __LESSONS = ({
    "3HT": [
      {"id": "D1", "title": "Lesson · 3.1 A Linear relationships", "sub": "Wed 11 Nov · ex 9, 11, 12, 13", "date": "2026-11-11", "gens": [["3.1", "axisPoints"], ["3.1", "gradientTwoPoints"], ["3.1", "lineTwoPoints"]], "xg": [["3.1", "tankDrain"], ["3.1", "shoeSize"]]},
      {"id": "D2", "title": "Lesson · 3.1 B Linear relationships", "sub": "Thu 12 Nov · ex 14, 15, 16, 17, 18", "date": "2026-11-12", "gens": [["3.1", "lineFromGraph"], ["3.1", "axisPoints"], ["3.1", "parallelThrough"], ["3.1", "lineTwoPoints"]], "xg": [["3.1", "tankDrain"], ["3.1", "shoeSize"]]},
      {"id": "D3", "title": "Lesson · 3.2 A Quadratic relationships", "sub": "Fri 13 Nov · ex 22, 23, 24, 25, 26", "date": "2026-11-13", "gens": [["3.2", "readABC"], ["3.2", "valueAt"], ["3.2", "maxOrMin"], ["3.2", "vertexAbc"]], "xg": [["3.2", "symmetryPartner"], ["3.2", "cannonball"]]},
      {"id": "D4", "title": "Lesson · 3.2 B Quadratic relationships", "sub": "Wed 18 Nov · ex 27, 28, 29", "date": "2026-11-18", "gens": [["3.2", "vertexAbc"], ["3.2", "maxOrMin"], ["3.2", "interceptCount"]], "xg": [["3.2", "symmetryPartner"], ["3.2", "cannonball"]]},
      {"id": "D5", "title": "Lesson · 3.2 C Quadratic relationships", "sub": "Thu 19 Nov · ex 30, 31, 32", "date": "2026-11-19", "gens": [["3.2", "factoredZeros"], ["3.2", "factoredVertex"]], "xg": [["3.2", "symmetryPartner"], ["3.2", "cannonball"]]},
      {"id": "D6", "title": "Lesson · 3.3 A Different types of relationships", "sub": "Fri 20 Nov · ex 37, 38, 39, 40, 41, 42", "date": "2026-11-20", "gens": [["3.3", "isDirect"], ["3.3", "inverseTable"], ["3.3", "inverseFormula"]], "xg": [["3.3", "tsunami"], ["3.3", "skateTour"]]},
      {"id": "D7", "title": "Lesson · 3.3 B Different types of relationships", "sub": "Wed 25 Nov · ex 43, 44, 45, 46, 47", "date": "2026-11-25", "gens": [["3.3", "sqrtStart"], ["3.3", "sqrtValue"], ["3.3", "whichRelation"]], "xg": [["3.3", "tsunami"], ["3.3", "skateTour"]]},
      {"id": "D8", "title": "Lesson · 3.4 A Translating graphs", "sub": "Thu 26 Nov · ex 52, 53, 54, 55", "date": "2026-11-26", "gens": [["3.4", "shiftUp"], ["3.4", "vertexAfter"]], "xg": [["3.4", "bridgeArch"], ["3.4", "shiftThroughPoint"]]},
      {"id": "D9", "title": "Lesson · 3.4 B Stretching and compressing graphs", "sub": "Fri 27 Nov · ex 56, 57, 58", "date": "2026-11-27", "gens": [["3.4", "multiplyX"], ["3.4", "whichTransform"]], "xg": [["3.4", "bridgeArch"], ["3.4", "shiftThroughPoint"]]},
      {"id": "D10", "title": "Lesson · 3.4 C Translating, stretching and compressing graphs", "sub": "Wed 2 Dec · ex 59, 60, 61", "date": "2026-12-02", "gens": [["3.4", "multiplyShift"], ["3.4", "vertexAfter"]], "xg": [["3.4", "bridgeArch"], ["3.4", "shiftThroughPoint"]]},
      {"id": "D11", "title": "Lesson · 3.5 A Periodic relationships", "sub": "Thu 3 Dec · ex 67, 68, 69, 70", "date": "2026-12-03", "gens": [["3.5", "readPeriodic"], ["3.5", "dayOfWeek"], ["3.5", "farValue"]], "xg": [["3.5", "wheelHeight"], ["3.5", "nthLowest"]]},
      {"id": "D12", "title": "Lesson · 3.5 B Periodic relationships", "sub": "Fri 4 Dec · ex 71, 72, 73, 74", "date": "2026-12-04", "gens": [["3.5", "readPeriodic"], ["3.5", "farValue"]], "xg": [["3.5", "wheelHeight"], ["3.5", "nthLowest"]]},
      {"id": "D13", "title": "Lesson · 3.5 C Periodic relationships", "sub": "Wed 9 Dec · ex 75, 76, 77", "date": "2026-12-09", "gens": [["3.5", "readPeriodic"], ["3.5", "farValue"], ["3.5", "dayOfWeek"]], "xg": [["3.5", "wheelHeight"], ["3.5", "nthLowest"]]},
      {"id": "D14", "title": "Test prep · chapter 3", "sub": "Thu 10 Dec", "date": "2026-12-10", "gens": [["3.1", "axisPoints"], ["3.1", "gradientTwoPoints"], ["3.1", "lineTwoPoints"], ["3.1", "parallelThrough"], ["3.1", "lineFromGraph"], ["3.1", "verticalLine"], ["3.2", "readABC"], ["3.2", "maxOrMin"], ["3.2", "valueAt"], ["3.2", "vertexAbc"], ["3.2", "factoredZeros"], ["3.2", "factoredVertex"], ["3.2", "interceptCount"], ["3.3", "isDirect"], ["3.3", "inverseTable"], ["3.3", "inverseFormula"], ["3.3", "whichRelation"], ["3.3", "sqrtStart"], ["3.3", "sqrtValue"], ["3.4", "shiftUp"], ["3.4", "multiplyX"], ["3.4", "multiplyShift"], ["3.4", "vertexAfter"], ["3.5", "readPeriodic"], ["3.5", "farValue"], ["3.5", "dayOfWeek"]], "xg": [["3.1", "tankDrain"], ["3.1", "shoeSize"], ["3.2", "symmetryPartner"], ["3.2", "cannonball"], ["3.3", "tsunami"], ["3.3", "skateTour"], ["3.4", "bridgeArch"], ["3.4", "shiftThroughPoint"], ["3.5", "wheelHeight"], ["3.5", "nthLowest"]], "rev": true}
    ],
    "3VT": [
      {"id": "D1", "title": "Lesson · 3.1 A Functions", "sub": "Thu 26 Nov · ex 7, 8, 9, 10, 11, 12", "date": "2026-11-26", "gens": [["3.1", "fValue"], ["3.1", "fSolve"], ["3.1", "axisPoints"]], "xg": [["3.1", "tankDrain"], ["3.1", "shoeSize"]]},
      {"id": "D2", "title": "Lesson · 3.1 B Functions", "sub": "Fri 27 Nov · ex 13, 15, 16, 17, 18", "date": "2026-11-27", "gens": [["3.1", "gradientTwoPoints"], ["3.1", "lineTwoPoints"], ["3.1", "lineFromGraph"], ["3.1", "parallelThrough"]], "xg": [["3.1", "tankDrain"], ["3.1", "shoeSize"]]},
      {"id": "D3", "title": "Lesson · 3.2 A Quadratic functions", "sub": "Thu 3 Dec · ex 23, 24, 25, 26, 27", "date": "2026-12-03", "gens": [["3.2", "readABC"], ["3.2", "maxOrMin"], ["3.2", "valueAt"], ["3.2", "vertexAbc"], ["3.2", "factoredZeros"]], "xg": [["3.2", "symmetryPartner"], ["3.2", "cannonball"]]},
      {"id": "D4", "title": "Lesson · 3.2 B Quadratic functions", "sub": "Fri 4 Dec · ex 28, 29, 30, 31, 32, 33", "date": "2026-12-04", "gens": [["3.2", "vertexFormFind"], ["3.2", "factoredFind"], ["3.2", "factoredVertex"], ["3.2", "vertexFormZeros"]], "xg": [["3.2", "symmetryPartner"], ["3.2", "cannonball"]]},
      {"id": "D5", "title": "Lesson · 3.3 A Different types of functions", "sub": "Tue 8 Dec · ex 39, 40, 41, 42, 43, 44", "date": "2026-12-08", "gens": [["3.3", "powerValue"], ["3.3", "sqrtStart"], ["3.3", "rootEndpoint"]], "xg": [["3.3", "tsunami"], ["3.3", "skateTour"]]},
      {"id": "D6", "title": "Lesson · 3.3 B Different types of functions", "sub": "Thu 10 Dec · ex 45, 46, 47", "date": "2026-12-10", "gens": [["3.3", "rootEndpoint"], ["3.3", "sqrtValue"], ["3.3", "whichRelation"]], "xg": [["3.3", "tsunami"], ["3.3", "skateTour"]]},
      {"id": "D7", "title": "Lesson · 3.3 C Different types of functions", "sub": "Fri 11 Dec · ex 48, 49, 50, 51", "date": "2026-12-11", "gens": [["3.3", "asymptotes"], ["3.3", "inverseTable"], ["3.3", "inverseFormula"]], "xg": [["3.3", "tsunami"], ["3.3", "skateTour"]]},
      {"id": "D8", "title": "Lesson · 3.4 A Translating, stretching and compressing graphs", "sub": "Tue 15 Dec · ex 57, 58, 59, 60, 61, 62, 63", "date": "2026-12-15", "gens": [["3.4", "shiftUp"], ["3.4", "multiplyX"], ["3.4", "vertexAfter"]], "xg": [["3.4", "bridgeArch"], ["3.4", "shiftThroughPoint"]]},
      {"id": "D9", "title": "Lesson · 3.4 B Translating, stretching and compressing graphs", "sub": "Thu 17 Dec · ex 64, 65, 66, 67", "date": "2026-12-17", "gens": [["3.4", "transformFunc"], ["3.4", "shiftRight"]], "xg": [["3.4", "bridgeArch"], ["3.4", "shiftThroughPoint"]]},
      {"id": "D10", "title": "Lesson · 3.5 A Symmetry", "sub": "Thu 7 Jan · ex 73, 74, 75, 76, 77 + review 3.1 ex 16", "date": "2027-01-07", "gens": [["3.5", "evenOdd"], ["3.1", "lineTwoPoints"]], "xg": [["3.5", "wheelHeight"], ["3.5", "nthLowest"]]},
      {"id": "D11", "title": "Lesson · 3.5 B Symmetry", "sub": "Fri 8 Jan · ex 78, 79, 80, 81, 82 + review 3.2 ex 25", "date": "2027-01-08", "gens": [["3.5", "readPeriodic"], ["3.5", "farValue"], ["3.5", "dayOfWeek"], ["3.2", "maxOrMin"]], "xg": [["3.5", "wheelHeight"], ["3.5", "nthLowest"]]},
      {"id": "D12", "title": "Test prep · chapter 3", "sub": "Tue 12 Jan", "date": "2027-01-12", "gens": [["3.1", "fValue"], ["3.1", "fSolve"], ["3.1", "axisPoints"], ["3.1", "gradientTwoPoints"], ["3.1", "lineTwoPoints"], ["3.1", "parallelThrough"], ["3.1", "lineFromGraph"], ["3.1", "verticalLine"], ["3.2", "readABC"], ["3.2", "maxOrMin"], ["3.2", "valueAt"], ["3.2", "vertexAbc"], ["3.2", "factoredZeros"], ["3.2", "factoredVertex"], ["3.2", "interceptCount"], ["3.2", "vertexFormFind"], ["3.2", "factoredFind"], ["3.2", "vertexFormZeros"], ["3.3", "inverseTable"], ["3.3", "inverseFormula"], ["3.3", "whichRelation"], ["3.3", "sqrtStart"], ["3.3", "sqrtValue"], ["3.3", "powerValue"], ["3.3", "asymptotes"], ["3.3", "rootEndpoint"], ["3.4", "shiftUp"], ["3.4", "shiftRight"], ["3.4", "multiplyX"], ["3.4", "vertexAfter"], ["3.4", "transformFunc"], ["3.5", "evenOdd"], ["3.5", "readPeriodic"], ["3.5", "farValue"], ["3.5", "dayOfWeek"]], "xg": [["3.1", "tankDrain"], ["3.1", "shoeSize"], ["3.2", "symmetryPartner"], ["3.2", "cannonball"], ["3.3", "tsunami"], ["3.3", "skateTour"], ["3.4", "bridgeArch"], ["3.4", "shiftThroughPoint"], ["3.5", "wheelHeight"], ["3.5", "nthLowest"]], "rev": true}
    ]
  }[P.cls] || []).map(o => Object.assign({}, o, { gens: o.gens.filter(g => __has(G, g)), xg: [...new Set(o.gens.map(g => g[0]))].reduce((a, s) => a.concat((XG[s] || []).map(f => [s, f.name])), []) })).filter(o => o.gens.length);
  /* ---------- end lessons ---------- */
return { key: 'nx-' + P.cls.toLowerCase() + '-ch3-v1', SECTIONS, LESSONS: __LESSONS, G, XG, TEST: { skip: ['verticalLine', 'maxOrMin', 'readABC', 'whichRelation', 'sqrtValue'].concat((/* not in the study guide of this class: free practice only (checked 2026-12-22) */ { '3HT': ['whichTransform', 'frequency', 'heartbeat'], '3VT': ['isDirect', 'whichTransform', 'frequency', 'heartbeat'] })[P.cls] || []) }, defaultMode: __LESSONS.length ? 'lesson' : 'para', GOALS };

})(NX, {"cls": "3VT"});
window.Ch3 = NX.engine(__def); window.Ch3.GOALS = __def.GOALS;

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};