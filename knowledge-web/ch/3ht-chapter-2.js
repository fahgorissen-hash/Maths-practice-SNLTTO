(window.KWC=window.KWC||{})["3ht-chapter-2"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"aaOrSss": "2.2 ex. 30, 32", "altitudeArea": "2.4 ex. 54", "altitudeHyp": "2.4 ex. 53", "anglePair": "2.2 ex. 20", "areaFactor": "2.1 ex. 8", "aspectRatio": "2.9 ex. 77", "bisectAngle": "2.3 ex. 36", "bisectedFull": "2.3 ex. 36", "circumEqual": "2.5 ex. 69", "circumPlace": "2.5 ex. 73", "circumRadius": "2.5 ex. 69", "circumWhich": "2.5 ex. 67", "clickAngleBisector": "2.3 ex. 36", "clickCircumcentre": "2.5 ex. 68", "clickPerpBisector": "2.3 ex. 41", "clickSimilarRect": "2.1 ex. 8", "closerTo": "2.3 ex. 46", "equidistantPoint": "2.3 ex. 36, 40", "insideRect": "2.1 ex. 14", "matchingOrder": "2.2 ex. 21", "missingAngle": "2.2 ex. 26", "nestedTri": "2.2 ex. 27, 28", "orthoPlace": "2.4 ex. 51", "polySide": "2.1 ex. 13", "pythSimilar": "2.2 ex. 22", "quadAngle": "2.1 ex. 9", "ratioTable": "2.2 ex. 26, 28", "rightCircumcentre": "2.5 ex. 71", "scaleFactor": "2.1 ex. 8", "shadow": "2.2 ex. 33", "sidesNotSimilar": "2.2 ex. 30", "similarFigures": "2.1 ex. 7, 8", "similarSide": "2.2 ex. 22", "triangleBis": "2.3 ex. 39", "trueFalseBis": "2.3 ex. 41", "twoAltitudes": "2.4 ex. 53", "twoBisectors": "2.5 ex. 67", "twoFactors": "2.1 ex. 8", "whichLine": "2.4 ex. 50", "whichWord": "2.3 ex. 41"};
window.Ch3=NX.engine((/* 3HT Chapter 2: geometric reasoning (book: H3-TTO ch 2). */
(function (NX, P) {
const { ri, pick, shuffle, nz, f, gcd, M, fmtNum } = NX;
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const PL = (l, arr) => { const n = arr.length; if (l === undefined || l === 'mix') return pick(arr); l = Math.min(l, 2); const k = Math.max(2, Math.ceil(n * .6)); return pick(l === 0 ? arr.slice(0, k) : l === 1 ? arr.slice(Math.floor((n - k) / 2), Math.floor((n - k) / 2) + k + 1) : arr.slice(n - k)); };
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps }, extra || {}); };
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const pt = (html, ans, hint, steps) => ({ type: 'point', html, ans, hint, steps });
const p = x => '<p>' + x + '</p>';
const G = {}, XG = {};
const svg = (w, h, body) => '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" role="img" xmlns="http://www.w3.org/2000/svg" style="max-width:' + Math.min(w, 340) + 'px">' + body + '</svg>';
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
    const r = PL(l, [[4, 3], [3, 2], [5, 4], [16, 9], [16, 10]]); const m = ri(2, 6) * 100; const wNew = r[0] * ri(2, 9) * 10; return nu(p('A photo has ratio width : height = ' + r[0] + ' : ' + r[1] + '. It is printed with a width of ' + wNew + ' mm and keeps the same shape. How high is the print (in mm)? Round your answer to 1 decimal place if needed.'), Math.round(wNew * r[1] / r[0] * 10) / 10, 'The printed photo is similar to the original: height = width × ' + r[1] + '/' + r[0] + '.', wNew + ' × ' + r[1] + ' ÷ ' + r[0] + ' = ' + f(Math.round(wNew * r[1] / r[0] * 10) / 10) + ' mm.', { tol: .06 });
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
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + b + '° and ' + c + '°.', r: 'Yes, similarity postulate aa' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + sides2.join(', ') + ' cm.', r: 'No' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + sides.map(x => x * 2).join(', ') + ' cm.', r: 'Yes, similarity postulate sss' },
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + (a + 10) + '° and ' + b + '°.', r: 'No' }
    ];
    if (l >= 2 && Math.abs(a - b) === 5) return aaOrSss(l);
    const sh = shuffle(sides.map(x => x * 1.5)), bad = sides.map(x => x * 1.5); bad[2] += 1.5;
    const cases2 = [   // spicy: calculate the third angle first, or the sides are in another order
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + c + '° and ' + a + '°.', r: 'Yes, similarity postulate aa' },
      { q: 'Triangle 1 has angles ' + a + '° and ' + b + '°. Triangle 2 has angles ' + c + '° and ' + (b + 5) + '°.', r: 'No' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + sh.map(f).join(', ') + ' cm.', r: 'Yes, similarity postulate sss' },
      { q: 'Triangle 1 has sides ' + sides.join(', ') + ' cm. Triangle 2 has sides ' + shuffle(bad).map(f).join(', ') + ' cm.', r: 'No' }
    ];
    const cs = pick(l >= 2 ? cases2 : cases); return ch(p('Are the two triangles similar? ' + cs.q), cs.r, ['Yes, similarity postulate aa', 'Yes, similarity postulate sss', 'No'].filter(x => x !== cs.r), 'aa: two equal angles are enough (the third is then equal too). sss: all three sides must have the same ratio.', cs.r === 'No' ? 'The angles or the ratios of the sides are not all equal: not similar.' : 'This is a ' + cs.r.slice(5) + ' case: similar.');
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
    return nu(p('A person of ' + h + ' m casts a shadow of ' + s + ' m. At the same moment the shadow of a tree is <b>' + d + ' m longer</b> than the shadow of the person. How tall is the tree (in m)? <small>(Round your answer to 2 decimal places if needed.)</small>'), H, 'First the length of the tree\'s shadow. The sun makes two similar triangles: use the ratio height : shadow.', 'Shadow of the tree = ' + s + ' + ' + d + ' = ' + f(S) + ' m. Height = ' + h + ' ÷ ' + s + ' × ' + f(S) + ' = ' + f(H) + ' m.', { tol: .01 });
  },
  function nestedTri(l) {
    const a = 2 * ri(1, 4), k = pick([1.5, 2.5, 3, 4]), w = 2 * ri(2, 5), db = a * (k - 1);
    return nu(p('In triangle ABC, DE ∥ BC with D on AB and E on AC. AD = ' + a + ', DE = ' + w + ' and BC = ' + f(w * k) + '. Calculate <b>DB</b>.'), db, 'Triangle ADE ~ triangle ABC (aa). Find AB with the scale factor, then DB = AB − AD.', 'Scale factor = ' + f(w * k) + ' ÷ ' + w + ' = ' + f(k) + '. AB = ' + a + ' × ' + f(k) + ' = ' + f(a * k) + '. DB = ' + f(a * k) + ' − ' + a + ' = ' + f(db) + '.', { tol: .001 });
  }
];

/* ---------- 2.3 Bisectors ---------- */
G['2.3'] = [
  function bisectAngle(l) {
    if (l >= 2) {   // spicy: two bisectors, and reversed
      const q = ri(9, 38), a = 4 * q, big = Math.random() < .5;
      return nu(p('BD is the bisector of ∠ABC. BE is the bisector of ∠ABD. ' + (big ? '∠EBC = <b>' + 3 * q + '°</b>' : '∠EBD = <b>' + q + '°</b>') + '. How big is <b>∠ABC</b>?'), a, 'Make a sketch. BD cuts ∠ABC into two equal parts, and BE cuts one of those parts into two equal parts again.', big ? '∠ABC has 4 equal small parts, and ∠EBC is 3 of them. One part: ' + 3 * q + ' ÷ 3 = ' + q + '°. ∠ABC = 4 · ' + q + ' = ' + a + '°.' : '∠ABD = 2 · ' + q + ' = ' + 2 * q + '°. ∠ABC = 2 · ' + 2 * q + ' = ' + a + '°.', { needStep: true, ansText: a + '°' });
    }
    const a = ri(20, 80) * 2; return nu(p('The angle bisector of ∠ABC = <b>' + a + '°</b> is the line BD. How big is ∠ABD (in °)?'), a / 2, 'An angle bisector cuts the angle into two equal parts.', a + ' ÷ 2 = ' + a / 2 + '°.');
  },
  function whichWord(l) {
    const q = pick([['A line that cuts the space between two arms into two equal parts.', 'angle bisector'], ['A line that makes a right angle with AB and goes through the middle of AB.', 'perpendicular bisector'], ['The set of points that are the same distance from point A and point B.', 'perpendicular bisector'], ['The set of points that are the same distance from two lines that meet.', 'angle bisector']]);
    return ch(p('Which word fits? <i>' + q[0] + '</i>'), q[1], ['angle bisector', 'perpendicular bisector', 'altitude'].filter(x => x !== q[1]), 'Equidistant from two points: perpendicular bisector. Equidistant from two lines (arms): angle bisector.', q[1] + '.');
  },
  function equidistantPoint(l) {
    if (l >= 2) {   // spicy: then use Pythagoras
      const [x, y, z] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [8, 6, 10], [12, 5, 13], [9, 12, 15], [12, 9, 15]]);
      if (Math.random() < .5) return nu(p('Point P lies on the perpendicular bisector of AB. AB = <b>' + 2 * x + ' cm</b> and PA = <b>' + z + ' cm</b>. How far is P from line AB (in cm)?'), y, 'Make a sketch. The perpendicular bisector goes through M, the middle of AB, and makes a right angle with AB.', 'AM = ' + 2 * x + ' ÷ 2 = ' + x + ' cm. PM² = ' + z + '² − ' + x + '² = ' + z * z + ' − ' + x * x + ' = ' + y * y + ', so PM = ' + y + ' cm.', { needStep: true, subs: [] });
      return nu(p('Point P lies on the bisector of ∠ABC. The distance from P to arm BA is <b>' + x + ' cm</b>. PB = <b>' + z + ' cm</b>. Point Q lies on arm BC, and PQ is perpendicular to BC. How long is <b>BQ</b> (in cm)?'), y, 'Every point on the angle bisector has the same distance to both arms, so you know PQ. Make a sketch of triangle PQB.', 'PQ = ' + x + ' cm. BQ² = ' + z + '² − ' + x + '² = ' + z * z + ' − ' + x * x + ' = ' + y * y + ', so BQ = ' + y + ' cm.', { needStep: true, subs: [] });
    }
    const d = ri(3, 12); const pb = Math.random() < .5; return nu(p(pb ? 'Point P lies on the perpendicular bisector of AB. PA = <b>' + d + ' cm</b>. How long is PB (in cm)?' : 'Point P lies on the bisector of angle ∠ABC. The distance from P to arm BA is <b>' + d + ' cm</b>. What is the distance from P to arm BC (in cm)?'), d, pb ? 'Every point on the perpendicular bisector has the same distance to A and B.' : 'Every point on the angle bisector has the same distance to both arms.', 'The answer is ' + d + ' cm.');
  },
  function closerTo(l) {
    const A = LR(l, 0, 4) * 2, B = A + LR(l, 2, 5) * 2; const m = (A + B) / 2; const x = pick([m - 1, m + 1, m - 2, m + 2].map(Math.round)); const right = x < m ? 'A' : 'B';
    if (x === m) return G['2.3'][3](l);
    return ch(p('On a number line A = ' + A + ' and B = ' + B + '. The perpendicular bisector of AB is at ' + m + '. Is the point ' + x + ' closer to A or to B?'), right, ['A', 'B', 'Equally far'].filter(y => y !== right), 'The perpendicular bisector is the border: on A\'s side you are closer to A.', x + ' is on the ' + (x < m ? 'left' : 'right') + ' of ' + m + ', so closer to ' + right + '.');
  },
  function trueFalseBis(l) {
    const S = [['The perpendicular bisector of AB passes through the midpoint of AB.', true], ['A point on the angle bisector is always the same distance from A and B.', false], ['The perpendicular bisector of AB makes a 90° angle with AB.', true], ['An angle bisector divides the angle into two angles that are equal.', true], ['Every point on the perpendicular bisector of AB is closer to A than to B.', false]];
    const t = pick(S); return ch(p('True or false? <b>' + t[0] + '</b>'), t[1] ? 'True' : 'False', [t[1] ? 'False' : 'True'], 'Think of the construction with the compass.', '“' + t[0].replace(/\.$/, '') + '” is ' + (t[1] ? 'true' : 'false') + '.');
  }
];
XG['2.3'] = [
  function bisectedFull(l) {
    let a, b, c, d, x; do { a = ri(2, 5); c = ri(a + 1, 8); x = ri(5, 20); b = ri(-10, 30); d = (a - c) * x + b; } while (a * x + b < 10 || a * x + b > 80 || d === 0);
    const L = a + 'x ' + (b < 0 ? '− ' + -b : '+ ' + b), Rr = c + 'x ' + (d < 0 ? '− ' + -d : '+ ' + d), h = a * x + b;
    return nu(p('BD bisects ∠ABC. ∠ABD = <b>(' + L + ')°</b> and ∠DBC = <b>(' + Rr + ')°</b>. How big is ∠ABC (in °)?'), 2 * h, 'A bisector makes two equal angles: ' + L + ' = ' + Rr + '. Solve for x first.', L + ' = ' + Rr + ' gives x = ' + x + '. ∠ABD = ' + h + '°, so ∠ABC = 2 × ' + h + ' = ' + 2 * h + '°.');
  },
  function triangleBis(l) {
    const a = ri(2, 6) * 10, b = ri(2, 6) * 10; const c = 180 - a - b; if (c <= 20) return XG['2.3'][1](l);
    return nu(p('In triangle ABC, ∠A = ' + a + '° and ∠B = ' + b + '°. The bisector of ∠C meets AB in D. How big is ∠ACD (in °)?'), c / 2, 'First calculate ∠C with the angle sum. Then halve it.', '∠C = 180 − ' + a + ' − ' + b + ' = ' + c + '°, half is ' + c / 2 + '°.');
  }
];

/* ---------- 2.4 Altitudes (medians are not in the 2026-27 study guide) ---------- */
G['2.4'] = [
  function orthoPlace(l) {
    const t = pick([['an acute triangle (all angles less than 90°)', 'inside the triangle'], ['a right-angled triangle', 'at the vertex of the right angle'], ['an obtuse triangle (one angle more than 90°)', 'outside the triangle']]);
    return ch(p('Where is the <b>orthocentre</b> of ' + t[0] + '?'), t[1], ['inside the triangle', 'at the vertex of the right angle', 'outside the triangle'].filter(x => x !== t[1]), 'The orthocentre is where the three altitudes meet. For an obtuse triangle you must extend the sides.', t[1] + '.');
  },
  function altitudeArea(l) {
    if (l >= 2) {   // spicy: the altitude is not given
      const [x, h, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [8, 6, 10], [12, 5, 13], [9, 12, 15], [12, 9, 15], [7, 24, 25]]);
      return nu(p('Isosceles triangle ABC has base AB = <b>' + 2 * x + ' cm</b>, and AC = BC = <b>' + c + ' cm</b>. Calculate the area of the triangle (in cm²).'), x * h, 'Make a sketch and draw the altitude from C. It cuts the base into two equal parts.', 'Half the base: ' + 2 * x + ' ÷ 2 = ' + x + ' cm. Altitude: √(' + c + '² − ' + x + '²) = √' + h * h + ' = ' + h + ' cm. Area = ½ × ' + 2 * x + ' × ' + h + ' = ' + x * h + ' cm².', { needStep: true, subs: [] });
    }
    const b = LR(l, 3, 10) * 2, h = LR(l, 2, 8); return nu(p('A triangle has a base of <b>' + b + ' cm</b> and the altitude to that base is <b>' + h + ' cm</b>. What is its area (in cm²)?'), b * h / 2, 'Area = ½ × base × altitude.', '½ × ' + b + ' × ' + h + ' = ' + b * h / 2 + ' cm².');
  },
  function twoAltitudes(l) {
    if (l >= 2) {   // spicy: the altitude to the hypotenuse
      const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [15, 20, 25], [12, 16, 20]]), v = Math.round(a * b / c * 10) / 10, exact = Math.abs(v - a * b / c) < 1e-9;
      return nu(p('Triangle ABC has a right angle at C. AC = <b>' + b + ' cm</b> and BC = <b>' + a + ' cm</b>. Calculate the length of the altitude from C to AB (in cm).' + (exact ? '' : ' Round your answer to 1 decimal place.')), v, 'Calculate the area with the two sides at the right angle. Then use AB as the base. You find AB with Pythagoras.', 'Area = ½ × ' + a + ' × ' + b + ' = ' + a * b / 2 + ' cm². AB = √(' + a + '² + ' + b + '²) = ' + c + ' cm. ½ × ' + c + ' × h = ' + a * b / 2 + ', so h = ' + a * b + ' ÷ ' + c + (exact ? ' = ' : ' ≈ ') + v + ' cm.', { needStep: true, subs: [], tol: exact ? 1e-9 : .051 });
    }
    const b = LR(l, 3, 8) * 2, h = LR(l, 3, 8); const b2 = pick([4, 5, 6, 8, 10].filter(x => (b * h) % x === 0 && x !== b && x > h)); if (!b2) return G['2.4'][1](l);
    return nu(p('A triangle has area ' + b * h / 2 + ' cm². The altitude to side a = ' + b + ' cm is ' + h + ' cm. How long is the altitude to the side of ' + b2 + ' cm (in cm)?'), b * h / b2, 'The area is the same, whichever side you use as the base: ½ × a × h_a = ½ × b × h_b.', 'h = ' + b + ' × ' + h + ' ÷ ' + b2 + ' = ' + f(b * h / b2) + ' cm.');
  },
  function whichLine(l) {
    const q = pick([['A line segment from a vertex, perpendicular to the opposite side.', 'altitude'], ['The point where the three altitudes meet.', 'orthocentre'], ['A line through the middle of a side that makes a right angle with that side.', 'perpendicular bisector'], ['A line that cuts the space between two arms into two equal parts.', 'angle bisector']]);
    return ch(p('Which word fits? <i>' + q[0] + '</i>'), q[1], ['altitude', 'orthocentre', 'perpendicular bisector', 'angle bisector'].filter(x => x !== q[1]), 'An altitude starts at a vertex and makes 90° with the opposite side. The altitudes meet in the orthocentre.', q[1] + '.');
  }
];
XG['2.4'] = [
  function altitudeHyp(l) {
    const k = pick([1, 2, 3, 4]), t = pick([[3, 4], [4, 3]]).map(x => x * k).concat([5 * k]), area = t[0] * t[1] / 2, hc = Math.round(area * 2 / t[2] * 10) / 10;
    return nu(p('Triangle ABC has a right angle at A. AB = <b>' + t[0] + ' cm</b>, AC = <b>' + t[1] + ' cm</b> and BC = <b>' + t[2] + ' cm</b>. Calculate the length of the altitude from A to side BC (in cm).'), hc, 'First calculate the area with the two legs AB and AC. Then use BC as the base: ½ × BC × altitude = area.', 'Area = ½ × ' + t[0] + ' × ' + t[1] + ' = ' + f(area) + ' cm². With base BC: ½ × ' + t[2] + ' × h = ' + f(area) + ', so h = ' + f(area * 2) + ' ÷ ' + t[2] + ' = ' + f(hc) + ' cm.');
  }
];

/* ---------- 2.5 Circumscribed circle (study guide: ex 67-69) ---------- */
const LV2 = l => typeof l === 'number' ? Math.min(l, 2) : 1;
const perpDir = (a, b) => [-(b[1] - a[1]), b[0] - a[0]];
G['2.5'] = [
  function circumWhich(l) {
    const q = pick([
      ['The centre of the circumscribed circle of a triangle is the point of intersection of the three …', 'perpendicular bisectors of the sides', ['angle bisectors', 'altitudes']],
      ['The circumscribed circle of a triangle goes through …', 'the three vertices of the triangle', ['the midpoints of the three sides', 'the orthocentre of the triangle']],
      ['M is the point of intersection of the perpendicular bisectors of triangle ABC. Why is MA = MB = MC?', 'Every point on a perpendicular bisector is the same distance from both ends of that side', ['Every point on an angle bisector is the same distance from both arms', 'M is the midpoint of every side']]]);
    return ch(p(q[0]), q[1], q[2], 'A point on the perpendicular bisector of AB is the same distance from A and from B. The circle around a triangle needs a centre that is the same distance from all three vertices.', 'The answer is: ' + q[1] + '.');
  },
  function circumEqual(l) {
    const v = pick(['P', 'Q', 'R']), w = pick(['P', 'Q', 'R'].filter(x => x !== v));
    if (LV2(l) === 0 || Math.random() < .5) { const d = ri(3, 12); return nu(p('M is the centre of the circumscribed circle of triangle PQR. M' + v + ' = <b>' + d + ' cm</b>. How long is M' + w + ' (in cm)?'), d, 'The circle goes through P, Q and R, so MP, MQ and MR are all radii.', 'MP = MQ = MR = radius, so M' + w + ' = ' + d + ' cm.', { noStep: true }); }
    const D = ri(3, 12) * 2; return nu(p('The circumscribed circle of triangle PQR has a diameter of <b>' + D + ' cm</b>. M is its centre. How long is M' + w + ' (in cm)?'), D / 2, 'M' + w + ' is a radius. The radius is half the diameter.', 'radius = ' + D + ' ÷ 2 = ' + D / 2 + ' cm, so M' + w + ' = ' + D / 2 + ' cm.', { noStep: true });
  },
  function twoBisectors(l) {
    return ch(p('You want to find the centre M of the circumscribed circle of a triangle. What is the <b>least</b> number of perpendicular bisectors you have to draw?'), '2', ['1', '3'], 'Two lines already meet in one point. The third perpendicular bisector goes through that same point.', 'Draw two perpendicular bisectors; their point of intersection is M. The third one also goes through M, so you can use it as a check.');
  },
  function circumPlace(l) {
    const t = pick([['an acute triangle (all angles less than 90°)', 'inside the triangle'], ['a right-angled triangle', 'on the hypotenuse (at its midpoint)'], ['an obtuse triangle (one angle more than 90°)', 'outside the triangle']]);
    return ch(p('Where is the centre of the circumscribed circle of ' + t[0] + '?'), t[1], ['inside the triangle', 'on the hypotenuse (at its midpoint)', 'outside the triangle'].filter(x => x !== t[1]), 'Draw a triangle of this kind and two perpendicular bisectors. Look where they meet.', 'For ' + t[0] + ' the centre is ' + t[1] + '.');
  },
  function clickCircumcentre(l) {
    const lv = LV2(l), r = 7, R2 = lv === 0 ? [25] : lv === 1 ? [25, 10, 13] : [25, 10, 13, 5, 17];
    let A, B, C, M;
    for (;;) {
      const q = pick(R2), on = []; for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (x * x + y * y === q) on.push([x, y]);
      M = [ri(-2, 2), ri(-2, 2)]; const s = shuffle(on.slice()).slice(0, 3).map(d => [M[0] + d[0], M[1] + d[1]]);
      if (s.some(z => Math.abs(z[0]) > r || Math.abs(z[1]) > r)) continue;
      [A, B, C] = s; if (Math.abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) < 10) continue; break;
    }
    const ln = (a, b) => CLP([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], perpDir(a, b), -r, r, -r, r), l1 = ln(A, B), l2 = ln(B, C);
    return clickQ(p('Click the <b>centre of the circumscribed circle</b> of triangle ABC.') + GR({ xmin: -r, xmax: r, ymin: -r, ymax: r, click: true, polys: [{ pts: [A, B, C] }], pts: [{ x: A[0], y: A[1], label: 'A' }, { x: B[0], y: B[1], label: 'B' }, { x: C[0], y: C[1], label: 'C' }] }), [M],
      { segs: [l1, l2].filter(Boolean).map(z => ({ a: z.a, b: z.b })), pts: [M] },
      'Draw (in your head or on paper) the perpendicular bisectors of two sides. Where they cross is the centre: it is the same distance from A, B and C.',
      'The perpendicular bisectors of AB and BC (green lines) meet in M' + ptT(M[0], M[1]) + '. Check: MA, MB and MC are all ' + (r2 => Number.isInteger(Math.sqrt(r2)) ? Math.sqrt(r2) : '√' + r2)((A[0] - M[0]) ** 2 + (A[1] - M[1]) ** 2) + ' long.');
  }
];
XG['2.5'] = [
  function rightCircumcentre(l) {
    const x1 = ri(-6, 2), y1 = ri(-6, 2), x2 = x1 + 2 * ri(1, 4), y2 = y1 + 2 * ri(1, 4), m = [(x1 + x2) / 2, (y1 + y2) / 2];
    return pt(p('Triangle ABC has A(' + x1 + ', ' + y1 + '), B(' + x2 + ', ' + y1 + ') and C(' + x1 + ', ' + y2 + '). The angle at A is 90°. Calculate the centre M of the circumscribed circle. Type for example <b>(3, -1)</b>.'), m, 'In a right-angled triangle the perpendicular bisectors meet on the hypotenuse, at its midpoint.', 'The hypotenuse is BC. M is its midpoint.<br>x = (' + x2 + ' + ' + (x1 < 0 ? '(' + x1 + ')' : x1) + ') / 2 = ' + m[0] + '<br>y = (' + y1 + ' + ' + (y2 < 0 ? '(' + y2 + ')' : y2) + ') / 2 = ' + m[1] + '<br>M = (' + m.join(', ') + ')');
  },
  function circumRadius(l) {
    const M2 = [ri(-3, 3), ri(-3, 3)], d = pick([[3, 4], [4, 3], [2, 3], [1, 3], [3, 1], [2, 1], [1, 2], [4, 1], [6, 8], [5, 5]]), A = [M2[0] + d[0] * pick([1, -1]), M2[1] + d[1] * pick([1, -1])];
    const q = d[0] * d[0] + d[1] * d[1], rr = Math.sqrt(q), exact = Number.isInteger(rr), ans = Math.round(rr * 10) / 10;
    return nu(p('M(' + M2.join(', ') + ') is the centre of the circumscribed circle of triangle ABC, and A is (' + A.join(', ') + '). Calculate the radius of the circle.' + (exact ? '' : ' Round your answer to 1 decimal place.')), exact ? rr : ans, 'The radius is the length of MA. Make a right-angled triangle with horizontal and vertical sides and use Pythagoras.', 'Horizontal ' + d[0] + ', vertical ' + d[1] + '. MA = √(' + d[0] + '² + ' + d[1] + '²) = √' + q + (exact ? ' = ' + rr : ' ≈ ' + f(ans)) + '.', exact ? {} : { tol: .051 });
  }
];

/* ---------- additions after the assignment-by-assignment check ---------- */
G['2.2'].push(function pythSimilar(l) {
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
});
G['2.2'].push(function sidesNotSimilar(l) {
  const A = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]), k = pick([2, 3]); const B = A.map(x => x * k); const bad = ri(0, 2); const delta = pick([1, 2]); B[bad] += delta;
  if (l >= 2) {   // spicy: sometimes they are similar, the factor is a decimal and the sides are in another order
    const A2 = pick([[4, 6, 7], [5, 8, 10], [6, 9, 12], [8, 10, 14]]), k2_ = pick([1.5, 2.5, 0.5, 1.25]), sim = Math.random() < .5, B2 = A2.map(x => x * k2_); if (!sim) B2[ri(0, 2)] += pick([0.5, 1, -1]);
    const B2s = shuffle(B2.slice()), srt = B2.slice().sort((x, y) => x - y);
    return ch(p('Triangle 1 has sides ' + A2.join(', ') + ' cm. Triangle 2 has sides ' + B2s.map(f).join(', ') + ' cm. Are they similar?'), sim ? 'Yes, similarity postulate sss' : 'No', [sim ? 'No' : 'Yes, similarity postulate sss'], 'Put the sides of both triangles in order from short to long. Divide each side of triangle 2 by the matching side of triangle 1.', srt.map((x, i) => f(x) + ' ÷ ' + A2[i] + ' = ' + f(Math.round(x / A2[i] * 1000) / 1000)).join(', ') + (sim ? ': all equal, so similar (sss).' : ': not all equal, so not similar.'));
  }
  const same = false; return ch(p('Triangle 1 has sides ' + A.join(', ') + ' cm. Triangle 2 has sides ' + B.join(', ') + ' cm. Are they similar?'), 'No', ['Yes, similarity postulate sss'], 'Divide each side of triangle 2 by the corresponding side of triangle 1. If the three ratios are not equal, the triangles are not similar.', B.map((x, i) => f(x) + '/' + A[i] + ' = ' + f(x / A[i])).join(', ') + ': not all equal, so not similar.');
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

G['2.3'].push(function clickPerpBisector(l) {
  const r = 6, gcd = (x, y) => y ? gcd(y, x % y) : Math.abs(x);
  let a, b, dir;
  for (let t = 0; t < 500; t++) {   // level 0: horizontal or vertical; test levels: any slant and length (Frank, 2026-10-29)
    let p, q;
    if (l === 0) { const d = ri(1, 3); [p, q] = pick([[d, 0], [0, d]]); }
    else { p = ri(-3, 3); q = ri(-3, 3); if ((p === 0 && q === 0) || (l === 2 && (p === 0 || q === 0)) || Math.abs(p) + Math.abs(q) < 2) continue; }
    a = [ri(-r, r), ri(-r, r)]; b = [a[0] + 2 * p, a[1] + 2 * q];
    if (Math.abs(b[0]) > r || Math.abs(b[1]) > r) continue;
    const g = gcd(p, q); dir = [-q / g, p / g];
    const m0 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], in_ = z => Math.abs(z[0]) <= r && Math.abs(z[1]) <= r;
    if ([1, -1].filter(k => in_([m0[0] + k * dir[0], m0[1] + k * dir[1]])).length >= 1) break;
  }
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], ln = CLP(m, dir, -r, r, -r, r);
  const dist2 = q => (q[0] - a[0]) ** 2 + (q[1] - a[1]) ** 2 - ((q[0] - b[0]) ** 2 + (q[1] - b[1]) ** 2);
  return clickQ(p('Click <b>two points</b> on the <b>perpendicular bisector</b> of line segment AB.') + GR({ xmin: -r, xmax: r, ymin: -r, ymax: r, click: true, segs: [{ a, b, color: '#345', w: 2 }], pts: [{ x: a[0], y: a[1], label: 'A' }, { x: b[0], y: b[1], label: 'B' }] }),
    [m], { segs: ln ? [{ a: ln.a, b: ln.b }] : [], pts: [m] },
    'Every point on the perpendicular bisector is the same distance from A and from B. It goes through the midpoint of AB at a right angle.',
    'The midpoint of AB is ' + ptT(m[0], m[1]) + '. The perpendicular bisector goes through this point at a right angle to AB (green line). Every point on it is the same distance from A and B.',
    u => u.length === 2 && !same(u[0], u[1]) && u.every(q => dist2(q) === 0), { ans: [m, [1, -1].map(k => [m[0] + k * dir[0], m[1] + k * dir[1]]).find(z => Math.abs(z[0]) <= r && Math.abs(z[1]) <= r)] });
});
G['2.3'].push(function clickAngleBisector(l) {
  const r = 7, dirs = [[[1, 0], [0, 1]], [[0, 1], [-1, 0]], [[-1, 0], [0, -1]], [[0, -1], [1, 0]]], [d1, d2] = pick(dirs), bd = [d1[0] + d2[0], d1[1] + d2[1]];
  const V = [ri(-3, 3), ri(-3, 3)], ray = d => CLP(V, d, -r, r, -r, r), end = d => { const c = ray(d); return (c.a[0] - V[0]) * d[0] + (c.a[1] - V[1]) * d[1] > 0 ? c.a : c.b; };   // the end of the ray in direction d (was: the far end, which could point the wrong way; Frank, 2026-11-05)
  const e1 = end(d1), e2 = end(d2), eb = end(bd);
  return clickQ(p('The figure shows an angle of 90° with vertex V. Click <b>two points</b> on the <b>angle bisector</b>.') + GR({ xmin: -r, xmax: r, ymin: -r, ymax: r, click: true, segs: [{ a: V, b: e1, color: '#345', w: 2.4 }, { a: V, b: e2, color: '#345', w: 2.4 }], pts: [{ x: V[0], y: V[1], label: 'V' }] }),
    [[V[0] + bd[0], V[1] + bd[1]]], { segs: [{ a: V, b: eb }], pts: [] },
    'The angle bisector cuts the angle in two equal parts: 45° and 45°. Every point on it is the same distance from both arms.',
    'The angle bisector starts at V and makes 45° with both arms: it goes one step along each arm\'s direction at the same time (green line).',
    u => u.length === 2 && !same(u[0], u[1]) && u.every(q => { const x = q[0] - V[0], y = q[1] - V[1]; return (x * bd[1] - y * bd[0]) === 0 && (x * bd[0] + y * bd[1]) >= 0; }), { ans: [[V[0] + bd[0], V[1] + bd[1]], [V[0] + 2 * bd[0], V[1] + 2 * bd[1]]] });
});

const SECTIONS = [
  { id: '2.1', title: '2.1 Similarity', sub: 'Proving similarity, the scale factor, calculating sides' },
  { id: '2.2', title: '2.2 Similarity postulates', sub: 'Similarity postulate aa, similarity postulate sss' },
  { id: '2.3', title: '2.3 Angle bisectors and perpendicular bisectors', sub: 'Angle bisector, perpendicular bisector' },
  { id: '2.4', title: '2.4 Altitudes and medians', sub: 'Altitudes and the orthocentre (medians are not in your study guide)' },
  { id: '2.5', title: '2.5 Inscribed and circumscribed circles', sub: 'Circumscribed circle (the inscribed circle is not in your study guide)' }
];
const ALL = sec => (G[sec] || []).map(fn => [sec, fn.name]), ALLX = sec => (XG[sec] || []).map(fn => [sec, fn.name]);
const nm = (sec, names) => names.map(n => [sec, n]);
const L = (id, title, sub, date, gens, xg, extra) => Object.assign({ id, title, sub, date, gens, xg }, extra || {});
const LESSONS = [
  L('L0', 'Lesson · 2.1 A Similarity', '2.1 A', null, nm('2.1', ['quadAngle', 'polySide', 'similarFigures', 'aspectRatio', 'clickSimilarRect']), nm('2.1', ['insideRect', 'twoFactors'])),
  L('L1', 'Lesson · 2.1 B Similarity', 'Thu 1 Oct', '2026-10-01', nm('2.1', ['quadAngle', 'polySide', 'similarFigures']).concat(nm('2.2', ['scaleFactor', 'similarSide', 'anglePair'])), nm('2.1', ['insideRect', 'twoFactors']).concat(nm('2.2', ['ratioTable', 'areaFactor']))),
  L('L2', 'Lesson · 2.2 A Similarity postulates', 'Fri 2 Oct', '2026-10-02', nm('2.2', ['missingAngle', 'similarSide', 'matchingOrder', 'aaOrSss', 'sidesNotSimilar']), nm('2.2', ['ratioTable', 'shadow'])),
  L('L3', 'Lesson · 2.2 B Similarity postulates', 'Wed 7 Oct', '2026-10-07', nm('2.2', ['anglePair', 'aaOrSss', 'matchingOrder', 'similarSide', 'pythSimilar']), nm('2.2', ['nestedTri', 'shadow', 'areaFactor'])),
  L('L4', 'Lesson · 2.3 A Angle bisector', 'Thu 8 Oct', '2026-10-08', nm('2.3', ['bisectAngle', 'whichWord', 'equidistantPoint', 'clickAngleBisector']), nm('2.3', ['bisectedFull', 'triangleBis'])),
  L('L5', 'Lesson · 2.3 B Perpendicular bisector', 'Fri 9 Oct', '2026-10-09', nm('2.3', ['whichWord', 'equidistantPoint', 'closerTo', 'trueFalseBis', 'clickPerpBisector']), nm('2.3', ['triangleBis'])),
  L('L6', 'Lesson · 2.4 A Altitudes', 'Wed 28 Oct', '2026-10-28', nm('2.4', ['orthoPlace', 'altitudeArea', 'twoAltitudes', 'whichLine']), nm('2.4', ['altitudeHyp'])),
  L('L7', 'Lesson · 2.5 Circumscribed circles', 'Thu 29 Oct', '2026-10-29', nm('2.5', ['circumWhich', 'circumEqual', 'twoBisectors', 'circumPlace', 'clickCircumcentre']), nm('2.5', ['rightCircumcentre', 'circumRadius'])),
  L('L8', 'Revision · mock test chapters 1 and 2', 'Fri 30 Oct', '2026-10-30', [].concat(...['2.1', '2.2', '2.3', '2.4', '2.5'].map(ALL)), [].concat(...['2.1', '2.2', '2.3', '2.4', '2.5'].map(ALLX)), { rev: true })
];
return { key: 'nx-3ht-ch2-v1', SECTIONS, LESSONS, G, XG, TEST: { skip: ['closerTo', 'twoBisectors', 'whichWord', 'trueFalseBis', 'whichLine', 'circumWhich', 'orthoPlace', 'anglePair', 'matchingOrder', 'equidistantPoint', 'circumEqual', 'bisectAngle', 'missingAngle'] }, defaultMode: 'lesson' };
}))(NX,{"cls": "3HT"}));
window.Ch3.GOALS=[["2.1", "I know when two figures are similar and what a scale factor is. I can calculate missing angles and sides", ["quadAngle", "polySide", "similarFigures", "aspectRatio", "insideRect", "twoFactors", "clickSimilarRect"]], ["2.2", "I can use similarity to calculate the lengths of sides", ["scaleFactor", "similarSide", "pythSimilar", "ratioTable", "areaFactor", "shadow", "nestedTri"], "Match corresponding sides: same position in the figure."], ["2.2", "I know the similarity postulates aa and sss and I can use them to prove that two triangles are similar", ["missingAngle", "aaOrSss", "anglePair", "matchingOrder", "sidesNotSimilar"]], ["2.3", "I know what an angle bisector and a perpendicular bisector are and I can use them", ["bisectAngle", "whichWord", "equidistantPoint", "closerTo", "trueFalseBis", "bisectedFull", "triangleBis", "clickPerpBisector", "clickAngleBisector"]], ["2.4", "I know what an altitude and the orthocentre of a triangle are", ["orthoPlace", "altitudeArea", "twoAltitudes", "whichLine", "altitudeHyp"]], ["2.5", "I can find the centre of the circumscribed circle of a triangle", ["circumWhich", "circumEqual", "twoBisectors", "circumPlace", "clickCircumcentre", "rightCircumcentre", "circumRadius"], "The centre is where the perpendicular bisectors meet: the same distance from all three vertices."]];

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};