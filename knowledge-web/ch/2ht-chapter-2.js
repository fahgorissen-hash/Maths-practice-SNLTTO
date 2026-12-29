(window.KWC=window.KWC||{})["2ht-chapter-2"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"atLeastAtMost": "2.4 ex. 59", "ballInCylinder": "2.2 ex. 31, 32", "baseShape": "2.1 ex. 11b, 14", "bigPolygon": "2.1 ex. 12", "clickNet": "2.5 ex. 74", "coneInCylinder": "2.2 ex. 29", "coneSector": "2.5 ex. 71", "countParallel": "2.3 ex. 45a", "countParts": "2.1 ex. 7b, 11c, 12", "cubeEdgeFromSurface": "2.5 ex. 76", "cubeNet": "2.5 ex. 74", "cylinderNet": "2.5 ex. 71, 78", "diagRelation": "2.3 ex. 46", "diceNet": "2.5 ex. 74", "diceOpposite": "2.5 ex. 74", "doubleRadius": "2.2 ex. 24", "eulerEdges": "2.1 ex. 12", "frontView": "2.4 ex. 59", "frustum": "2.2 ex. 34", "isPrism": "2.1 ex. 15", "lineKind": "2.1 ex. 6, 7", "lineRelation": "2.3 ex. 44, 46", "meltBall": "2.2 ex. 33", "pickSkew": "2.3 ex. 45c, 46", "prismDiagonals": "2.1 ex. 7e", "prismFromEdges": "2.1 ex. 12", "pyramidsCube": "2.2 ex. 28", "sameViews": "2.4 ex. 59", "sameVolume": "2.5 ex. 77", "sideView": "2.4 ex. 59", "skewCount": "2.3 ex. 45c", "solidName": "2.1 ex. 11, 13", "spaceDiagonals": "2.1 ex. 7e", "surfCone": "2.5 ex. 78", "surfCuboid": "2.5 ex. 76, 77", "surfCylinder": "2.5 ex. 78", "surfPrism": "2.5 ex. 80", "surfSphere": "2.5 ex. 79, 81", "totalCubes": "2.4 ex. 59", "totalDiagonals": "2.1 ex. 7e", "viewsToTop": "2.4 ex. 59", "volComposite": "2.2 ex. 22", "volCone": "2.2 ex. 29, 30", "volCylinder": "2.2 ex. 23, 24, 26", "volHemisphere": "2.2 ex. 31, 32", "volPrism": "2.2 ex. 21, 23, 25", "volPyramid": "2.2 ex. 27, 28, 30", "volReverse": "2.2 ex. 24, 28", "volSphere": "2.2 ex. 31, 32", "wrapping": "2.5 ex. 77"};
window.Ch3=NX.engine((/* 2VT / 2HT Chapter 2: solid geometry (book: 2TTOA ch 2). Params: P.cls */
(function (NX, P) {
const { ri, pick, shuffle, nz, f, gcd, M, fr, fmtNum, ratText } = NX;
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const PL = (l, arr) => { const n = arr.length; if (l === undefined || l === 'mix') return pick(arr); l = Math.min(l, 2); const k = Math.max(2, Math.ceil(n * .6)); return pick(l === 0 ? arr.slice(0, k) : l === 1 ? arr.slice(Math.floor((n - k) / 2), Math.floor((n - k) / 2) + k + 1) : arr.slice(n - k)); };
const VT = P.cls === '2VT';
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps }, extra || {}); };
const ex = (html, ans, form, hint, steps, extra) => Object.assign({ type: 'expr', html, ans, form, hint, steps }, extra || {});
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const p = x => '<p>' + x + '</p>';
const G = {}, XG = {};
const piAns = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? n + 'π' : n + 'π/' + d; };
const piTxt = (n, d) => M(piAns(n, d));
const ex_pi = (html, n, d, hint, steps) => ex(html, piAns(n, d), 'poly', hint, steps, { needPi: true, keys: ['π', '/', '^', '(', ')'] });
const ROUND = ' Round your answer to <b>1 decimal</b>.';
const rnd1 = x => Math.round(x * 10) / 10;
const r1q = (html, v, hint, steps) => nu(html, rnd1(v), hint, steps, { tol: 0.051, ansText: fmtNum(rnd1(v)) });

/* ---------- SVG helpers ---------- */
const svg = (w, h, body) => '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" role="img" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
const V3 = { A: [0, 0, 0], B: [1, 0, 0], C: [1, 1, 0], D: [0, 1, 0], E: [0, 0, 1], F: [1, 0, 1], G: [1, 1, 1], H: [0, 1, 1] };
function cuboidSVG(hl) {
  const W = 140, H = 95, dx = 66, dy = 42, ox = 30, oy = 166;
  const P2 = k => { const v = V3[k]; return [ox + v[0] * W + v[1] * dx, oy - v[2] * H - v[1] * dy]; };
  const edges = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH']; const hidden = ['DA', 'CD', 'DH'];
  let s = '';
  edges.forEach(e => { const a = P2(e[0]), b = P2(e[1]); s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#445" stroke-width="2"' + (hidden.includes(e) ? ' stroke-dasharray="5 4" opacity=".7"' : '') + '/>'; });
  (hl || []).forEach((e, i) => { const a = P2(e[0]), b = P2(e[1]); s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (i ? '#16803c' : '#d1471f') + '" stroke-width="4" stroke-linecap="round"/>'; });
  Object.keys(V3).forEach(k => { const a = P2(k); const up = V3[k][2] === 1, back = V3[k][1] === 1; s += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="3" fill="#223"/><text x="' + (a[0] + (back ? 7 : -17)) + '" y="' + (a[1] + (up ? -7 : 16)) + '" font-size="15" font-weight="700" fill="#123">' + k + '</text>'; });
  return svg(300, 190, s);
}
function netSVG(cells, nums, blank) {
  const U = 38; const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]); const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0 + 1, h = Math.max(...ys) - y0 + 1;
  let s = ''; cells.forEach((c, i) => { const X = 8 + (c[0] - x0) * U, Y = 8 + (c[1] - y0) * U; s += '<rect x="' + X + '" y="' + Y + '" width="' + U + '" height="' + U + '" fill="' + (blank === i ? '#fff4d6' : '#eaf2fb') + '" stroke="#345" stroke-width="2"/>'; if (nums) s += '<text x="' + (X + U / 2) + '" y="' + (Y + U / 2 + 7) + '" font-size="20" text-anchor="middle" font-weight="700" fill="#123">' + (blank === i ? '?' : nums[i] == null ? '' : nums[i]) + '</text>'; });
  return svg(w * U + 16, h * U + 16, s).replace('class="fig"', 'class="fig" style="max-width:' + Math.min(360, w * U + 16) + 'px"');
}
function foldNet(cells) {
  const key = (x, y) => x + ',' + y, idx = {}; cells.forEach((c, i) => idx[key(c[0], c[1])] = i);
  const roll = (o, d) => { const { b, t, n, s, e, w } = o; if (d === 'E') return { b: e, t: w, n, s, e: t, w: b }; if (d === 'W') return { b: w, t: e, n, s, e: b, w: t }; if (d === 'N') return { b: n, t: s, n: t, s: b, e, w }; return { b: s, t: n, n: b, s: t, e, w }; };
  const res = new Array(cells.length).fill(-1), seen = new Set([0]); res[0] = 0; const st = [[0, { b: 0, t: 1, n: 2, s: 3, e: 4, w: 5 }]];
  while (st.length) { const [i, o] = st.pop(); const [x, y] = cells[i]; for (const [dx, dy, d] of [[1, 0, 'E'], [-1, 0, 'W'], [0, -1, 'N'], [0, 1, 'S']]) { const j = idx[key(x + dx, y + dy)]; if (j === undefined || seen.has(j)) continue; seen.add(j); const o2 = roll(o, d); res[j] = o2.b; st.push([j, o2]); } }
  return new Set(res).size === 6 ? res : null;
}
function randHexomino() {
  for (;;) {
    const cells = [[0, 0]]; const has = (x, y) => cells.some(c => c[0] === x && c[1] === y);
    while (cells.length < 6) { const c = pick(cells), d = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); const x = c[0] + d[0], y = c[1] + d[1]; if (!has(x, y)) cells.push([x, y]); }
    const xs = cells.map(c => c[0]), ys = cells.map(c => c[1]); if (Math.max(...xs) - Math.min(...xs) > 4 || Math.max(...ys) - Math.min(...ys) > 4) continue; return cells;
  }
}
function randNet(wantValid) { for (let i = 0; i < 400; i++) { const c = randHexomino(); const ok = !!foldNet(c); if (ok === wantValid) { if (wantValid && Math.random() < .5) continue; return c; } } return randHexomino(); }
function stackSVG(g, front, rightView) {   // g: rows (back .. front, top to bottom) of heights
  const U = 44, R = g.length, C = g[0].length; let s = '';
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { s += '<rect x="' + (30 + c * U) + '" y="' + (14 + r * U) + '" width="' + U + '" height="' + U + '" fill="#eaf2fb" stroke="#345" stroke-width="2"/><text x="' + (30 + c * U + U / 2) + '" y="' + (14 + r * U + U / 2 + 7) + '" font-size="20" font-weight="700" text-anchor="middle" fill="#123">' + g[r][c] + '</text>'; }
  const yb = 14 + R * U + 20; s += '<text x="' + (30 + C * U / 2) + '" y="' + yb + '" font-size="14" text-anchor="middle" fill="#a3341b" font-weight="700">▲ front</text>';
  s += '<text x="' + (30 + C * U + 8) + '" y="' + (14 + R * U / 2 + 5) + '" font-size="14" fill="#16803c" font-weight="700">◀ right</text>';
  return svg(30 + C * U + 80, yb + 10, s);
}
const sideBySide = (a, b) => '<div style="display:flex;gap:10px 24px;align-items:flex-start">' + [a, b].map(x => '<div style="flex:1 1 0;min-width:0;max-width:270px">' + x + '</div>').join('') + '</div>';   // the plan stays in view while you click
const colMax = g => g[0].map((_, c) => Math.max(...g.map(r => r[c])));        // front elevation, left to right
const rowMaxFront = g => g.map(r => Math.max(...r)).reverse();                 // right side elevation, left to right = front to back

/* ---------- 2.2 Volume ---------- */

/* ---------- 2.1 Solids and their parts ---------- */
const EDGE = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'], FACED = ['AC', 'BD', 'EG', 'FH', 'AF', 'BE', 'BG', 'CF', 'CH', 'DG', 'AH', 'DE'], SPACED = ['AG', 'BH', 'CE', 'DF'];
const polyName = n => ({ 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon' }[n]);
G['2.1'] = [
  function solidName(l) {
    const S = [['A solid with two equal parallel polygons as bases and rectangles as sides.', 'prism'], ['A solid with a polygon as base and triangular faces that meet in one point.', 'pyramid'], ['A solid with a circle as base and one vertex, and a curved surface.', 'cone'], ['A solid with two equal parallel circles as bases and a curved surface.', 'cylinder'], ['A solid with six rectangular faces, 8 vertices and 12 edges.', 'cuboid'], ['A solid with six equal square faces.', 'cube'], ['A solid with one curved surface, and no edges or vertices.', 'sphere']];
    const t = pick(S); return ch(p('Which solid is described? <i>' + t[0] + '</i>'), t[1], ['prism', 'pyramid', 'cone', 'cylinder', 'cuboid', 'cube', 'sphere'].filter(x => x !== t[1] && !(t[1] === 'cuboid' && x === 'cube')).slice(0, 3), 'Think about the base(s) and the sides of the solid.', 'This is a ' + t[1] + '.', { keys: [] });
  },
  function lineKind(l) {
    const kinds = { 'edge': EDGE, 'face diagonal': FACED, 'space diagonal': SPACED }; const k = pick(Object.keys(kinds)); const ln = pick(kinds[k]);
    return ch(p('In the cuboid ABCD.EFGH, what is the line <b>' + ln + '</b>?') + cuboidSVG([ln]), k, Object.keys(kinds).filter(x => x !== k), 'An edge is where two faces meet. A face diagonal joins two opposite corners of one face. A space diagonal goes through the inside of the solid to the opposite corner.', ln + ' is a ' + k + '.', { keys: [] });
  },
  function countParts(l) {
    const n = pick(l === 0 ? [3, 4, 5] : [5, 6, 7, 8]); const prism = Math.random() < .5; const what = pick(['faces', 'vertices', 'edges']);
    const F = prism ? n + 2 : n + 1, Vv = prism ? 2 * n : n + 1, E = prism ? 3 * n : 2 * n; const val = { faces: F, vertices: Vv, edges: E }[what];
    return nu(p('How many <b>' + what + '</b> does a ' + (prism ? 'prism' : 'pyramid') + ' with a ' + polyName(n) + ' as base have?'), val, prism ? 'Prism: 2 bases + n side faces; 2n vertices; 3n edges.' : 'Pyramid: 1 base + n side faces; n + 1 vertices; 2n edges.', 'Base with ' + n + ' sides → ' + val + ' ' + what + '.');
  },
  function baseShape(l) {
    const n = ri(3, 8); return ch(p('What is the base of a pyramid with <b>' + n + '</b> sides on its base?'), polyName(n), [3, 4, 5, 6, 7, 8].filter(x => x !== n).slice(0, 3).map(polyName), 'A pyramid is named after its base.', 'A base with ' + n + ' sides is a ' + polyName(n) + '.', { keys: [] });
  },
  function isPrism(l) {
    const S = [['A prism always has an even number of vertices.', true], ['A cone has no edges.', false], ['A cube is a special cuboid.', true], ['A sphere has one face and no vertices.', true], ['A pyramid always has the same number of faces as vertices.', true], ['A cylinder is a prism.', false], ['A cuboid has 8 edges.', false], ['A cuboid has four space diagonals.', true]];
    const S2 = [['A prism with 7 faces has 15 edges.', true], ['A pyramid with 12 edges has 7 vertices.', true], ['A prism can have 9 vertices.', false], ['A pyramid with 6 vertices has 10 edges.', true], ['A prism with 18 edges has 8 faces.', true], ['An octagonal prism has 16 edges.', false], ['A pyramid with 9 faces has 9 vertices.', true], ['A prism with 12 vertices has 6 faces.', false]];   // spicy: work out the base shape first
    const t = pick(l >= 2 ? S2 : S); return ch(p('True or false? <b>' + t[0] + '</b>'), t[1] ? 'True' : 'False', [t[1] ? 'False' : 'True'], 'Count faces, vertices and edges, or think of the shape.', '“' + t[0].replace(/\.$/, '') + '” is ' + (t[1] ? 'true' : 'false') + '.', { keys: [] });
  }
];
XG['2.1'] = [
  function prismDiagonals(l) {
    const n = pick([5, 6, 7, 8]); const face = Math.random() < .5; return nu(p('A prism has a base that is a polygon with <b>' + n + '</b> vertices. How many <b>' + (face ? 'face diagonals' : 'space diagonals') + '</b> does it have?'), face ? n * (n - 1) : n * (n - 3), face ? 'Side faces: n rectangles with 2 diagonals each. Both bases: n(n − 3)/2 diagonals each.' : 'From every vertex of the bottom base, draw lines to the vertices of the top base that are not on the same side face: n − 3 of them. Do this for all n vertices.', face ? '2 × ' + n + ' + ' + n + ' × ' + (n - 3) + ' = ' + n * (n - 1) + '.' : n + ' × ' + (n - 3) + ' = ' + n * (n - 3) + '.');
  },
  function bigPolygon(l) {
    const n = pick([50, 100, 200]); const pr = Math.random() < .5; const what = pick(['faces', 'vertices', 'edges']); const F = pr ? n + 2 : n + 1, Vv = pr ? 2 * n : n + 1, E = pr ? 3 * n : 2 * n; return nu(p('A ' + (pr ? 'prism' : 'pyramid') + ' has a base that is a polygon with <b>' + n + '</b> vertices. How many <b>' + what + '</b> does it have?'), { faces: F, vertices: Vv, edges: E }[what], 'Use the pattern for small examples: ' + (pr ? 'prism faces n + 2, vertices 2n, edges 3n.' : 'pyramid faces n + 1, vertices n + 1, edges 2n.'), 'Answer: ' + { faces: F, vertices: Vv, edges: E }[what] + '.');
  },
  function eulerEdges(l) {
    const n = pick([3, 4, 5, 6, 7, 8]); const F = n + 2, Vv = 2 * n; return nu(p('A solid has <b>' + F + '</b> faces and <b>' + Vv + '</b> vertices. Use Euler (faces + vertices − edges = 2) to find the number of edges.'), F + Vv - 2, 'Rearrange: edges = faces + vertices − 2.', F + ' + ' + Vv + ' − 2 = ' + (F + Vv - 2) + '.');
  },
  function totalDiagonals(l) {
    const what = pick(['face diagonals', 'space diagonals']); return nu(p('How many <b>' + what + '</b> does a cuboid have in total?'), what === 'face diagonals' ? 12 : 4, what === 'face diagonals' ? 'Each of the 6 faces has 2 diagonals.' : 'Each corner has one space diagonal, and every diagonal has two corners.', what === 'face diagonals' ? '6 × 2 = 12.' : '8 ÷ 2 = 4.');
  },
  function prismFromEdges(l) {
    const n = ri(3, 9) ; const E = 3 * n; return nu(p('A prism has <b>' + E + '</b> edges. How many sides does its base have?'), n, 'A prism with an n-gon base has 3n edges.', E + ' ÷ 3 = ' + n + '.');
  }
];

G['2.2'] = [
  function volPrism(l) {
    if (l === 0) { const a = ri(2, 9), b = ri(2, 8), c = ri(2, 9); return nu(p('A box (cuboid) is <b>' + a + '</b> cm long, <b>' + b + '</b> cm wide and <b>' + c + '</b> cm high. What is its volume in cm³?'), a * b * c, 'Volume of a prism = area of the base · height.', a + ' · ' + b + ' · ' + c + ' = ' + a * b * c + ' cm³.'); }
    if (l === 1) { const b = 2 * ri(2, 6), h = ri(3, 9), L = ri(3, 10); return nu(p('A prism has a triangular base with base <b>' + b + '</b> cm and height <b>' + h + '</b> cm. The prism is <b>' + L + '</b> cm long. What is its volume in cm³?'), b * h / 2 * L, 'First find the area of the base: ½ · base · height. Then multiply by the length of the prism.', 'Base area = ½ · ' + b + ' · ' + h + ' = ' + b * h / 2 + ' cm². Volume = ' + b * h / 2 + ' · ' + L + ' = ' + b * h / 2 * L + ' cm³.'); }
    const T = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), L = ri(5, 12); return nu(p('The base of a prism is a right-angled triangle with legs <b>' + T[0] + '</b> cm and <b>' + T[1] + '</b> cm (and hypotenuse ' + T[2] + ' cm). The prism is <b>' + L + '</b> cm high. What is its volume in cm³?'), T[0] * T[1] / 2 * L, 'The two legs of a right-angled triangle are its base and height. The hypotenuse is not needed.', 'Base area = ½ · ' + T[0] + ' · ' + T[1] + ' = ' + T[0] * T[1] / 2 + '. Volume = ' + T[0] * T[1] / 2 + ' · ' + L + ' = ' + T[0] * T[1] / 2 * L + ' cm³.');
  },
  function volCylinder(l) {
    if (l === 0) { const r = ri(2, 6), h = ri(2, 10); return ex_pi(p('A cylinder has radius <b>' + r + '</b> cm and height <b>' + h + '</b> cm. Give its volume in cm³ as an <b>exact</b> answer with π. (Type for example <b>20π</b>.)'), r * r * h, 1, 'V = π · r² · h. Leave π in your answer.', 'V = π · ' + r + '² · ' + h + ' = ' + piTxt(r * r * h, 1) + ' cm³.'); }
    if (l === 1) { const r = ri(2, 7), h = ri(3, 12); return ex_pi(p('A cylinder has <b>diameter ' + 2 * r + '</b> cm and height <b>' + h + '</b> cm. Give its exact volume in cm³.'), r * r * h, 1, 'The radius is half of the diameter.', 'r = ' + r + '. V = π · ' + r + '² · ' + h + ' = ' + piTxt(r * r * h, 1) + ' cm³.'); }
    const r = ri(3, 8), h = ri(6, 20); const v = Math.PI * r * r * h / 1000; return nu(p('A cylindrical tank has radius <b>' + r + '</b> cm and height <b>' + h + '</b> cm. How many <b>litres</b> does it hold? (1 litre = 1000 cm³.) Round to 2 decimals.'), Math.round(v * 100) / 100, 'First the volume in cm³, then divide by 1000 to get litres.', 'V = π · ' + r + '² · ' + h + ' ≈ ' + rnd1(Math.PI * r * r * h) + ' cm³ ≈ ' + (Math.round(v * 100) / 100).toString() + ' litres.', { tol: 0.0051, ansText: String(Math.round(v * 100) / 100) });
  },
  function volPyramid(l) {
    for (let t = 0; t < 50; t++) {
      if (l === 0) { const s = 3 * ri(1, 4), h = ri(2, 9); return nu(p('A pyramid has a square base with sides of <b>' + s + '</b> cm. The pyramid is <b>' + h + '</b> cm high. What is its volume in cm³?'), s * s * h / 3, 'V = ⅓ · (area of the base) · height.', 'V = ⅓ · ' + s * s + ' · ' + h + ' = ' + s * s * h / 3 + ' cm³.'); }
      const a = ri(3, 12), b = ri(3, 12), h = ri(3, 12); if ((a * b * h) % 3) continue;
      if (l === 1) return nu(p('A pyramid has a rectangular base of <b>' + a + '</b> cm by <b>' + b + '</b> cm and a height of <b>' + h + '</b> cm. What is its volume in cm³?'), a * b * h / 3, 'V = ⅓ · base area · height.', 'Base area = ' + a + ' · ' + b + ' = ' + a * b + '. V = ⅓ · ' + a * b + ' · ' + h + ' = ' + a * b * h / 3 + ' cm³.');
      const T = pick([[6, 8], [5, 12], [9, 12], [6, 6]]), hh = ri(3, 12); if ((T[0] * T[1] / 2 * hh) % 3) continue; return nu(p('A pyramid has a right-angled triangle as its base (legs <b>' + T[0] + '</b> cm and <b>' + T[1] + '</b> cm). The pyramid is <b>' + hh + '</b> cm high. What is its volume in cm³?'), T[0] * T[1] / 2 * hh / 3, 'First the area of the triangle, then ⅓ · base area · height.', 'Base area = ½ · ' + T[0] + ' · ' + T[1] + ' = ' + T[0] * T[1] / 2 + '. V = ⅓ · ' + T[0] * T[1] / 2 + ' · ' + hh + ' = ' + T[0] * T[1] / 2 * hh / 3 + ' cm³.');
    }
  },
  function volCone(l) {
    if (l === 0) { const r = 3 * ri(1, 3), h = ri(2, 9); return ex_pi(p('A cone has radius <b>' + r + '</b> cm and height <b>' + h + '</b> cm. Give its exact volume in cm³.'), r * r * h, 3, 'V = ⅓ · π · r² · h. Leave π in your answer.', 'V = ⅓ · π · ' + r + '² · ' + h + ' = ' + piTxt(r * r * h, 3) + ' cm³.'); }
    if (l === 1) { const r = ri(2, 8), h = ri(2, 12); return ex_pi(p('A cone has radius <b>' + r + '</b> cm and height <b>' + h + '</b> cm. Give its exact volume in cm³. (Type for example <b>20π/3</b>.)'), r * r * h, 3, 'V = ⅓ · π · r² · h. You may leave a fraction.', 'V = ⅓ · π · ' + r + '² · ' + h + ' = ' + piTxt(r * r * h, 3) + ' cm³.'); }
    const d = 2 * ri(2, 6), r = d / 2, h = 3 * ri(1, 4) + pick([0, 1, 2]);   // year 2 meets Pythagoras only in ch5: give the height, ask with the diameter
    return ex_pi(p('A cone has a <b>diameter</b> of <b>' + d + '</b> cm and a height of <b>' + h + '</b> cm. Give its exact volume in cm³. (Type for example <b>20π/3</b>.)'), r * r * h, 3, 'First halve the diameter to get the radius. Then V = ⅓ · π · r² · h.', 'r = ' + d + ' : 2 = ' + r + '. V = ⅓ · π · ' + r + '² · ' + h + ' = ' + piTxt(r * r * h, 3) + ' cm³.');
  },
  function volSphere(l) {
    if (l === 0) { const r = 3 * ri(1, 3); return ex_pi(p('A sphere has radius <b>' + r + '</b> cm. Give its exact volume in cm³.'), 4 * r * r * r, 3, 'V = 4/3 · π · r³.', 'V = 4/3 · π · ' + r + '³ = ' + piTxt(4 * r * r * r, 3) + ' cm³.'); }
    if (l === 1) { const r = ri(2, 9); return ex_pi(p('A ball has <b>diameter ' + 2 * r + '</b> cm. Give its exact volume in cm³.'), 4 * r * r * r, 3, 'Radius = half the diameter. V = 4/3 · π · r³.', 'r = ' + r + '. V = 4/3 · π · ' + r + '³ = ' + piTxt(4 * r * r * r, 3) + ' cm³.'); }
    const r = ri(2, 12) + (Math.random() < .5 ? .5 : 0); return r1q(p('A sphere has radius <b>' + String(r) + '</b> cm. What is its volume in cm³?' + ROUND), 4 / 3 * Math.PI * r * r * r, 'Use V = 4/3 · π · r³ with the π button on your calculator.', 'V = 4/3 · π · ' + r + '³ ≈ ' + fmtNum(rnd1(4 / 3 * Math.PI * r * r * r)) + ' cm³.');
  },
  function volHemisphere(l) {
    const r = l === 0 ? 3 * ri(1, 3) : ri(2, 9), dia = l === 2 && Math.random() < .6;
    return ex_pi(p('A hemisphere (half a ball) has ' + (dia ? '<b>diameter ' + 2 * r + '</b> cm' : 'radius <b>' + r + '</b> cm') + '. Give its exact volume in cm³.'), 2 * r * r * r, 3, 'A hemisphere is half a sphere: V = ½ · 4/3 · π · r³.', 'V = ½ · 4/3 · π · ' + r + '³ = ' + piTxt(2 * r * r * r, 3) + ' cm³.');
  },
  function volComposite(l) {
    const k = pick(l === 0 ? ['cubePyr'] : ['cubePyr', 'silo', 'hole']);
    if (k === 'cubePyr') { const s = pick([3, 4, 5, 6]), h = pick([3, 6, 9, 12].filter(x => (s * s * x) % 3 === 0)); return nu(p('A solid is made of a cube with edges of <b>' + s + '</b> cm with a pyramid on top. The pyramid has the top face of the cube as its base and is <b>' + h + '</b> cm high. What is the total volume in cm³?'), s * s * s + s * s * h / 3, 'Split the solid into two parts, find both volumes and add them.', 'Cube: ' + s + '³ = ' + s * s * s + '. Pyramid: ⅓ · ' + s * s + ' · ' + h + ' = ' + s * s * h / 3 + '. Total = ' + (s * s * s + s * s * h / 3) + ' cm³.'); }
    if (k === 'silo') { const r = ri(2, 5), h = ri(4, 10); return ex_pi(p('A silo is a cylinder with radius <b>' + r + '</b> m and height <b>' + h + '</b> m, with a hemisphere on top (same radius). Give the exact volume in m³.'), 3 * r * r * h + 2 * r * r * r, 3, 'Add the cylinder and the hemisphere: π r² h + ½ · 4/3 · π r³.', 'Cylinder: π · ' + r + '² · ' + h + ' = ' + r * r * h + 'π. Hemisphere: ' + piTxt(2 * r * r * r, 3) + '. Total = ' + piTxt(3 * r * r * h + 2 * r * r * r, 3) + ' m³.'); }
    const R = ri(4, 8), h = pick([6, 9, 12]), r = ri(2, R - 1), hh = pick([3, 6, 9].filter(x => x < h)); if (!hh) return G['2.2'][6](l);
    return ex_pi(p('A cylinder with radius <b>' + R + '</b> cm and height <b>' + h + '</b> cm has a conical hole drilled in it (radius <b>' + r + '</b> cm, depth <b>' + hh + '</b> cm). Give the exact volume of the remaining solid in cm³.'), 3 * R * R * h - r * r * hh, 3, 'Subtract: volume of the cylinder minus volume of the cone-shaped hole.', 'Cylinder: ' + R * R * h + 'π. Cone: ' + piTxt(r * r * hh, 3) + '. Difference = ' + piTxt(3 * R * R * h - r * r * hh, 3) + ' cm³.');
  },
  function volReverse(l) {
    const k = pick(l === 0 ? ['cyl'] : ['cyl', 'cone', 'sph']);
    if (k === 'cyl') { const r = ri(2, 7), h = ri(2, 10); return nu(p('A cylinder has volume <b>' + r * r * h + 'π</b> cm³ and height <b>' + h + '</b> cm. What is its radius in cm?'), r, 'V = π r² h. Divide both sides by π · h, then take the square root.', 'r² = ' + r * r * h + ' ÷ ' + h + ' = ' + r * r + ', so r = ' + r + ' cm.'); }
    if (k === 'cone') { const r = ri(2, 7), h = 3 * ri(1, 4); return nu(p('A cone has volume <b>' + r * r * h / 3 + 'π</b> cm³ and radius <b>' + r + '</b> cm. What is its height in cm?'), h, 'V = ⅓ π r² h. Multiply by 3 and divide by π r².', 'h = 3 · ' + r * r * h / 3 + ' ÷ ' + r * r + ' = ' + h + ' cm.'); }
    const r = ri(2, 6); return nu(p('A sphere has volume <b>' + piAns(4 * r * r * r, 3) + '</b> cm³ (that is ' + piTxt(4 * r * r * r, 3) + ' cm³). What is its radius in cm?'), r, 'V = 4/3 π r³. Multiply by 3/4 and divide by π, then take the cube root.', 'r³ = ' + r * r * r + ', so r = ' + r + ' cm.');
  }
];
XG['2.2'] = [
  function ballInCylinder(l) {
    const r = ri(2, 6);
    return ch(p('A ball with radius <b>' + r + '</b> cm fits exactly inside a cylinder with radius ' + r + ' cm and height ' + 2 * r + ' cm. What fraction of the cylinder is filled by the ball?'), '2/3', ['1/2', '3/4', '1/3', '3/5'], 'Write both volumes with π. Cylinder: π r² · 2r. Ball: 4/3 π r³.', 'Cylinder = ' + 2 * r * r * r + 'π. Ball = ' + piTxt(4 * r * r * r, 3) + '. Ratio = (4/3) ÷ 2 = 2/3.');
  },
  function coneInCylinder(l) {
    const r = ri(2, 7), h = ri(3, 10);
    return nu(p('A cone and a cylinder have the same radius <b>' + r + '</b> cm and the same height <b>' + h + '</b> cm. The cylinder has volume ' + r * r * h + 'π cm³. How many cm³ <b>more</b> than the cone is that, as a multiple of π? (Give the number in front of π, as a fraction like 20/3 or a decimal.)'), r * r * h * 2 / 3, 'The cone has ⅓ of the volume of the cylinder.', 'Cone: ' + piTxt(r * r * h, 3) + '. Difference: ' + r * r * h + ' − ' + r * r * h / 3 + ' = ' + fmtNum(2 * r * r * h / 3) + ' (times π).', { ansText: M(ratText(2 * r * r * h, 3)) });
  },
  function doubleRadius(l) {
    const k = pick(['sphere', 'cone', 'cyl']), n = pick([2, 3]);
    return nu(p('The radius of a ' + (k === 'cone' ? 'cone (height unchanged)' : k === 'cyl' ? 'cylinder (height unchanged)' : 'sphere') + ' is made <b>' + n + ' times as big</b>. By what factor does the volume change?'), k === 'sphere' ? Math.pow(n, 3) : n * n, k === 'sphere' ? 'V = 4/3 π r³: if r is multiplied by ' + n + ', then r³ is multiplied by ' + n + '³.' : 'V has r²: if r is multiplied by ' + n + ', then r² is multiplied by ' + n + '².', 'The volume is multiplied by ' + (k === 'sphere' ? n + '³ = ' + Math.pow(n, 3) : n + '² = ' + n * n) + '.');
  },
  function frustum(l) {
    const r = pick([2, 3, 4]), h = pick([3, 6]); const R = 2 * r, H = 2 * h; const v = (R * R * H - r * r * h) / 3;
    return ex_pi(p('A cone with radius <b>' + R + '</b> cm and height <b>' + H + '</b> cm has its top cut off. The piece cut off is a small cone with radius <b>' + r + '</b> cm and height <b>' + h + '</b> cm. Give the exact volume of what is left (the frustum) in cm³.'), R * R * H - r * r * h, 3, 'Subtract: big cone minus small cone.', 'Big cone: ' + piTxt(R * R * H, 3) + '. Small cone: ' + piTxt(r * r * h, 3) + '. Frustum = ' + piTxt(R * R * H - r * r * h, 3) + ' cm³.');
  },
  function pyramidsCube(l) {
    const s = ri(3, 8); return nu(p('A cube has edges of <b>' + s + '</b> cm. A pyramid has one face of the cube as its base and its tip in the opposite corner of the cube. How many cm³ is the volume of this pyramid?'), s * s * s / 3, 'Three of these pyramids together fill the whole cube.', 'Cube = ' + s * s * s + ' cm³. Pyramid = ⅓ of that = ' + fmtNum(s * s * s / 3) + ' cm³.', { ansText: M(ratText(s * s * s, 3)) });
  }
];
if (VT) XG['2.2'].push(function meltBall(l) {
  const r = pick([3, 6]), n = pick([8, 27]); const R = Math.cbrt(n) * r;
  return nu(p(n + ' small balls, each with radius <b>' + r + '</b> cm, are melted into one big ball. What is the radius of the big ball in cm?'), R, 'The volume stays the same: ' + n + ' · (4/3 π r³) = 4/3 π R³.', 'R³ = ' + n + ' · ' + r + '³, so R = ∛' + n + ' · ' + r + ' = ' + R + ' cm.');
});

/* ---------- 2.3 Lines in space ---------- */
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function relation(l1, l2) { const d1 = sub(V3[l1[1]], V3[l1[0]]), d2 = sub(V3[l2[1]], V3[l2[0]]); const cr = cross(d1, d2); if (cr.every(v => v === 0)) return 'parallel'; return dot(sub(V3[l2[0]], V3[l1[0]]), cr) === 0 ? 'intersecting' : 'skew'; }
const EDGES = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE', 'AE', 'BF', 'CG', 'DH'], FD = ['AC', 'BD', 'EG', 'FH', 'AF', 'BE', 'BG', 'CF', 'CH', 'DG', 'DE', 'AH'], SD = ['AG', 'BH', 'CE', 'DF'];
const same = (a, b) => a === b || a === b[1] + b[0];
G['2.3'] = [
  function lineRelation(l) {
    const pool = l === 0 ? EDGES : l === 1 ? EDGES.concat(FD) : EDGES.concat(FD, SD);
    let a, b, r; for (let t = 0; t < 100; t++) { a = pick(l === 0 ? EDGES : pool); b = pick(pool); if (same(a, b)) continue; r = relation(a, b); const want = pick(['parallel', 'intersecting', 'skew']); if (r === want) break; }
    const opts = ['parallel', 'intersecting', 'skew']; const rightName = r;
    return ch(p('The figure shows a cuboid ABCD.EFGH. How are the lines <b>' + a + '</b> and <b>' + b + '</b> positioned relative to each other?') + cuboidSVG([]), rightName, opts.filter(x => x !== rightName), 'Parallel: same direction, never meet. Intersecting: they meet in a point. Skew: not parallel, and they never meet (they are in different planes).', 'Lines ' + a + ' and ' + b + ' are ' + rightName + '.', { keys: [] });
  },
  function countParallel(l) {
    if (l >= 2) {   // spicy: in a prism that you have to imagine
      const [n, nm] = pick([[3, 'an equilateral triangle'], [5, 'a regular pentagon'], [6, 'a regular hexagon'], [8, 'a regular octagon']]), up = Math.random() < .4, ans = up ? n - 1 : n % 2 ? 1 : 3;
      return nu(p('The base of a prism is ' + nm + '. ' + (up ? 'A is a vertex of the base. The edge AE goes straight up from the base to the top.' : 'AB is an edge of the base.') + ' How many <b>other edges</b> of the prism are parallel to <b>' + (up ? 'AE' : 'AB') + '</b>?'), ans, 'Make a sketch. A prism has a base, a top that is exactly the same, and edges that go straight up.', up ? 'An edge goes straight up from each of the ' + n + ' vertices of the base, and they are all parallel. Without AE itself: ' + n + ' − 1 = ' + ans + '.' : n % 2 ? 'In the base no other side is parallel to AB. In the top there is one edge that is parallel to AB: the one right above it. So 1.' : 'In the base the opposite side is parallel to AB. In the top there are two more: the edge right above AB and its opposite side. So 3.');
    }
    const e = pick(EDGES); const par = EDGES.filter(x => !same(x, e) && relation(e, x) === 'parallel').length;
    return nu(p('How many <b>edges</b> of the cuboid are parallel to edge <b>' + e + '</b>? (Do not count ' + e + ' itself.)') + cuboidSVG([e]), par, 'A cuboid has 12 edges in 3 directions, 4 edges in each direction.', 'There are 4 edges in each direction. Without ' + e + ' itself, 3 are parallel to it.');
  },
  function pickSkew(l) {
    const pool = l === 0 ? EDGES : EDGES.concat(FD); let sk = null, others = [];
    for (let t = 0; t < 300 && (!sk || others.length < 3); t++) { const a = pick(pool), b = pick(pool); if (same(a, b)) continue; const r = relation(a, b); const lab = a + ' and ' + b; if (r === 'skew' && !sk) sk = lab; else if (r !== 'skew' && others.length < 3 && !others.includes(lab) && !(sk && lab === sk)) others.push(lab); }
    if (!sk || others.length < 3) return G['2.3'][1](l);
    return ch(p('Which pair of lines of the cuboid is <b>skew</b>?') + cuboidSVG([]), sk, others, 'Skew lines are not parallel and never meet. Pairs that meet in a vertex are intersecting, and pairs with the same direction are parallel.', sk + ' is the skew pair: they do not meet and they are not parallel.');
  }
];
XG['2.3'] = [
  function skewCount(l) {
    const e = pick(EDGES); const sk = EDGES.filter(x => relation(e, x) === 'skew').length; return nu(p('How many <b>edges</b> of the cuboid are <b>skew</b> to edge <b>' + e + '</b>?') + cuboidSVG([e]), sk, 'Of the 11 other edges: 3 are parallel, 4 meet edge ' + e + ' in a vertex. The rest are skew.', '11 − 3 (parallel) − 4 (intersecting) = ' + sk + ' skew edges.');
  },
  function diagRelation(l) {
    let a, b, r; for (let t = 0; t < 200; t++) { a = pick(FD.concat(SD)); b = pick(EDGES.concat(FD)); if (same(a, b)) continue; r = relation(a, b); if (r === pick(['parallel', 'intersecting', 'skew', 'skew'])) break; }
    return ch(p('How are the lines <b>' + a + '</b> and <b>' + b + '</b> of the cuboid positioned?') + cuboidSVG([a, b]), r, ['parallel', 'intersecting', 'skew'].filter(x => x !== r), 'Check first whether the two lines lie in one flat plane (like one face). If they do not, they are skew (unless they are parallel).', 'Lines ' + a + ' and ' + b + ' are ' + r + '.');
  },
  function spaceDiagonals(l) {
    return nu(p('How many <b>space diagonals</b> does a cuboid have? (A space diagonal joins two vertices that are not on the same face.)'), 4, 'Pick a vertex: only one vertex is on the opposite side of the cuboid. Do not count a line twice.', 'There are 8 vertices and each has one opposite vertex: 8 ÷ 2 = 4 space diagonals.');
  }
];

/* ---------- 2.4 Views ---------- */
function randGrid(R, C, mx) { for (;;) { const g = Array.from({ length: R }, () => Array.from({ length: C }, () => ri(0, mx))); if (g.flat().some(v => v > 0) && colMax(g).every(v => v > 0) && g.every(r => Math.max(...r) > 0)) return g; } }
G['2.4'] = [
  function totalCubes(l) {
    if (l > 0) { const nm2 = pick(['frontView', 'sideView', 'viewsToTop']); return G['2.4'].find(fn => fn.name === nm2)(l); }   // adding the numbers is level-0 practice only (Frank, 2026-10-29)
    const g = randGrid(l === 0 ? 2 : 3, l === 0 ? 2 : 3, l === 2 ? 4 : 3); const t = g.flat().reduce((a, b) => a + b, 0);
    return nu(p('This <b>plan view</b> of a building of cubes shows how many cubes are stacked on each square. How many cubes are there in total?') + stackSVG(g), t, 'Add all the numbers in the plan view.', g.map(r => r.join(' + ')).join(' + ') + ' = ' + t + ' cubes.');
  },
  function frontView(l) {   // build the view by clicking squares (Frank, 2026-10-29)
    const g = randGrid(l === 0 ? 2 : 3, 3, l === 2 ? 4 : 3), cm = colMax(g), H = l === 2 ? 4 : 3, C = cm.length;
    const tg = []; cm.forEach((h, c) => { for (let y = 0; y < h; y++) tg.push([c, y]); });
    return clickQ(p('This plan view shows the number of cubes on each square. <b>Draw the front elevation</b>: click the squares you see from the front.') +
      sideBySide(stackSVG(g), GR({ xmin: 0, xmax: C - 1, ymin: 0, ymax: H - 1, cells: true, click: true, u: 34 })), tg, { segs: [], pts: tg },
      'From the front you see, for each column, the tallest stack. Click that many squares above each other, starting at the bottom.',
      'The highest stack in each column, from left to right: ' + cm.join(', ') + '. Click that many squares in each column.');
  },
  function sideView(l) {
    const g = randGrid(l === 0 ? 2 : 3, l === 0 ? 2 : 3, l === 2 ? 4 : 3), rm = rowMaxFront(g), H = l === 2 ? 4 : 3, C = rm.length;
    const tg = []; rm.forEach((h, c) => { for (let y = 0; y < h; y++) tg.push([c, y]); });
    return clickQ(p('This plan view shows the number of cubes on each square. <b>Draw the right side elevation</b>: click the squares you see. The row nearest to you (the <b>front</b>) goes on the <b>left</b>.') +
      sideBySide(stackSVG(g), GR({ xmin: 0, xmax: C - 1, ymin: 0, ymax: H - 1, cells: true, click: true, u: 34 })), tg, { segs: [], pts: tg },
      'Looking from the right you see, for each row, the tallest stack in that row. The front row is on your left.',
      'The highest stack in each row, from front to back: ' + rm.join(', ') + '. Click that many squares in each column, starting at the bottom.');
  },
  function viewsToTop(l) {   // front elevation and side view drawn as figures (Frank, 2026-10-29)
    const R = l === 2 ? 3 : 2, C = l === 0 ? 2 : 3; let g, cm, rm;
    do { g = randGrid(R, C, l === 0 ? 3 : 4); cm = colMax(g); rm = rowMaxFront(g); } while (new Set(cm).size < 2 || new Set(rm).size < 2);
    const mm = minMax(cm, rm), askMin = l === 2 && Math.random() < .5, ans = askMin ? mm[0] : mm[1];
    const view = (cols, title) => { const u = 22, H = Math.max(...cm, ...rm), w = cols.length * u + 20, h = H * u + 34; let b = '';
      cols.forEach((n, c) => { for (let k = 0; k < n; k++) b += '<rect x="' + (10 + c * u) + '" y="' + (10 + (H - 1 - k) * u) + '" width="' + u + '" height="' + u + '" fill="rgba(27,95,168,.16)" stroke="#1b5fa8" stroke-width="1.6"/>'; });
      return '<figure style="display:inline-block;margin:0 18px 0 0;text-align:center"><svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + title + '"><line x1="4" y1="' + (10 + H * u) + '" x2="' + (w - 4) + '" y2="' + (10 + H * u) + '" stroke="#223" stroke-width="2"/>' + b + '</svg><figcaption style="font-size:13px">' + title + '</figcaption></figure>'; };
    const figs = '<div>' + view(cm, 'front elevation') + view(rm, 'right side elevation') + '</div>';
    return nu(p('A building is made of cubes on a ' + R + ' by ' + C + ' grid. These are its <b>front elevation</b> and its <b>right side elevation</b>. What is the <b>' + (askMin ? 'smallest' : 'largest') + '</b> number of cubes the building can have?') + figs, ans,
      askMin ? 'Every column of the front elevation and every column of the right side elevation must be reached by at least one stack. Use as few stacks as possible: one stack can serve a front column and a side column at the same time.' : 'For every square, the stack cannot be higher than its column in the front elevation and also not higher than its row in the right side elevation.',
      askMin ? 'Put each needed height where a front column and a side column with that height meet, so one stack counts for both. The smallest total is ' + ans + ' cubes.' : 'Each square gets the smaller of the two heights (front column and side column): ' + cm.map(a => '(' + rm.map(b => Math.min(a, b)).join(' + ') + ')').join(' + ') + ' = ' + ans + ' cubes.');
  }
];
function totalsFor(f_, s_) { const R = s_.length, C = f_.length, tot = new Set(), g = Array(R * C).fill(0);
  (function rec(i) { if (i === R * C) { for (let c = 0; c < C; c++) { let m = 0; for (let r = 0; r < R; r++) m = Math.max(m, g[r * C + c]); if (m !== f_[c]) return; } for (let r = 0; r < R; r++) { let m = 0; for (let c = 0; c < C; c++) m = Math.max(m, g[r * C + c]); if (m !== s_[r]) return; } tot.add(g.reduce((a, b) => a + b, 0)); return; }
    const r = Math.floor(i / C), c = i % C, lim = Math.min(f_[c], s_[r]); for (let v = 0; v <= lim; v++) { g[i] = v; rec(i + 1); } g[i] = 0; })(0);
  return [...tot].sort((a, b) => a - b); }
function minMax(f_, s_) { const a = totalsFor(f_, s_); return [a[0], a[a.length - 1], a]; }
XG['2.4'] = [
  function atLeastAtMost(l) {
    let f_, s_; do { f_ = [ri(1, 3), ri(1, 3), ri(1, 3)]; s_ = [ri(1, 3), ri(1, 3), ri(1, 3)]; } while (Math.max(...f_) !== Math.max(...s_) || minMax(f_, s_)[0] === minMax(f_, s_)[1]);
    const [mn, mx] = minMax(f_, s_); const askMax = Math.random() < .5;
    return nu(p('A building of cubes has a <b>front elevation</b> with columns of ' + f_.join(', ') + ' cubes (left to right) and a <b>right side elevation</b> with columns of ' + s_.join(', ') + ' cubes (front to back). What is the ' + (askMax ? '<b>largest</b>' : '<b>smallest</b>') + ' number of cubes it can consist of?'), askMax ? mx : mn, askMax ? 'Fill every square with the smaller of its column number and its row number, then add.' : 'Place as few cubes as possible: every height that is seen must be built at least once in its column and once in its row, so share a cube whenever you can.', askMax ? 'Largest = ' + mx + ' cubes.' : 'Smallest = ' + mn + ' cubes (largest would be ' + mx + ').');
  },
  function sameViews(l) {
    const f_ = pick([[3, 2, 1], [2, 3, 1], [3, 1, 2]]), s_ = [3, 2, 1]; const [mn, mx, all] = minMax(f_, s_);
    return nu(p('Front elevation columns: <b>' + f_.join(', ') + '</b> cubes (left to right). Right side elevation columns (front to back): <b>' + s_.join(', ') + '</b>. How many <b>different numbers of cubes</b> can the building consist of?'), all.length, 'Find the smallest and the largest number of cubes. Then check which numbers in between are possible.', 'Possible totals: ' + all.join(', ') + '. That is ' + all.length + ' different numbers.');
  }
];

/* ---------- 2.5 Nets and surface area ---------- */
const sphereSurf = r => 4 * r * r;
G['2.5'] = [
  function cubeNet(l) {
    const valid = Math.random() < .5; const c = randNet(valid);
    return ch(p('Can this net be folded into a <b>cube</b>?') + netSVG(c), valid ? 'Yes' : 'No', [valid ? 'No' : 'Yes'], 'Imagine folding every square up, like a box. No two squares may end up on the same face, and no face may be left out. A row of 4 squares in a line, with one square at each side, always works.', valid ? 'Yes: when you fold it, all six faces are different.' : 'No: when you fold it, two squares land on the same face (and one face is missing).');
  },
  function diceNet(l) {
    const cells = randNet(true), fold = foldNet(cells); const pairs = shuffle([[1, 6], [2, 5], [3, 4]]).map(x => Math.random() < .5 ? x : [x[1], x[0]]);
    const numAll = fold.map(face => pairs[Math.floor(face / 2)][face % 2]); const blank = ri(0, 5); const opp = fold.findIndex(face => face === (fold[blank] ^ 1)); const ans = numAll[blank];
    const others = shuffle([0, 1, 2, 3, 4, 5].filter(i => i !== blank && i !== opp)).slice(0, 2); const num = numAll.map((v, i) => (i === opp || others.includes(i)) ? v : null);
    return nu(p('This is the net of a <b>dice</b>. On a dice, the numbers on opposite faces add up to 7. Which number belongs on the square with the question mark?') + netSVG(cells, num, blank), ans, 'Find the face that is opposite the question mark when you fold the net. Then the number on it plus the missing number must be 7.', 'The opposite face has ' + numAll[opp] + ', so the missing number is 7 − ' + num[opp] + ' = ' + ans + '.');
  },
  function surfCuboid(l) {
    const a = ri(2, 9), b = ri(2, 8), c = ri(2, 8); const s = 2 * (a * b + a * c + b * c); if (l === 0) { const e = ri(2, 9); return nu(p('What is the <b>surface area</b> of a cube with edges of <b>' + e + '</b> cm? (in cm²)'), 6 * e * e, 'A cube has 6 equal square faces.', '6 · ' + e + '² = ' + 6 * e * e + ' cm².'); }
    return nu(p('A box is <b>' + a + '</b> cm long, <b>' + b + '</b> cm wide and <b>' + c + '</b> cm high. What is its surface area in cm²?'), s, 'A box has three pairs of equal faces: top and bottom, front and back, left and right.', '2 · (' + a + '·' + b + ' + ' + a + '·' + c + ' + ' + b + '·' + c + ') = 2 · ' + (a * b + a * c + b * c) + ' = ' + s + ' cm².');
  },
  function surfPrism(l) {
    const T = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]), L = LR(l, 4, 12); const base = T[0] * T[1] / 2, per = T[0] + T[1] + T[2];
    if (l >= 2) {   // spicy: an isosceles triangle as base; the height is given, the slanted sides too
      const I = pick([[6, 4, 5], [8, 3, 5], [10, 12, 13], [16, 6, 10], [24, 5, 13], [12, 8, 10]]), b2 = I[0] * I[1] / 2, p2 = I[0] + 2 * I[2];
      return nu(p('A prism has an <b>isosceles triangle</b> as its base. The base of the triangle is <b>' + I[0] + '</b> cm, the two equal sides are <b>' + I[2] + '</b> cm and the height of the triangle is <b>' + I[1] + '</b> cm. The prism is <b>' + L + '</b> cm long. What is its surface area in cm²?'), 2 * b2 + p2 * L, 'Surface area = 2 · (area of the base) + (perimeter of the base) · (length of the prism). The height of the triangle is only needed for its area.', 'One triangle: ' + I[0] + ' · ' + I[1] + ' : 2 = ' + b2 + ', two triangles: ' + 2 * b2 + '. Perimeter: ' + I[0] + ' + ' + I[2] + ' + ' + I[2] + ' = ' + p2 + '. Rectangles: ' + p2 + ' · ' + L + ' = ' + p2 * L + '. Total = ' + (2 * b2 + p2 * L) + ' cm².');
    }
    return nu(p('A prism has a right-angled triangle as its base, with sides <b>' + T.join(', ') + '</b> cm. The prism is <b>' + L + '</b> cm long. What is its surface area in cm²?'), 2 * base + per * L, 'Surface area = 2 · (area of the base) + (perimeter of the base) · (length of the prism).', 'Two triangles: 2 · ' + base + ' = ' + 2 * base + '. Three rectangles: ' + per + ' · ' + L + ' = ' + per * L + '. Total = ' + (2 * base + per * L) + ' cm².');
  },
  function surfCylinder(l) {
    if (l >= 2) {   // spicy: the diameter is given and the top is open
      const r = ri(2, 8), h = ri(4, 14), t = pick(['A drinking cup', 'A flower pot', 'A pencil holder']);
      return ex_pi(p(t + ' has the shape of a cylinder. The bottom is closed and the <b>top is open</b>. The <b>diameter</b> is <b>' + 2 * r + '</b> cm and the height is <b>' + h + '</b> cm. Give the exact area of the outside in cm² (the bottom counts).'), r * r + 2 * r * h, 1, 'There is only 1 circle. First calculate the radius. The curved face is a rectangle with width 2πr and height h.', 'Radius: ' + 2 * r + ' ÷ 2 = ' + r + ' cm. Bottom: π · ' + r + '² = ' + r * r + 'π. Curved face: 2π · ' + r + ' · ' + h + ' = ' + 2 * r * h + 'π. Total = ' + piTxt(r * r + 2 * r * h, 1) + ' cm².');
    }
    const r = LR(l, 2, 7), h = LR(l, 2, 10);
    return ex_pi(p('A cylinder has radius <b>' + r + '</b> cm and height <b>' + h + '</b> cm. Give its exact surface area in cm². (The cylinder has a top and a bottom.)'), 2 * r * r + 2 * r * h, 1, 'Surface area = 2 circles (2 · π r²) + the curved face, a rectangle with width 2πr and height h.', 'Circles: 2 · π · ' + r + '² = ' + 2 * r * r + 'π. Curved face: 2π · ' + r + ' · ' + h + ' = ' + 2 * r * h + 'π. Total = ' + piTxt(2 * r * r + 2 * r * h, 1) + ' cm².');
  },
  function surfSphere(l) {
    const r = ri(2, 9); if (l < 2) return ex_pi(p('A sphere has radius <b>' + r + '</b> cm. Give its exact surface area in cm².'), 4 * r * r, 1, 'Surface area of a sphere = 4 · π · r².', '4 · π · ' + r + '² = ' + piTxt(4 * r * r, 1) + ' cm².');
    const rr = ri(3, 12) + .5; return r1q(p('A sphere has radius <b>' + String(rr) + '</b> cm. What is its surface area in cm²?' + ROUND), 4 * Math.PI * rr * rr, 'Use 4 · π · r² with the π button.', '4π · ' + rr + '² ≈ ' + fmtNum(rnd1(4 * Math.PI * rr * rr)) + ' cm².');
  },
  function wrapping(l) {
    const s = x => 2 * (x[0] * x[1] + x[0] * x[2] + x[1] * x[2]), v = x => x[0] * x[1] * x[2], srt = x => x.slice().sort((a, b) => a - b), dom = (x, y) => srt(x).every((a, i) => a >= srt(y)[i]);
    let A, B, best = null;   // neither box is bigger in every direction, so you have to calculate (Frank, 2026-10-29)
    for (let t = 0; t < 400; t++) {
      A = [ri(2, 9), ri(2, 9), ri(2, 9)]; B = [ri(2, 9), ri(2, 9), ri(2, 9)];
      if (s(A) === s(B) || dom(A, B) || dom(B, A) || Math.abs(s(A) - s(B)) > 0.2 * Math.max(s(A), s(B))) continue;
      best = [A, B]; if (l === 0 || (v(A) - v(B)) * (s(A) - s(B)) < 0) break;   // higher levels: the bigger box (volume) needs less paper
    }
    A = best[0]; B = best[1];
    const t = s(A) > s(B) ? 'Box A' : 'Box B';
    return ch(p('Box A measures ' + A.join(' × ') + ' cm. Box B measures ' + B.join(' × ') + ' cm. Which box needs <b>more wrapping paper</b>?'), t, [s(A) > s(B) ? 'Box B' : 'Box A', 'They need the same'], 'Wrapping paper covers the surface: calculate the surface area of both boxes.', 'Box A: ' + s(A) + ' cm². Box B: ' + s(B) + ' cm². So ' + t + ' needs more.');
  },
  function cylinderNet(l) {
    if (l >= 2) {   // spicy: reversed: from the net to the surface area
      const r = ri(2, 8), h = ri(3, 12);
      return ex_pi(p('The net of a closed cylinder has two circles and a rectangle. The rectangle is <b>' + piTxt(2 * r, 1) + '</b> cm wide and <b>' + h + '</b> cm high. What is the <b>total area</b> of the net in cm²? Give an exact answer.'), 2 * r * r + 2 * r * h, 1, 'The width of the rectangle is the circumference of the circle: 2πr. That gives you the radius.', '2πr = ' + 2 * r + 'π, so r = ' + r + ' cm. Rectangle: ' + 2 * r + 'π · ' + h + ' = ' + 2 * r * h + 'π. Circles: 2 · π · ' + r + '² = ' + 2 * r * r + 'π. Total = ' + piTxt(2 * r * r + 2 * r * h, 1) + ' cm².');
    }
    const r = ri(2, 8), h = ri(3, 12); return ex_pi(p('The net of a cylinder has a rectangle for the curved face. The cylinder has radius <b>' + r + '</b> cm. How wide is the rectangle (in cm)? Give an exact answer.'), 2 * r, 1, 'The width of the rectangle wraps around the circle once: it equals the circumference of the circle.', 'Circumference = 2 · π · ' + r + ' = ' + piTxt(2 * r, 1) + ' cm.');
  }
];
if (VT) G['2.5'].push(function surfCone(l) {
  const T = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [4, 3, 5]]); const r = T[0], sl = T[2];
  return ex_pi(p('A cone has radius <b>' + r + '</b> cm and slant height <b>' + sl + '</b> cm. Give its exact surface area in cm² (including the base).'), r * r + r * sl, 1, 'The curved face is a sector of a circle with radius equal to the slant height. Its area is π · r · (slant height). Add the base circle π r².', 'Base: π · ' + r + '² = ' + r * r + 'π. Curved face: π · ' + r + ' · ' + sl + ' = ' + r * sl + 'π. Total = ' + piTxt(r * r + r * sl, 1) + ' cm².');
});
XG['2.5'] = [
  function sameVolume(l) {
    const V = pick([36, 48, 64, 72, 96]); const opts = []; for (let a = 1; a <= V; a++) if (V % a === 0) for (let b = a; b <= V / a; b++) if ((V / a) % b === 0) { const c = V / a / b; if (c >= b) opts.push([a, b, c]); }
    const S = o => 2 * (o[0] * o[1] + o[0] * o[2] + o[1] * o[2]); const pk = shuffle(opts.filter(o => o[0] >= 1)).slice(0, 3); if (pk.length < 3) return XG['2.5'][0](l); const sm = pk.reduce((a, b) => S(a) < S(b) ? a : b);
    if (pk.filter(o => S(o) === S(sm)).length > 1) return XG['2.5'][0](l);
    const nm = o => o.join(' × ');
    return ch(p('Three boxes all have a volume of <b>' + V + '</b> cm³: <b>' + pk.map(nm).join('</b>, <b>') + '</b> (in cm). Which box needs the <b>least</b> cardboard (smallest surface area)?'), nm(sm), pk.filter(o => o !== sm).map(nm), 'Work out the surface area of all three boxes and compare. The box closest to a cube is the best.', pk.map(o => nm(o) + ': ' + S(o) + ' cm²').join('; ') + '.');
  },
  function diceOpposite(l) {
    return ch(p('On a standard dice, opposite faces add up to 7. The three faces you can see at one corner show <b>1, 2 and 3</b>. What is the <b>sum of the three faces you cannot see</b>?'), '15', ['12', '18', '9', '21'], 'The numbers on a dice add up to 1 + 2 + 3 + 4 + 5 + 6 = 21.', 'The three hidden faces are 6, 5 and 4: 6 + 5 + 4 = 15 (or 21 − 6).');
  },
  function cubeEdgeFromSurface(l) {
    const e = ri(3, 12); return nu(p('The surface area of a cube is <b>' + 6 * e * e + '</b> cm². How long is an edge of the cube (in cm)?'), e, 'A cube has 6 equal faces. Find the area of one face first.', 'One face = ' + 6 * e * e + ' ÷ 6 = ' + e * e + ' cm², so the edge is √' + e * e + ' = ' + e + ' cm.');
  }
];
if (VT) XG['2.5'].push(function coneSector(l) {
  const R = pick([6, 8, 9, 12]), frac = pick([[1, 2], [1, 4], [1, 3], [3, 4]]); if ((R * frac[0]) % frac[1]) return XG['2.5'][3](l); const r = R * frac[0] / frac[1];
  return nu(p('The curved face of a cone is a sector of a circle with radius <b>' + R + '</b> cm and angle <b>' + (360 * frac[0] / frac[1]) + '°</b> (' + (frac[0] === 1 && frac[1] === 2 ? 'a half circle' : frac[0] + '/' + frac[1] + ' of a circle') + '). What is the radius of the base circle of the cone in cm?'), r, 'The arc of the sector wraps around the base: arc length = circumference of the base circle.', 'Whole circle: 2 · π · ' + R + ' ≈ ' + fmtNum(Math.round(2 * Math.PI * R * 100) / 100) + ' cm. Arc = ' + frac[0] + '/' + frac[1] + ' · 2 · π · ' + R + ' ≈ ' + fmtNum(Math.round(2 * Math.PI * r * 100) / 100) + ' cm. Base circumference = 2 · π · r. So r = ' + frac[0] + '/' + frac[1] + ' · ' + R + ' = ' + fmtNum(r) + ' cm.');
});

/* ---------- sections and lessons ---------- */
/* 2HT study guide leaves these out (composite solids, hemisphere, at least/at most, dice nets, same volume) */
const SKIP = P.cls === '2HT' ? ['volComposite', 'volHemisphere', 'frustum', 'atLeastAtMost', 'diceNet', 'diceOpposite', 'sameVolume'] : [];
if (SKIP.length) { [G, XG].forEach(T => Object.keys(T).forEach(k => { T[k] = T[k].filter(fn => !SKIP.includes(fn.name)); })); }

/* ---------- click-on-the-grid (drawing) questions ---------- */
const GR = NX.gridSVG;
const clickQ = (html, targets, reveal, hint, steps, valid, extra) => Object.assign({ type: 'click', html, ans: targets, targets, reveal: reveal || { segs: [], pts: targets }, hint, steps, valid }, extra || {});
const key2 = c => c[0] + ',' + c[1];
function netOK(cells) {      // do these 6 squares fold into a cube?
  if (cells.length !== 6) return false;
  const set = new Set(cells.map(key2)); if (set.size !== 6) return false;
  for (const [x, y] of cells) if (set.has(key2([x + 1, y])) && set.has(key2([x, y + 1])) && set.has(key2([x + 1, y + 1]))) return false;   // 2 x 2 block
  const seen = new Map(), start = cells[0], q = [[start, [0, 1, 2, 3, 4, 5]]];   // orientation: top, bottom, north, south, east, west
  const faces = new Set(); seen.set(key2(start), 1);
  while (q.length) {
    const [c, o] = q.shift(); faces.add(o[1]);
    const [T, B, N, S, E, W] = o;
    for (const [dx, dy, no] of [[1, 0, [W, E, N, S, T, B]], [-1, 0, [E, W, N, S, B, T]], [0, 1, [S, N, T, B, E, W]], [0, -1, [N, S, B, T, E, W]]]) {
      const nc = [c[0] + dx, c[1] + dy], k = key2(nc);
      if (set.has(k) && !seen.has(k)) { seen.set(k, 1); q.push([nc, no]); }
    }
  }
  return seen.size === 6 && faces.size === 6;
}
function randomNet() {
  for (let t = 0; t < 400; t++) {
    const cells = [[0, 0]];
    while (cells.length < 6) { const [x, y] = pick(cells), [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!cells.some(c => c[0] === x + dx && c[1] === y + dy)) cells.push([x + dx, y + dy]); }
    const mx = Math.min(...cells.map(c => c[0])), my = Math.min(...cells.map(c => c[1])), w = Math.max(...cells.map(c => c[0])) - mx, h = Math.max(...cells.map(c => c[1])) - my;
    if (w > 4 || h > 4 || !netOK(cells)) continue;
    const ox = ri(0, 5 - w), oy = ri(0, 4 - h); return cells.map(c => [c[0] - mx + ox, c[1] - my + oy]);
  }
  return [[0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 0]];
}
G['2.5'].push(function clickNet(l) {
  const net = randomNet(), m = l === 2 ? 2 : 1; let miss;
  for (;;) { miss = shuffle(net.slice()).slice(0, m); const rest = net.filter(c => !miss.some(d => key2(d) === key2(c))); if (rest.length) break; }
  const fixed = net.filter(c => !miss.some(d => key2(d) === key2(c)));
  return clickQ(p('These squares are part of a <b>net of a cube</b>. Click the <b>' + (m === 1 ? 'missing square' : m + ' missing squares') + '</b> to complete the net. (There can be more than one correct place.)') +
    GR({ xmin: 0, xmax: 5, ymin: 0, ymax: 4, cells: true, click: true, fill: fixed, u: 30 }), miss, { segs: [], pts: miss },
    'When you fold the net, every square must become a different face of the cube. Four squares in a 2 × 2 block can never fold into a cube, and a row of more than four squares is too long.',
    'One correct net has the square' + (m > 1 ? 's' : '') + ' shown in green. A net of a cube always has 6 squares that fold into 6 different faces.',
    u => u.length === m && netOK(fixed.concat(u)), { ans: miss });
});

const SECTIONS = [
  { id: '2.1', title: '2.1 Solids', sub: 'Cube and cuboid; pyramid, cone, prism, cylinder and sphere' },
  { id: '2.2', title: '2.2 Volume of solids', sub: VT ? 'Cube and cuboid, prism and cylinder, pyramid and cone, sphere, composite solids' : 'Cube and cuboid, prism and cylinder, pyramid and cone, sphere' },
  { id: '2.3', title: '2.3 Points, lines and cross sections', sub: 'Lines: intersecting, parallel or skew' },
  { id: '2.4', title: '2.4 Plans and elevations of solids', sub: 'Plan view, front elevation and right side elevation of stacks of cubes' },
  { id: '2.5', title: '2.5 Nets and surface area', sub: VT ? 'Nets, surface area, cone nets' : 'Nets, surface area' }
];
const ALL = sec => (G[sec] || []).map(fn => [sec, fn.name]), ALLX = sec => (XG[sec] || []).map(fn => [sec, fn.name]);
const L = (id, title, sub, date, gens, xg, extra) => Object.assign({ id, title, sub, date, gens, xg }, extra || {});
const nm = (sec, names) => names.map(n => [sec, n]);
let LESSONS;
if (VT) LESSONS = [
  L('L0', 'Lesson · 2.1 Solids and their parts', '2.1', null, ALL('2.1'), ALLX('2.1')),
  L('L1', 'Volume of prisms, cylinders, pyramids and cones', '2.2 A–B', null, nm('2.2', ['volPrism', 'volCylinder', 'volPyramid', 'volCone']), nm('2.2', ['coneInCylinder', 'pyramidsCube'])),
  L('L2', 'Lesson · 2.2 C Volume of a sphere', 'Fri 2 Oct', '2026-10-02', nm('2.2', ['volSphere', 'volHemisphere', 'volReverse', 'volCone']), nm('2.2', ['ballInCylinder', 'doubleRadius', 'meltBall'])),
  L('L3', 'Lesson · 2.2 D Composite solids', 'Tue 6 Oct', '2026-10-06', nm('2.2', ['volComposite', 'volHemisphere', 'volCone', 'volCylinder']), nm('2.2', ['frustum', 'ballInCylinder'])),
  L('L4', 'Lesson · 2.3–2.4 Lines in space and views', 'Wed 7 Oct', '2026-10-07', [].concat(ALL('2.3'), ALL('2.4')), [].concat(ALLX('2.3'), ALLX('2.4'))),
  L('L5', 'Lesson · 2.5 A Nets', 'Fri 9 Oct', '2026-10-09', nm('2.5', ['cubeNet', 'diceNet', 'cylinderNet', 'clickNet']), nm('2.5', ['diceOpposite', 'sameVolume'])),
  L('L6', 'Lesson · 2.5 B Surface area', 'Tue 27 Oct', '2026-10-27', nm('2.5', ['surfCuboid', 'surfPrism', 'surfCylinder', 'surfSphere', 'wrapping']), nm('2.5', ['sameVolume', 'cubeEdgeFromSurface'])),
  L('L7', 'Lesson · 2.5 C Exploring surface area', 'Wed 28 Oct', '2026-10-28', nm('2.5', ['surfCone', 'diceNet', 'surfCylinder', 'wrapping', 'surfSphere']), nm('2.5', ['coneSector', 'sameVolume', 'diceOpposite'])),
  L('L8', 'Revision · mock test chapter 2', 'Fri 30 Oct', '2026-10-30', [].concat(...['2.1', '2.2', '2.3', '2.4', '2.5'].map(ALL)), [].concat(...['2.1', '2.2', '2.3', '2.4', '2.5'].map(ALLX)), { rev: true })
];
else LESSONS = [
  L('L0', 'Lesson · 2.1 Solids and their parts', '2.1', null, ALL('2.1'), ALLX('2.1')),
  L('L1', 'Lesson · 2.2 B Volume of prisms and cylinders', 'Thu 1 Oct', '2026-10-01', nm('2.2', ['volPrism', 'volCylinder']), nm('2.2', ['doubleRadius'])),
  L('L2', 'Lesson · 2.2 C Volume of pyramids and cones', 'Fri 2 Oct', '2026-10-02', nm('2.2', ['volPyramid', 'volCone', 'volPrism']), nm('2.2', ['pyramidsCube', 'coneInCylinder'])),
  L('L3', 'Lesson · 2.2 D Volume of cones and spheres', 'Wed 7 Oct', '2026-10-07', nm('2.2', ['volCone', 'volSphere', 'volHemisphere', 'volReverse']), nm('2.2', ['ballInCylinder', 'doubleRadius'])),
  L('L4', 'Lesson · 2.3–2.4 Lines in space and views', 'Thu 8 Oct', '2026-10-08', [].concat(ALL('2.3'), ALL('2.4')), [].concat(ALLX('2.3'), ALLX('2.4'))),
  L('L5', 'Lesson · 2.5 A Nets', 'Fri 9 Oct', '2026-10-09', nm('2.5', ['cubeNet', 'diceNet', 'cylinderNet', 'clickNet']), nm('2.5', ['diceOpposite', 'sameVolume'])),
  L('L6', 'Lesson · 2.5 B Surface area', 'Wed 28 Oct', '2026-10-28', nm('2.5', ['surfCuboid', 'surfPrism', 'surfCylinder', 'surfSphere', 'wrapping']), nm('2.5', ['sameVolume', 'cubeEdgeFromSurface'])),
  L('L7', 'Revision A · solids and volume', 'Thu 29 Oct', '2026-10-29', [].concat(ALL('2.1'), ALL('2.2')), [].concat(ALLX('2.1'), ALLX('2.2')), { rev: true }),
  L('L8', 'Revision B · lines, views and surface area', 'Fri 30 Oct', '2026-10-30', [].concat(ALL('2.3'), ALL('2.4'), ALL('2.5')), [].concat(ALLX('2.3'), ALLX('2.4'), ALLX('2.5')), { rev: true })
];
LESSONS.forEach(le => { le.gens = le.gens.filter(g => !SKIP.includes(g[1])); le.xg = le.xg.filter(g => !SKIP.includes(g[1])); });
return { key: 'nx-' + P.cls.toLowerCase() + '-ch2-v1', SECTIONS, LESSONS, G, XG, TEST: { skip: ['totalCubes', 'solidName', 'lineKind', 'baseShape', 'countParallel', 'cylinderNet'] }, defaultMode: 'lesson' };
}))(NX,{"cls": "2HT"}));
window.Ch3.GOALS=[["2.1", "I know the properties of solids and can name their faces, edges, vertices, face diagonals and space diagonals", ["solidName", "lineKind", "countParts", "baseShape", "isPrism"]], ["2.2", "I can calculate the volume of a cube, cuboid, prism and cylinder", ["volPrism", "volCylinder"], "volume = area of the base × height. Check the units."], ["2.2", "I can calculate the volume of a pyramid, cone and sphere", ["volPyramid", "volCone", "volSphere", "volHemisphere", "volComposite", "volReverse"], "Pyramid and cone: ⅓ × area of the base × height."], ["2.3", "I know when two lines are parallel, skew or intersecting", ["lineRelation", "countParallel", "pickSkew"], "Skew lines do not lie in the same plane and do not intersect."], ["2.4", "I can draw and read the plan view and elevations of a stack of cubes", ["totalCubes", "frontView", "sideView", "viewsToTop"]], ["2.5", "I can recognise the net of a solid", ["cubeNet", "diceNet", "clickNet"]], ["2.5", "I can calculate the surface area of solids", ["surfCuboid", "surfPrism", "surfCylinder", "surfSphere", "surfCone", "wrapping", "cylinderNet"], "Surface area is in square units (cm²)."]];

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};