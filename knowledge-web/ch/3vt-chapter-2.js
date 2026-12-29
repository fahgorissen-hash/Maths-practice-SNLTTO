(window.KWC=window.KWC||{})["3vt-chapter-2"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"aaOrSss": "2.1 ex. 14", "angleFromTwo": "2.4 ex. 69", "angleInverse": "2.4 ex. 68, 69", "angleOfElevation": "2.4 ex. 74", "anglePair": "2.1 ex. 12", "angleToSlope": "2.5 ex. 81", "areaFactor": "2.1 ex. 17", "aspectRatio": "2.1 ex. 17", "bothSides": "2.4 ex. 65", "clickSimilarRect": "2.1 ex. 8", "clickSlope": "2.5 ex. 84", "cubeAngle": "2.5 ex. 87", "cuboidDiag": "2.5 ex. 85", "exactRatios": "2.3 ex. 49", "exactTrig": "2.3 ex. 58", "exactTrigValue": "2.3 ex. 58", "hypFromSide": "2.4 ex. 64, 65", "identity": "2.3 ex. 53", "insideRect": "2.1 ex. 20", "isoscelesAngle": "2.5 ex. 80", "isoscelesBase": "2.5 ex. 78", "isoscelesHeight": "2.4 ex. 78", "ladder": "2.4 ex. 72", "matchingOrder": "2.1 ex. 10", "missingAngle": "2.1 ex. 9", "nestedTri": "2.1 ex. 12, 16", "polySide": "2.1 ex. 15", "pyramidAngle": "2.5 ex. 87", "pythSimilar": "2.1 ex. 19", "quadAngle": "2.1 ex. 9", "ratioFromTriangle": "2.3 ex. 44, 47", "ratioTable": "2.1 ex. 16", "rectDiagAngle": "2.4 ex. 69", "rightSimilar": "2.2 ex. 29, 30, 31", "sameAngleSame": "2.3 ex. 51, 52", "scaleFactor": "2.1 ex. 15", "shadow": "2.1 ex. 23", "sideKnownHyp": "2.4 ex. 63, 64", "sideTan": "2.4 ex. 61, 64", "similarFigures": "2.1 ex. 8", "similarSide": "2.1 ex. 15, 16", "sinHyp": "2.3 ex. 50", "slopeLength": "2.5 ex. 82", "slopePct": "2.5 ex. 81", "slopeRun": "2.5 ex. 83", "slopeToAngle": "2.5 ex. 81, 84", "soh": "2.3 ex. 42", "specialTriangle": "2.2 ex. 37", "steeper": "2.5 ex. 84", "tanFromSinCos": "2.3 ex. 53", "tanRatioSide": "2.3 ex. 48", "thirdAngle": "2.4 ex. 71", "triangleAltitude": "2.5 ex. 79", "twoFactors": "2.1 ex. 17", "whichSide": "2.3 ex. 40"};
window.Ch3=NX.engine((/* 3VT Chapter 2: trigonometry (book: V3-TTO ch 2). */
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
const pf = n => { const c = {}; primeFactors(n).forEach(x => c[x] = (c[x] || 0) + 1); return Object.keys(c).map(Number).sort((a, b) => a - b).map(k => c[k] > 1 ? k + '^' + c[k] : String(k)).join('*'); };
const alg = (html, src, form, hint, extraSteps, extra) => { const ans = ALG.canon(src); return ex(html, ans, form, hint, M(src) + ' = ' + M(ans) + '.' + (extraSteps ? ' ' + extraSteps : ''), Object.assign({ negExp: false }, extra || {})); };
const sgn = (c, first) => c < 0 ? '-' : first ? '' : '+';
const coef = (c, v) => (Math.abs(c) === 1 && v ? '' : String(Math.abs(c))) + v;


const D = Math.PI / 180, r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;
const svg = (w, h, body) => '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:' + Math.min(w, 320) + 'px">' + body + '</svg>';
const tx = (x, y, s, c) => '<text x="' + x + '" y="' + y + '" font-size="15" font-weight="700" text-anchor="middle" fill="' + (c || '#123') + '">' + s + '</text>';
/* right triangle: right angle at C (bottom right), A top, B bottom left; angle at B shown. labels: [opp-of-B (AC), adj (BC), hyp (AB)] */
function rt(opp, adj, hyp, ang, vtx) {   // the shape follows the angle or the sides that are given
  const o = parseFloat(opp), a = parseFloat(adj), h = parseFloat(hyp), g = parseFloat(ang), th = Math.max(20, Math.min(70, g > 0 ? g : o && a ? Math.atan(o / a) / D : o && h ? Math.asin(o / h) / D : a && h ? Math.acos(a / h) / D : 27)) * D;
  const w = Math.min(190, 150 / Math.tan(th)), k = w * Math.tan(th), y = k + 25, x = 20 + w, r = n => Math.round(n * 10) / 10;
  let s = '<polygon points="20,' + r(y) + ' ' + r(x) + ',' + r(y) + ' ' + r(x) + ',25" fill="#eaf2fb" stroke="#345" stroke-width="2"/><polyline points="' + r(x - 14) + ',' + r(y) + ' ' + r(x - 14) + ',' + r(y - 14) + ' ' + r(x) + ',' + r(y - 14) + '" fill="none" stroke="#345" stroke-width="1.5"/>';
  s += tx(10, y + 15, 'B') + tx(x + 10, y + 18, 'C') + tx(x + 10, 20, 'A');
  s += tx(x + 18, y - k / 2 + 5, opp, '#a33') + tx(20 + w / 2, y + 20, adj, '#a33') + tx(20 + w / 2 - 17 * Math.sin(th) - 5, y - k / 2 - 12 * Math.cos(th), hyp, '#a33');
  if (ang) s += '<path d="M56,' + r(y) + ' A36,36 0 0 0 ' + r(20 + 36 * Math.cos(th)) + ',' + r(y - 36 * Math.sin(th)) + '" fill="none" stroke="#a33" stroke-width="2"/>' + tx(20 + 56 * Math.cos(th / 2), y - 56 * Math.sin(th / 2) + 5, ang, '#a33');
  return svg(Math.max(260, x + 50), y + 30, s);
}
const sinN = { sin: 'sin', cos: 'cos', tan: 'tan' };
const triple = () => pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41].slice(0, 3)]);
const scaled = () => { const t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]); const k = pick([1, 2, 3]); return t.map(x => x * k); };

/* ===== similarity (2.1-2.2) ===== */
const txt = (x, y, s, c) => '<text x="' + x + '" y="' + y + '" font-size="15" font-weight="700" text-anchor="middle" fill="' + (c || '#123') + '">' + s + '</text>';
const tri = (pts, labels, sides) => {
  let s = '<polygon points="' + pts.map(q => q.join(',')).join(' ') + '" fill="#eaf2fb" stroke="#345" stroke-width="2"/>';
  const cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3, cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3;
  pts.forEach((q, i) => { const dx = q[0] - cx, dy = q[1] - cy, d = Math.hypot(dx, dy) || 1; s += txt(q[0] + dx / d * 13, q[1] + dy / d * 13 + 5, labels[i]); });
  if (sides) for (let i = 0; i < 3; i++) { const a = pts[i], b = pts[(i + 1) % 3], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = mx - cx, dy = my - cy, d = Math.hypot(dx, dy) || 1; if (sides[i] != null) s += txt(mx + dx / d * 16, my + dy / d * 16 + 5, sides[i], '#a33'); }
  return s;
};
const twoTri = (la, sa, lb, sb) => svg(340, 150, '<g>' + tri([[20, 110], [150, 110], [70, 20]], la, sa) + '</g><g transform="translate(180,0)">' + tri([[10, 110], [140, 110], [90, 30]], lb, sb) + '</g>');
const k2 = () => pick([[2, 1], [3, 1], [3, 2], [5, 2], [4, 1], [3, 1.5]]);

/* ---------- 2.1 Similar figures ---------- */
G['2.1'] = [
  function quadAngle(l) {
    const a = ri(60, 110), b = ri(60, 120), c = ri(60, 120); const d = 360 - a - b - c; if (d < 40 || d > 160) return G['2.1'][0](l);
    if (l >= 2) return nu(p('Quadrilateral SPQR ~ KLMN (S ↔ K, P ↔ L, Q ↔ M, R ↔ N). In KLMN, ∠K = ' + a + '°. In SPQR, ∠P = ' + b + '° and ∠R = ' + d + '°. How big is ∠M, in °?'), c, 'Similar figures have equal corresponding angles: write down which angles of KLMN you now know. The angles of a quadrilateral add up to 360°.', '∠L = ∠P = ' + b + '° and ∠N = ∠R = ' + d + '°.<br>∠M = 360 − ' + a + ' − ' + b + ' − ' + d + ' = ' + c + '°.');   // spicy: the angles are spread over both figures
    return nu(p('Quadrilateral KLMN has ∠K = ' + a + '°, ∠L = ' + b + '° and ∠M = ' + c + '°. Quadrilateral SPQR ~ KLMN. How big is ∠R (corresponding to ∠N), in °?'), d, 'The angles of a quadrilateral add up to 360°. Similar figures have equal corresponding angles.', '∠N = 360 − ' + a + ' − ' + b + ' − ' + c + ' = ' + d + '°, so ∠R = ' + d + '°.');
  },
  function polySide(l) {
    const k = PL(l, [2, 3, 4, 1.5, 2.5, 0.5]); const s = [ri(2, 7) * 2, ri(2, 7) * 2, ri(2, 7) * 2, ri(2, 7) * 2]; const t = ri(0, 3);
    const names = ['AB', 'BC', 'CD', 'DA'], names2 = l >= 2 ? ['GH', 'HE', 'EF', 'FG'] : ['EF', 'FG', 'GH', 'HE'];   // spicy: the letters of the second figure start somewhere else
    return nu(p((l >= 2 ? 'ABCD ~ GHEF (A ↔ G, B ↔ H, C ↔ E, D ↔ F).' : 'ABCD ~ EFGH.') + ' AB = ' + s[0] + ', BC = ' + s[1] + ', CD = ' + s[2] + ', DA = ' + s[3] + '. In EFGH the side ' + names2[(t + 1) % 4] + ' = ' + f(s[(t + 1) % 4] * k) + '. Calculate ' + names2[t] + '.'), s[t] * k, 'Scale factor = new side ÷ corresponding old side. Corresponding sides are in the same position (AB ↔ EF, BC ↔ FG, …).', 'Scale factor = ' + f(s[(t + 1) % 4] * k) + ' ÷ ' + s[(t + 1) % 4] + ' = ' + k + '. ' + names2[t] + ' = ' + s[t] + ' × ' + k + ' = ' + f(s[t] * k) + '.');
  },
  function similarFigures(l) {
    const w = ri(2, 6) * 2, h = ri(2, 6) * 2, k = l >= 2 ? pick([1.25, 2.5, 0.75, 1.5]) : pick([2, 3, 1.5]); const yes = Math.random() < .5; const w2 = w * k, h2 = yes ? h * k : h * k + pick([-2, 2, 3]) * (l >= 2 ? 0.5 : 1);
    const sw = l >= 2 && Math.random() < .6;   // spicy: other factors, small differences, and the sides of rectangle 2 may be named the other way round
    return ch(p('Rectangle 1 is ' + w + ' by ' + h + '. Rectangle 2 is ' + (sw ? f(h2) + ' by ' + f(w2) : f(w2) + ' by ' + f(h2)) + '. Are the rectangles similar?'), yes ? 'Yes' : 'No', [yes ? 'No' : 'Yes'], 'All angles are 90°. Check whether both pairs of sides are enlarged by the same factor.', 'Width: ' + f(w2) + ' ÷ ' + w + ' = ' + k + '. Height: ' + f(h2) + ' ÷ ' + h + ' = ' + f(h2 / h) + '. ' + (yes ? 'Same factor: similar.' : 'Different factors: not similar.'), { keys: [] });
  },
  function aspectRatio(l) {
    if (l >= 2) {   // spicy: the perimeter of the print is given
      const r = pick([[4, 3], [3, 2], [5, 4], [16, 9], [16, 10], [7, 5]]), k = ri(3, 12), w = r[0] * k, h = r[1] * k, P = 2 * (w + h), askW = Math.random() < .5;
      return nu(p('A photo has the ratio width : height = ' + r[0] + ' : ' + r[1] + '. The print has the same shape, and its <b>perimeter</b> is <b>' + P + ' cm</b>. Calculate the <b>' + (askW ? 'width' : 'height') + '</b> of the print (in cm).'), askW ? w : h, 'Width and height together are half of the perimeter. In how many equal parts do you divide that?', 'width + height = ' + P + ' ÷ 2 = ' + P / 2 + ' cm. That is ' + r[0] + ' + ' + r[1] + ' = ' + (r[0] + r[1]) + ' parts. One part: ' + P / 2 + ' ÷ ' + (r[0] + r[1]) + ' = ' + k + ' cm. ' + (askW ? 'Width: ' + r[0] : 'Height: ' + r[1]) + ' × ' + k + ' = ' + (askW ? w : h) + ' cm.', { needStep: true });
    }
    const r = PL(l, [[4, 3], [3, 2], [5, 4], [16, 9], [16, 10]]); const m = ri(2, 6) * 100; const wNew = r[0] * ri(2, 9) * 10; return nu(p('A photo has ratio width : height = ' + r[0] + ' : ' + r[1] + '. It is printed with a width of ' + wNew + ' mm and keeps the same shape. How high is the print (in mm, 1 decimal)?'), Math.round(wNew * r[1] / r[0] * 10) / 10, 'The printed photo is similar to the original: height = width × ' + r[1] + '/' + r[0] + '.', wNew + ' × ' + r[1] + ' ÷ ' + r[0] + ' = ' + f(Math.round(wNew * r[1] / r[0] * 10) / 10) + ' mm.', { tol: .06 });
  }
];
XG['2.1'] = [
  function insideRect(l) {
    const w = ri(3, 8), h = ri(2, 6); const k = pick([1.5, 2, 2.5]); return nu(p('A rectangle of ' + w + ' by ' + h + ' has a border so that the outer rectangle is similar to the inner one. The outer rectangle is ' + f(w * k) + ' long. How wide is it?'), h * k, 'Same scale factor for length and width.', 'Scale factor ' + k + '; width = ' + h + ' × ' + k + ' = ' + f(h * k) + '.');
  },
  function twoFactors(l) {
    const k = pick([2, 3]); const s = ri(3, 9); return nu(p('Figure B is figure A enlarged by factor ' + k + '. Figure C is figure B enlarged by factor 1.5. A side of figure A is ' + s + '. How long is the corresponding side in C?'), s * k * 1.5, 'Multiply the scale factors: A → C = ' + k + ' × 1.5.', s + ' × ' + k + ' × 1.5 = ' + f(s * k * 1.5) + '.');
  }
];

/* ---------- 2.2 Similarity ---------- */
G['2.2'] = [
  function scaleFactor(l) {
    if (l >= 2) {   // spicy: the scale factor is not given
      const k = pick([1.5, 2.5, 0.5, 3, 1.25, 0.75]), b = ri(2, 6) * 4, a = b + ri(1, 5) * 4;
      return nu(p('Rectangle B is a scaled version of rectangle A. A has sides <b>' + a + ' cm</b> and <b>' + b + ' cm</b>. The <b>longest</b> side of B is <b>' + f(a * k) + ' cm</b>. Calculate the <b>area</b> of rectangle B (in cm²).'), a * k * b * k, 'First calculate the scale factor. Then the other side of B, and then the area.', 'Scale factor = ' + f(a * k) + ' ÷ ' + a + ' = ' + f(k) + '. Other side: ' + b + ' × ' + f(k) + ' = ' + f(b * k) + ' cm. Area of B = ' + f(a * k) + ' × ' + f(b * k) + ' = ' + f(a * k * b * k) + ' cm².', { needStep: true, subs: [] });
    }
    const k = pick(l === 0 ? [2, 3, 4] : [1.5, 2.5, 0.5, 3, 1 / 3 * 3 + 1.5]); const a = LR(l, 2, 8) * 2, b = LR(l, 2, 8) * 2;
    return nu(p('Rectangle B is a scaled version of rectangle A. A has sides <b>' + a + ' cm</b> and <b>' + b + ' cm</b>. The scale factor from A to B is <b>' + k + '</b>. How long is the <b>' + a + ' cm</b> side in B (in cm)?'), a * k, 'New length = scale factor × old length.', a + ' × ' + k + ' = ' + f(a * k) + ' cm.');
  },
  function missingAngle(l) {
    if (l >= 2) {   // spicy: the angles are described, not given
      const a = ri(25, 60), d = ri(8, 40), q = a + d, r = 180 - a - q; if (r < 20 || r === a || r === q) return missingAngle(l);
      return nu(p('Triangle ABC is similar to triangle PQR (the letters are in matching order). ∠A = <b>' + a + '°</b>. In triangle PQR, ∠Q is <b>' + d + '° bigger</b> than ∠P. How big is <b>∠C</b>?'), r, 'Corresponding angles are equal: ∠P = ∠A, ∠Q = ∠B and ∠R = ∠C. The angles of a triangle add up to 180°.', '∠P = ∠A = ' + a + '° and ∠Q = ' + a + ' + ' + d + ' = ' + q + '°. ∠C = ∠R = 180 − ' + a + ' − ' + q + ' = ' + r + '°.', { needStep: true, ansText: r + '°' });
    }
    const a = ri(30, 80), b = ri(30, 80); return nu(p('Triangle ABC has ∠A = <b>' + a + '°</b> and ∠B = <b>' + b + '°</b>. Triangle PQR has ∠P = ' + a + '° and ∠Q = ' + b + '°. How big is ∠R?'), 180 - a - b, 'The angles of a triangle add up to 180°. Both triangles have two equal angles, so they are similar (aa).', '180 − ' + a + ' − ' + b + ' = ' + (180 - a - b) + '°.');
  },
  function similarSide(l) {
    if (l >= 2) {   // spicy: the perimeter of the other triangle
      const [kn, kd] = pick([[3, 2], [5, 2], [2, 1], [3, 1], [5, 4], [3, 4]]), k = kn / kd; let A; do { A = [ri(3, 9), ri(3, 9), ri(3, 9)].map(x => x * (kd > 2 ? 4 : 2)); } while (A[0] === A[1] || A[1] === A[2] || A[0] === A[2] || 2 * Math.max(...A) >= A[0] + A[1] + A[2]); const t = ri(0, 2), S = A[0] + A[1] + A[2];
      return nu(p('The triangles are <b>similar</b> (corresponding sides are in the same position). Calculate the <b>perimeter</b> of triangle PQR. (Not drawn to scale.)') + twoTri(['A', 'B', 'C'], A.map(String), ['P', 'Q', 'R'], A.map((x, i) => i === t ? f(x * k) : null)), S * k, 'Find the scale factor from the two corresponding sides that you know. The perimeter gets the same scale factor.', 'Scale factor = ' + f(A[t] * k) + ' ÷ ' + A[t] + ' = ' + f(k) + '. Perimeter of ABC = ' + A.join(' + ') + ' = ' + S + '. Perimeter of PQR = ' + S + ' × ' + f(k) + ' = ' + f(S * k) + '.', { needStep: true, subs: [] });
    }
    const [kn, kd] = k2(); const k = kn / kd; const a = ri(2, 6) * (kd === 2 ? 2 : 1) * 2, b = ri(2, 6) * 2, c = ri(3, 6) * 2; const A = [a, b, c].map(x => x), B = A.map(x => x * k);
    const t = ri(0, 2); const u = ['AB', 'BC', 'CA'];
    const sa = [a, b, c].map((x, i) => i === t ? '?' : null), sb = B.map((x, i) => i === t ? null : f(x));
    const sa2 = [a, b, c].map(String), sb2 = B.map((x, i) => i === t ? '?' : f(x));
    return nu(p('The triangles are <b>similar</b> (corresponding sides are in the same position). Calculate the side marked <b>?</b>. (Not drawn to scale.)') + twoTri(['A', 'B', 'C'], sa2, ['P', 'Q', 'R'], sb2), B[t], 'Find the scale factor from two corresponding sides that you know. Then multiply (or divide) the other side.', 'Scale factor = ' + f(B[(t + 1) % 3]) + ' ÷ ' + [a, b, c][(t + 1) % 3] + ' = ' + f(k) + '. So ? = ' + [a, b, c][t] + ' × ' + f(k) + ' = ' + f(B[t]) + '.');
  },
  function aaOrSss(l) {
    const a = ri(40, 80), b = ri(40, 80), c = 180 - a - b; const s = ri(0, 2);
    const tr = ri(2, 4); const sides = [3, 4, 5].map(x => x * tr), sides2 = [3, 4, 5].map(x => x * (tr + 1));
    const cases = [
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + b + '° and ' + c + '°.', r: 'Yes, aa' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + sides2.join(', ') + ' cm.', r: 'No' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + sides.map(x => x * 2).join(', ') + ' cm.', r: 'Yes, ssr' },
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + (a + 10) + '° and ' + b + '°.', r: 'No' }
    ];
    if (l >= 2 && Math.abs(a - b) === 5) return aaOrSss(l);
    const sh = shuffle(sides.map(x => x * 1.5)), bad = sides.map(x => x * 1.5); bad[2] += 1.5;
    const cases2 = [   // spicy: calculate the third angle first, or the sides are in another order
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + c + '° and ' + a + '°.', r: 'Yes, aa' },
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + c + '° and ' + (b + 5) + '°.', r: 'No' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + sh.map(f).join(', ') + ' cm.', r: 'Yes, ssr' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + shuffle(bad).map(f).join(', ') + ' cm.', r: 'No' }
    ];
    const cs = pick(l >= 2 ? cases2 : cases); return ch(p('Are the two triangles similar? ' + cs.q), cs.r, ['Yes, aa', 'Yes, ssr', 'No'].filter(x => x !== cs.r), 'aa: two equal angles are enough (the third is then equal too). ssr: all three sides must have the same ratio.', cs.r === 'No' ? 'The angles or the ratios of the sides are not all equal: not similar.' : 'This is a ' + cs.r.slice(5) + ' case: similar.');
  },
  function anglePair(l) {
    const right = pick(['vertically opposite angles', 'alternate angles (Z-angles)', 'corresponding angles (F-angles)']);
    const d = { 'vertically opposite angles': 'Two angles on the opposite sides of the point where two lines cross.', 'alternate angles (Z-angles)': 'Between two parallel lines, on opposite sides of the transversal, in a Z shape.', 'corresponding angles (F-angles)': 'Two parallel lines cut by a transversal, on the same side, in an F shape.' }[right];
    return ch(p('Which angle pair is described? <i>' + d + '</i> These angles are always equal.'), right, ['vertically opposite angles', 'alternate angles (Z-angles)', 'corresponding angles (F-angles)'].filter(x => x !== right), 'Think of a letter: Z, F, or an X shape.', right + '.');
  },
  function matchingOrder(l) {
    const rights = [['ABC ~ PQR', 'AB corresponds to PQ, BC to QR'], ['ABC ~ QRP', 'AB corresponds to QR, BC to RP']]; const r = pick(rights);
    const tot = r[0]; const wr = ['ABC ~ RPQ', 'ABC ~ PRQ', 'ABC ~ QPR'].filter(x => x !== tot);
    const [x, y] = tot === 'ABC ~ PQR' ? [['A', 'P'], ['B', 'Q']] : [['A', 'Q'], ['B', 'R']];
    return ch(p('In two similar triangles ∠A = ∠' + x[1] + ' and ∠B = ∠' + y[1] + '. Which similarity statement is correct?'), tot, wr.slice(0, 3), 'Write the letters of the equal angles in the same order.', 'A matches ' + x[1] + ', B matches ' + y[1] + ', so ' + tot + '.');
  }
];
XG['2.2'] = [
  function ratioTable(l) {
    const a = 2 * ri(2, 6), b = 2 * ri(2, 6), k = pick([1.5, 2.5, 3, 0.5]);
    return nu(p('Triangle ABC ~ triangle EFD, so A ↔ E, B ↔ F and C ↔ D. AB = ' + a + ', BC = ' + b + ' and EF = ' + f(a * k) + '. Calculate <b>FD</b>.'), b * k, 'Make a ratio table: AB corresponds to EF, and BC corresponds to FD.', 'AB ↔ EF, so the scale factor is ' + f(a * k) + ' ÷ ' + a + ' = ' + f(k) + '. BC ↔ FD, so FD = ' + b + ' × ' + f(k) + ' = ' + f(b * k) + '.', { tol: .001 });
  },
  function areaFactor(l) {
    const k = pick([2, 3, 4]); const A = ri(2, 9) * 2; return nu(p('Triangle B is a scaled version of triangle A with scale factor ' + k + '. The area of A is ' + A + ' cm². What is the area of B?'), A * k * k, 'Lengths scale by k, areas scale by k².', A + ' × ' + k + '² = ' + A * k * k + ' cm².');
  },
  function shadow(l) {
    const h = pick([1.5, 1.8, 2, 1.6]), s = pick([2, 3, 2.5]), d = pick([10, 12, 15, 20]), S = s + d, H = Math.round(h / s * S * 100) / 100;
    return nu(p('A person of ' + h + ' m casts a shadow of ' + s + ' m. At the same moment the shadow of a tree is <b>' + d + ' m longer</b> than the shadow of the person. How tall is the tree (in m)? <small>(Round to 2 decimals if needed.)</small>'), H, 'First the length of the tree\'s shadow. The sun makes two similar triangles: use the ratio height : shadow.', 'Shadow of the tree = ' + s + ' + ' + d + ' = ' + f(S) + ' m. Height = ' + h + ' ÷ ' + s + ' × ' + f(S) + ' = ' + f(H) + ' m.', { tol: .01 });
  },
  function nestedTri(l) {
    const a = 2 * ri(1, 4), k = pick([1.5, 2.5, 3, 4]), w = 2 * ri(2, 5), db = a * (k - 1);
    return nu(p('In triangle ABC, DE ∥ BC with D on AB and E on AC. AD = ' + a + ', DE = ' + w + ' and BC = ' + f(w * k) + '. Calculate <b>DB</b>.'), db, 'Triangle ADE ~ triangle ABC (aa). Find AB with the scale factor, then DB = AB − AD.', 'Scale factor = ' + f(w * k) + ' ÷ ' + w + ' = ' + f(k) + '. AB = ' + a + ' × ' + f(k) + ' = ' + f(a * k) + '. DB = ' + f(a * k) + ' − ' + a + ' = ' + f(db) + '.', { tol: .001 });
  }
];


/* ---------- 2.3 Ratios ---------- */
G['2.3'] = [
  function whichSide(l) {
    const q = pick([['opposite', 'the side across from the angle'], ['adjacent', 'the side next to the angle that is not the hypotenuse'], ['hypotenuse', 'the longest side, across from the right angle']]);
    return ch(p('In a right-angled triangle: which word fits? <i>' + q[1] + '.</i>'), q[0], ['opposite', 'adjacent', 'hypotenuse'].filter(x => x !== q[0]), 'Look at the angle you are using. The hypotenuse is always opposite the 90° angle.', q[0] + '.');
  },
  function ratioFromTriangle(l) {
    const [o, a, h] = scaled(); const w = pick(['sin', 'cos', 'tan']); const num = w === 'sin' ? o : w === 'cos' ? a : o, den = w === 'sin' ? h : w === 'cos' ? h : a;
    if (l >= 2) {   // spicy: no picture, angle A
      const nA = w === 'sin' ? a : w === 'cos' ? o : a, dA = w === 'tan' ? o : h;
      return nu(p('In triangle ABC, ∠C = 90°, AC = ' + o + ', BC = ' + a + ' and AB = ' + h + '. Calculate ' + M(w) + ' A. (Give a decimal, rounded to 2 decimals. Make a sketch.)'), r2(nA / dA), 'Seen from A: the opposite side is BC, the adjacent side is AC, the hypotenuse is AB.', w + ' A = ' + nA + '/' + dA + ' ≈ ' + r2(nA / dA) + '.', { tol: .006 });
    }
    return nu(p('In the triangle: ' + M(w) + ' of angle B = ? (Give a decimal, rounded to 2 decimals.)') + rt(o, a, h, 'B'.length ? '∠B' : ''), r2(num / den), 'sin = opposite ÷ hypotenuse, cos = adjacent ÷ hypotenuse, tan = opposite ÷ adjacent (SOH CAH TOA). Angle B: opposite is AC = ' + o + ', adjacent is BC = ' + a + '.', w + ' B = ' + num + '/' + den + ' ≈ ' + r2(num / den) + '.', { tol: .006 });
  },
  function soh(l) {
    const [o, a, h] = scaled(); const w = pick(['sin', 'cos', 'tan']); const right = w === 'sin' ? o + '/' + h : w === 'cos' ? a + '/' + h : o + '/' + a; const all = [o + '/' + h, a + '/' + h, o + '/' + a, a + '/' + o, h + '/' + o];
    if (l >= 2) {   // spicy: no picture, and the angle at A (opposite BC)
      const rA = w === 'sin' ? a + '/' + h : w === 'cos' ? o + '/' + h : a + '/' + o, allA = [a + '/' + h, o + '/' + h, a + '/' + o, o + '/' + a, h + '/' + a];
      return ch(p('In triangle ABC, ∠C = 90°, AC = ' + o + ', BC = ' + a + ' and AB = ' + h + '. Which fraction is ' + M(w) + ' of angle A? <small>(Make a sketch.)</small>'), M(rA), allA.filter(x => x !== rA).slice(0, 3).map(x => M(x)), 'Sketch the triangle. Seen from A: the opposite side is BC, the adjacent side is AC, the hypotenuse is AB.', 'Opposite A: BC = ' + a + ', adjacent: AC = ' + o + ', hypotenuse: AB = ' + h + '. ' + w + ' A = ' + rA + '.');
    }
    return ch(p('Which fraction is ' + M(w) + ' of angle B?') + rt(o, a, h, '∠B'), M(right), all.filter(x => x !== right).slice(0, 3).map(x => M(x)), 'SOH-CAH-TOA: Sin = Opp/Hyp, Cos = Adj/Hyp, Tan = Opp/Adj.', w + ' B = ' + right + '.');
  },
  function tanFromSinCos(l) {
    const t = pick([[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24]]); const s = t[0] / t[1], c = t[2] / t[1];
    if (l >= 2) return nu(p('sin α = <b>' + t[0] + '/' + t[1] + '</b> (α is an acute angle). Calculate tan α (as a decimal, 2 decimals). <small>Do not calculate α itself.</small>'), r2(s / c), 'First find cos α with sin²α + cos²α = 1. Then tan α = sin α ÷ cos α.', 'cos²α = 1 − (' + t[0] + '/' + t[1] + ')² = ' + t[2] ** 2 + '/' + t[1] ** 2 + ', so cos α = ' + t[2] + '/' + t[1] + '.<br>tan α = (' + t[0] + '/' + t[1] + ') ÷ (' + t[2] + '/' + t[1] + ') = ' + t[0] + '/' + t[2] + ' ≈ ' + r2(s / c) + '.', { tol: .006 });   // spicy: cos must be found first
    return nu(p('sin α = <b>' + t[0] + '/' + t[1] + '</b> and cos α = <b>' + t[2] + '/' + t[1] + '</b>. Calculate tan α (as a decimal, 2 decimals).'), r2(s / c), 'tan α = sin α ÷ cos α.', '(' + t[0] + '/' + t[1] + ') ÷ (' + t[2] + '/' + t[1] + ') = ' + t[0] + '/' + t[2] + ' ≈ ' + r2(s / c) + '.', { tol: .006 });
  },
  function identity(l) {
    const t = pick([[3, 5, 4], [5, 13, 12], [8, 17, 15], [7, 25, 24], [20, 29, 21]]); const askCos = Math.random() < .5; const a = askCos ? t[0] / t[1] : t[2] / t[1]; const ans = askCos ? t[2] / t[1] : t[0] / t[1];
    if (l >= 2) {   // spicy: start from tan
      const sn = t[0] / t[1];
      return nu(p('tan α = <b>' + t[0] + '/' + t[2] + '</b> (α is an acute angle). Calculate sin α (decimal, 2 decimals) without calculating α. <small>Hint: draw a right-angled triangle with these sides.</small>'), r2(sn), 'tan α = opposite / adjacent. Draw a triangle with opposite ' + t[0] + ' and adjacent ' + t[2] + '. Find the hypotenuse with Pythagoras.', 'hypotenuse = √(' + t[0] + '² + ' + t[2] + '²) = √' + t[1] ** 2 + ' = ' + t[1] + '<br>sin α = ' + t[0] + '/' + t[1] + ' ≈ ' + r2(sn) + '.', { tol: .006 });
    }
    return nu(p((askCos ? 'sin' : 'cos') + ' α = <b>' + t[askCos ? 0 : 2] + '/' + t[1] + '</b> (α is an acute angle). Use sin²α + cos²α = 1 to calculate ' + (askCos ? 'cos' : 'sin') + ' α (decimal, 2 decimals).'), r2(ans), 'cos²α = 1 − sin²α (or the other way round). Take the positive root.', '1 − (' + t[askCos ? 0 : 2] + '/' + t[1] + ')² = ' + (askCos ? t[2] : t[0]) ** 2 + '/' + t[1] ** 2 + ', so the answer is ' + (askCos ? t[2] : t[0]) + '/' + t[1] + ' ≈ ' + r2(ans) + '.', { tol: .006 });
  },
  function sameAngleSame(l) {
    const right = 'Yes: the ratio depends only on the angle, not on the size of the triangle.'; return ch(p('Two right-angled triangles both have an angle of 35°. One is twice as big as the other. Is sin 35° the same in both?'), right, ['No: the bigger triangle has a bigger sine.', 'Only if the hypotenuses are equal.'], 'Similar triangles have the same ratios of sides.', 'Both triangles are similar (aa), so the ratios are equal.');
  }
];
XG['2.3'] = [
  function tanRatioSide(l) {
    const k = pick([[3, 4], [5, 12], [8, 15], [7, 24]]); const m = ri(2, 5); return nu(p('In a right-angled triangle tan α = <b>' + k[0] + '/' + k[1] + '</b>. The side adjacent to α is <b>' + k[1] * m + ' cm</b>. How long is the opposite side (in cm)?'), k[0] * m, 'tan α = opposite ÷ adjacent, so opposite = tan α × adjacent.', k[0] + '/' + k[1] + ' × ' + k[1] * m + ' = ' + k[0] * m + ' cm.');
  },
  function sinHyp(l) {
    const k = pick([[3, 5], [5, 13], [8, 17], [7, 25]]); const m = ri(2, 6); return nu(p('sin α = <b>' + k[0] + '/' + k[1] + '</b>. The side opposite α is <b>' + k[0] * m + ' cm</b>. How long is the hypotenuse (in cm)?'), k[1] * m, 'hypotenuse = opposite ÷ sin α.', k[0] * m + ' ÷ (' + k[0] + '/' + k[1] + ') = ' + k[1] * m + ' cm.');
  },
  function exactTrig(l) {
    const a = ri(2, 9), kind = pick(['hyp', 'legs']), small = Math.random() < .5;
    if (kind === 'hyp') return nu(p('In triangle ABC the angle at C is 90°. AB = ' + 2 * a + ' and BC = ' + a + '. How big is the angle at ' + (small ? 'A' : 'B') + ' (in °)? <small>(Without a calculator.)</small>'), small ? 30 : 60, 'sin A = BC / AB. Which special angle has this sine?', 'sin A = ' + a + '/' + 2 * a + ' = ½, so ∠A = 30° and ∠B = 90° − 30° = 60°.');
    return nu(p('In triangle ABC the angle at C is 90°. BC = ' + a + ' and AC = ' + a + '√3. How big is the angle at ' + (small ? 'A' : 'B') + ' (in °)? <small>(Without a calculator.)</small>'), small ? 30 : 60, 'tan A = BC / AC. Which special angle has this tangent?', 'tan A = ' + a + '/(' + a + '√3) = 1/√3, so ∠A = 30° and ∠B = 60°.');
  }
];

/* ---------- 2.4 Sides and angles ---------- */
const side = (q) => q;
G['2.4'] = [
  function sideKnownHyp(l) {
    if (l >= 2) {   // spicy: the area of the triangle
      const ang = ri(20, 70), h = ri(8, 30), x = h * Math.cos(ang * D), y = h * Math.sin(ang * D), S = x * y / 2;
      return nu(p('Calculate the <b>area</b> of triangle ABC. Round to a whole number. Do not round before the end.') + rt('', '', h, ang + '°'), Math.round(S), 'You need both legs. AC is opposite the angle (sin) and BC is adjacent to the angle (cos).', 'AC = ' + h + ' × sin ' + ang + '° ≈ ' + r2(y) + '<br>BC = ' + h + ' × cos ' + ang + '° ≈ ' + r2(x) + '<br>Area = ½ × ' + r2(x) + ' × ' + r2(y) + ' ≈ ' + Math.round(S), { tol: .51 + h * .035 });
    }
    const ang = l === 0 ? pick([20, 30, 40, 50, 60, 70]) : l === 1 ? ri(15, 75) : ri(150, 750) / 10, hyp = l === 0 ? ri(5, 15) : l === 1 ? ri(6, 30) : ri(60, 450) / 10; const w = pick(['sin', 'cos']); const val = w === 'sin' ? hyp * Math.sin(ang * D) : hyp * Math.cos(ang * D); const ang2 = ang;
    const fig = w === 'sin' ? rt('x', '', hyp, ang + '°').replace('∠B', '') : rt('', 'x', hyp, ang + '°');
    return nu(p('Calculate <b>x</b> (round to 1 decimal).') + fig, r1(val), 'The angle at B. ' + (w === 'sin' ? 'x is opposite the angle and you know the hypotenuse: use sin.' : 'x is adjacent to the angle and you know the hypotenuse: use cos.'), w + ' ' + ang + '° = x / ' + hyp + ', so x = ' + hyp + ' × ' + w + ' ' + ang + '° ≈ ' + r1(val) + '.', { tol: .051, keys: [] });
  },
  function sideTan(l) {
    if (l >= 2) {   // spicy: do not forget the height of the eyes
      const ang = ri(18, 62), s = ri(8, 45), e = pick([1.5, 1.6, 1.7, 1.8]), v = s * Math.tan(ang * D) + e, w = pick(['tree', 'flagpole', 'church tower']);
      return nu(p('You stand <b>' + s + ' m</b> from a ' + w + '. You look at the top at an angle of <b>' + ang + '°</b> with the horizontal. Your eyes are <b>' + e + ' m</b> above the ground. How high is the ' + w + ' (in m)? Round to 1 decimal.'), r1(v), 'Make a sketch with a right-angled triangle that starts at your eyes. Calculate the opposite side with tan, and add the height of your eyes.', 'Opposite side = ' + s + ' × tan ' + ang + '° ≈ ' + r2(v - e) + ' m<br>Height = ' + r2(v - e) + ' + ' + e + ' ≈ ' + r1(v) + ' m', { tol: .061 });
    }
    const ang = l === 0 ? pick([20, 30, 40, 50, 60, 70]) : l === 1 ? ri(15, 75) : ri(150, 750) / 10, s = l === 0 ? ri(4, 12) : l === 1 ? ri(5, 25) : ri(50, 350) / 10; const up = Math.random() < .5; const val = up ? s * Math.tan(ang * D) : s / Math.tan(ang * D);
    const fig = up ? rt('x', s, '', ang + '°') : rt(s, 'x', '', ang + '°');
    return nu(p('Calculate <b>x</b> (round to 1 decimal).') + fig, r1(val), up ? 'Opposite and adjacent are involved: use tan. x is the opposite side.' : 'Opposite and adjacent are involved: use tan. x is the adjacent side, so divide.', up ? 'x = ' + s + ' × tan ' + ang + '° ≈ ' + r1(val) + '.' : 'x = ' + s + ' ÷ tan ' + ang + '° ≈ ' + r1(val) + '.', { tol: .051 });
  },
  function hypFromSide(l) {
    if (l >= 2) {   // spicy: two cables
      const ang = ri(35, 72), h = ri(6, 25), n = pick([2, 3, 4]), v = n * h / Math.sin(ang * D);
      return nu(p('A mast is held up by <b>' + n + '</b> cables of the same length. They go from the ground to a point on the mast that is <b>' + h + ' m</b> high. Each cable makes an angle of <b>' + ang + '°</b> with the ground. How many metres of cable is that <b>in total</b>? Round to 1 decimal. Do not round before the end.'), r1(v), 'Make a sketch of the mast and one cable. The cable is the hypotenuse, and the mast is opposite the angle.', 'One cable = ' + h + ' ÷ sin ' + ang + '° ≈ ' + r2(v / n) + ' m<br>Total = ' + n + ' × ' + h + ' ÷ sin ' + ang + '° ≈ ' + r1(v) + ' m', { tol: .076 });
    }
    const ang = l === 0 ? pick([20, 30, 40, 50, 60, 70]) : l === 1 ? ri(20, 70) : ri(200, 700) / 10, s = l === 0 ? ri(4, 12) : l === 1 ? ri(5, 20) : ri(50, 300) / 10; const w = pick(['sin', 'cos']); const val = w === 'sin' ? s / Math.sin(ang * D) : s / Math.cos(ang * D);
    const fig = w === 'sin' ? rt(s, '', 'x', ang + '°') : rt('', s, 'x', ang + '°');
    return nu(p('Calculate the hypotenuse <b>x</b> (round to 1 decimal).') + fig, r1(val), 'x is in the denominator after rearranging: x = ' + (w === 'sin' ? 'opposite' : 'adjacent') + ' ÷ ' + w + '.', 'x = ' + s + ' ÷ ' + w + ' ' + ang + '° ≈ ' + r1(val) + '.', { tol: .051 });
  },
  function angleInverse(l) {
    if (l >= 2) {   // spicy: the top angle of an isosceles triangle
      const c = ri(6, 20), b0 = ri(3, Math.min(2 * c - 3, 24)), b = b0 === c ? c - 1 : b0, v = 2 * Math.asin(b / 2 / c) / D, S = Math.min(105 / Math.sqrt(c * c - b * b / 4), 200 / b), W = b * S, H = Math.sqrt(c * c - b * b / 4) * S;
      return nu(p('Isosceles triangle ABC has AC = BC = <b>' + c + '</b> and AB = <b>' + b + '</b>. Calculate <b>∠C</b>. Round to 1 decimal degree. Do not round before the end.') + svg(260, H + 45, '<polygon points="' + [130 - W / 2, H + 20] + ' ' + [130 + W / 2, H + 20] + ' 130,20" fill="#eaf2fb" stroke="#345" stroke-width="2"/>' + tx(118 - W / 2, H + 25, 'A') + tx(142 + W / 2, H + 25, 'B') + tx(130, 14, 'C') + tx(130, H + 38, b, '#a33') + tx(130 - W / 4 - 16, H / 2 + 22, c, '#a33') + tx(130 + W / 4 + 16, H / 2 + 22, c, '#a33')), r1(v), 'Draw the altitude from C. It cuts the base and ∠C into two equal parts. Then you have a right-angled triangle.', 'sin(½ ∠C) = ' + b / 2 + '/' + c + '<br>½ ∠C = sin⁻¹(' + b / 2 + '/' + c + ') ≈ ' + r2(v / 2) + '°<br>∠C = 2 × ' + r2(v / 2) + ' ≈ ' + r1(v) + '°', { tol: .11 });
    }
    let [o, a, h] = l === 0 ? pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]) : scaled();
    if (l === 2) { a = ri(30, 150) / 10; o = ri(30, 150) / 10; h = Math.round(Math.hypot(a, o) * 10) / 10; } const w = pick(['sin', 'cos', 'tan']); const num = w === 'sin' ? o : w === 'cos' ? a : o, den = w === 'sin' ? h : w === 'cos' ? h : a; const ang = Math.round((w === 'sin' ? Math.asin(num / den) : w === 'cos' ? Math.acos(num / den) : Math.atan(num / den)) / D * 10) / 10;
    const fig = w === 'sin' ? rt(o, '', h, '∠B') : w === 'cos' ? rt('', a, h, '∠B') : rt(o, a, '', '∠B');
    return nu(p('Calculate the angle <b>∠B</b> (round to 1 decimal degree).') + fig, ang, 'Look at the two sides you know. Which side is opposite ∠B, which is adjacent, which is the hypotenuse? Choose sin, cos or tan, then use the inverse key (sin⁻¹, cos⁻¹, tan⁻¹).', w + ' B = ' + num + '/' + den + ' → B = ' + w + '⁻¹(' + num + '/' + den + ') ≈ ' + ang + '°.', { tol: .051 });
  },
  function angleFromTwo(l) {
    if (l >= 2) {   // spicy: the angle between two diagonals
      const b = ri(3, 10), a = b + ri(2, 12), v = 2 * Math.atan(b / a) / D; if (v > 88) return angleFromTwo(l);
      return nu(p('A rectangle is <b>' + a + ' cm</b> long and <b>' + b + ' cm</b> wide. Calculate the <b>acute angle</b> between its two diagonals. Round to 1 decimal degree. Do not round before the end.'), r1(v), 'Make a sketch. The diagonals cut each other in half, so you get isosceles triangles. First calculate the angle between a diagonal and the longest side.', 'Angle between a diagonal and the longest side: tan⁻¹(' + b + '/' + a + ') ≈ ' + r2(v / 2) + '°<br>The triangle on the longest side has two of these angles. Its top angle is 180 − 2 × ' + r2(v / 2) + ' ≈ ' + r1(180 - v) + '°<br>The acute angle is 180 − ' + r1(180 - v) + ' = ' + r1(v) + '°', { tol: .11 });
    }
    const o = l === 2 ? ri(25, 120) / 10 : ri(3, 12), a = l === 2 ? ri(o * 10 + 10, 200) / 10 : ri(o + 1, 20); const ang = Math.round(Math.atan(o / a) / D * 10) / 10; return nu(p('In a right-angled triangle the legs are <b>' + o + ' cm</b> and <b>' + a + ' cm</b>. How big is the smallest angle (in °, 1 decimal)?'), ang, 'The smallest angle is opposite the shortest leg: tan = opposite ÷ adjacent.', 'tan⁻¹(' + o + '/' + a + ') ≈ ' + ang + '°.', { tol: .051 });
  },
  function thirdAngle(l) {
    if (l >= 2) {   // spicy: only how the angles compare is given
      const t = Math.random() < .5, k = pick([2, 3, 4, 5, 8, 9]), d = 2 * ri(5, 35), small = t ? 90 / (k + 1) : (90 - d) / 2;
      return nu(p('In a right-angled triangle, one of the two acute angles is <b>' + (t ? k + ' times as big as' : d + '° bigger than') + '</b> the other one. How big is the <b>smallest</b> angle (in °)?'), small, 'The two acute angles add up to 180 − 90 = 90°.', t ? 'Together 90°, and that is ' + (k + 1) + ' equal parts: 90 ÷ ' + (k + 1) + ' = ' + small + '°.' : '(90 − ' + d + ') ÷ 2 = ' + small + '°.', { needStep: true, ansText: small + '°' });
    }
    const ang = l === 2 ? ri(150, 700) / 10 : ri(20, 70); return nu(p('A right-angled triangle has an angle of ' + ang + '°. How big is the third angle (in °)?'), Math.round((90 - ang) * 10) / 10, 'The angles add up to 180°. One angle is 90°.', '180 − 90 − ' + ang + ' = ' + Math.round((90 - ang) * 10) / 10 + '°.');
  },
  function orderRatios(l) {
    const set = shuffle([[5, 13, 'sin'], [7, 9, 'cos'], [11, 6, 'tan'], [4, 9, 'tan'], [9, 11, 'sin'], [3, 7, 'cos'], [2, 5, 'sin'], [4, 5, 'cos']]).slice(0, 3);
    return ch(p('Which angle is the <b>biggest</b>? ' + set.map((s, i) => String.fromCharCode(65 + i) + ': ' + M(s[2] + '=' + s[0] + '/' + s[1])).join(' · ')), 'Compare values: ', [], 'Calculate each fraction. A bigger sin or tan means a bigger angle; a bigger cos means a smaller angle.', '');
  }
];
G['2.4'].pop();
XG['2.4'] = [
  function isoscelesHeight(l) {
    const base = ri(3, 10) * 2, ang = ri(50, 75), h = base / 2 * Math.tan(ang * D);
    return nu(p('An isosceles triangle has a base of <b>' + base + ' cm</b> and two base angles of <b>' + ang + '°</b>. How high is the triangle (in cm, 1 decimal)?'), r1(h), 'Draw the height from the top to the middle of the base. This splits the triangle into two right-angled triangles.', 'Half of the base is ' + base / 2 + ' cm. tan ' + ang + '° = height ÷ ' + base / 2 + ', so height = ' + base / 2 + ' × tan ' + ang + '° ≈ ' + r1(h) + ' cm.', { tol: .051 });
  },
  function rectDiagAngle(l) {
    const w = ri(6, 16), h = ri(3, w - 1), d = Math.hypot(w, h), ang = Math.round(Math.atan(h / w) / D * 10) / 10;
    return nu(p('A rectangle is <b>' + w + ' cm</b> wide and <b>' + h + ' cm</b> high. What angle does the diagonal make with the long side (in °, 1 decimal)?'), ang, 'The diagonal and the two sides form a right-angled triangle. Which two sides do you know for the angle you need?', 'tan⁻¹(' + h + '/' + w + ') ≈ ' + ang + '°.', { tol: .051 });
  },
  function ladder(l) {
    const ang = ri(60, 78), len = ri(4, 9); return nu(p('A ladder of <b>' + len + ' m</b> leans against a wall and makes an angle of <b>' + ang + '°</b> with the ground. How high up the wall does it reach (in m, 1 decimal)?'), r1(len * Math.sin(ang * D)), 'Draw a right-angled triangle. The ladder is the hypotenuse; the height is opposite the angle at the ground.', len + ' × sin ' + ang + '° ≈ ' + r1(len * Math.sin(ang * D)) + ' m.', { tol: .051 });
  },
  function angleOfElevation(l) {
    const d = ri(20, 80), h = ri(10, d - 5); const ang = Math.round(Math.atan(h / d) / D * 10) / 10; return nu(p('You stand ' + d + ' m from the foot of a tower of ' + h + ' m (ignore your height). At what angle do you look up to the top (in °, 1 decimal)?'), ang, 'tan = opposite ÷ adjacent = height ÷ distance.', 'tan⁻¹(' + h + '/' + d + ') ≈ ' + ang + '°.', { tol: .051 });
  },
  function bothSides(l) {
    const ang = ri(25, 65), h = ri(8, 25); const x = h * Math.sin(ang * D), y = h * Math.cos(ang * D); return nu(p('A right-angled triangle has hypotenuse ' + h + ' and an angle of ' + ang + '°. What is the <b>sum</b> of the two legs? (1 decimal)'), r1(x + y), 'Calculate both legs: one with sin, one with cos.', h + ' sin ' + ang + '° + ' + h + ' cos ' + ang + '° ≈ ' + r1(x) + ' + ' + r1(y) + ' ≈ ' + r1(x + y) + '.', { tol: .11 });
  }
];

/* ---------- 2.5 Slopes, auxiliary lines, solids ---------- */
G['2.5'] = [
  function slopePct(l) {
    const run = pick([20, 25, 40, 50, 80, 100]), rise = LR(l, 2, 20);
    if (l >= 2) {   // spicy: the length of the road itself is given, not the horizontal distance
      const L = pick([50, 80, 100, 120, 150, 200]), up = ri(4, Math.round(L / 3)), hz = Math.sqrt(L * L - up * up), pc = r1(up / hz * 100);
      return nu(p('A road is <b>' + L + ' m</b> long (measured along the road) and rises <b>' + up + ' m</b>. What is the slope percentage? <small>(1 decimal)</small>'), pc, 'Slope % = rise ÷ horizontal distance × 100. First find the horizontal distance with Pythagoras.', 'horizontal = √(' + L + '² − ' + up + '²) ≈ ' + r2(hz) + ' m<br>' + up + ' ÷ ' + r2(hz) + ' × 100 ≈ ' + pc + '%.', { tol: .051 });
    }
    return nu(p('A road rises <b>' + rise + ' m</b> over a horizontal distance of <b>' + run + ' m</b>. What is the slope percentage?'), r1(rise / run * 100), 'Slope % = rise ÷ run × 100.', rise + ' ÷ ' + run + ' × 100 = ' + r1(rise / run * 100) + '%.', { tol: .051 });
  },
  function slopeToAngle(l) {
    if (l >= 2) {   // spicy: how much higher do you get
      const pct = pick([5, 6, 8, 10, 12, 14, 15, 18, 20]), L = pick([200, 350, 400, 500, 750, 800, 1200, 1500]), a = Math.atan(pct / 100), v = L * Math.sin(a);
      return nu(p('A road has a slope of <b>' + pct + '%</b>. You cycle <b>' + L + ' m</b> along this road. How many metres higher are you then? Round to 1 decimal. Do not round before the end.'), r1(v), 'First calculate the angle of the slope. The distance that you cycle is the hypotenuse.', 'angle = tan⁻¹(' + pct / 100 + ') ≈ ' + r2(a / D) + '°<br>height = ' + L + ' × sin ' + r2(a / D) + '° ≈ ' + r1(v) + ' m', { tol: .06 + L * .0001 });
    }
    const pct = PL(l, [10, 20, 25, 50, 100, 40, 75, 15, 12, 8, 5]); const ang = Math.round(Math.atan(pct / 100) / D * 10) / 10; return nu(p('A slope of <b>' + pct + '%</b>. What is the angle of inclination (in °, 1 decimal)?'), ang, 'tan(angle) = slope ÷ 100.', 'tan⁻¹(' + pct / 100 + ') ≈ ' + ang + '°.', { tol: .051 });
  },
  function angleToSlope(l) {
    if (l >= 2) {   // spicy: the height and the distance along the road
      const L = pick([200, 250, 400, 500, 600, 800, 1000]), h = Math.round(L * ri(4, 22) / 100), b = Math.sqrt(L * L - h * h), v = Math.round(h / b * 1000) / 10;
      return nu(p('A cable car track is <b>' + L + ' m</b> long, and the top is <b>' + h + ' m</b> higher than the bottom. What is the slope percentage of the track? Round to 1 decimal.'), v, 'The slope is height ÷ horizontal distance × 100. The track itself is the hypotenuse, so first calculate the horizontal distance.', 'Horizontal distance = √(' + L + '² − ' + h + '²) ≈ ' + r1(b) + ' m<br>Slope = ' + h + ' ÷ ' + r1(b) + ' × 100 ≈ ' + v + '%', { tol: .051, pct: true, ansText: v + '%' });
    }
    const ang = PL(l, [10, 20, 30, 40, 35, 28, 22, 18, 12, 9, 6, 3]); const pct = Math.round(Math.tan(ang * D) * 1000) / 10; return nu(p('The angle of inclination of a road is <b>' + ang + '°</b>. What is the slope percentage (1 decimal)?'), pct, 'Slope % = tan(angle) × 100.', 'tan ' + ang + '° × 100 ≈ ' + pct + '%.', { tol: .11 });
  },
  function steeper(l) {
    const cs = [['30%', Math.atan(.3) / D, '20°', 20], ['100%', 45, '50°', 50], ['4 m per 20 m', Math.atan(.2) / D, '10°', 10], ['15%', Math.atan(.15) / D, '9°', 9], ['60%', Math.atan(.6) / D, '28°', 28], ['25%', Math.atan(.25) / D, '15°', 15]];
    let c = pick(cs);
    if (l >= 2) { let pc, ag; do { pc = ri(8, 95); ag = Math.round(Math.atan(pc / 100) / D) + pick([-2, -1, 1, 2]); } while (ag < 3); c = [pc + '%', Math.atan(pc / 100) / D, ag + '°', ag]; }   // spicy: new numbers, close together
    const right = c[1] > c[3] ? c[0] : c[2];
    return ch(p('Which slope is <b>steeper</b>: ' + c[0] + ' or ' + c[2] + '?'), right, [c[0], c[2]].filter(x => x !== right), 'Convert one of them: slope % → angle with tan⁻¹, or angle → slope % with tan.', c[0] + ' ≈ ' + r1(c[1]) + '°, compared with ' + c[3] + '°: ' + right + ' is steeper.');
  },
  function isoscelesBase(l) {
    if (l >= 2) {   // spicy: the area is asked
      const b = ri(6, 24), apex = ri(18, 60) * 2, h = b / 2 / Math.tan(apex / 2 * D), S = b * h / 2;
      return nu(p('An isosceles triangle has a base of <b>' + b + ' cm</b> and an apex angle of <b>' + apex + '°</b>. Calculate the <b>area</b> of the triangle (in cm²). Round to 1 decimal. Do not round before the end.'), r1(S), 'The altitude splits the triangle into two right-angled triangles with an angle of ' + apex / 2 + '° at the top. First calculate the altitude.', 'Altitude = ' + b / 2 + ' ÷ tan ' + apex / 2 + '° ≈ ' + r2(h) + ' cm<br>Area = ½ × ' + b + ' × ' + r2(h) + ' ≈ ' + r1(S) + ' cm²', { tol: .06 + b * .0026 });
    }
    const leg = LR(l, 6, 15), apex = LR(l, 5, 17) * 4; const base = 2 * leg * Math.sin(apex / 2 * D); return nu(p('An isosceles triangle has legs of <b>' + leg + ' cm</b> and an apex angle of <b>' + apex + '°</b>. How long is the base (in cm, 1 decimal)?'), r1(base), 'The altitude splits the triangle into two right-angled triangles with an angle of ' + apex / 2 + '° at the top.', 'Half the base = ' + leg + ' × sin ' + apex / 2 + '°, so the base = 2 × ' + leg + ' × sin ' + apex / 2 + '° ≈ ' + r1(base) + ' cm.', { tol: .051 });
  },
  function isoscelesAngle(l) {
    const leg = ri(8, 16), base = ri(5, 2 * leg - 4); const ang = Math.round(Math.acos(base / 2 / leg) / D * 10) / 10;
    if (l >= 2) {   // spicy: the other way round, the top angle is given
      const top = ri(30, 120), b2 = Math.round(2 * leg * Math.sin(top / 2 * D) * 10) / 10;
      return nu(p('An isosceles triangle has legs of <b>' + leg + ' cm</b>. The top angle (between the legs) is <b>' + top + '°</b>. How long is the base (in cm, 1 decimal)?'), b2, 'Draw the altitude from the top: it halves the top angle and the base. Use sin in one half.', 'half the top angle: ' + top / 2 + '°<br>half the base = ' + leg + ' · sin ' + top / 2 + '° ≈ ' + Math.round(leg * Math.sin(top / 2 * D) * 100) / 100 + '<br>base ≈ ' + b2 + ' cm', { tol: .051 });
    }
    return nu(p('An isosceles triangle has legs of <b>' + leg + ' cm</b> and a base of <b>' + base + ' cm</b>. How big is a base angle (in °, 1 decimal)?'), ang, 'Draw the altitude to the base: cos(base angle) = (base ÷ 2) ÷ leg.', 'cos B = ' + base / 2 + ' / ' + leg + ' → B ≈ ' + ang + '°.', { tol: .051 });
  },
  function cuboidDiag(l) {
    if (l >= 2) {   // spicy: reversed: the angle is given, and the volume is asked
      const a = ri(4, 12), b = ri(4, 12), x = ri(20, 60), d = Math.hypot(a, b), c = d * Math.tan(x * D), V = a * b * c;
      return nu(p('A cuboid has a base of <b>' + a + ' × ' + b + '</b>. The space diagonal makes an angle of <b>' + x + '°</b> with the base. Calculate the <b>volume</b> of the cuboid. Round to a whole number. Do not round before the end.'), Math.round(V), 'First the diagonal of the base (Pythagoras). Then calculate the height with tan.', 'Base diagonal = √(' + a + '² + ' + b + '²) = √' + (a * a + b * b) + ' ≈ ' + r2(d) + '<br>Height = √' + (a * a + b * b) + ' × tan ' + x + '° ≈ ' + r2(c) + '<br>Volume = ' + a + ' × ' + b + ' × ' + r2(c) + ' ≈ ' + Math.round(V), { tol: .51 + a * b * .012 });
    }
    const a = LR(l, 3, 12), b = LR(l, 3, 12), c = LR(l, 3, 12); const d = Math.hypot(a, b); const ang = Math.round(Math.atan(c / d) / D * 10) / 10; return nu(p('A cuboid has base <b>' + a + ' × ' + b + '</b> and height <b>' + c + '</b>. What angle does the space diagonal make with the base (in °, 1 decimal)?'), ang, 'First the diagonal of the base (Pythagoras). Then the right-angled triangle with the height.', 'Base diagonal = √(' + a + '² + ' + b + '²) = √' + (a * a + b * b) + ' ≈ ' + r2(d) + '<br>tan(x) = ' + c + '/√' + (a * a + b * b) + '<br>x = tan⁻¹(' + c + '/√' + (a * a + b * b) + ') ≈ ' + ang + '°', { tol: .051, pyth: { t: 'the diagonal of the base', l: [a, b, c], v: [d, Math.hypot(d, c)] } });
  },
  function pyramidAngle(l) {
    if (l >= 2) {   // spicy: the lateral edge is given instead of the height
      const a = pick([6, 8, 10, 12]), d = a * Math.SQRT2 / 2, e = Math.ceil(d) + ri(1, 8), ang = r1(Math.acos(d / e) / D);
      return nu(p('A square pyramid has base <b>' + a + ' × ' + a + '</b>, and all its lateral edges are <b>' + e + '</b>. The top is right above the centre of the base. What angle does a lateral edge make with the base (in °, 1 decimal)?'), ang, 'The foot of the height is the centre of the base. The distance to a corner is half the diagonal. Which two sides of the right-angled triangle do you know?', 'Diagonal of the base = √(' + a + '² + ' + a + '²) = √' + 2 * a * a + '. Half of it: √' + 2 * a * a + ' : 2 ≈ ' + Math.round(d * 1000) / 1000 + '<br>cos(x) = (√' + 2 * a * a + ' : 2)/' + e + '<br>x ≈ ' + ang + '°', { tol: .051, pyth: { t: 'half the diagonal of the base', l: [a, a / 2, e], v: [d, 2 * d, Math.sqrt(e * e - d * d)] } });
    }
    const a = pick([6, 8, 10, 12]), h = LR(l, 4, 12); const d = a * Math.SQRT2 / 2; const ang = Math.round(Math.atan(h / d) / D * 10) / 10; return nu(p('A square pyramid has base <b>' + a + ' × ' + a + '</b> and height <b>' + h + '</b>. What angle does a lateral edge make with the base (in °, 1 decimal)?'), ang, 'The foot of the height is the centre of the base. The distance to a corner is half the diagonal.', 'Diagonal of the base = √(' + a + '² + ' + a + '²) = √' + 2 * a * a + '. Half of it: √' + 2 * a * a + ' : 2 ≈ ' + Math.round(d * 1000) / 1000 + '<br>tan(x) = ' + h + '/(√' + 2 * a * a + ' : 2)<br>x ≈ ' + ang + '°', { tol: .051, pyth: { t: 'half the diagonal of the base', l: [a, a / 2, h], v: [d, 2 * d, Math.hypot(d, h)] } });
  }
];
G['2.5'] = G['2.5'].slice();
XG['2.5'] = [
  function slopeLength(l) {
    const pct = pick([8, 10, 12, 15, 20]), run = pick([100, 150, 200, 250]); const len = run * Math.sqrt(1 + (pct / 100) ** 2); return nu(p('A road with slope <b>' + pct + '%</b> covers a horizontal distance of <b>' + run + ' m</b>. How long is the road itself (in m, 1 decimal)?'), r1(len), 'Rise = slope × run. Then Pythagoras for the road.', 'Rise = ' + pct / 100 * run + ' m. Road = √(' + run + '² + ' + pct / 100 * run + '²) ≈ ' + r1(len) + ' m.', { tol: .11 });
  },
  function cubeAngle(l) {
    const a = ri(3, 12); const ang = Math.round(Math.atan(1 / Math.SQRT2) / D * 10) / 10; return nu(p('A cube has edge <b>' + a + '</b>. What angle does the space diagonal make with the base (in °, 1 decimal)?'), ang, 'Base diagonal = a√2, height = a. The edge length cancels.', 'Base diagonal = √(' + a + '² + ' + a + '²) = √' + 2 * a * a + '<br>tan(x) = ' + a + '/√' + 2 * a * a + ' = 1/√2<br>x = tan⁻¹(1/√2) ≈ ' + ang + '°', { tol: .051, pyth: { t: 'the diagonal of the base', l: [a, 1], v: [a * Math.SQRT2, a * Math.sqrt(3), Math.SQRT2, Math.sqrt(3)] } });
  },
  function triangleAltitude(l) {
    const ang = ri(30, 60), b = ri(6, 14); const h = b * Math.tan(ang * D); return nu(p('Triangle ABC has an altitude from C to AB with foot D. AD = <b>' + b + '</b> and ∠A = <b>' + ang + '°</b>. How long is CD (1 decimal)?'), r1(h), 'Triangle ADC is right-angled at D. CD is opposite ∠A, AD is adjacent.', 'CD = ' + b + ' × tan ' + ang + '° ≈ ' + r1(h) + '.', { tol: .051 });
  }
];

/* ---------- additions after the assignment-by-assignment check ---------- */
const radS = (c, r) => (c === 1 && r > 1 ? '' : String(c)) + (r > 1 ? '√' + r : '');
G['2.2'].push(
  function pythSimilar(l) {
    if (l >= 2) {   // spicy: the hypotenuse is given, and the area is asked
      const [a, b, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [12, 5, 13]]), k = pick([2, 3, 1.5, 2.5]);
      const sq = (v, u, w) => { const n = z => { const d = Math.hypot(z[0] - v[0], z[1] - v[1]); return [(z[0] - v[0]) / d * 11, (z[1] - v[1]) / d * 11]; }, e = n(u), g = n(w); return '<polyline points="' + [v[0] + e[0], v[1] + e[1]] + ' ' + [v[0] + e[0] + g[0], v[1] + e[1] + g[1]] + ' ' + [v[0] + g[0], v[1] + g[1]] + '" fill="none" stroke="#345" stroke-width="1.5"/>'; };
      const s1 = 90 / Math.max(a, b), s2 = 115 / Math.max(a, b), K = [35, 140 - a * s1], L = [35, 140], M_ = [35 + b * s1, 140], Q = [335, 25], R = [335 - b * s2, 25], P = [335, 25 + a * s2];
      const fig = '<svg class="fig" viewBox="0 0 370 170" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:370px">' + tri([K, L, M_], ['K', 'L', 'M'], [a, null, h]) + sq(L, K, M_) + tri([P, Q, R], ['P', 'Q', 'R'], [null, null, f(h * k)]) + sq(Q, P, R) + '</svg>';
      return nu(p('Triangle PQR is <b>similar</b> to triangle KLM (see the figure, not drawn to scale). KL = ' + a + ', KM = ' + h + ' and PR = ' + f(h * k) + '. Calculate the <b>area</b> of triangle PQR.') + fig, a * k * b * k / 2, 'First find LM with Pythagoras. Then use the scale factor PR ÷ KM to find PQ and QR.', 'LM = √(' + h + '² − ' + a + '²) = ' + b + '. Scale factor = ' + f(h * k) + ' ÷ ' + h + ' = ' + f(k) + '. PQ = ' + a + ' × ' + f(k) + ' = ' + f(a * k) + ' and QR = ' + b + ' × ' + f(k) + ' = ' + f(b * k) + '. Area = ½ × ' + f(a * k) + ' × ' + f(b * k) + ' = ' + f(a * k * b * k / 2) + '.', { needStep: true, subs: [] });
    }
    const T = PL(l, [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); const k = PL(l, [2, 3, 1.5, 2.5]); const [a, b] = T; const h = Math.hypot(a, b);
    const sq = (v, u, w) => { const n = (z) => { const d = Math.hypot(z[0] - v[0], z[1] - v[1]); return [(z[0] - v[0]) / d * 11, (z[1] - v[1]) / d * 11]; }, e = n(u), g = n(w); return '<polyline points="' + [v[0] + e[0], v[1] + e[1]] + ' ' + [v[0] + e[0] + g[0], v[1] + e[1] + g[1]] + ' ' + [v[0] + g[0], v[1] + g[1]] + '" fill="none" stroke="#345" stroke-width="1.5"/>'; };
    const s1 = 90 / Math.max(a, b), s2 = 115 / Math.max(a, b), K = [35, 140 - a * s1], L = [35, 140], M = [35 + b * s1, 140], Q = [335, 25], R = [335 - b * s2, 25], P = [335, 25 + a * s2];
    const fig = '<svg class="fig" viewBox="0 0 370 170" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:370px">' + tri([K, L, M], ['K', 'L', 'M'], [a, b, null]) + sq(L, K, M) + tri([P, Q, R], ['P', 'Q', 'R'], [f(a * k), null, '?']) + sq(Q, P, R) + '</svg>';
    return Object.assign(nu(p('Triangle PQR is <b>similar</b> to triangle KLM (see the figure, not drawn to scale). KL = ' + a + ', LM = ' + b + ' and PQ = ' + f(a * k) + '. Calculate <b>PR</b>. Show your calculation.') + fig, h * k, 'First find KM with Pythagoras. Then use the scale factor PQ ÷ KL.', 'KM = √(' + a + '² + ' + b + '²) = ' + f(h) + '. Scale factor = ' + f(a * k) + ' ÷ ' + a + ' = ' + f(k) + '. PR = ' + f(h) + ' × ' + f(k) + ' = ' + f(h * k) + '.'), { needStep: true });
  },
  function rightSimilar(l) {
    const T = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); const k = pick([2, 3, 1.5]); const same = pick([true, false, true]); const [a, b, c] = T;
    const a2 = a * k, b2 = same ? b * k : b * k + pick([1, 2]);
    return ch(p('Triangle 1 is right-angled with legs ' + a + ' and ' + b + '. Triangle 2 is right-angled with legs ' + f(a2) + ' and ' + f(b2) + '. Are the triangles similar?'), same ? 'Yes, ssr (two sides in the same ratio, with the right angle)' : 'No', [same ? 'No' : 'Yes, ssr (two sides in the same ratio, with the right angle)'], 'Both triangles have a right angle. Check whether the two legs have the same ratio: if so, they are similar by ssr.', f(a2) + '/' + a + ' = ' + f(a2 / a) + (same ? ' and ' + f(b2) + '/' + b + ' = ' + f(b2 / b) + ': equal, so similar.' : ' but ' + f(b2) + '/' + b + ' = ' + f(b2 / b) + ': not equal, so not similar.'));
  },
  function specialTriangle(l) {
    const t = pick(l === 0 ? ['45a', '30a'] : ['45a', '45b', '30a', '30b', '30c']);
    if (t === '45a') { const a = ri(2, 9); return ex(p('A right-angled triangle has angles 45°, 45° and 90°. The legs are ' + a + ' cm. How long is the hypotenuse? (Exact answer, for example <b>3√2</b>.)'), radS(a, 2), 'root', 'In a 45°-45°-90° triangle the sides are in the ratio 1 : 1 : √2.', 'Hypotenuse = ' + a + ' · √2 = ' + M(radS(a, 2)) + ' cm.'); }
    if (t === '45b') { const a = ri(2, 9); return nu(p('A right-angled triangle has angles 45°, 45° and 90°. The hypotenuse is ' + M(a + '√2') + ' cm. How long is a leg (in cm)?'), a, 'The sides are in the ratio 1 : 1 : √2, so the leg = hypotenuse ÷ √2.', 'Leg = ' + M(a + '√2') + ' ÷ √2 = ' + a + ' cm.'); }
    if (t === '30a') { const s = ri(2, 9); return ex(p('A right-angled triangle has angles 30°, 60° and 90°. The shortest side (opposite 30°) is ' + s + ' cm. How long is the <b>longer leg</b>? (Exact answer, for example <b>4√3</b>.)'), radS(s, 3), 'root', 'In a 30°-60°-90° triangle the sides are in the ratio 1 : √3 : 2.', 'Longer leg = ' + s + ' · √3 = ' + M(radS(s, 3)) + ' cm.'); }
    if (t === '30b') { const s = ri(2, 9); return nu(p('A right-angled triangle has angles 30°, 60° and 90°. The shortest side is ' + s + ' cm. How long is the <b>hypotenuse</b> (in cm)?'), 2 * s, 'The sides are in the ratio 1 : √3 : 2.', 'Hypotenuse = 2 · ' + s + ' = ' + 2 * s + ' cm.'); }
    const s = ri(2, 8); return nu(p('A right-angled triangle has angles 30°, 60° and 90°. The longer leg is ' + M(s + '√3') + ' cm. How long is the shortest side (in cm)?'), s, 'The sides are in the ratio 1 : √3 : 2, so the shortest side = longer leg ÷ √3.', 'Shortest side = ' + M(s + '√3') + ' ÷ √3 = ' + s + ' cm.');
  }
);
G['2.3'].push(
  function exactRatios(l) {
    if (l >= 2) {   // spicy: only the tangent is given
      let a, b; do { a = ri(1, 7); b = ri(1, 7); } while (a === b || gcd(a, b) > 1 || Number.isInteger(Math.sqrt(a * a + b * b))); const h2 = a * a + b * b, [o, r] = sqrtSplit(h2), w = pick(['sin', 'cos']), num = w === 'sin' ? a : b, den = o * r, g = gcd(num, den), ans = radS(num / g, r) + '/' + den / g; if (den === g) return exactRatios(l);
      return ex(p('α is an acute angle with <b>tan α = ' + (b === 1 ? a : M(a + '/' + b)) + '</b>. Calculate <b>' + w + ' α</b> exactly, without a root in the denominator. (Type for example <b>3√13/13</b>.)'), ans, 'root', 'Draw a right-angled triangle. tan = opposite ÷ adjacent, so take ' + a + ' for the opposite leg and ' + b + ' for the adjacent leg.', 'Hypotenuse: √(' + a + '² + ' + b + '²) = ' + M(radS(o, r)) + '. ' + w + ' α = ' + M(num + '/(' + radS(o, r) + ')') + ' = ' + M(ans) + '.');
    }
    let a, b; do { a = ri(2, 8); b = ri(2, 8); } while (a === b || gcd(a, b) > 1 && l === 0 || Number.isInteger(Math.sqrt(a * a + b * b))); const h2 = a * a + b * b; const [o, r] = sqrtSplit(h2); const which = pick(['sin', 'cos']);
    const num = which === 'sin' ? a : b; const g = gcd(num, o); const nn = num / g, dd = o / g; // ratio = nn/(dd*sqrt r) = nn*sqrt(r)/(dd*r)
    const den = dd * r; const gg = gcd(nn, den); const ans = (nn / gg === 1 ? '' : nn / gg) + '√' + r + '/' + (den / gg);
    return ex(p('In a right-angled triangle the legs are ' + a + ' and ' + b + ' (angle α is opposite the leg ' + a + '). Calculate <b>' + which + ' α</b> exactly, without a root in the denominator. (Type for example <b>' + (ans === '3√7/7' ? '2√7/7' : '3√7/7') + '</b>.)'), ans, 'root', 'First the hypotenuse: √(' + a + '² + ' + b + '²) = ' + M(radS(o, r)) + '. Then ' + (which === 'sin' ? 'opposite ÷ hypotenuse' : 'adjacent ÷ hypotenuse') + '. Rationalise the denominator.', 'Hypotenuse: √(' + a + '² + ' + b + '²) = √' + h2 + (o > 1 ? ' = ' + M(radS(o, r)) : '') + '. ' + which + ' α = ' + M(num + '/(' + radS(o, r) + ')') + ' = ' + M(ans) + '.');
  },
  function exactTrigValue(l) {
    const V = [['sin 30°', '1/2'], ['cos 60°', '1/2'], ['sin 60°', '√3/2'], ['cos 30°', '√3/2'], ['tan 30°', '√3/3'], ['tan 60°', '√3'], ['sin 45°', '√2/2'], ['cos 45°', '√2/2'], ['tan 45°', '1']]; const q = pick(V); const all = ['1/2', '√3/2', '√3/3', '√3', '√2/2', '1'];
    return ch(p('What is the exact value of <b>' + q[0] + '</b>?'), M(q[1]), shuffle(all.filter(x => x !== q[1])).slice(0, 3).map(x => M(x)), 'Use the 30°-60°-90° triangle (sides 1 : √3 : 2) or the 45°-45°-90° triangle (sides 1 : 1 : √2).', q[0] + ' = ' + M(q[1]) + '.');
  }
);
G['2.5'].push(function slopeRun(l) {
  const pct = pick([5, 8, 10, 12, 14, 20]); const rise = pick([10, 15, 20, 25, 30]); const run = rise * 100 / pct; if (l === 0 && !Number.isInteger(run)) return G['2.5'].find(g => g.name === 'slopeRun')(l);
  if (l >= 2) {   // spicy: how long is the road itself?
    const L = Math.sqrt(run * run + rise * rise);
    return nu(p('A road has a slope of <b>' + pct + '%</b>. It rises <b>' + rise + ' m</b>. How long is the road itself (along the slope), in m, 1 decimal?'), Math.round(L * 10) / 10, 'First the horizontal distance: run = rise ÷ (slope% ÷ 100). Then Pythagoras.', 'Run = ' + rise + ' ÷ ' + (pct / 100) + ' = ' + f(Math.round(run * 100) / 100) + ' m.<br>Road = √(' + f(Math.round(run * 100) / 100) + '² + ' + rise + '²) ≈ ' + f(Math.round(L * 10) / 10) + ' m.', { tol: .051 });
  }
  return nu(p('A road has a slope of <b>' + pct + '%</b>. It rises <b>' + rise + ' m</b>. What is the horizontal distance (in m, 1 decimal)?'), Math.round(run * 10) / 10, 'slope % = rise ÷ run × 100%. So run = rise ÷ (slope% ÷ 100).', 'Run = ' + rise + ' ÷ ' + (pct / 100) + ' ≈ ' + f(Math.round(run * 10) / 10) + ' m.');
});


/* ---------- click-on-the-grid (drawing) questions ---------- */
const GR = NX.gridSVG, CLP = NX.clipLine;
const ptT = (x, y) => '(' + f(x) + ', ' + f(y) + ')';
const clickQ = (html, targets, reveal, hint, steps, valid, extra) => Object.assign({ type: 'click', html, ans: targets, targets, reveal: reveal || { segs: [], pts: targets }, hint, steps, valid }, extra || {});
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
G['2.1'].push(function clickSimilarRect(l) {
  for (;;) {
    const w = ri(2, 4) * (l === 2 ? 2 : 1), h = ri(2, 3) * (l === 2 ? 2 : 1), k = l === 0 ? 2 : l === 1 ? pick([2, 3]) : pick([1.5, 2.5, 3]);
    const x0 = ri(0, 2), y0 = ri(0, 2), X = x0 + w * k, Y = y0 + h * k;
    if (!Number.isInteger(w * k) || !Number.isInteger(h * k) || X > 12 || Y > 12 || w + x0 > 12) continue;
    const corners = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
    return clickQ(p('Rectangle ABCD has its lower-left corner at ' + ptT(x0, y0) + ' and sides of ' + w + ' and ' + h + '. Rectangle EFGH is <b>similar</b> to ABCD with scale factor <b>' + f(k) + '</b> and has the same lower-left corner. Click the <b>upper-right corner</b> of EFGH.') +
      GR({ xmin: 0, xmax: 12, ymin: 0, ymax: 12, click: true, polys: [{ pts: corners }] }), [[X, Y]], { segs: [{ a: [x0, y0], b: [X, y0] }, { a: [X, y0], b: [X, Y] }, { a: [X, Y], b: [x0, Y] }, { a: [x0, Y], b: [x0, y0] }], pts: [[X, Y]] },
      'Multiply the width and the height of ABCD by the scale factor. Then go that far to the right and up from the lower-left corner.',
      'Width of EFGH: ' + w + ' × ' + f(k) + ' = ' + f(w * k) + '. Height: ' + h + ' × ' + f(k) + ' = ' + f(h * k) + '. The upper-right corner is ' + ptT(x0, y0) + ' + (' + f(w * k) + ', ' + f(h * k) + ') = ' + ptT(X, Y) + '.');
  }
});

G['2.5'].push(function clickSlope(l) {
  const pct = pick([20, 25, 40, 50, 60, 75]), r = 12;
  const g = gcd(pct, 100), sx = 100 / g, sy = pct / g;
  const pts = []; for (let k = 1; k * sx <= r && k * sy <= r; k++) pts.push([k * sx, k * sy]);
  const ln = CLP([0, 0], [sx, sy], 0, r, 0, r);
  return clickQ(p('A road starts at O = (0, 0) and has a slope of <b>' + pct + '%</b>. Click a point on the road. (The point has whole-number coordinates and x &gt; 0.)') + GR({ xmin: 0, xmax: r, ymin: 0, ymax: r, click: true, pts: [{ x: 0, y: 0, label: 'O', color: '#345' }] }), [pts[0]], { segs: [{ a: ln.a, b: ln.b }], pts },
    'A slope of ' + pct + '% means: rise ÷ run = ' + pct + '/100. Simplify that fraction to see how many steps up for each step to the right.',
    'slope = ' + pct + '/100 = ' + sy + '/' + sx + '. So for every ' + sx + ' to the right you go ' + sy + ' up. For example ' + ptT(sx, sy) + ' (green line).',
    u => u.length === 1 && u[0][0] > 0 && u[0][1] * 100 === pct * u[0][0]);
});

const SECTIONS = [
  { id: '2.1', title: '2.1 Similarity', sub: 'Similar figures, the scale factor, calculating sides' },
  { id: '2.2', title: '2.2 Right-angled triangles', sub: 'Similar triangles (aa, sss, ssr), similarity and right-angled triangles' },
  { id: '2.3', title: '2.3 Trigonometric ratios', sub: 'Opposite side, adjacent side, hypotenuse; sine, cosine and tangent' },
  { id: '2.4', title: '2.4 Trigonometric calculations', sub: 'The length of a side, the size of an angle' },
  { id: '2.5', title: '2.5 Applications', sub: 'Angle of inclination and slope percentage, trigonometry in two- and three-dimensional space' }
];
const ALL = sec => (G[sec] || []).map(fn => [sec, fn.name]), ALLX = sec => (XG[sec] || []).map(fn => [sec, fn.name]);
const nm = (sec, names) => names.map(n => [sec, n]);
const L = (id, title, sub, date, gens, xg, extra) => Object.assign({ id, title, sub, date, gens, xg }, extra || {});
const LESSONS = [
  L('L0', 'Lesson · 2.1 Similarity', '2.1', null, nm('2.1', ['quadAngle', 'polySide', 'similarFigures', 'aspectRatio', 'clickSimilarRect']), nm('2.1', ['insideRect', 'twoFactors'])),
  L('L0b', 'Lesson · 2.2 Right-angled triangles', '2.2', null, nm('2.2', ['missingAngle', 'anglePair', 'aaOrSss', 'similarSide', 'matchingOrder', 'pythSimilar', 'rightSimilar', 'specialTriangle']), nm('2.2', ['ratioTable', 'nestedTri', 'shadow'])),
  L('L1', 'Lesson · 2.3 A Trigonometric ratios', 'Thu 1 Oct', '2026-10-01', nm('2.3', ['whichSide', 'soh', 'ratioFromTriangle']), nm('2.3', ['tanRatioSide', 'exactTrig'])),
  L('L2', 'Lesson · 2.3 B Trigonometric ratios', 'Fri 2 Oct', '2026-10-02', nm('2.3', ['sameAngleSame', 'ratioFromTriangle', 'tanFromSinCos', 'identity']), nm('2.3', ['sinHyp', 'tanRatioSide'])),
  L('L3', 'Lesson · 2.3 C Trigonometric ratios', 'Tue 6 Oct', '2026-10-06', nm('2.3', ['soh', 'ratioFromTriangle', 'tanFromSinCos', 'identity', 'exactRatios', 'exactTrigValue']), ALLX('2.3')),
  L('L4', 'Lesson · 2.4 A Trigonometric calculations: sides', 'Thu 8 Oct', '2026-10-08', nm('2.4', ['sideKnownHyp', 'sideTan', 'hypFromSide', 'thirdAngle']), nm('2.4', ['ladder', 'bothSides'])),
  L('L5', 'Lesson · 2.4 B Trigonometric calculations: angles', 'Fri 9 Oct', '2026-10-09', nm('2.4', ['angleInverse', 'angleFromTwo', 'thirdAngle']), nm('2.4', ['angleOfElevation', 'ladder'])),
  L('L6', 'Lesson · 2.5 A Applications: slope and auxiliary lines', 'Tue 27 Oct', '2026-10-27', nm('2.5', ['slopePct', 'clickSlope', 'slopeToAngle', 'slopeRun', 'angleToSlope', 'steeper', 'isoscelesBase', 'isoscelesAngle']), nm('2.5', ['slopeLength', 'triangleAltitude'])),
  L('L7', 'Lesson · 2.5 B Applications: trigonometry in three-dimensional space', 'Thu 29 Oct', '2026-10-29', nm('2.5', ['cuboidDiag', 'pyramidAngle', 'isoscelesAngle']), nm('2.5', ['cubeAngle', 'triangleAltitude'])),
  L('L8', 'Revision · mock test chapters 1 and 2', 'Fri 30 Oct', '2026-10-30', [].concat(...['2.1', '2.2', '2.3', '2.4', '2.5'].map(ALL)), [].concat(...['2.1', '2.2', '2.3', '2.4', '2.5'].map(ALLX)), { rev: true })
];
/* slope percentages: the % sign is demanded */
G['2.5'] = G['2.5'].map(f => { if (!['slopePct', 'angleToSlope'].includes(f.name)) return f; const w = function (l) { const q = f(l); if (q.type === 'num') q.pct = true; return q; }; Object.defineProperty(w, 'name', { value: f.name }); return w; });
return { key: 'nx-3vt-ch2-v1', SECTIONS, LESSONS, G, XG, TEST: { skip: ['whichSide', 'sameAngleSame', 'exactTrigValue', 'thirdAngle', 'anglePair', 'matchingOrder', 'missingAngle'] }, defaultMode: 'lesson' };
}))(NX,{"cls": "3VT"}));
window.Ch3.GOALS=[["2.1", "I can tell whether figures are similar and find missing angles and sides", ["quadAngle", "polySide", "similarFigures", "aspectRatio", "insideRect", "twoFactors", "clickSimilarRect"]], ["2.2", "I can find a scale factor and a missing side of similar triangles", ["scaleFactor", "similarSide", "pythSimilar", "ratioTable", "areaFactor", "shadow", "nestedTri"], "Match corresponding sides: same position in the figure."], ["2.2", "I can prove that triangles are similar (aa, sss, ssr)", ["missingAngle", "aaOrSss", "anglePair", "matchingOrder", "rightSimilar"]], ["2.2", "I can use the sides of 30°-60°-90° and 45°-45°-90° triangles", ["specialTriangle"]], ["2.3", "I can name the sides of a right triangle and write sine, cosine and tangent as ratios", ["whichSide", "ratioFromTriangle", "soh", "sameAngleSame", "exactRatios", "exactTrigValue"], "SOH CAH TOA: sin = opposite/hypotenuse, cos = adjacent/hypotenuse, tan = opposite/adjacent."], ["2.3", "I can use sin² + cos² = 1 and tan = sin/cos", ["tanFromSinCos", "identity", "tanRatioSide", "sinHyp", "exactTrig"]], ["2.4", "I can calculate a side of a right triangle with sin, cos or tan", ["sideKnownHyp", "sideTan", "hypFromSide", "thirdAngle", "ladder", "bothSides"], "Check that your calculator is in degree mode."], ["2.4", "I can calculate an angle of a right triangle", ["angleInverse", "angleFromTwo", "angleOfElevation"]], ["2.5", "I can work with slopes and percentages", ["slopePct", "slopeToAngle", "angleToSlope", "steeper", "slopeRun", "slopeLength", "clickSlope"]], ["2.5", "I can use auxiliary lines and trigonometry in solids", ["isoscelesBase", "isoscelesAngle", "cuboidDiag", "pyramidAngle", "cubeAngle", "triangleAltitude"]]];

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};