(window.KWC=window.KWC||{})["1hvt-chapter-7"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"angleName": "7.4 ex. 55, 60, 62", "anglesWithX": "7.1 ex. 8", "areaKite": "7.5 ex. 74, 75, 76", "areaParallelogram": "7.5 ex. 70, 71", "areaTrapezium": "7.5 ex. 77, 78, 79", "bisector": "7.3 ex. 38, 39, 40", "crossing": "7.3 ex. 41, 42, 43", "diagonalPar": "7.4 ex. 61", "frameArea": "7.5 ex. 80", "heightFromArea": "7.5 ex. 73", "isIsosceles": "7.1 ex. 10, 11", "isoExterior": "7.1 ex. 15", "isoTri": "7.1 ex. 13, 14", "otherHeight": "7.5 ex. 70b", "parallel": "7.4 ex. 56, 61", "parallelQuad": "7.4 ex. 63, 65", "parallelTriangle": "7.4 ex. 57, 58", "polygonSum": "7.2 ex. 34", "quadAngles": "7.2 ex. 26, 29", "quadProperty": "7.2 ex. 27, 31, 33", "quadSum": "7.2 ex. 21, 22, 23, 24", "reasonName": "7.3 ex. 41a, 49b", "regularAngle": "7.2 ex. 34", "sidesFromSum": "7.2 ex. 34", "straightVert": "7.3 ex. 44, 45", "threeOnLine": "7.3 ex. 44", "trapHeight": "7.5 ex. 77", "triFacts": "7.1 ex. 9", "triSum": "7.1 ex. 4, 5, 6", "twoBisectors": "7.3 ex. 47, 48", "wallArea": "7.5 ex. 81", "zigzag": "7.4 ex. 64"};
/* 1HVT Chapter 7: geometric reasoning.  */
const __def = (function (NX, P) {
const { ri, pick, shuffle, gcd, M, fr, ratText } = NX;
const LR = (l, lo, hi) => { const s = hi - lo; if (s < 1 || l === undefined || l === 'mix') return ri(lo, hi); l = Math.min(l, 2); const a = l === 0 ? lo : l === 1 ? lo + Math.floor(s * .25) : lo + Math.floor(s * .5); const b = l === 0 ? lo + Math.max(1, Math.ceil(s * .5)) : l === 1 ? hi - Math.floor(s * .15) : hi + Math.ceil(s * .4); return ri(a, b); };
const ch = (html, right, wrongs, hint, steps, extra) => { let o = [right]; wrongs.forEach(w => { if (!o.includes(w)) o.push(w); }); const opts = shuffle(o); return Object.assign({ type: 'choice', opts, ans: opts.indexOf(right), html, hint, steps, keys: [] }, extra || {}); };
const nu = (html, ans, hint, steps, extra) => Object.assign({ type: 'num', html, ans, hint, steps }, extra || {});
const p = x => '<p>' + x + '</p>';
const G = {}, XG = {};

/* ---------- helpers ---------- */
const rd = (x, d) => Math.round(x * Math.pow(10, d) + 1e-9) / Math.pow(10, d);
const must = (a, b) => { if (!(Math.abs(a - b) < 1e-6)) throw new Error('consistency check failed: ' + a + ' vs ' + b); };
const A_ = s => '∠' + s;   // angle name
const deg = n => n + '°';
const dec = x => String(rd(x, 4));
const LET = ['ABC', 'DEF', 'KLM', 'PQR', 'STU', 'XYZ'];
/* angle question: the answer is a calculation (in-between step needed) or equals a given angle (no step) */
const angQ = (html, ans, hint, steps, calc) => nu(html, ans, hint, steps, Object.assign({ ansText: deg(ans) }, calc ? { needStep: true } : { noStep: true }));
const HINT_STEP = ' Type your calculation first, for example 180 − 36 − 119.';
/* ratio table of two figures: names [n1, n2], rows of [side1, value1, side2, value2] */
function ratioTable(n1, n2, cols) {
  return '<table class="tbl"><tr><th>' + n1 + '</th>' + cols.map(c => '<td>' + c[0] + ' = ' + c[1] + '</td>').join('') + '</tr><tr><th>' + n2 + '</th>' + cols.map(c => '<td>' + c[2] + ' = ' + c[3] + '</td>').join('') + '</tr></table>';
}
const svg = (w, h, body) => '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" style="width:' + w + 'px;max-width:100%" role="img" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
const gridBox = (o, px) => '<div style="max-width:' + px + 'px">' + NX.gridSVG(o) + '</div>';
const lab = (s, x, y, fs, anchor, bold, col) => '<text x="' + rd(x, 1) + '" y="' + rd(y, 1) + '" font-size="' + (fs || 13) + '" text-anchor="' + (anchor || 'middle') + '"' + (bold ? ' font-weight="700"' : '') + ' fill="' + (col || '#17222d') + '" style="paint-order:stroke;stroke:#fff;stroke-width:3px">' + s + '</text>';
/* Flat figure. P: {A:[x,y],...} (y up). o.poly: list of vertex names (outline); o.polys: extra outlines;
   o.sides: [[U,V,label]] labels outside the figure; o.dash: [[U,V,label?]] auxiliary lines; o.right: [[V,U,W]] right-angle marks;
   o.ticks: [[U,V]] equal-length marks; o.hl: [U,V] highlighted side */
function flatFig(P, o) {
  const W = o.W || 300, H = o.H || 210, pad = 40, ks = Object.keys(P);
  const xs = ks.map(k => P[k][0]), ys = ks.map(k => P[k][1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.min((W - 2 * pad) / Math.max(x1 - x0, 1e-6), (H - 2 * pad) / Math.max(y1 - y0, 1e-6));
  const w = (x1 - x0) * s + 2 * pad, h = (y1 - y0) * s + 2 * pad;
  const X = k => pad + (P[k][0] - x0) * s, Y = k => h - pad - (P[k][1] - y0) * s;
  const cx = ks.reduce((a, k) => a + X(k), 0) / ks.length, cy = ks.reduce((a, k) => a + Y(k), 0) / ks.length;
  let b = '';
  [o.poly].concat(o.polys || []).filter(Boolean).forEach((pl, i) => { b += '<polygon points="' + pl.map(k => rd(X(k), 1) + ',' + rd(Y(k), 1)).join(' ') + '" fill="' + (i ? 'none' : 'rgba(27,95,168,.08)') + '" stroke="#1b5fa8" stroke-width="2.2" stroke-linejoin="round"/>'; });
  (o.dash || []).forEach(d => { b += '<line x1="' + rd(X(d[0]), 1) + '" y1="' + rd(Y(d[0]), 1) + '" x2="' + rd(X(d[1]), 1) + '" y2="' + rd(Y(d[1]), 1) + '" stroke="#d1471f" stroke-width="1.8" stroke-dasharray="6 4"/>'; });
  if (o.hl) b += '<line x1="' + rd(X(o.hl[0]), 1) + '" y1="' + rd(Y(o.hl[0]), 1) + '" x2="' + rd(X(o.hl[1]), 1) + '" y2="' + rd(Y(o.hl[1]), 1) + '" stroke="#d1471f" stroke-width="3.2"/>';
  (o.right || []).forEach(r => {
    const [V, U, Wn] = r, vx = X(V), vy = Y(V); const u = [X(U) - vx, Y(U) - vy], w_ = [X(Wn) - vx, Y(Wn) - vy]; const lu = Math.hypot(...u), lw = Math.hypot(...w_), m = 11;
    const a = [vx + u[0] / lu * m, vy + u[1] / lu * m], c = [vx + w_[0] / lw * m, vy + w_[1] / lw * m], bb = [a[0] + w_[0] / lw * m, a[1] + w_[1] / lw * m];
    b += '<polyline points="' + [a, bb, c].map(q => rd(q[0], 1) + ',' + rd(q[1], 1)).join(' ') + '" fill="none" stroke="#223" stroke-width="1.3"/>';
  });
  (o.ticks || []).forEach(t => { const mx = (X(t[0]) + X(t[1])) / 2, my = (Y(t[0]) + Y(t[1])) / 2, dx = X(t[1]) - X(t[0]), dy = Y(t[1]) - Y(t[0]), L = Math.hypot(dx, dy), nx = -dy / L * 6, ny = dx / L * 6; b += '<line x1="' + rd(mx - nx, 1) + '" y1="' + rd(my - ny, 1) + '" x2="' + rd(mx + nx, 1) + '" y2="' + rd(my + ny, 1) + '" stroke="#223" stroke-width="1.6"/>'; });
  const outward = (mx, my, dx, dy, k) => { const L = Math.hypot(dx, dy) || 1; let nx = -dy / L, ny = dx / L; if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; } return [mx + nx * k, my + ny * k + 4]; };
  (o.sides || []).forEach(sd => { if (!sd[2]) return; const mx = (X(sd[0]) + X(sd[1])) / 2, my = (Y(sd[0]) + Y(sd[1])) / 2; const q = outward(mx, my, X(sd[1]) - X(sd[0]), Y(sd[1]) - Y(sd[0]), typeof sd[3] === 'number' ? sd[3] : 15); b += lab(sd[2], q[0], q[1], 13, 'middle', true, sd[2] === '?' ? '#d1471f' : '#17222d'); });
  (o.angles || []).forEach(an => { let dx = cx - X(an[0]), dy = cy - Y(an[0]); if (an[3]) { const u = an[3].map(k => { const a = X(k) - X(an[0]), b = Y(k) - Y(an[0]), n = Math.hypot(a, b); return [a / n, b / n]; }); dx = u[0][0] + u[1][0]; dy = u[0][1] + u[1][1]; }   /* an[3]: the arms of the angle */
    const L = Math.hypot(dx, dy) || 1, k = an[2] || 30; b += lab(an[1], X(an[0]) + dx / L * k, Y(an[0]) + dy / L * k + 4, 12, 'middle', true, an[1].indexOf('?') >= 0 ? '#d1471f' : '#17222d'); });
  ks.forEach(k => { if (o.noLabel && o.noLabel.includes(k)) return; const dx = X(k) - cx, dy = Y(k) - cy, L = Math.hypot(dx, dy) || 1; b += lab(k, X(k) + dx / L * 14, Y(k) + dy / L * 14 + 5, 14, 'middle', true, '#1b5fa8'); });
  return svg(rd(w, 1), rd(h, 1), b);
}

/* triangle from its angles (degrees) at vertices n[0], n[1], n[2]; labels inside at the vertices */
function triFig(n, a, b, labs, o) {
  const c = 180 - a - b, R = Math.PI / 180, AB = 1, AC = Math.sin(b * R) / Math.sin(c * R);
  const P = {}; P[n[0]] = [0, 0]; P[n[1]] = [AB, 0]; P[n[2]] = [AC * Math.cos(a * R), AC * Math.sin(a * R)];
  return flatFig(P, Object.assign({ poly: n.split(''), angles: [[n[0], labs[0]], [n[1], labs[1]], [n[2], labs[2]]].filter(x => x[1]), W: 280, H: 190 }, o || {}));
}
/* two parallel lines (upper with point A, lower with point B) cut by a transversal; th = angle 1 in degrees.
   Angles at each point: 1 upper-right, 2 upper-left, 3 lower-left, 4 lower-right */
function parFig(th, show) {
  const R = Math.PI / 180, W = 330, H = 230, yA = 75, yB = 165, xA = 175, dx = (yB - yA) / Math.tan(th * R), xB = xA - dx;
  const u = [Math.cos(th * R), -Math.sin(th * R)];
  const line = (x1, y1, x2, y2, c, w) => '<line x1="' + rd(x1, 1) + '" y1="' + rd(y1, 1) + '" x2="' + rd(x2, 1) + '" y2="' + rd(y2, 1) + '" stroke="' + c + '" stroke-width="' + w + '"/>';
  let b = line(10, yA, W - 10, yA, '#1b5fa8', 2.2) + line(10, yB, W - 10, yB, '#1b5fa8', 2.2);
  [yA, yB].forEach(y => { b += '<path d="M' + (W - 60) + ' ' + (y - 6) + ' l8 6 l-8 6" fill="none" stroke="#1b5fa8" stroke-width="2"/>'; });
  b += line(xA + u[0] * 70, yA + u[1] * 70, xB - u[0] * 70, yB - u[1] * 70, '#d1471f', 2.2);
  b += lab('k', 18, yA - 8, 13, 'start', true, '#1b5fa8') + lab('l', 18, yB - 8, 13, 'start', true, '#1b5fa8');
  [['A', xA, yA], ['B', xB, yB]].forEach(pt => {
    b += '<circle cx="' + rd(pt[1], 1) + '" cy="' + pt[2] + '" r="3" fill="#223"/>';
    const dirs = [[1, 0, u[0], u[1]], [-1, 0, u[0], u[1]], [-1, 0, -u[0], -u[1]], [1, 0, -u[0], -u[1]]];
    dirs.forEach((d, i) => { const bx = d[0] + d[2], by = d[1] + d[3], L = Math.hypot(bx, by) || 1, k = 17; const t = (show && show[pt[0] + (i + 1)]) || String(i + 1); b += lab(t, pt[1] + bx / L * k, pt[2] + by / L * k + 4, t.length > 2 ? 11 : 12, 'middle', true, t.indexOf('?') >= 0 ? '#d1471f' : '#17222d'); });
    { const bx = pt[0] === 'A' ? u[0] - 1 : 1 - u[0], by = pt[0] === 'A' ? u[1] : -u[1], L = Math.hypot(bx, by); b += lab(pt[0], pt[1] + bx / L * 40, pt[2] + by / L * 40 + 5, 14, 'middle', true, '#1b5fa8'); }
  });
  return svg(W, H, b);
}
const PAIR = {   // relation between angle i at A and angle j at B (A on the upper line)
  name: (i, j, sameP) => sameP ? (Math.abs(i - j) === 2 ? 'vertically opposite angles' : 'angles on a straight line') : i === j ? 'corresponding angles (F-angles)' : ((i === 3 && j === 1) || (i === 4 && j === 2) || (i === 1 && j === 3) || (i === 2 && j === 4)) ? 'alternate angles (Z-angles)' : null
};
const angAt = (th, i) => (i % 2 === 1) ? th : 180 - th;

/* ======================= 7.1 Angles ======================= */
G['7.1'] = [
  function triSum(l) {
    if (l >= 2) {   // spicy: one angle depends on another angle
      const n = pick(LET), k = pick([2, 3, 4]); let c, a; do { c = ri(24, 60); a = 180 - (k + 1) * c; } while (a < 25 || a > 120 || a === c || a === k * c);
      if (Math.random() < .5) return angQ(p('In triangle ' + n + ', ' + A_(n[0]) + ' = ' + deg(a) + '. ' + A_(n[1]) + ' is <b>' + k + ' times as big</b> as ' + A_(n[2]) + '. Calculate ' + A_(n[2]) + '.') + triFig(n, a, k * c, [deg(a), '', '?']), c, 'First calculate how big ' + A_(n[1]) + ' and ' + A_(n[2]) + ' are together. That is ' + (k + 1) + ' equal parts.' + HINT_STEP.replace('180 − 36 − 119', '180 − ' + a), A_(n[1]) + ' + ' + A_(n[2]) + ' = 180° − ' + deg(a) + ' = ' + deg(180 - a) + ' (sum of the angles in a triangle)<br>' + A_(n[2]) + ' = ' + deg(180 - a) + ' : ' + (k + 1) + ' = ' + deg(c), true);
      let b, x, y; do { x = ri(25, 95); b = ri(8, 40); y = 180 - 2 * x - b; } while (y < 25 || y === x); return angQ(p('In triangle ' + n + ', ' + A_(n[0]) + ' = ' + deg(x) + '. ' + A_(n[1]) + ' is <b>' + deg(b) + ' bigger</b> than ' + A_(n[0]) + '. Calculate ' + A_(n[2]) + '.') + triFig(n, x, x + b, [deg(x), '', '?']), y, 'First calculate ' + A_(n[1]) + '. Then use that the angles of a triangle add up to 180°.' + HINT_STEP.replace('180 − 36 − 119', x + ' + ' + b), A_(n[1]) + ' = ' + deg(x) + ' + ' + deg(b) + ' = ' + deg(x + b) + '<br>' + A_(n[2]) + ' = 180° − ' + deg(x) + ' − ' + deg(x + b) + ' = ' + deg(y) + ' (sum of the angles in a triangle)', true);
    }
    const n = pick(LET); let a, b; do { a = LR(l, 25, 100); b = LR(l, 25, 100); } while (a + b > 160);
    const c = 180 - a - b, right = l === 1 && Math.random() < .5;
    if (right) { const x = ri(20, 70); return angQ(p('In triangle ' + n + ' angle ' + n[0] + ' = 90° and ' + A_(n[1]) + ' = ' + deg(x) + '. Calculate ' + A_(n[2]) + '.') + triFig(n, 90, x, ['', deg(x), '?'], { right: [[n[0], n[1], n[2]]] }), 90 - x, 'The angles of a triangle add up to 180°.' + HINT_STEP, A_(n[2]) + ' = 180° − 90° − ' + deg(x) + ' = ' + deg(90 - x) + ' (sum of the angles in a triangle)', true); }
    return angQ(p('In triangle ' + n + ', ' + A_(n[0]) + ' = ' + deg(a) + ' and ' + A_(n[1]) + ' = ' + deg(b) + '. Calculate ' + A_(n[2]) + '.') + triFig(n, a, b, [deg(a), deg(b), '?']), c, 'The angles of a triangle add up to 180°.' + HINT_STEP, A_(n[2]) + ' = 180° − ' + deg(a) + ' − ' + deg(b) + ' = ' + deg(c) + ' (sum of the angles in a triangle)', true);
  },
  function isoTri(l) {
    const n = pick(LET), top = 2 * ri(10, 70), base = (180 - top) / 2, askBase = Math.random() < .5;
    if (l >= 2) {   // spicy: the angle outside the triangle at a base corner is given
      const ext = 180 - base;
      return angQ(p('Triangle ' + n + ' is isosceles with ' + n[0] + n[1] + ' = ' + n[0] + n[2] + '. Side ' + n[2] + n[1] + ' is extended beyond ' + n[1] + '. The angle outside the triangle at ' + n[1] + ' is ' + deg(ext) + '. Calculate the vertex angle ' + A_(n[0]) + '.'), top, 'First the angle inside at ' + n[1] + ' (straight angle). The base angles are equal.' + HINT_STEP.replace('180 − 36 − 119', '180 − 2 · ' + base), A_(n[1]) + ' = 180° − ' + deg(ext) + ' = ' + deg(base) + ' (straight angle)<br>' + A_(n[2]) + ' = ' + A_(n[1]) + ' = ' + deg(base) + ' (isosceles triangle)<br>' + A_(n[0]) + ' = 180° − ' + deg(base) + ' − ' + deg(base) + ' = ' + deg(top) + ' (sum of the angles in a triangle)', true);
    }
    const fig = triFig(n.slice(1) + n[0], base, base, askBase ? ['?', '', deg(top)] : [deg(base), '', '?'], { ticks: [[n[0], n[1]], [n[0], n[2]]] });
    if (askBase) return angQ(p('Triangle ' + n + ' is isosceles with ' + n[0] + n[1] + ' = ' + n[0] + n[2] + '. The vertex angle ' + A_(n[0]) + ' = ' + deg(top) + '. Calculate ' + A_(n[1]) + '.') + fig, base, 'The two base angles are equal. Together they are 180° − ' + deg(top) + '.' + HINT_STEP.replace('180 − 36 − 119', '(180 − ' + top + ') / 2'), A_(n[1]) + ' + ' + A_(n[2]) + ' = 180° − ' + deg(top) + ' = ' + deg(180 - top) + ' (sum of the angles in a triangle)<br>' + A_(n[1]) + ' = ' + A_(n[2]) + ' = ' + deg(180 - top) + ' : 2 = ' + deg(base) + ' (isosceles triangle)', true);
    return angQ(p('Triangle ' + n + ' is isosceles with ' + n[0] + n[1] + ' = ' + n[0] + n[2] + '. The base angle ' + A_(n[1]) + ' = ' + deg(base) + '. Calculate the vertex angle ' + A_(n[0]) + '.') + fig, top, 'In an isosceles triangle the base angles are equal.' + HINT_STEP.replace('180 − 36 − 119', '180 − 2 · ' + base), A_(n[2]) + ' = ' + A_(n[1]) + ' = ' + deg(base) + ' (isosceles triangle)<br>' + A_(n[0]) + ' = 180° − ' + deg(base) + ' − ' + deg(base) + ' = ' + deg(top) + ' (sum of the angles in a triangle)', true);
  },
  function quadAngles(l) {
    const kind = pick(l === 0 ? ['parallelogram', 'kite'] : ['parallelogram', 'kite', 'rhombus', 'any']);
    if (kind === 'any') { let a, b, c; do { a = ri(50, 140); b = ri(50, 140); c = ri(50, 140); } while (360 - a - b - c < 30 || 360 - a - b - c > 170);
      const d = 360 - a - b - c; return angQ(p('In quadrilateral PQRS, ' + A_('P') + ' = ' + deg(a) + ', ' + A_('Q') + ' = ' + deg(b) + ' and ' + A_('R') + ' = ' + deg(c) + '. Calculate ' + A_('S') + '.'), d, 'The angles of a quadrilateral add up to 360°.' + HINT_STEP.replace('180 − 36 − 119', '360 − ' + a + ' − ' + b + ' − ' + c), A_('S') + ' = 360° − ' + deg(a) + ' − ' + deg(b) + ' − ' + deg(c) + ' = ' + deg(d) + ' (sum of the angles in a quadrilateral)', true); }
    if (kind === 'kite') { const t = ri(50, 150); const s = ri(40, 130); if (360 - 2 * t - s < 20) return G['7.1'][2](l); const o = 360 - 2 * t - s;
      return angQ(p('KLMN is a kite with KL = KN and ML = MN. ' + A_('L') + ' = ' + A_('N') + ' = ' + deg(t) + ' and ' + A_('K') + ' = ' + deg(s) + '. Calculate ' + A_('M') + '.'), o, 'In this kite ∠L = ∠N. All four angles add up to 360°.' + HINT_STEP.replace('180 − 36 − 119', '360 − ' + t + ' − ' + t + ' − ' + s), A_('M') + ' = 360° − ' + deg(t) + ' − ' + deg(t) + ' − ' + deg(s) + ' = ' + deg(o) + ' (sum of the angles in a quadrilateral)', true); }
    const a = ri(35, 85), adj = Math.random() < .7, nm = kind === 'rhombus' ? 'Rhombus' : 'Parallelogram';
    if (adj) return angQ(p(nm + ' PQRS has ' + A_('P') + ' = ' + deg(a) + '. Calculate ' + A_('Q') + '.'), 180 - a, 'Opposite angles are equal: ∠R = ∠P. All four add up to 360°.' + HINT_STEP.replace('180 − 36 − 119', '(360 − 2 · ' + a + ') / 2'), A_('R') + ' = ' + A_('P') + ' = ' + deg(a) + ' (' + kind + ')<br>' + A_('Q') + ' + ' + A_('S') + ' = 360° − ' + deg(a) + ' − ' + deg(a) + ' = ' + deg(360 - 2 * a) + ' (sum of the angles in a quadrilateral)<br>' + A_('Q') + ' = ' + deg(360 - 2 * a) + ' : 2 = ' + deg(180 - a) + ' (' + kind + ')', true);
    return angQ(p(nm + ' PQRS has ' + A_('P') + ' = ' + deg(a) + '. How big is ' + A_('R') + '?'), a, 'In a ' + kind + ' the opposite angles are equal.', A_('R') + ' = ' + A_('P') + ' = ' + deg(a) + ' (opposite angles of a ' + kind + ')', false);
  },
  function straightVert(l) {
    if (l >= 2) {   // spicy: only how the angles compare is given
      const kind = pick(['times', 'more', 'full']);
      if (kind === 'times') { const k = pick([2, 3, 4, 5, 8]), s = 180 / (k + 1), big = Math.random() < .5; return angQ(p('Two lines cross. One of the four angles is <b>' + k + ' times as big</b> as the angle next to it. How big is the <b>' + (big ? 'biggest' : 'smallest') + '</b> of these two angles?'), big ? k * s : s, 'Two angles next to each other make a straight angle: 180°. That is ' + (k + 1) + ' equal parts.' + HINT_STEP.replace('180 − 36 − 119', '180 : ' + (k + 1)), 'smallest angle = 180° : ' + (k + 1) + ' = ' + deg(s) + ' (straight angle)' + (big ? '<br>biggest angle = ' + k + ' · ' + deg(s) + ' = ' + deg(k * s) : ''), true); }
      if (kind === 'more') { const d = 2 * ri(6, 60), s = (180 - d) / 2; return angQ(p('Two angles lie next to each other on a straight line. One of them is <b>' + deg(d) + ' bigger</b> than the other one. How big is the <b>smallest</b> angle?'), s, 'Angles on a straight line add up to 180°. First take away the ' + deg(d) + '. Then the two angles are equal.' + HINT_STEP.replace('180 − 36 − 119', '180 − ' + d), '180° − ' + deg(d) + ' = ' + deg(180 - d) + '<br>smallest angle = ' + deg(180 - d) + ' : 2 = ' + deg(s) + ' (straight angle)', true); }
      const a = 2 * ri(30, 70), r = (360 - a) / 2; return angQ(p('Three angles around one point together make a full turn. One of them is ' + deg(a) + '. The other two are <b>equal</b>. One of these two equal angles is cut in half by a line. How big is each half?'), r / 2, 'A full turn is 360°. First calculate the two equal angles.' + HINT_STEP.replace('180 − 36 − 119', '360 − ' + a), 'together: 360° − ' + deg(a) + ' = ' + deg(360 - a) + ' (full angle)<br>one angle: ' + deg(360 - a) + ' : 2 = ' + deg(r) + '<br>half of it: ' + deg(r) + ' : 2 = ' + deg(r / 2), true);
    }
    const a = ri(20, 160), kind = pick(['straight', 'vert', 'full']);
    if (kind === 'vert') return angQ(p('Two lines cross. One of the four angles is ' + deg(a) + '. How big is the angle <b>opposite</b> to it (the vertically opposite angle)?'), a, 'Vertically opposite angles are equal.', 'Vertically opposite angles are equal, so the angle is ' + deg(a) + '.', false);
    if (kind === 'full') { const b = ri(30, 150); if (a + b > 340) return G['7.1'][3](l); return angQ(p('Three angles around one point together make a full turn. Two of them are ' + deg(a) + ' and ' + deg(b) + '. How big is the third angle?'), 360 - a - b, 'A full turn is 360°.' + HINT_STEP.replace('180 − 36 − 119', '360 − ' + a + ' − ' + b), 'third angle = 360° − ' + deg(a) + ' − ' + deg(b) + ' = ' + deg(360 - a - b) + ' (full angle)', true); }
    return angQ(p('Two angles lie next to each other on a straight line. One of them is ' + deg(a) + '. How big is the other one?'), 180 - a, 'Angles on a straight line add up to 180°.' + HINT_STEP.replace('180 − 36 − 119', '180 − ' + a), 'other angle = 180° − ' + deg(a) + ' = ' + deg(180 - a) + ' (straight angle)', true);
  },
  function parallel(l) {
    if (l >= 2) {   // spicy: both angles are unknown, only how they compare is given
      const big = pick([2, 4]), sm = pick([1, 3]), bigA = Math.random() < .5, times = Math.random() < .5, k = times ? pick([2, 3, 4]) : 2 * ri(12, 50), s = times ? 180 / (k + 1) : (180 - k) / 2, b = 180 - s, P1 = bigA ? 'A' : 'B', P2 = bigA ? 'B' : 'A', n1 = A_(P1) + '<sub>' + big + '</sub>', n2 = A_(P2) + '<sub>' + sm + '</sub>', askS = Math.random() < .6;
      const o2 = A_(P2) + '<sub>' + big + '</sub>', show = askS ? { [P2 + sm]: '?' } : { [P1 + big]: '?' };
      return angQ(p('Lines <i>k</i> and <i>l</i> are parallel. ' + n1 + ' is <b>' + (times ? k + ' times as big' : deg(k) + ' bigger') + '</b> ' + (times ? 'as ' : 'than ') + n2 + '. How many degrees is ' + (askS ? n2 : n1) + '?') + parFig(s, show), askS ? s : b, 'First find an angle at ' + P2 + ' that is just as big as ' + n1 + ' (corresponding angles). Together with ' + n2 + ' it makes a straight angle of 180°.' + HINT_STEP.replace('180 − 36 − 119', times ? '180 : ' + (k + 1) : '180 − ' + k), o2 + ' = ' + n1 + ' (corresponding angles)<br>' + o2 + ' + ' + n2 + ' = 180° (straight angle)<br>' + (times ? '180° : ' + (k + 1) + ' = ' + deg(s) + ', so ' + n2 + ' = ' + deg(s) : '(180° − ' + deg(k) + ') : 2 = ' + deg(s) + ', so ' + n2 + ' = ' + deg(s)) + (askS ? '' : '<br>' + n1 + ' = ' + (times ? k + ' × ' + deg(s) : deg(s) + ' + ' + deg(k)) + ' = ' + deg(b)), true);
    }
    const th = pick([40, 45, 50, 55, 58, 62, 65, 70, 72, 75]), i = ri(1, 4); let j = ri(1, 4); while (l >= 2 && j === i) j = ri(1, 4);   // spicy: not the same angle number
    const given = angAt(th, i), ans = angAt(th, j), calc = given !== ans;
    const show = {}; show['A' + i] = deg(given); show['B' + j] = '?';
    let st; if (i === j) st = A_('B') + j + ' = ' + A_('A') + i + ' = ' + deg(ans) + ' (corresponding angles)';
    else if (PAIR.name(i, j, false) && PAIR.name(i, j, false).startsWith('alternate')) st = A_('B') + j + ' = ' + A_('A') + i + ' = ' + deg(ans) + ' (alternate angles)';
    else if (Math.abs(i - j) === 2) st = A_('B') + i + ' = ' + A_('A') + i + ' = ' + deg(given) + ' (corresponding angles)<br>' + A_('B') + j + ' = ' + A_('B') + i + ' = ' + deg(ans) + ' (vertically opposite angles)';
    else st = A_('B') + i + ' = ' + A_('A') + i + ' = ' + deg(given) + ' (corresponding angles)<br>' + A_('B') + j + ' = 180° − ' + deg(given) + ' = ' + deg(ans) + ' (straight angle)';
    return angQ(p('Lines ' + '<i>k</i> and <i>l</i> are parallel. ' + A_('A') + '<sub>' + i + '</sub> = ' + deg(given) + '. Calculate ' + A_('B') + '<sub>' + j + '</sub>.') + parFig(th, show), ans, 'Use corresponding angles (F), alternate angles (Z), vertically opposite angles or a straight angle (180°).' + (calc ? HINT_STEP.replace('180 − 36 − 119', '180 − ' + given) : ''), st.replace(/∠A(\d)/g, '∠A<sub>$1</sub>').replace(/∠B(\d)/g, '∠B<sub>$1</sub>'), calc);
  },
  function angleName(l) {
    const th = pick([50, 60, 65, 70]), same = Math.random() < .25; let i, j, nm;
    do { i = ri(1, 4); j = ri(1, 4); nm = PAIR.name(i, j, same); } while (!nm || (same && i === j));
    const show = {}; show['A' + i] = 'A' + i; show[(same ? 'A' : 'B') + j] = (same ? 'A' : 'B') + j;
    const right = nm, all = ['corresponding angles (F-angles)', 'alternate angles (Z-angles)', 'vertically opposite angles', 'angles on a straight line'];
    return ch(p('Lines <i>k</i> and <i>l</i> are parallel. What do you call the pair ' + A_('A') + '<sub>' + i + '</sub> and ' + A_(same ? 'A' : 'B') + '<sub>' + j + '</sub>?') + parFig(th, show), right, all.filter(x => x !== right), 'F-angles: same position at both crossings. Z-angles: on opposite sides of the transversal, between the parallel lines.', 'They are ' + right + '.');
  }
];
const canBe = v => { const s = v.slice().sort((x, y) => x - y); return s[0] + s[1] > s[2]; };   // three sides that make a triangle
function ptFig(b, c, ask = 'ADE') {   // triangle ABC with DE parallel to BC, base angles labelled; the question mark stands in the angle that is asked
  const R = Math.PI / 180, C = Math.sin(b * R) / Math.sin((b + c) * R), P = { B: [0, 0], C: [1, 0], A: [C * Math.cos(b * R) * 0 + 1 - C * Math.cos(c * R), C * Math.sin(c * R)] };
  P.D = [P.A[0] + (P.B[0] - P.A[0]) * .45, P.A[1] + (P.B[1] - P.A[1]) * .45]; P.E = [P.A[0] + (P.C[0] - P.A[0]) * .45, P.A[1] + (P.C[1] - P.A[1]) * .45];
  return flatFig(P, { poly: ['A', 'B', 'C'], polys: [['D', 'E']], angles: [['B', deg(b)], ['C', deg(c)], [ask[1], '?', 24, [ask[0], ask[2]]]], W: 280, H: 200 });
}
XG['7.1'] = [
  function parallelTriangle(l) {
    // triangle ADE with DE parallel to BC: ∠B given, ∠C... book ex. 12
    const b = ri(45, 80), c = ri(40, 80), a = 180 - b - c;
    if (l >= 2) {   // spicy: the angle on the other side of D or E (two steps)
      const atE = Math.random() < .5, v = atE ? c : b, nmA = atE ? 'DEC' : 'BDE', nmB = atE ? 'AED' : 'ADE';
      return angQ(p('In triangle ABC, DE is parallel to BC (D on AB, E on AC). ' + A_('B') + ' = ' + deg(b) + ' and ' + A_('C') + ' = ' + deg(c) + '. Calculate ' + A_(nmA) + '.') + ptFig(b, c, nmA), 180 - v, 'First find ∠' + nmB + ' with F-angles. ∠' + nmA + ' lies next to it on a straight line.' + HINT_STEP.replace('180 − 36 − 119', '180 − ' + v), A_(nmB) + ' = ' + A_(atE ? 'C' : 'B') + ' = ' + deg(v) + ' (corresponding angles, DE ∥ BC)<br>' + A_(nmA) + ' = 180° − ' + deg(v) + ' = ' + deg(180 - v) + ' (straight angle)', true);
    }
    return angQ(p('In triangle ABC, DE is parallel to BC (D on AB, E on AC). ' + A_('B') + ' = ' + deg(b) + ' and ' + A_('C') + ' = ' + deg(c) + '. Calculate ' + A_('ADE') + '.') + ptFig(b, c), b, '∠ADE and ∠B are corresponding angles.', A_('ADE') + ' = ' + A_('B') + ' = ' + deg(b) + ' (corresponding angles, DE ∥ BC)', false);
  },
  function isoParallel(l) {
    const q = 2 * ri(15, 60), pr = (180 - q) / 2;
    return angQ(p('Triangle PQR is isosceles with PQ = RQ and ' + A_('Q') + ' = ' + deg(q) + '. Line <i>m</i> through Q is parallel to PR. Calculate the angle between line <i>m</i> and side QR.'), pr, 'First the base angles of the isosceles triangle. Then use alternate angles (Z) with the parallel line.' + HINT_STEP.replace('180 − 36 − 119', '(180 − ' + q + ') / 2'), A_('P') + ' + ' + A_('R') + ' = 180° − ' + deg(q) + ' = ' + deg(180 - q) + ' (sum of the angles in a triangle)<br>' + A_('R') + ' = ' + deg(180 - q) + ' : 2 = ' + deg(pr) + ' (isosceles triangle)<br>The angle at Q = ' + A_('R') + ' = ' + deg(pr) + ' (alternate angles)', true);
  }
];

/* ======================= 7.2 Similar figures ======================= */
const KS = [[2, 1], [3, 1], [3, 2], [5, 2], [1, 2], [5, 4], [4, 5], [2, 5], [4, 3], [6, 5], [3, 4]];
const kOf = l => pick(l === 0 ? [[2, 1], [3, 1], [1, 2], [4, 1]] : l === 1 ? KS.slice(0, 7) : KS);
const kTxt = k => k[1] === 1 ? String(k[0]) : k[0] % k[1] === 0 ? String(k[0] / k[1]) : dec(k[0] / k[1]).length <= 4 ? dec(k[0] / k[1]) : fr(k[0], k[1]);
G['7.2'] = [
  function scaleFactor(l) {
    if (l >= 2) {   // spicy: the perimeter of the new figure is given
      const k = pick([[3, 2], [5, 2], [2, 1], [3, 1], [1, 2], [3, 4], [5, 4], [6, 5], [4, 5]]), b = ri(2, 6) * k[1], a = b + ri(1, 5) * k[1], P1 = 2 * a + 2 * b, P2 = P1 * k[0] / k[1], ans = k[0] / k[1];
      return nu(p('A rectangle is ' + a + ' cm long and ' + b + ' cm wide. It is enlarged (or reduced). The new rectangle has a <b>perimeter</b> of <b>' + dec(P2) + ' cm</b>. What is the scale factor? <small>(A decimal or a fraction like 2/3.)</small>'), ans, 'The perimeter gets the same scale factor as the sides. First calculate the perimeter of the old rectangle.', 'old perimeter: 2 · ' + a + ' + 2 · ' + b + ' = ' + P1 + ' cm<br>scale factor = ' + dec(P2) + ' : ' + P1 + ' = ' + kTxt(k), { needStep: true, ansText: kTxt(k) });
    }
    const k = kOf(l), base = ri(2, 12) * k[1], img = base * k[0] / k[1], ans = k[0] / k[1], nm = pick(['a photo', 'a rectangle', 'a triangle', 'a map']);
    const html = p('A figure is enlarged (or reduced). A side of <b>' + base + ' cm</b> becomes <b>' + img + ' cm</b>. What is the scale factor? <small>(A decimal or a fraction like 2/3.)</small>'), st = 'scale factor = ' + img + ' : ' + base + ' = ' + kTxt(k);
    if (dec(ans).length > 5) return Object.assign({ type: 'expr', html, ans: ratText(k[0], k[1]), form: null, hint: 'scale factor = new length ÷ old length.', steps: st, keys: ['/'], noStep: true });
    return nu(html, ans, 'scale factor = new length ÷ old length.', st, { noStep: true, ansText: kTxt(k) });
  },
  function missingSide(l) {
    if (l >= 2) {   // spicy: the letters are not in the usual order
      const k = pick([[3, 2], [5, 2], [2, 1], [3, 1], [3, 4], [5, 4]]), n1 = 'ABCD', n2 = pick(['RSPQ', 'QRSP', 'SPQR', 'QPSR', 'SRQP']), s = shuffle([2, 3, 4, 5, 6, 7, 8]).slice(0, 4).map(x => x * k[1]), t = s.map(x => x * k[0] / k[1]), sd = (n, i) => [n[i], n[(i + 1) % 4]].sort().join('').replace('AD', 'DA').replace('PS', 'SP'), i = ri(0, 3), j = (i + pick([1, 2, 3])) % 4, f = kTxt(k), toBig = Math.random() < .5;
      return nu(p('Quadrilateral ABCD is similar to quadrilateral <b>' + n2 + '</b> (the letters are in matching order). ' + sd(n1, i) + ' = ' + s[i] + ', ' + sd(n2, i) + ' = ' + dec(t[i]) + ' and ' + (toBig ? sd(n1, j) + ' = ' + s[j] : sd(n2, j) + ' = ' + dec(t[j])) + '. Calculate <b>' + (toBig ? sd(n2, j) : sd(n1, j)) + '</b>.'), toBig ? t[j] : s[j], 'Match the letters: A ↔ ' + n2[0] + ', B ↔ ' + n2[1] + ', C ↔ ' + n2[2] + ', D ↔ ' + n2[3] + '. So which side belongs to ' + (toBig ? sd(n1, j) : sd(n2, j)) + '?', 'A ↔ ' + n2[0] + ', B ↔ ' + n2[1] + ', C ↔ ' + n2[2] + ', D ↔ ' + n2[3] + ', so ' + sd(n1, i) + ' ↔ ' + sd(n2, i) + ' and ' + sd(n1, j) + ' ↔ ' + sd(n2, j) + '.<br>scale factor = ' + dec(t[i]) + ' : ' + s[i] + ' = ' + f + '<br>' + (toBig ? sd(n2, j) + ' = ' + f + ' · ' + s[j] + ' = ' + dec(t[j]) : sd(n1, j) + ' = ' + dec(t[j]) + ' : ' + f + ' = ' + s[j]), { noStep: true });
    }
    const k = kOf(l), n1 = pick(['ABCD', 'KLMN']), n2 = n1 === 'ABCD' ? 'PQRS' : 'WXYZ', s = [0, 1, 2, 3].map(() => ri(2, 9) * k[1]), t = s.map(x => x * k[0] / k[1]);
    const sd = (n, i) => n[i] + n[(i + 1) % 4], known = ri(0, 3); let ask; do { ask = ri(0, 3); } while (ask === known);
    const toBig = Math.random() < .5, f = kTxt(k);   // ask in the second figure (multiply by k) or in the first (divide by k)
    const cols = [known, ask].map(i => [sd(n1, i), i === ask && !toBig ? '?' : dec(s[i]), sd(n2, i), i === ask && toBig ? '?' : dec(t[i])]);
    const ans = toBig ? t[ask] : s[ask];
    return nu(p('Quadrilaterals ' + n1 + ' and ' + n2 + ' are similar (the letters are in matching order). Calculate the side with the question mark.') + ratioTable(n1, n2, cols), rd(ans, 4), 'Find the scale factor from ' + n1 + ' to ' + n2 + ' with the pair of sides you know. Then multiply or divide.', 'scale factor = ' + sd(n2, known) + ' : ' + sd(n1, known) + ' = ' + dec(t[known]) + ' : ' + dec(s[known]) + ' = ' + f + '<br>' + (toBig ? sd(n2, ask) + ' = ' + f + ' · ' + dec(s[ask]) : sd(n1, ask) + ' = ' + dec(t[ask]) + ' : ' + f) + ' = ' + dec(ans), { noStep: true });
  },
  function whichTrue(l) {
    const T = ['Similar figures have equal corresponding angles.', 'If a figure is enlarged by a scale factor of 1, it stays the same size.', 'A scale factor smaller than 1 makes a figure smaller.', 'All squares are similar to each other.', 'All circles are similar to each other.'];
    const F = ['Similar figures always have the same size.', 'A scale factor is always bigger than 1.', 'All rectangles are similar to each other.', 'In similar figures all sides are equal.', 'An enlargement changes the angles of a figure.', 'All isosceles triangles are similar to each other.'];
    const right = pick(T);
    return ch(p('Which statement is <b>true</b>?'), right, shuffle(F).slice(0, 3), 'Similar = same shape (equal angles), but not necessarily the same size.', right);
  },
  function rectSimilar(l) {
    const a = ri(2, 8), b = ri(a + 1, 12), k = kOf(l), sim = Math.random() < .5, c = a * k[0] / k[1], d = sim ? b * k[0] / k[1] : b * k[0] / k[1] + pick([1, 2, -1]);
    if (d <= 0 || c === d || rd(c, 1) !== c || rd(d, 1) !== d) return rectSimilar(l);
    const right = sim ? 'Yes, they are similar' : 'No, they are not similar';
    return ch(p('Rectangle 1 is ' + a + ' by ' + b + ' cm. Rectangle 2 is ' + dec(c) + ' by ' + dec(d) + ' cm. Are the rectangles similar?'), right, [sim ? 'No, they are not similar' : 'Yes, they are similar', 'You cannot tell without the angles'], 'Rectangles always have 90° angles. Check if both sides are multiplied by the same factor.', 'short sides: ' + dec(c) + ' : ' + a + ' = ' + dec(c / a) + '<br>long sides: ' + dec(d) + ' : ' + b + ' = ' + dec(rd(d / b, 4)) + '<br>' + (sim ? 'The same factor, so the rectangles are similar.' : 'Not the same factor, so not similar.'));
  }
];
XG['7.2'] = [
  function twoWays(l) {
    const a = pick([12, 16, 20]), b = pick([8, 10, 12, 15].filter(x => x < a)), L = pick([24, 28, 30, 36, 40]), k = L / a;
    return nu(p('A photo of ' + a + ' cm by ' + b + ' cm is enlarged. The <b>long</b> side of the enlargement is ' + L + ' cm. How long is the short side of the enlargement (in cm)?'), rd(b * k, 4), 'scale factor = ' + L + ' : ' + a + '.', 'scale factor = ' + L + ' : ' + a + ' = ' + dec(k) + '<br>short side = ' + dec(k) + ' · ' + b + ' = ' + dec(b * k) + ' cm', { noStep: true });
  }
];
XG['7.2'].push(function copyTwice(l) {
  const pc = pick([110, 120, 125, 150, 80, 75]), L = pick([4, 5, 6, 8, 10, 12]), k = pc / 100, r = rd(L * k * k, 4);
  return nu(p('A copier ' + (pc > 100 ? 'enlarges' : 'reduces') + ' every copy to <b>' + pc + '%</b>. You copy a drawing, and then you copy the copy again. A line of ' + L + ' cm in the drawing: how long is it on the second copy (in cm)?'), r, pc + '% means scale factor ' + dec(k) + '. Copying twice means multiplying by ' + dec(k) + ' twice.', 'first copy: ' + dec(k) + ' · ' + L + ' = ' + dec(L * k) + ' cm<br>second copy: ' + dec(k) + ' · ' + dec(L * k) + ' = ' + dec(r) + ' cm<br>(together: scale factor ' + dec(k) + ' · ' + dec(k) + ' = ' + dec(k * k) + ')', { needStep: true, tol: .001 });
});

/* ======================= 7.3 Area and volume ======================= */
G['7.3'] = [
  function areaTimes(l) {
    if (l >= 2) {   // spicy: from the area to the volume, or back
      const k = pick([2, 3, 4, 5, 6, 10]), toV = Math.random() < .5, A = k * k, V = k ** 3;
      return nu(p('A solid is enlarged. The <b>' + (toV ? 'surface area' : 'volume') + '</b> becomes <b>' + (toV ? A : V) + ' times</b> as large. How many times as large does the <b>' + (toV ? 'volume' : 'surface area') + '</b> become?'), toV ? V : A, 'First find the scale factor k. Area: × k². Volume: × k³.', (toV ? 'k² = ' + A + ', so k = √' + A + ' = ' + k + '<br>volume: k³ = ' + k + '³ = ' + V : 'k³ = ' + V + ', so k = ' + k + ' (because ' + k + '³ = ' + V + ')<br>surface area: k² = ' + k + '² = ' + A) + ' times as large', { needStep: true });
    }
    const k = l === 0 ? ri(2, 5) : pick([2, 3, 4, 5, 10, 1.5, 2.5]), what = pick(['area', 'volume', 'perimeter']);
    const ans = what === 'area' ? k * k : what === 'volume' ? k ** 3 : k;
    return nu(p('A figure is enlarged by a scale factor of <b>' + k + '</b>. How many times as large does the <b>' + what + '</b> become?'), rd(ans, 4), 'Lengths (and the perimeter): × k. Area: × k². Volume: × k³.', what + ': ' + (what === 'area' ? k + '² = ' : what === 'volume' ? k + '³ = ' : '') + dec(ans) + ' times as large', { noStep: true });
  },
  function newArea(l) {
    const k = l === 0 ? ri(2, 4) : pick([2, 3, 1.5, 0.5, 2.5, 4]), A = ri(3, 30) * 4, what = l === 2 ? pick(['area', 'volume']) : 'area';
    const f = what === 'area' ? k * k : k ** 3, ans = rd(A * f, 4), u = what === 'area' ? 'cm²' : 'cm³';
    return nu(p('A solid has a ' + (what === 'area' ? 'surface area' : 'volume') + ' of <b>' + A + ' ' + u + '</b>. It is enlarged by a scale factor of <b>' + k + '</b>. Calculate the new ' + (what === 'area' ? 'surface area' : 'volume') + ' (in ' + u + ').'), ans, what === 'area' ? 'Area becomes k² times as large.' : 'Volume becomes k³ times as large.', (what === 'area' ? k + '² = ' : k + '³ = ') + dec(f) + '<br>new ' + what + ' = ' + dec(f) + ' · ' + A + ' = ' + dec(ans) + ' ' + u, { needStep: true });
  },
  function findK(l) {
    const k = l === 0 ? ri(2, 6) : pick([2, 3, 4, 5, 1.5, 2.5, 10]), vol = l === 2 && Math.random() < .5, f = vol ? k ** 3 : k * k;
    return nu(p('A figure is enlarged. The ' + (vol ? 'volume' : 'area') + ' becomes <b>' + dec(f) + '</b> times as large. What is the scale factor?'), k, vol ? 'Volume factor = k³. Which number to the power 3 gives ' + dec(f) + '?' : 'Area factor = k². Take the square root.', 'k' + (vol ? '³' : '²') + ' = ' + dec(f) + ', so k = ' + (vol ? '∛' : '√') + dec(f) + ' = ' + k, { noStep: true });
  },
  function cubeEnlarge(l) {
    const r = ri(2, 6), k = ri(2, 5), ask = pick(['area', 'volume']);
    if (l >= 2) {   // spicy: start from the surface area, end with the volume (or the other way round)
      const A0 = 6 * r * r, V0 = r ** 3, fromA = Math.random() < .5, ans2 = fromA ? V0 * k ** 3 : A0 * k * k;
      return nu(p('A cube has a ' + (fromA ? 'surface area of ' + A0 + ' cm²' : 'volume of ' + V0 + ' cm³') + '. It is enlarged by a scale factor of ' + k + '. Calculate the <b>' + (fromA ? 'volume' : 'surface area') + '</b> of the enlarged cube (in ' + (fromA ? 'cm³' : 'cm²') + ').'), ans2, 'First find the edge of the original cube.', (fromA ? 'one face: ' + A0 + ' : 6 = ' + r * r + ' cm², so the edge is ' + r + ' cm' : 'edge: ' + r + ' cm, because ' + r + ' · ' + r + ' · ' + r + ' = ' + V0) + '<br>new edge: ' + k + ' · ' + r + ' = ' + k * r + ' cm<br>' + (fromA ? 'volume: ' + k * r + ' · ' + k * r + ' · ' + k * r + ' = ' + ans2 + ' cm³' : 'surface area: 6 · ' + k * r + ' · ' + k * r + ' = ' + ans2 + ' cm²'), { needStep: true });
    }
    const A = 6 * r * r, V = r ** 3, ans = ask === 'area' ? A * k * k : V * k ** 3;
    return nu(p('A cube with edges of ' + r + ' cm is enlarged by a scale factor of ' + k + '. Calculate the ' + (ask === 'area' ? 'surface area' : 'volume') + ' of the enlarged cube (in ' + (ask === 'area' ? 'cm²' : 'cm³') + ').'), ans, 'First the ' + (ask === 'area' ? 'surface area' : 'volume') + ' of the original cube. Then multiply by k' + (ask === 'area' ? '²' : '³') + '. (Or first enlarge the edge.)', ask === 'area' ? 'original: 6 · ' + r + ' · ' + r + ' = ' + A + ' cm²<br>new: ' + k + '² · ' + A + ' = ' + ans + ' cm²' : 'original: ' + r + ' · ' + r + ' · ' + r + ' = ' + V + ' cm³<br>new: ' + k + '³ · ' + V + ' = ' + ans + ' cm³', { needStep: true });
  }
];
XG['7.3'] = [
  function mapArea(l) {
    const n = pick([10000, 20000, 50000, 100000]), a = ri(2, 12), real = a * n * n / 1e10;
    return nu(p('On a map with scale 1 : ' + n.toLocaleString('en').replace(/,/g, ' ') + ', a lake has an area of <b>' + a + ' cm²</b>. What is the real area in <b>km²</b>?'), rd(real, 6), 'Lengths are ' + n + ' times as large, so areas are ' + n + '² times as large. 1 km² = 10 000 000 000 cm².', 'area factor = ' + n + '²<br>real area = ' + a + ' · ' + n + '² cm² = ' + (a * n * n).toLocaleString('en').replace(/,/g, ' ') + ' cm² = ' + dec(real) + ' km²', { noStep: true });
  },
  function heavier(l) {
    const k = pick([1.5, 2, 3]), w = ri(2, 20) * 10;
    return nu(p('Two marbles are made of the same glass. The big one has a diameter that is ' + k + ' times as large. The small marble weighs ' + w + ' g. How many grams does the big marble weigh?'), rd(w * k ** 3, 3), 'Weight goes with volume: k³.', k + '³ = ' + dec(k ** 3) + '<br>' + dec(k ** 3) + ' · ' + w + ' = ' + dec(w * k ** 3) + ' g', { needStep: true });
  }
];

/* ======================= 7.4 Similar polygons ======================= */
G['7.4'] = [
  function corrSide(l) {
    const n1 = pick(['ABC', 'DEF']), perm = shuffle([0, 1, 2]), n2 = ['K', 'L', 'M'];
    const map = {}; perm.forEach((pp, i) => { map[n1[i]] = n2[pp]; });
    const pairTxt = n1.split('').map(c => A_(c) + ' = ' + A_(map[c])).join(', '), i = ri(0, 2), j = (i + 1) % 3;
    const side = n1[i] + n1[j], right = [map[n1[i]], map[n1[j]]].sort().join('');
    const wrongs = ['KL', 'LM', 'KM'].filter(x => x !== right);
    return ch(p('Triangles ' + n1 + ' and KLM are similar with ' + pairTxt + '. Which side of triangle KLM corresponds to side <b>' + side + '</b>?'), right, wrongs, 'Corresponding sides connect corresponding vertices.', n1[i] + ' corresponds to ' + map[n1[i]] + ' and ' + n1[j] + ' corresponds to ' + map[n1[j]] + ', so ' + side + ' corresponds to ' + right + '.');
  },
  function ratioCheck(l) {
    const k = kOf(l), s = [ri(2, 9), ri(2, 9), ri(2, 9)].map(x => x * k[1]), sim = Math.random() < .55, t = s.map(x => x * k[0] / k[1]);
    if (!sim) t[ri(0, 2)] += pick([1, 2]);
    if (new Set(s).size < 3 && !sim || !canBe(s) || !canBe(t)) return ratioCheck(l);
    const f = k[0] / k[1], right = sim ? 'Yes, scale factor ' + kTxt(k) : 'No, they are not similar';
    return ch(p('Triangle ABC has AB = ' + dec(s[0]) + ', BC = ' + dec(s[1]) + ', CA = ' + dec(s[2]) + '. Triangle DEF has DE = ' + dec(t[0]) + ', EF = ' + dec(t[1]) + ', FD = ' + dec(t[2]) + '. Are the triangles similar (ABC to DEF)?'), right, [sim ? 'No, they are not similar' : 'Yes, scale factor ' + kTxt(k), 'Yes, scale factor ' + dec(rd(1 / f, 3)), 'Yes, scale factor ' + dec(f + 1)].filter(x => x !== right), 'Make a ratio table. Similar means: every side is multiplied by the same number.', 'DE : AB = ' + dec(rd(t[0] / s[0], 4)) + ', EF : BC = ' + dec(rd(t[1] / s[1], 4)) + ', FD : CA = ' + dec(rd(t[2] / s[2], 4)) + '<br>' + (sim ? 'All the same: it is a ratio table, so the triangles are similar with scale factor ' + kTxt(k) + '.' : 'Not all the same: not a ratio table, so not similar.'));
  },
  function missingAngle(l) {
    const a = ri(60, 120), b = ri(60, 120), c = ri(60, 120), d = 360 - a - b - c;
    if (d < 40 || d > 170) return missingAngle(l);
    if (l >= 2) {   // spicy: the letters do not match in the same order
      return angQ(p('Quadrilateral KLMN is similar to quadrilateral PQRS with <b>K ↔ Q, L ↔ R, M ↔ S, N ↔ P</b>. ' + A_('K') + ' = ' + deg(a) + ', ' + A_('L') + ' = ' + deg(b) + ' and ' + A_('S') + ' = ' + deg(c) + '. Calculate ' + A_('P') + '.'), d, 'Write down which angles are equal first: ∠Q = ∠K, ∠R = ∠L, ∠S = ∠M, ∠P = ∠N.' + HINT_STEP.replace('180 − 36 − 119', '360 − ' + a + ' − ' + b + ' − ' + c), A_('M') + ' = ' + A_('S') + ' = ' + deg(c) + '<br>' + A_('N') + ' = 360° − ' + deg(a) + ' − ' + deg(b) + ' − ' + deg(c) + ' = ' + deg(d) + ' (sum of the angles in a quadrilateral)<br>' + A_('P') + ' = ' + A_('N') + ' = ' + deg(d), true);
    }
    return angQ(p('Quadrilateral KLMN is similar to quadrilateral PQRS (K ↔ P, L ↔ Q, M ↔ R, N ↔ S). ' + A_('K') + ' = ' + deg(a) + ', ' + A_('L') + ' = ' + deg(b) + ' and ' + A_('R') + ' = ' + deg(c) + '. Calculate ' + A_('S') + '.'), d, 'Corresponding angles are equal: ∠P = ∠K, ∠Q = ∠L, ∠M = ∠R. Then use the angle sum 360°.' + HINT_STEP.replace('180 − 36 − 119', '360 − ' + a + ' − ' + b + ' − ' + c), A_('P') + ' = ' + A_('K') + ' = ' + deg(a) + ', ' + A_('Q') + ' = ' + A_('L') + ' = ' + deg(b) + '<br>' + A_('S') + ' = 360° − ' + deg(a) + ' − ' + deg(b) + ' − ' + deg(c) + ' = ' + deg(d) + ' (sum of the angles in a quadrilateral)', true);
  },
  function polySide(l) {
    if (l >= 2) {   // spicy: first calculate another side
      const k = pick([[3, 2], [5, 2], [2, 1], [3, 1], [3, 4], [5, 4], [7, 4]]), a = ri(3, 8) * k[1], c = ri(1, 4) * k[1], m = Math.random() < .5, b = m ? a + c : 2 * a, f = dec(k[0] / k[1]), i = ri(0, 3), n1 = 'ABCDE', n2 = 'PQRST', S = n1.slice(i, i + 2), S2 = n2.slice(i, i + 2), q = (i + 2) % 5, U = n1[q] + n1[(q + 1) % 5], U2 = n2[q] + n2[(q + 1) % 5];
      return nu(p('Pentagons ABCDE and PQRST are similar. ' + S + ' = ' + a + ' and ' + S2 + ' = ' + dec(a * k[0] / k[1]) + '. ' + U + ' is <b>' + (m ? c + ' longer than' : '2 times as long as') + ' ' + S + '</b>. Calculate <b>' + U2 + '</b>.'), rd(b * k[0] / k[1], 4), 'First calculate ' + U + ' in the same pentagon. Then use the scale factor.', U + ' = ' + (m ? a + ' + ' + c : '2 · ' + a) + ' = ' + b + '<br>scale factor = ' + dec(a * k[0] / k[1]) + ' : ' + a + ' = ' + f + '<br>' + U2 + ' = ' + f + ' · ' + b + ' = ' + dec(b * k[0] / k[1]), { needStep: true });
    }
    const k = kOf(l), s = [ri(2, 8), ri(2, 8), ri(2, 8), ri(2, 8), ri(2, 8)].map(x => x * k[1] * 2), t = s.map(x => x * k[0] / k[1]), known = ri(0, 4); let ask; do { ask = ri(0, 4); } while (ask === known);
    const n1 = 'ABCDE', n2 = 'PQRST', sd = (n, i) => n[i] + n[(i + 1) % 5];
    return nu(p('Pentagons ABCDE and PQRST are similar. ' + sd(n1, known) + ' = ' + dec(s[known]) + ', ' + sd(n2, known) + ' = ' + dec(t[known]) + ' and ' + sd(n1, ask) + ' = ' + dec(s[ask]) + '. Calculate <b>' + sd(n2, ask) + '</b>.'), rd(t[ask], 4), 'scale factor = ' + sd(n2, known) + ' : ' + sd(n1, known) + '.', 'scale factor = ' + dec(t[known]) + ' : ' + dec(s[known]) + ' = ' + kTxt(k) + '<br>' + sd(n2, ask) + ' = ' + kTxt(k) + ' · ' + dec(s[ask]) + ' = ' + dec(t[ask]), { noStep: true });
  }
];
XG['7.4'] = [
  function perimeterSide(l) {
    const k = pick([[3, 2], [5, 2], [4, 3], [5, 3], [2, 3], [3, 5]]), P1 = ri(4, 12) * k[1] * 2, P2 = P1 * k[0] / k[1], s1 = k[1] * ri(2, Math.max(2, Math.floor(P1 / (3 * k[1])))) / 2, s2 = rd(s1 * k[0] / k[1], 4);
    return nu(p('Hexagons ABCDEF and PQRSTU are similar. The perimeter of ABCDEF is ' + P1 + ' cm and the perimeter of PQRSTU is ' + P2 + ' cm. AB = ' + s1 + ' cm. Calculate PQ (in cm).'), s2, 'All sides are multiplied by the same scale factor, so the perimeter is too.', 'scale factor = ' + P2 + ' : ' + P1 + ' = ' + kTxt(k) + '<br>PQ = ' + kTxt(k) + ' · ' + s1 + ' = ' + dec(s2) + ' cm', { needStep: true, tol: .001 });
  },
  function sideFromArea(l) {
    const k = pick([2, 3, 4, 1.5, 2.5]), A1 = pick([4, 6, 8, 10, 12, 20]), A2 = rd(A1 * k * k, 4), s1 = pick([2, 3, 4, 5, 6].filter(x => x !== k)), s2 = rd(s1 * k, 4);   // side = k would make k² the answer
    return nu(p('Two similar pentagons have areas of ' + A1 + ' cm² and ' + dec(A2) + ' cm². A side of the small pentagon is ' + s1 + ' cm. How long is the corresponding side of the big pentagon (in cm)?'), s2, 'The areas are multiplied by k². Find k² first, then k.', 'k² = ' + dec(A2) + ' : ' + A1 + ' = ' + dec(k * k) + '<br>k = √' + dec(k * k) + ' = ' + dec(k) + '<br>side = ' + dec(k) + ' · ' + s1 + ' = ' + dec(s2) + ' cm', { needStep: true, tol: .001 });
  }
];

/* ======================= 7.5 Similar triangles ======================= */
function nestedFig(ad, ab, labs) {   // triangle ABC with D on AB, E on AC, DE parallel to BC
  const t = ad / ab, P = { A: [0, 3], B: [-1.6, 0], C: [2.2, 0] }; P.D = [P.A[0] + (P.B[0] - P.A[0]) * t, P.A[1] + (P.B[1] - P.A[1]) * t]; P.E = [P.A[0] + (P.C[0] - P.A[0]) * t, P.A[1] + (P.C[1] - P.A[1]) * t];
  return flatFig(P, { poly: ['A', 'B', 'C'], polys: [['D', 'E']], sides: labs, W: 280, H: 200 });
}
function hourFig(labs, ac, k) {   // AB parallel to DE, AE and BD cross at C; ac = AC : AB and k = the scale factor, so that the lengths look right
  const r = Math.max(.6, Math.min(1.7, ac)), z = Math.max(.5, Math.min(2.2, k)), t = 42 * Math.PI / 180, P = { A: [0, 0], B: [1, 0], C: [r * Math.cos(t), -r * Math.sin(t)] };
  P.D = [P.C[0] - (P.B[0] - P.C[0]) * z, P.C[1] - (P.B[1] - P.C[1]) * z]; P.E = [P.C[0] - (P.A[0] - P.C[0]) * z, P.C[1] - (P.A[1] - P.C[1]) * z];
  return flatFig(P, { polys: [['A', 'B', 'C'], ['C', 'D', 'E']], sides: labs, W: 280, H: 210 });
}
G['7.5'] = [
  function nested(l) {
    const ad = ri(2, 8), db = ri(2, 8), ab = ad + db, de = ri(2, 9) * (l < 2 ? ad / gcd(ab, ad) : 1), bc = de * ab / ad;
    if (l < 2 && !Number.isInteger(rd(bc * 100, 6))) return nested(l);
    return nu(p('In triangle ABC, DE ∥ BC. AD = ' + ad + ', DB = ' + db + ' and DE = ' + dec(de) + '. Calculate <b>BC</b>' + (Number.isInteger(rd(bc * 100, 6)) ? '.' : ', rounded to 1 decimal place.')) + nestedFig(ad, ab, [['A', 'D', String(ad), 'in'], ['D', 'B', String(db)], ['D', 'E', dec(de), 'in'], ['B', 'C', '?']]), Number.isInteger(rd(bc * 100, 6)) ? rd(bc, 4) : rd(bc, 1), 'Triangles ADE and ABC are similar (corresponding angles, similarity postulate aa). AB = AD + DB. Make a ratio table.', A_('ADE') + ' = ' + A_('B') + ' (corresponding angles) and ' + A_('A') + ' = ' + A_('A') + ' (same angle), so ΔADE ∼ ΔABC.<br>AB = ' + ad + ' + ' + db + ' = ' + ab + '<br>' + ratioTable('ΔADE', 'ΔABC', [['AD', ad, 'AB', ab], ['DE', dec(de), 'BC', '?']]) + 'scale factor = ' + ab + ' : ' + ad + (Number.isInteger(ab / ad) ? ' = ' + ab / ad : '') + '<br>BC = ' + (Number.isInteger(ab / ad) ? ab / ad : ab + '/' + ad) + ' · ' + dec(de) + ' = ' + dec(bc), Object.assign({ noStep: true }, Number.isInteger(rd(bc * 100, 6)) ? {} : { tol: .051 }));
  },
  function hourglass(l) {
    if (l >= 2) {   // spicy: the whole line is asked
      const k = pick([[3, 2], [2, 1], [5, 2], [3, 1], [3, 4], [5, 4], [2, 3]]), ac = ri(2, 8) * k[1], ab = ri(2, 9) * k[1], ce = ac * k[0] / k[1], de = ab * k[0] / k[1]; if (ac === ab) return hourglass(l);
      return nu(p('AB ∥ DE. Lines AE and BD cross at C. AB = ' + ab + ', AC = ' + ac + ' and DE = ' + de + '. Calculate the length of <b>AE</b>.') + hourFig([['A', 'B', String(ab)], ['A', 'C', String(ac)], ['D', 'E', String(de)]], ac / ab, k[0] / k[1]), ac + ce, 'AE = AC + CE. The triangles ABC and EDC are similar: alternate angles (Z) and vertically opposite angles. First calculate CE.', A_('A') + ' = ' + A_('E') + ' (alternate angles) and ' + A_('ACB') + ' = ' + A_('ECD') + ' (vertically opposite), so ΔABC ∼ ΔEDC.<br>' + ratioTable('ΔABC', 'ΔEDC', [['AB', ab, 'ED', de], ['AC', ac, 'EC', '?']]) + 'scale factor = ' + de + ' : ' + ab + ' = ' + kTxt(k) + '<br>CE = ' + kTxt(k) + ' · ' + ac + ' = ' + ce + '<br>AE = ' + ac + ' + ' + ce + ' = ' + (ac + ce), { needStep: true });
    }
    const k = kOf(Math.max(l, 1)), ac = ri(2, 8) * k[1], ab = ri(2, 9) * k[1], ce = ac * k[0] / k[1], de = ab * k[0] / k[1], askDE = Math.random() < .5;
    const labs = askDE ? [['A', 'B', String(ab)], ['A', 'C', String(ac)], ['C', 'E', dec(ce)], ['D', 'E', '?']] : [['A', 'B', String(ab)], ['A', 'C', String(ac)], ['C', 'E', '?'], ['D', 'E', dec(de)]];
    const ans = askDE ? de : ce;
    return nu(p('AB ∥ DE. Lines AE and BD cross at C. AB = ' + ab + ', AC = ' + ac + ' and ' + (askDE ? 'CE = ' + dec(ce) + '. Calculate <b>DE</b>.' : 'DE = ' + dec(de) + '. Calculate <b>CE</b>.')) + hourFig(labs, ac / ab, k[0] / k[1]), rd(ans, 4), 'The triangles ABC and EDC are similar: alternate angles (Z) and vertically opposite angles. Match the sides carefully.', A_('A') + ' = ' + A_('E') + ' (alternate angles) and ' + A_('ACB') + ' = ' + A_('ECD') + ' (vertically opposite), so ΔABC ∼ ΔEDC.<br>' + ratioTable('ΔABC', 'ΔEDC', [['AB', ab, 'ED', askDE ? '?' : dec(de)], ['AC', ac, 'EC', askDE ? dec(ce) : '?']]) + 'scale factor = ' + (askDE ? dec(ce) + ' : ' + ac : dec(de) + ' : ' + ab) + ' = ' + kTxt(k) + '<br>' + (askDE ? 'DE = ' + kTxt(k) + ' · ' + ab : 'CE = ' + kTxt(k) + ' · ' + ac) + ' = ' + dec(ans), { noStep: true });
  },
  function shadow(l) {
    const stick = pick([1, 1.5, 2]), ss = pick([0.8, 1.2, 1.5, 2, 2.5, 3]), tsh = ri(5, 25), h = stick * tsh / ss, exact = Number.isInteger(rd(h * 10, 6));
    if (l >= 2) {   // spicy: mixed units (cm and m), and the shadow is asked
      const me = ri(150, 190), tree = ri(6, 18), tS = rd(tree * pick([0.6, 0.8, 1.2, 1.5]), 2), mS = rd(me / 100 * tS / tree, 2);
      return nu(p('A tree of <b>' + tree + ' m</b> casts a shadow of <b>' + dec(tS) + ' m</b>. At the same moment you stand next to it. You are <b>' + me + ' cm</b> tall. How long is your shadow, in m? <small>(Round to 2 decimals.)</small>'), mS, 'The two triangles are similar. Use the same unit (m) everywhere.', 'you: ' + me + ' cm = ' + dec(me / 100) + ' m<br>' + ratioTable('tree', 'you', [['height', tree, 'height', dec(me / 100)], ['shadow', dec(tS), 'shadow', '?']]) + 'scale factor = ' + dec(me / 100) + ' : ' + tree + '<br>shadow = ' + dec(tS) + ' · ' + dec(me / 100) + ' : ' + tree + ' ≈ ' + dec(mS) + ' m', { noStep: true, tol: .0051 });
    }
    return nu(p('A stick of <b>' + stick + ' m</b> casts a shadow of <b>' + ss + ' m</b>. At the same moment a tree casts a shadow of <b>' + tsh + ' m</b>. How tall is the tree' + (exact ? ' (in m)?' : ', rounded to 1 decimal place?')), exact ? rd(h, 4) : rd(h, 1), 'The sun makes the same angle at the same moment, so the two triangles are similar.', ratioTable('stick', 'tree', [['height', stick, 'height', '?'], ['shadow', ss, 'shadow', tsh]]) + 'scale factor = ' + tsh + ' : ' + ss + ' = ' + dec(rd(tsh / ss, 4)) + '<br>tree = ' + dec(rd(tsh / ss, 4)) + ' · ' + stick + (exact ? ' = ' + dec(h) : ' ≈ ' + rd(h, 1)) + ' m', Object.assign({ noStep: true }, exact ? {} : { tol: .051 }));
  },
  function whySimilar(l) {
    const kind = pick(['aa', 'aa', 'sss', 'none']);
    let html, right;
    if (kind === 'aa') { const a = ri(30, 80), b = ri(30, 80); html = 'Triangle ABC has ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('B') + ' = ' + deg(b) + '. Triangle KLM has ' + A_('K') + ' = ' + deg(a) + ' and ' + A_('M') + ' = ' + deg(180 - a - b) + '.'; right = 'Similar (similarity postulate aa)'; }
    else if (kind === 'sss') { const s = [ri(3, 9), ri(3, 9), ri(3, 9)], k = pick([2, 3, 1.5]); if (!canBe(s)) return whySimilar(l); html = 'Triangle ABC has sides ' + s.join(', ') + '. Triangle KLM has sides ' + s.map(x => dec(x * k)).join(', ') + '.'; right = 'Similar (similarity postulate sss)'; }
    else { const a = ri(30, 70), b = ri(30, 70); html = 'Triangle ABC has ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('B') + ' = ' + deg(b) + '. Triangle KLM has ' + A_('K') + ' = ' + deg(a) + ' and ' + A_('L') + ' = ' + deg(b + pick([5, 10])) + ' and ' + A_('M') + ' = ' + deg(180 - a - b - 5) + '.'; right = 'Not similar'; }
    if (kind === 'none') html = html.replace(/ and ∠M = \d+°\./, '.');
    const st = kind === 'aa' ? 'In triangle KLM: ' + A_('L') + ' = 180° − ' + html.match(/∠K = (\d+)/)[1] + '° − ' + html.match(/∠M = (\d+)/)[1] + '°, which equals ∠B. So two pairs of angles are equal: similar.' : kind === 'sss' ? 'Every side is multiplied by the same factor: it is a ratio table, so similar.' : 'The third angles are different (' + A_('C') + ' and ' + A_('M') + ' do not match), so the angles are not all equal: not similar.';
    return ch(p(html + ' What can you say?'), right, ['Similar (similarity postulate aa)', 'Similar (similarity postulate sss)', 'Not similar'].filter(x => x !== right), 'Similarity postulate aa: two pairs of equal angles. Similarity postulate sss: all three pairs of corresponding sides have the same ratio.', st);
  },
  function nestedPart(l) {
    const sm = ri(3, 8), k = pick([1.4, 1.5, 2, 2.5, 3]), sq = rd(sm * k, 4), ml = ri(4, 12), qr = rd(ml * k, 4);
    if (l >= 2) {   // spicy: MQ is known, SM is asked (SQ = SM + MQ)
      const mq = rd(sq - sm, 4);
      return nu(p('In triangle SQR, line ML ∥ QR, with M on SQ and L on SR. MQ = ' + dec(mq) + ', ML = ' + ml + ' and QR = ' + dec(qr) + '. Calculate <b>SM</b>.'), sm, 'ΔSML ∼ ΔSQR. QR is ' + dec(qr - ml) + ' longer than ML: that difference belongs to MQ.', 'scale factor = ' + dec(qr) + ' : ' + ml + ' = ' + dec(k) + ', so SQ = ' + dec(k) + ' · SM<br>SQ − SM = MQ: ' + dec(rd(k - 1, 4)) + ' · SM = ' + dec(mq) + '<br>SM = ' + dec(mq) + ' : ' + dec(rd(k - 1, 4)) + ' = ' + sm, { needStep: true });
    }
    return nu(p('In triangle SQR, line ML ∥ QR, with M on SQ and L on SR. SM = ' + sm + ', ML = ' + ml + ' and QR = ' + dec(qr) + '. Calculate <b>MQ</b>.'), rd(sq - sm, 4), 'ΔSML ∼ ΔSQR (corresponding angles, similarity postulate aa). Use the scale factor to find SQ first, then MQ = SQ − SM.', ratioTable('ΔSML', 'ΔSQR', [['SM', sm, 'SQ', '?'], ['ML', ml, 'QR', dec(qr)]]) + 'scale factor = ' + dec(qr) + ' : ' + ml + ' = ' + dec(k) + '<br>SQ = ' + dec(k) + ' · ' + sm + ' = ' + dec(sq) + '<br>MQ = ' + dec(sq) + ' − ' + sm + ' = ' + dec(rd(sq - sm, 4)), { needStep: true });
  }
];
XG['7.5'] = [
  function similarPyth(l) {
    const t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]), k = pick([2, 3, 0.5]);
    return nu(p('Right-angled triangles ABC and DEF are similar (A ↔ D, B ↔ E, C ↔ F, right angles at C and F). AB = ' + t[2] + ', AC = ' + t[0] + ' and DE = ' + dec(t[2] * k) + '. Calculate <b>EF</b>.'), rd(t[1] * k, 4), 'First calculate BC with Pythagoras. Then use the scale factor.', 'BC² = ' + t[2] + '² − ' + t[0] + '² = ' + (t[2] ** 2 - t[0] ** 2) + ', BC = ' + t[1] + '<br>scale factor = ' + dec(t[2] * k) + ' : ' + t[2] + ' = ' + k + '<br>EF = ' + k + ' · ' + t[1] + ' = ' + dec(t[1] * k), { noStep: true });
  },
  function towerShadow(l) {
    const ab = rd(ri(150, 250) / 10, 1), db = rd(ri(40, 70) / 10, 1), ed = rd(ri(40, 60) / 10, 1), ca = ab * ed / db;
    return nu(p('To measure a tower, Sam stands so that the top of a pole and the top of the tower are in one line from point B on the ground. Distance from B to the tower: ' + ab + ' m. From B to the pole: ' + db + ' m. The pole is ' + ed + ' m high. How high is the tower? Round to 1 decimal place.'), rd(ca, 1), 'Two similar right-angled triangles share angle B.', 'scale factor = ' + ab + ' : ' + db + ' ≈ ' + rd(ab / db, 4) + '<br>tower = ' + rd(ab / db, 4) + ' · ' + ed + ' ≈ ' + rd(ca, 1) + ' m', { noStep: true, tol: .051 });
  }
];

const SECTIONS = [
  { id: '7.1', title: '7.1 Angles', sub: 'Triangles, quadrilaterals, parallel lines (F and Z)' },
  { id: '7.2', title: '7.2 Similar figures', sub: 'Enlarging and the scale factor' },
  { id: '7.3', title: '7.3 Area and volume', sub: 'k² for area, k³ for volume' },
  { id: '7.4', title: '7.4 Similar polygons', sub: 'Corresponding angles and sides, ratio tables' },
  { id: '7.5', title: '7.5 Similar triangles', sub: 'Equal angles, ratio tables, parallel lines, shadows' }
];
const GOALS = [
  ['7.1', 'I can calculate angles in triangles and quadrilaterals and give the reason', ['triSum', 'isoTri', 'quadAngles', 'straightVert'], 'Write the reason after every step, like (sum of the angles in a triangle).'],
  ['7.1', 'I can use corresponding (F) and alternate (Z) angles', ['parallel', 'angleName'], 'With parallel lines: F-angles and Z-angles are equal.'],
  ['7.2', 'I can calculate and use a scale factor', ['scaleFactor', 'missingSide', 'whichTrue', 'rectSimilar'], 'scale factor = new length ÷ old length.'],
  ['7.3', 'I can calculate how area and volume change when you enlarge', ['areaTimes', 'newArea', 'findK', 'cubeEnlarge'], 'Area × k², volume × k³.'],
  ['7.4', 'I can find corresponding sides and angles of similar figures', ['corrSide', 'ratioCheck', 'missingAngle', 'polySide'], 'Corresponding vertices are in the same order.'],
  ['7.5', 'I can show that triangles are similar and calculate sides', ['nested', 'hourglass', 'shadow', 'whySimilar', 'nestedPart'], 'Look for F-angles, Z-angles, vertically opposite angles or a shared angle.']
];
/* ======================= 3VT chapter 7: reasoning, congruence, bisectors, altitudes, medians, circles ======================= */
if (P.cls === '3VT') {
  const N_ = n => (n < 0 ? '−' : '') + Math.abs(n), Pa = n => n < 0 ? '(' + N_(n) + ')' : String(n);
  const P2 = (x, y) => '(' + N_(x) + ', ' + N_(y) + ')';
  const ptQ = (html, x, y, hint, steps) => ({ type: 'point', ans: [x, y], html: html + p('<small>Type a point like (3, −2).</small>'), hint, steps, noStep: true });
  const V1 = [
    function exteriorAngle(l) {
      let a, b; do { a = ri(25, 85); b = ri(25, 85); } while (a + b >= 160);
      const n = pick(LET), ext = a + b;
      if (l >= 2) return angQ(p('In triangle ' + n + ', ' + A_(n[0]) + ' = ' + deg(a) + '. Side ' + n[1] + n[2] + ' is extended beyond ' + n[2] + '. The exterior angle at ' + n[2] + ' is ' + deg(ext) + '. Calculate ' + A_(n[1]) + '.' + HINT_STEP), b, 'The exterior angle of a triangle equals the sum of the two opposite interior angles.', p('exterior angle at ' + n[2] + ' = ' + A_(n[0]) + ' + ' + A_(n[1]) + ' (exterior angle of a triangle)') + p(A_(n[1]) + ' = ' + ext + ' − ' + a + ' = ' + b + '°'), true);   // spicy: the other way round
      return angQ(p('In triangle ' + n + ', ' + A_(n[0]) + ' = ' + deg(a) + ' and ' + A_(n[1]) + ' = ' + deg(b) + '. Side ' + n[1] + n[2] + ' is extended beyond ' + n[2] + '. Calculate the exterior angle at ' + n[2] + '.' + HINT_STEP), ext, 'The exterior angle of a triangle equals the sum of the two opposite interior angles.', p(A_(n[2]) + ' = 180 − ' + a + ' − ' + b + ' = ' + (180 - ext) + '° (sum of the angles in a triangle)') + p('exterior angle = 180 − ' + (180 - ext) + ' = ' + ext + '° (straight angle)') + p('Check: ' + a + ' + ' + b + ' = ' + ext + '.'), true);
    },
    function defOrTheorem(l) {
      const D = [['A rhombus is a quadrilateral with four sides of equal length.', 'definition'], ['A straight angle is 180°.', 'definition'], ['An isosceles triangle has two sides of equal length.', 'definition'], ['An angle bisector divides an angle into two equal angles.', 'definition'], ['A median joins a vertex to the midpoint of the opposite side.', 'definition'],
        ['The sum of the angles in a triangle is 180°.', 'theorem'], ['Vertically opposite angles are equal.', 'theorem'], ['The diagonals of a rhombus are perpendicular.', 'theorem'], ['The exterior angle of a triangle equals the sum of the two opposite interior angles.', 'theorem'], ['The three medians of a triangle meet in one point.', 'theorem']];
      const d = pick(D);
      return ch(p('Is this a definition or a theorem?') + p('<i>' + d[0] + '</i>'), d[1], ['definition', 'theorem', 'conjecture'].filter(o => o !== d[1]), 'A definition describes what a word means. A theorem is a statement that has been proved.', d[1] === 'definition' ? 'This tells you what the word means: a definition.' : 'This is a property that is proved from definitions: a theorem.');
    }
  ];
  const V2 = [
    function whichPostulate(l) {
      const n = pick([['ABC', 'DEF'], ['KLM', 'PQR']]), [a, b] = n, k = pick([2, 3, 1.5, 0.5]);
      const C = [
        ['aa', A_(a[0]) + ' = ' + A_(b[0]) + ' and ' + A_(a[1]) + ' = ' + A_(b[1])],
        ['sss', b[0] + b[1] + ' = ' + k + ' · ' + a[0] + a[1] + ', ' + b[1] + b[2] + ' = ' + k + ' · ' + a[1] + a[2] + ' and ' + b[0] + b[2] + ' = ' + k + ' · ' + a[0] + a[2]],
        ['sas', b[0] + b[1] + ' = ' + k + ' · ' + a[0] + a[1] + ', ' + A_(a[1]) + ' = ' + A_(b[1]) + ' and ' + b[1] + b[2] + ' = ' + k + ' · ' + a[1] + a[2]],
        ['ssr', A_(a[2]) + ' = ' + A_(b[2]) + ' = 90°, ' + b[0] + b[1] + ' = ' + k + ' · ' + a[0] + a[1] + ' and ' + b[1] + b[2] + ' = ' + k + ' · ' + a[1] + a[2]]
      ], c = pick(C);
      return ch(p('For triangles ' + a + ' and ' + b + ' you know: ' + c[1] + '. Which similarity postulate shows that Δ' + a + ' ∼ Δ' + b + '?'), c[0], ['aa', 'sss', 'sas', 'ssr', 'ssa'].filter(o => o !== c[0]).slice(0, 3), 'aa: two angles. sss: three sides with the same factor. sas: two sides and the angle between them. ssr: right angle, hypotenuse and another side.', { aa: 'Two pairs of equal angles: aa.', sss: 'All three sides are multiplied by ' + k + ': sss.', sas: 'Two sides with factor ' + k + ' and the angle between them is equal: sas.', ssr: 'A right angle, the hypotenuse and one other side with factor ' + k + ': ssr.' }[c[0]]);
    },
    function congruentFactor(l) {
      const k = pick([1, 1, 2, 0.5, 3]), right = k === 1 ? 'congruent (and similar)' : 'similar, not congruent';
      return ch(p('Two triangles are similar with scale factor ' + k + '. Are they congruent?'), right, ['congruent (and similar)', 'similar, not congruent', 'neither'].filter(o => o !== right), 'Congruent figures are similar with scale factor 1.', k === 1 ? 'Scale factor 1: the triangles are exactly the same size, so congruent.' : 'Scale factor ' + k + ' is not 1: one triangle is bigger, so not congruent.');
    }
  ];
  const V3 = [
    function whichLocus(l) {
      const C = [['all points at the same distance from A and B', 'the perpendicular bisector of AB'], ['all points at the same distance from the two lines AB and AC', 'the bisector of angle A'], ['the line through the middle of AB that makes a right angle with AB', 'the perpendicular bisector of AB'], ['the line through A that splits the opening between AB and AC into two equal parts', 'the bisector of angle A']], c = pick(C);
      return ch(p('What do you get: ' + c[0] + '?'), c[1], ['the perpendicular bisector of AB', 'the bisector of angle A', 'the median from A', 'the altitude from A'].filter(o => o !== c[1]), 'Perpendicular bisector: equal distance to two points. Angle bisector: equal distance to two lines.', 'This is ' + c[1] + '.');
    },
    function midpoint(l) {
      let x1, y1, x2, y2; do { x1 = ri(-8, 8); y1 = ri(-8, 8); x2 = ri(-8, 8); y2 = ri(-8, 8); } while ((x1 === x2 && y1 === y2) || (l < 2 && ((x1 + x2) % 2 || (y1 + y2) % 2)));
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      return ptQ(p('The perpendicular bisector of AB passes through the midpoint of AB. Calculate this midpoint for A' + P2(x1, y1) + ' and B' + P2(x2, y2) + '.'), mx, my, 'Midpoint: the average of the ' + X_('x') + '-coordinates and the average of the ' + X_('y') + '-coordinates.', p('(' + N_(x1) + ' + ' + Pa(x2) + ') / 2 = ' + N_(mx) + ' and (' + N_(y1) + ' + ' + Pa(y2) + ') / 2 = ' + N_(my)) + p('The midpoint is ' + P2(mx, my) + '.'));
    },
    function bisectorsMeet(l) {
      let a, b; do { a = 2 * ri(15, 50); b = 2 * ri(15, 50); } while (a + b >= 170);
      const S = 180 - a / 2 - b / 2;
      return angQ(p('In triangle ABC, ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('B') + ' = ' + deg(b) + '. The bisectors of angle A and angle B meet at S. Calculate ' + A_('ASB') + '.' + HINT_STEP), S, 'The bisector halves the angle. Then use the sum of the angles in triangle ABS.', p(A_('BAS') + ' = ' + a + ' : 2 = ' + a / 2 + '° (angle bisector)') + p(A_('ABS') + ' = ' + b + ' : 2 = ' + b / 2 + '° (angle bisector)') + p(A_('ASB') + ' = 180 − ' + a / 2 + ' − ' + b / 2 + ' = ' + S + '° (sum of the angles in a triangle)'), true);
    }
  ];
  const X_ = v => '<i>' + v + '</i>';
  const V4 = [
    function altitudeFromArea(l) {
      const base = pick([4, 5, 6, 8, 10, 12, 13]), h = pick([3, 4, 4.8, 6, 7.5, 9, 2.5]), area = rd(base * h / 2, 4), side = pick([5, 6, 8, 10, 15, 16].filter(x => x > h)), h2 = rd(2 * area / side, 2);
      return nu(p('Triangle ABC has base AB = ' + base + ' and altitude CC′ = ' + h + '. Side BC = ' + side + '. Calculate the altitude AA′ from A to BC. <small>(Round to 2 decimals if needed.)</small>'), h2, 'The area is the same whichever side you use as the base: area = ½ · base · altitude.', p('area = ½ · ' + base + ' · ' + h + ' = ' + area) + p('½ · ' + side + ' · AA′ = ' + area) + p('AA′ = ' + rd(2 * area, 4) + ' : ' + side + (rd(2 * area / side, 2) === rd(2 * area / side, 6) ? ' = ' : ' ≈ ') + h2), { tol: .006, needStep: true });
    },
    function centroidSplit(l) {
      const m = 3 * pick([2, 3, 4, 5, 7, 2.5, 1.5]), part = pick(['AZ', 'ZD']), v = part === 'AZ' ? m * 2 / 3 : m / 3;
      if (l >= 2) { const giv = part === 'AZ' ? 'ZD' : 'AZ', gv = part === 'AZ' ? m / 3 : m * 2 / 3;   // spicy: one part is given, the median is asked
        return nu(p('In triangle ABC, AD is a median. Z is the centroid (where the medians meet). ' + giv + ' = ' + rd(gv, 4) + '. Calculate the length of the median AD.'), rd(m, 4), 'The centroid divides each median in the ratio 2 : 1 (the longer part is at the vertex).', p('AZ : ZD = 2 : 1, so AD is 3 parts and ' + giv + ' is ' + (giv === 'AZ' ? '2 parts' : '1 part') + '.') + p('1 part = ' + rd(m / 3, 4) + ', AD = 3 · ' + rd(m / 3, 4) + ' = ' + rd(m, 4)), { needStep: true }); }
      return nu(p('In triangle ABC, AD is a median with length ' + m + '. Z is the centroid (where the medians meet). Calculate ' + part + '.'), rd(v, 4), 'The centroid divides each median in the ratio 2 : 1 (the longer part is at the vertex).', p('AZ : ZD = 2 : 1, so AZ = ⅔ · ' + m + ' = ' + rd(m * 2 / 3, 4) + ' and ZD = ⅓ · ' + m + ' = ' + rd(m / 3, 4)) + p(part + ' = ' + rd(v, 4)), { noStep: true });
    },
    function vertexFromCentroid(l) {
      let K, L, Mv; do { K = [ri(-6, 6), ri(-6, 6)]; L = [ri(-6, 6), ri(-6, 6)]; Mv = [ri(-6, 8), ri(-6, 8)]; } while ((K[0] + L[0]) % 2 || (K[1] + L[1]) % 2 || (K[0] + L[0] + Mv[0]) % 3 || (K[1] + L[1] + Mv[1]) % 3 || (L[0] - K[0]) * (Mv[1] - K[1]) === (L[1] - K[1]) * (Mv[0] - K[0]));
      const Pm = [(K[0] + L[0]) / 2, (K[1] + L[1]) / 2], Z = [(K[0] + L[0] + Mv[0]) / 3, (K[1] + L[1] + Mv[1]) / 3];
      return ptQ(p('Triangle KLM has K' + P2(K[0], K[1]) + ' and L' + P2(L[0], L[1]) + '. Its centroid is Z' + P2(Z[0], Z[1]) + '. Calculate the coordinates of M.'), Mv[0], Mv[1], 'P is the midpoint of KL. M lies on line PZ with ZM = 2 · PZ.', p('Midpoint P of KL:') + p(X_('x') + ' = (' + N_(K[0]) + ' + ' + Pa(L[0]) + ') / 2 = ' + N_(Pm[0])) + p(X_('y') + ' = (' + N_(K[1]) + ' + ' + Pa(L[1]) + ') / 2 = ' + N_(Pm[1])) + p('From P to Z: ' + (Z[0] - Pm[0] >= 0 ? '+' : '') + N_(Z[0] - Pm[0]) + ' in the ' + X_('x') + '-direction and ' + (Z[1] - Pm[1] >= 0 ? '+' : '') + N_(Z[1] - Pm[1]) + ' in the ' + X_('y') + '-direction.') + p('From Z to M is twice as far: M' + P2(Mv[0], Mv[1]) + '.'));
    },
    function whichLine(l) {
      const C = [['a line segment from a vertex to the midpoint of the opposite side', 'median'], ['a line segment from a vertex perpendicular to the opposite side', 'altitude'], ['a line through the middle of a side that makes a right angle with that side', 'perpendicular bisector'], ['a line from a vertex that splits the opening at that vertex into two equal parts', 'angle bisector']], c = pick(C);
      return ch(p('What is the name of ' + c[0] + '?'), c[1], ['median', 'altitude', 'perpendicular bisector', 'angle bisector'].filter(o => o !== c[1]), 'Median: to the midpoint. Altitude: perpendicular, from a vertex.', 'This is the ' + c[1] + '.');
    }
  ];
  const V5 = [
    function whichCentre(l) {
      const c = pick([['inscribed circle', 'the three angle bisectors'], ['circumscribed circle', 'the three perpendicular bisectors']]);
      return ch(p('The centre of the ' + c[0] + ' of a triangle is the point of intersection of …'), c[1], ['the three angle bisectors', 'the three perpendicular bisectors', 'the three medians', 'the three altitudes'].filter(o => o !== c[1]), 'Inscribed circle: same distance to the three sides. Circumscribed circle: same distance to the three vertices.', 'The ' + c[0] + ': ' + c[1] + '.');
    },
    function rightCircumcentre(l) {
      let x1, y1, x2, y2; do { x1 = ri(-6, 4); y1 = ri(-6, 4); x2 = x1 + 2 * ri(1, 5) * pick([1, -1]); y2 = y1 + 2 * ri(1, 5) * pick([1, -1]); } while (false);
      if (l >= 2) { const u = ri(1, 3) * pick([1, -1]), w = ri(1, 3), k = 2, Bx = x1 + 2 * w, By = y1 + 2 * u, Cx = x1 - k * u, Cy = y1 + k * w;   // spicy: the legs are not along the grid, and the right angle is not named
        return ptQ(p('Triangle ABC has A' + P2(x1, y1) + ', B' + P2(Bx, By) + ' and C' + P2(Cx, Cy) + '. The triangle is right-angled. Calculate the centre of the circumscribed circle.'), (Bx + Cx) / 2, (By + Cy) / 2, 'First find out where the right angle is (sketch it, or compare the directions of the sides). The centre is the midpoint of the hypotenuse.', p('From A to B: ' + (2 * w) + ' right and ' + (u > 0 ? 2 * u + ' up' : -2 * u + ' down') + '; from A to C: ' + (u > 0 ? k * u + ' left' : -k * u + ' right') + ' and ' + (k * w) + ' up. These are perpendicular, so the right angle is at A and BC is the hypotenuse.') + p('Midpoint of BC:') + p(X_('x') + ' = (' + N_(Bx) + ' + ' + Pa(Cx) + ') / 2 = ' + N_((Bx + Cx) / 2)) + p(X_('y') + ' = (' + N_(By) + ' + ' + Pa(Cy) + ') / 2 = ' + N_((By + Cy) / 2))); }
      return ptQ(p('Triangle ABC has A' + P2(x1, y1) + ', B' + P2(x2, y1) + ' and C' + P2(x1, y2) + '. The angle at A is 90°. Calculate the centre of the circumscribed circle.'), (x2 + x1) / 2, (y1 + y2) / 2, 'In a right-angled triangle the centre of the circumscribed circle is the midpoint of the hypotenuse.', p('The hypotenuse is BC.') + p('Midpoint of BC:') + p(X_('x') + ' = (' + N_(x2) + ' + ' + Pa(x1) + ') / 2 = ' + N_((x1 + x2) / 2)) + p(X_('y') + ' = (' + N_(y1) + ' + ' + Pa(y2) + ') / 2 = ' + N_((y1 + y2) / 2)));
    },
    function circumRadius(l) {
      const a = ri(2, 12), b = ri(2, 12), r = Math.hypot(a, b) / 2, rr = rd(r, 2);
      if (l >= 2) { const t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15]]), sw = Math.random() < .5, gl = sw ? t[1] : t[0], al = sw ? t[0] : t[1];   // spicy: from the radius back to a leg
        return nu(p('A right-angled triangle has a circumscribed circle with radius ' + rd(t[2] / 2, 1) + ' cm. One leg is ' + gl + ' cm. Calculate the other leg.'), al, 'The hypotenuse is a diameter of the circumscribed circle. Then Pythagoras.', p('hypotenuse = 2 · ' + rd(t[2] / 2, 1) + ' = ' + t[2]) + p('other leg = √(' + t[2] + '² − ' + gl + '²) = √' + (t[2] ** 2 - gl ** 2) + ' = ' + al + ' cm'), { needStep: true }); }
      return nu(p('A right-angled triangle has legs of ' + a + ' cm and ' + b + ' cm. Calculate the radius of its circumscribed circle. <small>(Round to 2 decimals.)</small>'), rr, 'The hypotenuse is a diameter of the circumscribed circle. Use Pythagoras.', p('hypotenuse = √(' + a + '² + ' + b + '²) = √' + (a * a + b * b) + (Number.isInteger(2 * r) ? ' = ' : ' ≈ ') + rd(2 * r, 2)) + p('radius = hypotenuse : 2' + (rd(r, 2) === rd(r, 6) ? ' = ' : ' ≈ ') + rr + ' cm'), { tol: .006, needStep: true });
    }
  ];
  const sq1 = v => Number.isInteger(rd(v, 6)) ? String(rd(v, 6)) : String(rd(v, 1));
  const VX3 = [
    function bisectorAngleD(l) {
      let a, b; do { a = 2 * ri(15, 50); b = ri(30, 80); } while (a + b >= 165);
      const c = 180 - a - b, adc = 180 - a / 2 - c;
      return angQ(p('In triangle ABC, ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('B') + ' = ' + deg(b) + '. The bisector of angle A meets BC in D. Calculate ' + A_('ADC') + '.' + HINT_STEP), adc, 'First ∠C with the angle sum. The bisector halves ∠A. Then the angle sum in triangle ADC.', p(A_('C') + ' = 180° − ' + a + '° − ' + b + '° = ' + deg(c) + ' (angle sum)') + p(A_('DAC') + ' = ' + a + ' : 2 = ' + deg(a / 2) + ' (bisector)') + p(A_('ADC') + ' = 180° − ' + a / 2 + '° − ' + c + '° = ' + deg(adc) + ' (angle sum in ΔADC)'), true);
    },
    function equalDistanceAxis(l) {
      let x1, y1, x2, y2, x; do { x1 = ri(-6, 6); y1 = nz7(); x2 = ri(-6, 6); y2 = nz7(); } while (x1 === x2 || (x2 * x2 + y2 * y2 - x1 * x1 - y1 * y1) % (2 * (x2 - x1)) !== 0);
      x = (x2 * x2 + y2 * y2 - x1 * x1 - y1 * y1) / (2 * (x2 - x1));
      return ptQ(p('Point P lies on the <b>' + X_('x') + '-axis</b> and on the perpendicular bisector of AB, with A' + P2(x1, y1) + ' and B' + P2(x2, y2) + '. Calculate the coordinates of P.'), x, 0, 'P is at the same distance from A and B. Write P = (' + X_('x') + ', 0) and make PA² = PB².', p('PA² = (' + X_('x') + ' − ' + Pa(x1) + ')² + ' + Pa(y1) + '² and PB² = (' + X_('x') + ' − ' + Pa(x2) + ')² + ' + Pa(y2) + '²') + p('PA² = PB² gives ' + X_('x') + ' = ' + N_(x) + ', so P' + P2(x, 0) + '.') + p('Check: PA² = ' + ((x - x1) * (x - x1) + y1 * y1) + ' and PB² = ' + ((x - x2) * (x - x2) + y2 * y2) + '.'));
    }
  ];
  const nz7 = () => { let v = 0; while (v === 0) v = ri(-7, 7); return v; };
  const VX4 = [
    function medianLength(l) {
      let A, B, C; do { A = [ri(-6, 6), ri(-6, 6)]; B = [ri(-6, 6), ri(-6, 6)]; C = [ri(-6, 6), ri(-6, 6)]; } while ((A[0] + B[0]) % 2 || (A[1] + B[1]) % 2 || (A[0] === B[0] && A[1] === B[1]) || ((B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])) === 0);
      const M2 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], dx = C[0] - M2[0], dy = C[1] - M2[1], L = Math.hypot(dx, dy);
      if (dx === 0 || dy === 0) return VX4[0](l);
      return nu(p('Triangle ABC has A' + P2(A[0], A[1]) + ', B' + P2(B[0], B[1]) + ' and C' + P2(C[0], C[1]) + '. Calculate the length of the <b>median from C</b>. <small>(Round to 1 decimal.)</small>'), rd(L, 1), 'The median from C goes to the midpoint M of AB. Then use Pythagoras for CM.', p('M = ' + P2(M2[0], M2[1])) + p('CM = √(' + Math.abs(dx) + '² + ' + Math.abs(dy) + '²) = √' + (dx * dx + dy * dy) + ' ≈ ' + rd(L, 1)), { tol: .051, needStep: true });
    },
    function altitudeOnHyp(l) {
      const t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]]), h = rd(t[0] * t[1] / t[2], 2);
      return nu(p('Triangle ABC has a right angle at C, with AC = ' + t[0] + ' and BC = ' + t[1] + '. Calculate the length of the altitude from C to AB. <small>(Round to 2 decimals if needed.)</small>'), h, 'First AB with Pythagoras. Then write the area in two ways: ½ · AC · BC = ½ · AB · altitude.', p('AB = √(' + t[0] + '² + ' + t[1] + '²) = ' + t[2]) + p('area = ½ · ' + t[0] + ' · ' + t[1] + ' = ' + t[0] * t[1] / 2) + p('½ · ' + t[2] + ' · h = ' + t[0] * t[1] / 2 + ' → h = ' + t[0] * t[1] + ' : ' + t[2] + (rd(t[0] * t[1] / t[2], 6) === h ? ' = ' : ' ≈ ') + h), { tol: .0051, needStep: true });
    }
  ];
  const VX5 = [
    function equilateralCentre(l) {
      const a = pick([4, 6, 8, 9, 10, 12]), hgt = a * Math.sqrt(3) / 2, R_ = rd(hgt * 2 / 3, 2), askR = Math.random() < .5, ans = askR ? R_ : rd(hgt / 3, 2);
      return nu(p('An equilateral triangle has sides of ' + a + ' cm. In an equilateral triangle the centres of the inscribed and the circumscribed circle are the same point: the centroid. Calculate the radius of the <b>' + (askR ? 'circumscribed' : 'inscribed') + '</b> circle (in cm, 2 decimals).'), ans, 'The medians are also altitudes. Calculate the altitude with Pythagoras. The centroid divides it 2 : 1.', p('altitude = √(' + a + '² − ' + sq1(a / 2) + '²) ≈ ' + rd(hgt, 3)) + p(askR ? 'circumscribed: ⅔ · ' + rd(hgt, 3) + ' ≈ ' + R_ : 'inscribed: ⅓ · ' + rd(hgt, 3) + ' ≈ ' + ans), { tol: .0051, needStep: true });
    },
    function circumCentre(l) {
      let b, cx, cy, h, k; do { b = 2 * ri(2, 6); cx = ri(1, b - 1); cy = ri(2, 8); h = b / 2; k = (cx * cx + cy * cy - 2 * h * cx) / (2 * cy); } while (!Number.isInteger(k) || cx === h);
      return ptQ(p('Triangle ABC has A(0, 0), B(' + b + ', 0) and C' + P2(cx, cy) + '. Calculate the centre M of the circumscribed circle.'), h, k, 'M lies on the perpendicular bisector of AB, so ' + X_('x') + ' = ' + h + '. Then MA = MC gives the ' + X_('y') + '-coordinate.', p('perpendicular bisector of AB: ' + X_('x') + ' = ' + h) + p('M = (' + h + ', ' + X_('k') + '), MA² = MC²: ' + h + '² + ' + X_('k') + '² = (' + h + ' − ' + cx + ')² + (' + X_('k') + ' − ' + cy + ')²') + p(X_('k') + ' = ' + N_(k) + ', so M' + P2(h, k) + '.'));
    }
  ];
  const G1 = G['7.1'].concat(V1), G2 = V2.concat(G['7.5']), X1 = XG['7.1'], X2 = XG['7.5'];
  G['7.1'] = G1; G['7.2'] = G2; G['7.3'] = V3; G['7.4'] = V4; G['7.5'] = V5;
  XG['7.1'] = X1; XG['7.2'] = X2; XG['7.3'] = VX3; XG['7.4'] = VX4; XG['7.5'] = VX5;
  SECTIONS.splice(0, SECTIONS.length,
    { id: '7.1', title: '7.1 Proofs', sub: 'Conjectures, definitions and theorems, proving with angles in triangles and parallel lines' },
    { id: '7.2', title: '7.2 Similar and congruent triangles', sub: 'Similarity postulates aa, sss, sas, ssr, congruence, calculating sides' },
    { id: '7.3', title: '7.3 Angle bisectors and perpendicular bisectors', sub: 'Angle bisector, perpendicular bisector' },
    { id: '7.4', title: '7.4 Altitudes and medians', sub: 'Altitude, orthocentre, median, centroid' },
    { id: '7.5', title: '7.5 Inscribed and circumscribed circles', sub: 'Inscribed circle, circumscribed circle, centre and radius' });
  GOALS.splice(0, GOALS.length,
    ['7.1', 'I know the difference between a conjecture, a definition and a theorem, and I can prove with angles', ['triSum', 'isoTri', 'quadAngles', 'straightVert', 'parallel', 'angleName', 'exteriorAngle', 'defOrTheorem'], 'Write the reason after every step.'],
    ['7.2', 'I can use the similarity postulates and congruence to prove that triangles are similar or congruent', ['whichPostulate', 'congruentFactor', 'nested', 'hourglass', 'shadow', 'whySimilar', 'nestedPart'], 'aa, sss, sas, ssr. Congruent: scale factor 1.'],
    ['7.3', 'I can use angle bisectors and perpendicular bisectors', ['whichLocus', 'midpoint', 'bisectorsMeet'], 'Perpendicular bisector: same distance to two points.'],
    ['7.4', 'I can use altitudes and medians', ['altitudeFromArea', 'centroidSplit', 'vertexFromCentroid', 'whichLine'], 'The centroid divides a median 2 : 1.'],
    ['7.5', 'I can find the centre of the inscribed circle and the circumscribed circle of a triangle', ['whichCentre', 'rightCircumcentre', 'circumRadius'], 'Right-angled triangle: the centre is the midpoint of the hypotenuse.']);
}
/* ======================= 1HVT chapter 7: triangles, quadrilaterals, angle reasons, F- and Z-angles, area ======================= */
/* 2HT / 2VT: follow the book's paragraphs (Kern 2HVTTO 7.1-7.5) */
const HT = P.cls === '2HT', SKIP7 = ['angleName', 'whichTrue', 'straightVert', 'corrSide', 'triFacts', 'quadProperty', 'reasonName', 'areaParallelogram', 'defOrTheorem', 'congruentFactor', 'whichLocus', 'whichLine', 'whichCentre'];
if (P.cls === '2HT' || P.cls === '2VT') {
  const take = (arr, n) => arr.splice(arr.findIndex(f => f.name === n), 1)[0];
  G['7.2'].push(take(G['7.4'], 'polySide'));
  G['7.4'].push(take(G['7.2'], 'rectSimilar'));
  XG['7.4'].unshift(take(G['7.5'], 'shadow'));
  SECTIONS.splice(0, SECTIONS.length,
    { id: '7.1', title: '7.1 Calculating angles', sub: 'Calculating angles, corresponding angles and alternate angles' },
    { id: '7.2', title: '7.2 Similarity', sub: 'Similarity, corresponding angles and sides, the scale factor, calculating sides' },
    { id: '7.3', title: '7.3 Area and volume of enlargements', sub: 'Area of an enlargement (k²), volume of an enlargement (k³)' },
    { id: '7.4', title: '7.4 Proving similarity', sub: 'Proving similarity, similar triangles' },
    { id: '7.5', title: '7.5 (VWO) Similarity postulates', sub: HT ? 'Extra practice only: this paragraph is not in your study guide' : 'Similarity postulate aa, parallel lines in triangles' });
  GOALS.splice(0, GOALS.length, ...[
    ['7.1', 'I can calculate the sizes of angles in a figure and give the reason', ['triSum', 'isoTri', 'quadAngles', 'straightVert'], 'Write the reason after every step, like (sum of the angles in a triangle).'],
    ['7.1', 'I can use corresponding angles and alternate angles', ['parallel', 'angleName'], 'With parallel lines, corresponding angles (F) and alternate angles (Z) are equal.'],
    ['7.2', 'I know what the properties of similar figures are and I know what corresponding angles and sides are', ['whichTrue', 'scaleFactor'], 'Similar: corresponding angles are equal and every side is multiplied by the same scale factor.'],
    ['7.2', 'I can calculate the lengths of sides of similar figures', ['missingSide', 'polySide'], 'scale factor = length in the image ÷ corresponding length in the original.'],
    ['7.3', 'I can calculate the area and volume of an enlargement', ['areaTimes', 'newArea', 'findK', 'cubeEnlarge'], 'Area × k², volume × k³.'],
    ['7.4', 'I know when two figures are similar and I can prove that two figures are similar', ['corrSide', 'ratioCheck', 'rectSimilar', 'missingAngle'], 'Check the corresponding angles and the ratios of the corresponding sides.']
  ].concat(HT ? [] : [['7.5', 'I can use the similarity postulate aa to prove that two triangles are similar and calculate sides', ['whySimilar', 'nested', 'hourglass', 'nestedPart'], 'Look for corresponding angles, alternate angles, vertically opposite angles or a shared angle.']]));
  if (HT) SKIP7.push(...G['7.5'].map(f => f.name));
}

if (P.cls === '1HVT') {
  const ORIG = G['7.1'].slice();
  const safe = f => { const g = function (l) { const sv = G['7.1']; G['7.1'] = ORIG; try { return f(l); } finally { G['7.1'] = sv; } }; Object.defineProperty(g, 'name', { value: f.name }); return g; };
  const byN = n => safe(ORIG.find(f => f.name === n));
  const HS = c => ' Type your calculation first, for example ' + c + '.';
  const half = n => Number.isInteger(n) ? String(n) : String(n).replace('.5', '½');
  const T1 = [
    byN('triSum'),
    byN('isoTri'),
    function isIsosceles(l) {
      const n = pick(LET); let a, b, c, iso = Math.random() < .55;
      if (iso) { const base = ri(25, 75); const pos = ri(0, 2); const arr = [base, base, 180 - 2 * base]; [a, b, c] = pos === 0 ? arr : pos === 1 ? [arr[0], arr[2], arr[1]] : [arr[2], arr[0], arr[1]]; }
      else { do { a = ri(25, 100); b = ri(25, 100); c = 180 - a - b; } while (c < 20 || a === b || b === c || a === c); }
      const apex = iso ? (a === b ? n[2] : a === c ? n[1] : n[0]) : null, right = iso ? 'yes, the apex is ' + A_(apex) : 'no';
      const opts = ['no'].concat(n.split('').map(v => 'yes, the apex is ' + A_(v)));
      return ch(p('In triangle ' + n + ', ' + A_(n[0]) + ' = ' + deg(a) + ' and ' + A_(n[1]) + ' = ' + deg(b) + '. Is the triangle isosceles?'), right, opts.filter(o => o !== right), 'First calculate the third angle. A triangle with two equal angles is isosceles. The apex is the angle that is different.', A_(n[2]) + ' = 180° − ' + deg(a) + ' − ' + deg(b) + ' = ' + deg(c) + ' (sum of the angles in a triangle)<br>' + (iso ? 'Two angles are equal, so the triangle is isosceles. The apex is ' + A_(apex) + '.' : 'All angles are different, so the triangle is not isosceles.'));
    },
    function triFacts(l) {
      const S = [['An equilateral triangle has three lines of symmetry.', 'true'], ['Every angle of an equilateral triangle is 60°.', 'true'], ['The base angles of an isosceles triangle are equal.', 'true'], ['A triangle can have two right angles.', 'false'], ['An equilateral triangle is also isosceles.', 'true'], ['A scalene triangle has no equal sides.', 'true'], ['A scalene triangle can have two equal angles.', 'false'], ['An isosceles triangle always has three equal angles.', 'false'], ['A right-angled triangle can also be isosceles.', 'true'], ['A triangle can have an angle of 90° and an angle of 100°.', 'false'], ['An isosceles triangle has exactly one line of symmetry (if it is not equilateral).', 'true'], ['The angles of a triangle add up to 360°.', 'false']];
      const s = pick(S);
      return ch(p('True or false?') + p('<i>' + s[0] + '</i>'), s[1], [s[1] === 'true' ? 'false' : 'true'], 'Think of the angle sum (180°) and the properties of isosceles and equilateral triangles.', s[1] === 'true' ? 'This is true.' : 'This is false.');
    }
  ];
  const QF = [['all angles are 90°', ['rectangle', 'square']], ['all four sides are equal', ['rhombus', 'square']], ['both pairs of opposite sides are parallel', ['parallelogram', 'rectangle', 'rhombus', 'square']], ['exactly one pair of parallel sides', ['trapezium']], ['the diagonals are perpendicular', ['rhombus', 'square', 'kite']], ['two pairs of equal adjacent sides', ['kite', 'rhombus', 'square']]];
  const T2 = [
    byN('quadAngles'),
    function quadSum(l) {
      if (l >= 2) {   // spicy: a kite, the two other angles are equal
        const a = ri(50, 150), c = ri(40, 130), rest = 360 - a - c; if (rest % 2 || rest / 2 < 30 || rest / 2 > 150) return quadSum(l);
        return angQ(p('ABCD is a <b>kite</b> with AB = AD and CB = CD, so ' + A_('B') + ' = ' + A_('D') + '. ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('C') + ' = ' + deg(c) + '. Calculate ' + A_('B') + '.'), rest / 2, 'The angles of a quadrilateral add up to 360°. ∠B and ∠D share what is left.' + HS('(360 − ' + a + ' − ' + c + ') : 2'), A_('B') + ' + ' + A_('D') + ' = 360° − ' + deg(a) + ' − ' + deg(c) + ' = ' + deg(rest) + ' (sum of the angles in a quadrilateral)<br>' + A_('B') + ' = ' + deg(rest) + ' : 2 = ' + deg(rest / 2) + ' (∠B = ∠D in a kite)', true);
      }
      let a, b, c; do { a = ri(40, 150); b = ri(40, 150); c = ri(40, 150); } while (360 - a - b - c < 25 || 360 - a - b - c > (l === 2 ? 280 : 170));
      const d = 360 - a - b - c, n = pick(['ABCD', 'EFGH', 'KLMN', 'PQRS']);
      return angQ(p('In quadrilateral ' + n + ', ' + A_(n[0]) + ' = ' + deg(a) + ', ' + A_(n[1]) + ' = ' + deg(b) + ' and ' + A_(n[2]) + ' = ' + deg(c) + '. Calculate ' + A_(n[3]) + '.'), d, 'The angles of a quadrilateral add up to 360°.' + HS('360 − ' + a + ' − ' + b + ' − ' + c), A_(n[3]) + ' = 360° − ' + deg(a) + ' − ' + deg(b) + ' − ' + deg(c) + ' = ' + deg(d) + ' (sum of the angles in a quadrilateral)', true);
    },
    function quadProperty(l) {
      const q = pick(QF), names = ['trapezium', 'parallelogram', 'rectangle', 'rhombus', 'square', 'kite'], right = pick(q[1]);
      const wr = shuffle(names.filter(n => !q[1].includes(n))).slice(0, 3);
      return ch(p('Which quadrilateral has this property: <b>' + q[0] + '</b>?'), right, wr, 'Think of the definitions: a rhombus has four equal sides, a rectangle four right angles, a parallelogram two pairs of parallel sides, a kite two pairs of equal adjacent sides.', 'The ' + q[1].join(', the ') + ' ' + (q[1].length > 1 ? 'all have' : 'has') + ' this property. So the answer is ' + right + '.');
    },
    function polygonSum(l) {
      const n = l === 0 ? ri(5, 6) : ri(5, 12), nm = { 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon' }[n] || 'polygon with ' + n + ' angles';
      return nu(p('You can divide a ' + nm + ' into triangles from one vertex. Calculate the sum of its angles.'), (n - 2) * 180, 'A polygon with ' + n + ' angles can be divided into ' + (n - 2) + ' triangles. Each triangle has 180°.' + HS((n - 2) + ' · 180'), 'number of triangles = ' + n + ' − 2 = ' + (n - 2) + '<br>sum of the angles = ' + (n - 2) + ' · 180° = ' + (n - 2) * 180 + '°', { needStep: true, ansText: deg((n - 2) * 180) });
    }
  ];
  const T3 = [
    byN('straightVert'),
    function bisector(l) {
      const nm = pick(['A', 'B', 'K', 'P']), whole = 2 * ri(15, 75), k = l === 0 ? ri(0, 1) : l === 1 ? ri(0, 2) : 2;
      if (k === 0) return angQ(p('Line ' + nm + 'D is the angle bisector of ' + A_(nm) + '. ' + A_(nm) + ' = ' + deg(whole) + '. Calculate ' + A_(nm) + '<sub>1</sub>.'), whole / 2, 'An angle bisector divides an angle into two equal angles.' + HS(whole + ' : 2'), A_(nm) + '<sub>1</sub> = ' + A_(nm) + '<sub>2</sub> = ' + deg(whole) + ' : 2 = ' + deg(whole / 2) + ' (equal angles)', true);
      if (k === 1) return angQ(p('Line ' + nm + 'D is the angle bisector of ' + A_(nm) + '. ' + A_(nm) + '<sub>1</sub> = ' + deg(whole / 2) + '. Calculate ' + A_(nm) + '.'), whole, 'An angle bisector divides an angle into two equal angles.' + HS(whole / 2 + ' + ' + whole / 2), A_(nm) + '<sub>2</sub> = ' + A_(nm) + '<sub>1</sub> = ' + deg(whole / 2) + ' (equal angles)<br>' + A_(nm) + ' = ' + deg(whole / 2) + ' + ' + deg(whole / 2) + ' = ' + deg(whole), true);
      let a, c; do { a = ri(25, 80); c = ri(25, 80); } while (a + c > 150 || (180 - a - c) % 2);
      const b = 180 - a - c;
      if (l >= 2 && Math.random() < .6) {   // spicy: three steps, the angle at D
        const adb = 180 - a - b / 2;
        return angQ(p('In triangle ABC, ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('C') + ' = ' + deg(c) + '. BD is the angle bisector of ' + A_('B') + ', with D on side AC. Calculate ' + A_('ADB') + '.') + triFig('ABC', a, b, [deg(a), '', deg(c)]), adb, 'First calculate ∠B, then ∠B<sub>1</sub>. Then use the angle sum in triangle ABD.' + HS('180 − ' + a + ' − ' + b / 2), A_('B') + ' = 180° − ' + deg(a) + ' − ' + deg(c) + ' = ' + deg(b) + ' (sum of the angles in a triangle)<br>' + A_('B') + '<sub>1</sub> = ' + deg(b) + ' : 2 = ' + deg(b / 2) + ' (equal angles)<br>' + A_('ADB') + ' = 180° − ' + deg(a) + ' − ' + deg(b / 2) + ' = ' + deg(adb) + ' (sum of the angles in triangle ABD)', true);
      }
      return angQ(p('In triangle ABC, ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('C') + ' = ' + deg(c) + '. BD is the angle bisector of ' + A_('B') + '. Calculate ' + A_('B') + '<sub>1</sub>.') + triFig('ABC', a, b, [deg(a), '', deg(c)]), b / 2, 'First calculate ' + A_('B') + '. Then halve it.' + HS('(180 − ' + a + ' − ' + c + ') : 2'), A_('B') + ' = 180° − ' + deg(a) + ' − ' + deg(c) + ' = ' + deg(b) + ' (sum of the angles in a triangle)<br>' + A_('B') + '<sub>1</sub> = ' + A_('B') + '<sub>2</sub> = ' + deg(b) + ' : 2 = ' + deg(b / 2) + ' (equal angles)', true);
    },
    function crossing(l) {
      if (l >= 2) {   // spicy: the difference of two neighbouring angles is given
        const dlt = 2 * ri(5, 60), big = (180 + dlt) / 2;
        return angQ(p('Two lines cross at point S and make four angles: ' + A_('S') + '<sub>1</sub>, ' + A_('S') + '<sub>2</sub>, ' + A_('S') + '<sub>3</sub> and ' + A_('S') + '<sub>4</sub> (in this order, going around). ' + A_('S') + '<sub>1</sub> is <b>' + dlt + '° bigger</b> than ' + A_('S') + '<sub>2</sub>. Calculate ' + A_('S') + '<sub>3</sub>.'), big, '∠S<sub>1</sub> + ∠S<sub>2</sub> = 180°. Take away the difference first, then halve.' + HS('(180 − ' + dlt + ') : 2 + ' + dlt), A_('S') + '<sub>1</sub> + ' + A_('S') + '<sub>2</sub> = 180° (straight angle)<br>' + A_('S') + '<sub>2</sub> = (180° − ' + deg(dlt) + ') : 2 = ' + deg(180 / 2 - dlt / 2) + '<br>' + A_('S') + '<sub>1</sub> = ' + deg(90 - dlt / 2) + ' + ' + deg(dlt) + ' = ' + deg(big) + '<br>' + A_('S') + '<sub>3</sub> = ' + A_('S') + '<sub>1</sub> = ' + deg(big) + ' (vertically opposite angles)', true);
      }
      const s1 = ri(25, 155), j = ri(2, 4), ans = j === 3 ? s1 : 180 - s1;
      const show = { A1: deg(s1) }; show['A' + j] = '?';
      const fig = parFig(s1 <= 90 ? s1 : 180 - s1, null);
      const st = j === 3 ? A_('S') + '<sub>3</sub> = ' + A_('S') + '<sub>1</sub> = ' + deg(s1) + ' (vertically opposite angles)' : A_('S') + '<sub>' + j + '</sub> = 180° − ' + deg(s1) + ' = ' + deg(ans) + ' (straight angle)';
      return angQ(p('Two lines cross at point S and make four angles: ' + A_('S') + '<sub>1</sub>, ' + A_('S') + '<sub>2</sub>, ' + A_('S') + '<sub>3</sub> and ' + A_('S') + '<sub>4</sub> (in this order, going around). ' + A_('S') + '<sub>1</sub> = ' + deg(s1) + '. Calculate ' + A_('S') + '<sub>' + j + '</sub>.'), ans, 'Neighbouring angles make a straight angle (180°). Opposite angles are vertically opposite angles: they are equal.' + (j === 3 ? '' : HS('180 − ' + s1)), st, j !== 3);
    },
    function reasonName(l) {
      const R = [['∠S<sub>1</sub> = ∠S<sub>3</sub>, where S<sub>1</sub> and S<sub>3</sub> are opposite angles where two lines intersect.', 'vertically opposite angles'], ['∠A<sub>1</sub> + ∠A<sub>2</sub> = 180°, where the two angles lie next to each other on a line.', 'straight angle'], ['∠A + ∠B + ∠C = 180° in triangle ABC.', 'sum of the angles in a triangle'], ['∠B<sub>1</sub> = ∠B<sub>2</sub>, because BD divides ∠B into two equal parts.', 'equal angles (angle bisector)'], ['∠B = ∠C in triangle ABC with AB = AC.', 'isosceles triangle']];
      const r = pick(R);
      return ch(p('Which reason belongs to this step?') + p(r[0]), r[1], R.map(x => x[1]).filter(x => x !== r[1]).slice(0, 3), 'Every step in a calculation with angles needs a reason in brackets.', 'The reason is: (' + r[1] + ').');
    }
  ];
  const T4 = [ORIG.find(f => f.name === 'parallel'), ORIG.find(f => f.name === 'angleName'), XG['7.1'][0],
    function parallelQuad(l) {
      const a = ri(50, 130), nm = pick(['parallelogram', 'trapezium']);
      if (l >= 2) {   // spicy: the difference of two angles is given
        const dlt = 2 * ri(5, 50), big = (180 + dlt) / 2;
        return angQ(p('ABCD is a parallelogram. ' + A_('A') + ' is <b>' + dlt + '° bigger</b> than ' + A_('B') + '. Calculate ' + A_('C') + '.'), big, '∠A + ∠B = 180° (F-angle and straight angle). Opposite angles of a parallelogram are equal.' + HS('(180 − ' + dlt + ') : 2 + ' + dlt), A_('A') + ' + ' + A_('B') + ' = 180°<br>' + A_('B') + ' = (180° − ' + deg(dlt) + ') : 2 = ' + deg(90 - dlt / 2) + '<br>' + A_('A') + ' = ' + deg(90 - dlt / 2) + ' + ' + deg(dlt) + ' = ' + deg(big) + '<br>' + A_('C') + ' = ' + A_('A') + ' = ' + deg(big) + ' (opposite angles of a parallelogram)', true);
      }
      if (nm === 'parallelogram') return angQ(p('ABCD is a parallelogram, so AB ∥ DC and AD ∥ BC. ' + A_('A') + ' = ' + deg(a) + '. Calculate ' + A_('B') + '.'), 180 - a, 'Extend side AB beyond B. The angle outside at B is a corresponding angle (F-angle) of ∠A. Then use a straight angle.' + HS('180 − ' + a), 'Angle outside at B = ' + A_('A') + ' = ' + deg(a) + ' (corresponding angles, AD ∥ BC)<br>' + A_('B') + ' = 180° − ' + deg(a) + ' = ' + deg(180 - a) + ' (straight angle)', true);
      return angQ(p('ABCD is a trapezium with AB ∥ DC. ' + A_('D') + ' = ' + deg(a) + '. Calculate ' + A_('A') + '.'), 180 - a, 'Extend side DA beyond A. The angle outside at A is an alternate angle (Z-angle) of ∠D. Then use a straight angle.' + HS('180 − ' + a), 'Angle outside at A = ' + A_('D') + ' = ' + deg(a) + ' (alternate angles, AB ∥ DC)<br>' + A_('A') + ' = 180° − ' + deg(a) + ' = ' + deg(180 - a) + ' (straight angle)', true);
    }
  ];
  Object.defineProperty(T4[2], 'name', { value: 'parallelTriangle' });
  const paraFig = (b, h, s, labs) => flatFig({ A: [0, 0], B: [b, 0], C: [b + s, h], D: [s, h], E: [s, 0] }, { poly: ['A', 'B', 'C', 'D'], dash: [['D', 'E']], right: [['E', 'B', 'D']], sides: [['A', 'B', labs[0]], ['D', 'E', labs[1], -14]], noLabel: ['E'], W: 260, H: 160 });
  const T5 = [
    function areaParallelogram(l) {
      const b = l === 0 ? ri(3, 15) : ri(4, 20) + (l === 2 ? .5 : 0), h = ri(2, 12), A = rd(b * h, 2);
      return nu(p('Parallelogram ABCD has base AB = ' + half(b) + ' and height ' + h + '. Calculate the area.') + paraFig(b, h, Math.min(h * .6, b * .4), [String(b), String(h)]), A, 'area of a parallelogram = base × height.', 'area = ' + b + ' × ' + h + ' = ' + A, { needStep: true });
    },
    function heightFromArea(l) {
      if (l >= 2) {   // spicy: the same parallelogram as a triangle
        const b = ri(4, 14), h = ri(3, 12), A = b * h, k = pick([2, 3, 4]), T_ = A / 2;
        if (Math.random() < .5) return nu(p('Diagonal BD cuts parallelogram ABCD into two triangles. The area of triangle ABD is ' + rd(T_, 1) + ' cm² and AB = ' + b + ' cm. Calculate the height of the parallelogram on side AB.'), h, 'The two triangles have the same area. First calculate the area of the parallelogram.', '2 × ' + rd(T_, 1) + ' = ' + A + ' cm²<br>' + A + ' = ' + b + ' × height<br>height = ' + A + ' : ' + b + ' = ' + h + ' cm', { needStep: true });
        return nu(p('A parallelogram has the same area as a rectangle of ' + b * k + ' cm by ' + h + ' cm. The base of the parallelogram is ' + b + ' cm. Calculate its height.'), h * k, 'First calculate the area of the rectangle. Then use area = base × height.', b * k + ' × ' + h + ' = ' + b * k * h + ' cm²<br>' + b * k * h + ' = ' + b + ' × height<br>height = ' + b * k * h + ' : ' + b + ' = ' + h * k + ' cm', { needStep: true });
      }
      const b = ri(4, 16), h = l === 0 ? ri(2, 12) : ri(2, 12) + pick([0, .5, .2]), A = rd(b * h, 2);
      return nu(p('A parallelogram has area ' + A + ' cm² and base ' + b + ' cm. Calculate the height.'), rd(h, 2), 'area = base × height, so height = area : base.', 'area = base × height<br>' + A + ' = ' + b + ' × height<br>height = ' + A + ' : ' + b + ' = ' + rd(h, 2) + ' cm', { needStep: true });
    },
    function areaKite(l) {
      if (l >= 2) {   // spicy: reversed: find a diagonal
        let d1, d2; do { d1 = ri(5, 16); d2 = ri(3, 14); } while (d1 === d2); const A = rd(d1 * d2 / 2, 2), kite = Math.random() < .5, nm = kite ? 'kite' : 'rhombus';
        const P_ = kite ? { K: [0, 0], L: [d1 * .35, d2 / 2], M: [d1, 0], N: [d1 * .35, -d2 / 2] } : { K: [0, 0], L: [d1 / 2, d2 / 2], M: [d1, 0], N: [d1 / 2, -d2 / 2] };
        return nu(p('The area of ' + nm + ' KLMN is ' + A + '. Diagonal KM = ' + d1 + '. Calculate the length of diagonal LN.') + flatFig(P_, { poly: ['K', 'L', 'M', 'N'], dash: [['K', 'M'], ['L', 'N']], W: 240, H: 170 }), d2, 'area = ½ × diagonal 1 × diagonal 2. Fill in what you know and work back.', '½ × ' + d1 + ' × LN = ' + A + '<br>' + rd(d1 / 2, 1) + ' × LN = ' + A + '<br>LN = ' + A + ' : ' + rd(d1 / 2, 1) + ' = ' + d2, { needStep: true, subs: [] });
      }
      const d1 = ri(3, 16), d2 = ri(2, 14) * (l === 0 ? 2 : 1), kite = Math.random() < .5, A = rd(d1 * d2 / 2, 2), nm = kite ? 'kite' : 'rhombus';
      const P_ = kite ? { K: [0, 0], L: [d1 * .35, d2 / 2], M: [d1, 0], N: [d1 * .35, -d2 / 2] } : { K: [0, 0], L: [d1 / 2, d2 / 2], M: [d1, 0], N: [d1 / 2, -d2 / 2] };
      const fig = flatFig(P_, { poly: ['K', 'L', 'M', 'N'], dash: [['K', 'M'], ['L', 'N']], W: 240, H: 170 });
      return nu(p('In ' + nm + ' KLMN the diagonals are KM = ' + d1 + ' and LN = ' + d2 + '. Calculate the area.') + fig, A, 'area of a rhombus or kite = ½ × diagonal 1 × diagonal 2.', 'area = ½ × ' + d1 + ' × ' + d2 + ' = ' + A, { needStep: true });
    },
    function areaTrapezium(l) {
      if (l >= 2) {   // spicy: reversed: find the height or a side
        const a = ri(6, 14), c = ri(3, a - 2), h0 = ri(3, 10), h = h0 === c ? h0 + 1 : h0, A = rd((a + c) * h / 2, 3), off = (a - c) * .3, askH = Math.random() < .5;
        const fig = flatFig({ A: [0, 0], B: [a, 0], C: [off + c, h], D: [off, h], E: [off, 0] }, { poly: ['A', 'B', 'C', 'D'], dash: [['D', 'E']], right: [['E', 'B', 'D']], sides: [['A', 'B', String(a)], ['D', 'C', askH ? String(c) : '?'], ['D', 'E', askH ? '?' : String(h), -14]], noLabel: ['E'], W: 260, H: 160 });
        if (askH) return nu(p('ABCD is a trapezium with AB ∥ DC. AB = ' + a + ', DC = ' + c + ' and the area is ' + A + '. Calculate the height.') + fig, h, 'area = ½ × (sum of the parallel sides) × height. Fill in what you know and work back.', '½ × (' + a + ' + ' + c + ') = ' + (a + c) / 2 + '<br>' + (a + c) / 2 + ' × height = ' + A + '<br>height = ' + A + ' : ' + (a + c) / 2 + ' = ' + h, { needStep: true, subs: [] });
        return nu(p('ABCD is a trapezium with AB ∥ DC. AB = ' + a + ', the height is ' + h + ' and the area is ' + A + '. Calculate the length of DC.') + fig, c, 'area = ½ × (sum of the parallel sides) × height. First calculate the sum of the parallel sides.', '½ × (' + a + ' + DC) × ' + h + ' = ' + A + '<br>sum of the parallel sides: 2 × ' + A + ' : ' + h + ' = ' + (a + c) + '<br>DC = ' + (a + c) + ' − ' + a + ' = ' + c, { needStep: true, subs: [] });
      }
      const a = ri(4, 14), c = ri(2, a - 1), h = ri(2, 10) + (l === 2 ? .5 : 0), A = rd((a + c) * h / 2, 3), off = (a - c) * .3;
      const fig = flatFig({ A: [0, 0], B: [a, 0], C: [off + c, h], D: [off, h], E: [off, 0] }, { poly: ['A', 'B', 'C', 'D'], dash: [['D', 'E']], right: [['E', 'B', 'D']], sides: [['A', 'B', String(a)], ['D', 'C', String(c)], ['D', 'E', String(h), -14]], noLabel: ['E'], W: 260, H: 160 });
      return nu(p('ABCD is a trapezium with AB ∥ DC. AB = ' + a + ', DC = ' + c + ' and the height is ' + h + '. Calculate the area.') + fig, A, 'area of a trapezium = ½ × (sum of the parallel sides) × height.', 'area = ½ × (' + a + ' + ' + c + ') × ' + h + ' = ½ × ' + (a + c) + ' × ' + h + ' = ' + A, { needStep: true });
    },
    function otherHeight(l) {
      let a, b, h1, A, h2; do { a = ri(5, 14); b = ri(4, a); h1 = ri(2, b - 1); A = a * h1; h2 = rd(A / b, 2); } while (h2 >= a || !Number.isInteger(h2 * 10));
      if (l >= 2 && b === a) return otherHeight(l);
      if (l >= 2) return nu(p('Parallelogram PQRS has PQ = ' + a + '. The height on side PQ is ' + h1 + ' and the height on side QR is ' + h2 + '. Calculate the length of <b>QR</b>.'), b, 'Both bases with their heights give the same area.', 'area = ' + a + ' × ' + h1 + ' = ' + A + '<br>QR × ' + h2 + ' = ' + A + '<br>QR = ' + A + ' : ' + h2 + ' = ' + b, { needStep: true });   // spicy: find a side from the two heights
      return nu(p('Parallelogram PQRS has PQ = ' + a + ', QR = ' + b + ' and the height on side PQ is ' + h1 + '. Calculate the height on side QR.'), h2, 'First calculate the area with base PQ. The area is the same with base QR.', 'area = ' + a + ' × ' + h1 + ' = ' + A + '<br>' + b + ' × height = ' + A + '<br>height = ' + A + ' : ' + b + ' = ' + h2, { needStep: true });
    }
  ];
  const XT5 = [
    function wallArea(l) {
      const w = ri(5, 9), h1 = ri(1, 3) + .5, top = ri(3, w - 1), h2 = ri(1, 3), h3 = ri(1, 2);
      const r = w * h1, t = (w + top) * h2 / 2, tr = top * h3 / 2, A = rd(r + t + tr, 3);
      return nu(p('A wall is made of a rectangle of ' + w + ' m by ' + h1 + ' m. On top is a trapezium with parallel sides ' + w + ' m and ' + top + ' m and height ' + h2 + ' m. On top of that is a triangle with base ' + top + ' m and height ' + h3 + ' m. Calculate the area of the wall in m².'), A, 'Calculate the three areas separately and add them.', 'rectangle: ' + w + ' × ' + h1 + ' = ' + rd(r, 3) + '<br>trapezium: ½ × (' + w + ' + ' + top + ') × ' + h2 + ' = ' + rd(t, 3) + '<br>triangle: ½ × ' + top + ' × ' + h3 + ' = ' + rd(tr, 3) + '<br>total = ' + rd(r, 3) + ' + ' + rd(t, 3) + ' + ' + rd(tr, 3) + ' = ' + A + ' m²', { needStep: true });
    }
  ];
  const XT1 = [
    function isoExterior(l) {
      const base = ri(35, 80), ext = 180 - base, top = 180 - 2 * base, atTop = Math.random() < .4;
      if (atTop) { const t2 = 2 * ri(20, 70), b2 = (180 - t2) / 2; return angQ(p('Triangle ABC is isosceles with AB = AC. Side BA is extended beyond A. The angle outside the triangle at A is ' + deg(180 - t2) + '. Calculate ' + A_('B') + '.'), b2, 'First ∠A (straight angle). Then the two base angles are equal.' + HS('(180 − ' + t2 + ') : 2'), A_('A') + ' = 180° − ' + deg(180 - t2) + ' = ' + deg(t2) + ' (straight angle)<br>' + A_('B') + ' = ' + A_('C') + ' = (180° − ' + deg(t2) + ') : 2 = ' + deg(b2), true); }
      return angQ(p('Triangle ABC is isosceles with AB = AC. Side CB is extended beyond B. The angle outside the triangle at B is ' + deg(ext) + '. Calculate ' + A_('A') + '.'), top, 'First ∠B (straight angle). In this isosceles triangle ∠B = ∠C.' + HS('180 − 2 · ' + base), A_('B') + ' = 180° − ' + deg(ext) + ' = ' + deg(base) + ' (straight angle)<br>' + A_('C') + ' = ' + A_('B') + ' = ' + deg(base) + ' (isosceles)<br>' + A_('A') + ' = 180° − ' + base + '° − ' + base + '° = ' + deg(top), true);
    },
    function anglesWithX(l) {
      const [k, d] = pick([[2, 20], [2, -20], [3, 10], [3, 15], [3, 20], [3, 25], [3, -10], [3, -20]]), a = (180 - d) / (k + 2);
      return angQ(p('In triangle ABC, ' + A_('B') + ' is ' + k + ' times as big as ' + A_('A') + ', and ' + A_('C') + ' is ' + Math.abs(d) + '° ' + (d > 0 ? 'bigger' : 'smaller') + ' than ' + A_('A') + '. Calculate ' + A_('B') + '.'), k * a, 'Call ∠A = ' + X_1('x') + '. Then ∠B = ' + k + X_1('x') + ' and ∠C = ' + X_1('x') + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + '. Together 180°.', X_1('x') + ' + ' + k + X_1('x') + ' + ' + X_1('x') + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + ' = 180<br>' + (k + 2) + X_1('x') + ' = ' + (180 - d) + '<br>' + X_1('x') + ' = ' + a + '<br>' + A_('B') + ' = ' + k + ' · ' + a + ' = ' + deg(k * a), true);
    }
  ];
  const X_1 = v => '<i>' + v + '</i>';
  const PN = { 5: 'pentagon', 6: 'hexagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon (12 angles)' };
  const XT2 = [
    function regularAngle(l) {
      const n = pick([5, 6, 8, 9, 10, 12]), a = (n - 2) * 180 / n;
      return angQ(p('A <b>regular</b> ' + PN[n] + ' has ' + n + ' equal angles. How big is one angle?'), a, 'First the sum of all angles: divide the polygon into triangles from one vertex. Then share the sum equally.' + HS('(' + n + ' − 2) · 180 : ' + n), 'sum = ' + (n - 2) + ' · 180° = ' + (n - 2) * 180 + '°<br>one angle = ' + (n - 2) * 180 + ' : ' + n + ' = ' + deg(a), true);
    },
    function sidesFromSum(l) {
      const n = ri(7, 16), S = (n - 2) * 180;
      return nu(p('The angles of a polygon add up to ' + S + '°. How many angles (vertices) does the polygon have?'), n, 'A polygon with ' + X_1('n') + ' angles can be divided into ' + X_1('n') + ' − 2 triangles of 180°.', S + ' : 180 = ' + (n - 2) + ' triangles<br>' + (n - 2) + ' + 2 = ' + n + ' angles');
    }
  ];
  const XT3 = [
    function twoBisectors(l) {
      let a, c; do { a = 2 * ri(15, 50); c = 2 * ri(15, 50); } while (a + c >= 160);
      const s_ = 180 - a / 2 - c / 2;
      return angQ(p('In triangle ABC, ' + A_('A') + ' = ' + deg(a) + ' and ' + A_('C') + ' = ' + deg(c) + '. The angle bisectors of ' + A_('A') + ' and ' + A_('C') + ' meet in point S. Calculate ' + A_('ASC') + '.'), s_, 'The bisectors halve ∠A and ∠C. Then use the angle sum in triangle ASC.' + HS('180 − ' + a / 2 + ' − ' + c / 2), A_('SAC') + ' = ' + a + ' : 2 = ' + deg(a / 2) + ' (angle bisector)<br>' + A_('SCA') + ' = ' + c + ' : 2 = ' + deg(c / 2) + ' (angle bisector)<br>' + A_('ASC') + ' = 180° − ' + a / 2 + '° − ' + c / 2 + '° = ' + deg(s_) + ' (angle sum)', true);
    },
    function threeOnLine(l) {
      const k = pick([2, 3]), d = pick([10, 20, 30, -10]), x = (180 - d) / (k + 2); if (!Number.isInteger(x) || x + d <= 0) return XT3[1](l);
      return angQ(p('Three angles lie next to each other on a straight line: ' + X_1('x') + ', ' + k + X_1('x') + ' and ' + X_1('x') + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + '°. How big is the <b>largest</b> of the three angles?'), Math.max(k * x, x + d), 'Angles on a straight line add up to 180°.', X_1('x') + ' + ' + k + X_1('x') + ' + ' + X_1('x') + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + ' = 180 (straight angle)<br>' + (k + 2) + X_1('x') + ' = ' + (180 - d) + ' → ' + X_1('x') + ' = ' + x + '<br>angles: ' + x + '°, ' + k * x + '°, ' + (x + d) + '° → largest ' + deg(Math.max(k * x, x + d)), true);
    }
  ];
  const zigFig = (a, b) => {
    const R = Math.PI / 180, yk = 40, yl = 170, H = yl - yk, dx = H / (Math.tan(a * R) + Math.tan(b * R)), xa = 70, Px = xa + dx, Py = yk + dx * Math.tan(a * R);
    const ln = (x1, y1, x2, y2, c, w) => '<line x1="' + rd(x1, 1) + '" y1="' + rd(y1, 1) + '" x2="' + rd(x2, 1) + '" y2="' + rd(y2, 1) + '" stroke="' + c + '" stroke-width="' + w + '"/>';
    let g = ln(20, yk, 320, yk, '#1b5fa8', 2.2) + ln(20, yl, 320, yl, '#1b5fa8', 2.2) + ln(xa, yk, Px, Py, '#d1471f', 2.2) + ln(xa, yl, Px, Py, '#d1471f', 2.2);
    g += lab('k', 26, yk - 8, 13, 'start', true, '#1b5fa8') + lab('l', 26, yl - 8, 13, 'start', true, '#1b5fa8') + lab('A', xa - 4, yk - 8, 14, 'middle', true, '#1b5fa8') + lab('B', xa - 4, yl + 18, 14, 'middle', true, '#1b5fa8') + lab('P', Px + 14, Py + 5, 14, 'middle', true, '#1b5fa8');
    const ra = Math.max(34, 26 / Math.sin(a * R / 2) / 2), rb = Math.max(34, 26 / Math.sin(b * R / 2) / 2);
    g += lab(a + '°', xa + ra * Math.cos(a * R / 2), yk + ra * Math.sin(a * R / 2) + 4, 12, 'middle', true, '#223') + lab(b + '°', xa + rb * Math.cos(b * R / 2), yl - rb * Math.sin(b * R / 2) + 4, 12, 'middle', true, '#223');
    return svg(340, 200, g);
  };
  const XT4 = [
    function zigzag(l) {
      const a = ri(25, 65), b = ri(25, 65);
      return angQ(p('Lines ' + X_1('k') + ' and ' + X_1('l') + ' are parallel. ' + A_('A') + ' between line ' + X_1('k') + ' and AP is ' + deg(a) + '. ' + A_('B') + ' between line ' + X_1('l') + ' and BP is ' + deg(b) + '. Calculate ' + A_('APB') + '.') + zigFig(a, b), a + b, 'Draw an extra line through P, parallel to ' + X_1('k') + ' and ' + X_1('l') + '. Then use Z-angles twice.' + HS(a + ' + ' + b), 'Draw line ' + X_1('m') + ' through P parallel to ' + X_1('k') + '.<br>upper part of ' + A_('P') + ' = ' + deg(a) + ' (Z-angles, ' + X_1('m') + ' ∥ ' + X_1('k') + ')<br>lower part of ' + A_('P') + ' = ' + deg(b) + ' (Z-angles, ' + X_1('m') + ' ∥ ' + X_1('l') + ')<br>' + A_('APB') + ' = ' + a + '° + ' + b + '° = ' + deg(a + b), true);
    },
    function diagonalPar(l) {
      let a, c; do { a = ri(25, 70); c = ri(25, 80); } while (a + c > 150);
      const d = 180 - a - c;
      return angQ(p('ABCD is a parallelogram with diagonal AC. ' + A_('BAC') + ' = ' + deg(a) + ' and ' + A_('ACB') + ' = ' + deg(c) + '. Calculate ' + A_('D') + '.'), d, 'First ∠B with the angle sum in triangle ABC. Opposite angles of a parallelogram are equal.' + HS('180 − ' + a + ' − ' + c), A_('B') + ' = 180° − ' + a + '° − ' + c + '° = ' + deg(d) + ' (angle sum in ΔABC)<br>' + A_('D') + ' = ' + A_('B') + ' = ' + deg(d) + ' (opposite angles of a parallelogram)', true);
    }
  ];
  XT5.push(
    function trapHeight(l) {
      const a = ri(6, 16), c = ri(2, a - 1), h = ri(2, 12) + pick([0, 0, .5]), A = rd((a + c) * h / 2, 2);
      return nu(p('A trapezium has parallel sides of ' + a + ' cm and ' + c + ' cm. Its area is ' + A + ' cm². How high is the trapezium (in cm)?'), h, 'area = ½ × (sum of the parallel sides) × height. Work backwards.', '½ × (' + a + ' + ' + c + ') = ' + rd((a + c) / 2, 2) + '<br>height = ' + A + ' : ' + rd((a + c) / 2, 2) + ' = ' + h, { needStep: true, tol: .001 });
    },
    function frameArea(l) {
      const w = ri(4, 12) * 5, h = ri(3, 10) * 5, f = ri(2, 6), A = (w + 2 * f) * (h + 2 * f) - w * h;
      return nu(p('A photo of ' + w + ' cm by ' + h + ' cm has a frame around it. The frame is ' + f + ' cm wide on every side. Calculate the area of the <b>frame</b> (in cm²).'), A, 'The outside of the frame is a bigger rectangle. Area of the frame = big rectangle − photo.', 'outside: (' + w + ' + 2 × ' + f + ') by (' + h + ' + 2 × ' + f + ') = ' + (w + 2 * f) + ' by ' + (h + 2 * f) + '<br>' + (w + 2 * f) * (h + 2 * f) + ' − ' + w * h + ' = ' + A + ' cm²', { needStep: true });
    });
  { const i = T2.findIndex(f => f.name === 'polygonSum'); if (i >= 0) XT2.unshift(T2.splice(i, 1)[0]); }   // polygons are only an exploring exercise in the book (7.2 ex. 34)
  G['7.1'] = T1; G['7.2'] = T2; G['7.3'] = T3; G['7.4'] = T4; G['7.5'] = T5;
  XG['7.1'] = XT1; XG['7.2'] = XT2; XG['7.3'] = XT3; XG['7.4'] = XT4; XG['7.5'] = XT5;
  SECTIONS.splice(0, SECTIONS.length,
    { id: '7.1', title: '7.1 Triangles', sub: 'Calculating the angles in a triangle; equilateral, isosceles and scalene' },
    { id: '7.2', title: '7.2 Quadrilaterals', sub: 'Calculating the angles in a quadrilateral, types of quadrilaterals' },
    { id: '7.3', title: '7.3 Calculating angles', sub: 'Angle bisector, vertically opposite angles, calculating angles' },
    { id: '7.4', title: '7.4 Corresponding and alternate angles', sub: 'Corresponding angles, alternate angles' },
    { id: '7.5', title: '7.5 Calculating areas', sub: 'Parallelogram, rhombus and kite, trapezium' });
  GOALS.splice(0, GOALS.length,
    ['7.1', 'I can calculate the size of an angle in a triangle and tell equilateral, isosceles and scalene triangles apart', ['triSum', 'isoTri', 'isIsosceles', 'triFacts'], 'The sum of the angles in a triangle is 180°.'],
    ['7.2', 'I can calculate the size of an angle in a quadrilateral', ['quadAngles', 'quadSum'], 'The sum of the angles in a quadrilateral is 360°.'],
    ['7.2', 'I know the properties of a trapezium, parallelogram, rhombus and kite', ['quadProperty'], 'Square, rectangle, rhombus, parallelogram, kite, trapezium.'],
    ['7.3', 'I can use angle bisectors and vertically opposite angles to calculate angles, and give the reason', ['straightVert', 'bisector', 'crossing', 'reasonName'], 'Write the reason after every step.'],
    ['7.4', 'I can calculate the size of an angle using corresponding and alternate angles', ['parallel', 'angleName', 'parallelTriangle', 'parallelQuad'], 'With parallel lines, corresponding angles (F) and alternate angles (Z) are equal.'],
    ['7.5', 'I can calculate the area of a parallelogram, a rhombus, a kite and a trapezium', ['areaParallelogram', 'heightFromArea', 'areaKite', 'areaTrapezium', 'otherHeight'], 'area of a trapezium = ½ × (sum of the parallel sides) × height']);
}
  /* ---------- lessons (generated from the 2026-27 study guides) ---------- */
  const __has = (L, g) => (L[g[0]] || []).some(f => f.name === g[1]);
  const __LESSONS = ({
    "1HVT": [
      {"id": "D1", "title": "Lesson · 7.1 A Triangles", "sub": "Thu 27 May · ex 1, 4, 5, 6, 8", "date": "2027-05-27", "gens": [["7.1", "triSum"], ["7.1", "isoTri"]], "xg": [["7.1", "isoExterior"], ["7.1", "anglesWithX"]]},
      {"id": "D2", "title": "Lesson · 7.1 B Triangles", "sub": "Fri 28 May · ex 9, 10, 11, 12, 14", "date": "2027-05-28", "gens": [["7.1", "triFacts"], ["7.1", "isIsosceles"], ["7.1", "isoTri"]], "xg": [["7.1", "isoExterior"], ["7.1", "anglesWithX"]]},
      {"id": "D3", "title": "Lesson · 7.1 Triangles + 7.2 Quadrilaterals", "sub": "Tue 1 Jun · ex 15, 16, 21, 22, 23", "date": "2027-06-01", "gens": [["7.1", "isoTri"], ["7.1", "isIsosceles"], ["7.1", "triFacts"], ["7.2", "quadAngles"], ["7.2", "quadSum"], ["7.2", "quadProperty"]], "xg": [["7.1", "isoExterior"], ["7.1", "anglesWithX"], ["7.2", "regularAngle"], ["7.2", "sidesFromSum"]]},
      {"id": "D4", "title": "Lesson · 7.2 A Quadrilaterals", "sub": "Wed 2 Jun · ex 24, 26, 27, 28, 29", "date": "2027-06-02", "gens": [["7.2", "quadAngles"], ["7.2", "quadSum"], ["7.2", "quadProperty"]], "xg": [["7.2", "regularAngle"], ["7.2", "sidesFromSum"]]},
      {"id": "D5", "title": "Lesson · 7.2 B Quadrilaterals", "sub": "Thu 3 Jun · ex 30, 31, 32, 33", "date": "2027-06-03", "gens": [["7.2", "quadAngles"], ["7.2", "quadProperty"], ["7.2", "quadSum"]], "xg": [["7.2", "regularAngle"], ["7.2", "sidesFromSum"]]},
      {"id": "D6", "title": "Lesson · 7.3 A Calculating angles", "sub": "Fri 4 Jun · ex 37, 38, 39, 40, 41", "date": "2027-06-04", "gens": [["7.3", "bisector"], ["7.3", "crossing"], ["7.3", "straightVert"]], "xg": [["7.3", "twoBisectors"], ["7.3", "threeOnLine"]]},
      {"id": "D7", "title": "Lesson · 7.3 B Calculating angles", "sub": "Tue 8 Jun · ex 42, 43, 44, 45, 46", "date": "2027-06-08", "gens": [["7.3", "crossing"], ["7.3", "straightVert"], ["7.3", "reasonName"]], "xg": [["7.3", "twoBisectors"], ["7.3", "threeOnLine"]]},
      {"id": "D8", "title": "Lesson · 7.3 C Calculating angles", "sub": "Wed 9 Jun · ex 47, 48, 49, 50, 51", "date": "2027-06-09", "gens": [["7.3", "bisector"], ["7.3", "crossing"], ["7.3", "reasonName"]], "xg": [["7.3", "twoBisectors"], ["7.3", "threeOnLine"]]},
      {"id": "D9", "title": "Lesson · 7.4 A Corresponding and alternate angles", "sub": "Thu 10 Jun · ex 55, 56, 57, 58, 59", "date": "2027-06-10", "gens": [["7.4", "parallel"], ["7.4", "angleName"], ["7.4", "parallelTriangle"]], "xg": [["7.4", "zigzag"], ["7.4", "diagonalPar"]]},
      {"id": "D10", "title": "Lesson · 7.4 B Corresponding and alternate angles", "sub": "Fri 11 Jun · ex 60, 61, 62, 63, 64", "date": "2027-06-11", "gens": [["7.4", "angleName"], ["7.4", "parallel"], ["7.4", "parallelQuad"]], "xg": [["7.4", "zigzag"], ["7.4", "diagonalPar"]]},
      {"id": "D11", "title": "Lesson · 7.5 A Calculating areas", "sub": "Tue 15 Jun · ex 70, 71, 72, 73, 74", "date": "2027-06-15", "gens": [["7.5", "areaParallelogram"], ["7.5", "heightFromArea"], ["7.5", "areaKite"], ["7.5", "areaTrapezium"], ["7.5", "otherHeight"]], "xg": [["7.5", "wallArea"], ["7.5", "trapHeight"], ["7.5", "frameArea"]]},
      {"id": "D12", "title": "Lesson · 7.5 B Calculating areas", "sub": "Wed 16 Jun · ex 75, 76, 77, 78", "date": "2027-06-16", "gens": [["7.5", "areaKite"], ["7.5", "areaTrapezium"], ["7.5", "otherHeight"]], "xg": [["7.5", "wallArea"], ["7.5", "trapHeight"], ["7.5", "frameArea"]]},
      {"id": "D13", "title": "Test prep · chapter 7", "sub": "Thu 17 Jun", "date": "2027-06-17", "gens": [["7.1", "triSum"], ["7.1", "isoTri"], ["7.1", "isIsosceles"], ["7.1", "triFacts"], ["7.2", "quadAngles"], ["7.2", "quadSum"], ["7.2", "quadProperty"], ["7.2", "polygonSum"], ["7.3", "straightVert"], ["7.3", "bisector"], ["7.3", "crossing"], ["7.3", "reasonName"], ["7.4", "parallel"], ["7.4", "angleName"], ["7.4", "parallelTriangle"], ["7.4", "parallelQuad"], ["7.5", "areaParallelogram"], ["7.5", "heightFromArea"], ["7.5", "areaKite"], ["7.5", "areaTrapezium"], ["7.5", "otherHeight"]], "xg": [["7.1", "isoExterior"], ["7.1", "anglesWithX"], ["7.2", "regularAngle"], ["7.2", "sidesFromSum"], ["7.3", "twoBisectors"], ["7.3", "threeOnLine"], ["7.4", "zigzag"], ["7.4", "diagonalPar"], ["7.5", "wallArea"], ["7.5", "trapHeight"], ["7.5", "frameArea"]], "rev": true}
    ],
    "2HT": [
      {"id": "D1", "title": "Lesson · 7.1 A Calculating angles", "sub": "Wed 2 Jun · ex 6, 7, 9, 10, 12", "date": "2027-06-02", "gens": [["7.1", "triSum"], ["7.1", "isoTri"], ["7.1", "quadAngles"], ["7.1", "parallel"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"]]},
      {"id": "D2", "title": "Lesson · 7.1 B Calculating angles", "sub": "Thu 3 Jun · ex 13, 14, 15, 16", "date": "2027-06-03", "gens": [["7.1", "parallel"], ["7.1", "angleName"], ["7.1", "quadAngles"], ["7.1", "straightVert"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"]]},
      {"id": "D3", "title": "Lesson · 7.2 A Similarity", "sub": "Fri 4 Jun · ex 22, 23, 24, 25, 26", "date": "2027-06-04", "gens": [["7.2", "whichTrue"], ["7.2", "scaleFactor"], ["7.2", "missingSide"], ["7.4", "corrSide"]], "xg": [["7.2", "twoWays"], ["7.2", "copyTwice"]]},
      {"id": "D4", "title": "Lesson · 7.2 B Similarity", "sub": "Wed 9 Jun · ex 27, 28, 29, 30, 31", "date": "2027-06-09", "gens": [["7.2", "missingSide"], ["7.2", "polySide"]], "xg": [["7.2", "twoWays"], ["7.2", "copyTwice"]]},
      {"id": "D5", "title": "Lesson · 7.3 A Area and volume of enlargements", "sub": "Thu 10 Jun · ex 37, 38, 39, 40, 41", "date": "2027-06-10", "gens": [["7.3", "areaTimes"], ["7.3", "newArea"]], "xg": [["7.3", "mapArea"], ["7.3", "heavier"]]},
      {"id": "D6", "title": "Lesson · 7.3 B Area and volume of enlargements", "sub": "Fri 11 Jun · ex 42, 43, 44, 45, 47", "date": "2027-06-11", "gens": [["7.3", "cubeEnlarge"], ["7.3", "newArea"]], "xg": [["7.3", "mapArea"], ["7.3", "heavier"]]},
      {"id": "D7", "title": "Lesson · 7.4 Proving similarity", "sub": "Wed 16 Jun · ex 53, 54, 55, 56, 57", "date": "2027-06-16", "gens": [["7.4", "ratioCheck"], ["7.4", "rectSimilar"]], "xg": [["7.4", "perimeterSide"], ["7.4", "sideFromArea"]]},
      {"id": "D8", "title": "Test prep · chapter 7", "sub": "Thu 17 Jun · ex 58, 59, 60, 61, 62", "date": "2027-06-17", "gens": [["7.1", "triSum"], ["7.1", "isoTri"], ["7.1", "quadAngles"], ["7.1", "straightVert"], ["7.1", "parallel"], ["7.1", "angleName"], ["7.2", "whichTrue"], ["7.2", "scaleFactor"], ["7.2", "missingSide"], ["7.2", "polySide"], ["7.3", "areaTimes"], ["7.3", "newArea"], ["7.3", "cubeEnlarge"], ["7.4", "corrSide"], ["7.4", "ratioCheck"], ["7.4", "rectSimilar"], ["7.4", "missingAngle"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"], ["7.2", "twoWays"], ["7.2", "copyTwice"], ["7.3", "mapArea"], ["7.3", "heavier"], ["7.4", "perimeterSide"], ["7.4", "sideFromArea"]], "rev": true}
    ],
    "2VT": [
      {"id": "D1", "title": "Lesson · 7.1 Calculating angles", "sub": "Fri 4 Jun · ex 6, 7, 8, 9, 10, 13", "date": "2027-06-04", "gens": [["7.1", "triSum"], ["7.1", "isoTri"], ["7.1", "quadAngles"], ["7.1", "parallel"], ["7.1", "angleName"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"]]},
      {"id": "D2", "title": "Lesson · 7.1 Calculating angles + 7.2 Similarity", "sub": "Tue 8 Jun · ex 16, 22, 23, 25, 27, 28", "date": "2027-06-08", "gens": [["7.1", "parallel"], ["7.2", "whichTrue"], ["7.2", "scaleFactor"], ["7.2", "missingSide"], ["7.4", "corrSide"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"], ["7.2", "twoWays"], ["7.2", "copyTwice"]]},
      {"id": "D3", "title": "Lesson · 7.3 Area and volume of enlargements", "sub": "Wed 9 Jun · ex 37, 38, 39, 40, 41, 43", "date": "2027-06-09", "gens": [["7.3", "areaTimes"], ["7.3", "newArea"], ["7.3", "cubeEnlarge"]], "xg": [["7.3", "mapArea"], ["7.3", "heavier"]]},
      {"id": "D4", "title": "Lesson · 7.4 Proving similarity", "sub": "Fri 11 Jun · ex 53, 55, 56, 57, 58, 59", "date": "2027-06-11", "gens": [["7.4", "rectSimilar"], ["7.4", "ratioCheck"], ["7.4", "corrSide"], ["7.4", "missingAngle"]], "xg": [["7.4", "perimeterSide"], ["7.4", "sideFromArea"]]},
      {"id": "D5", "title": "Lesson · 7.5 Similarity postulates", "sub": "Tue 15 Jun · ex 69, 70, 71, 72, 73, 74", "date": "2027-06-15", "gens": [["7.5", "whySimilar"], ["7.5", "nested"], ["7.5", "hourglass"], ["7.5", "nestedPart"]], "xg": [["7.5", "similarPyth"], ["7.5", "towerShadow"]]},
      {"id": "D6", "title": "Test prep · chapter 7", "sub": "Wed 16 Jun", "date": "2027-06-16", "gens": [["7.1", "triSum"], ["7.1", "isoTri"], ["7.1", "quadAngles"], ["7.1", "straightVert"], ["7.1", "parallel"], ["7.1", "angleName"], ["7.2", "whichTrue"], ["7.2", "scaleFactor"], ["7.2", "missingSide"], ["7.2", "polySide"], ["7.3", "areaTimes"], ["7.3", "newArea"], ["7.3", "cubeEnlarge"], ["7.4", "corrSide"], ["7.4", "ratioCheck"], ["7.4", "rectSimilar"], ["7.4", "missingAngle"], ["7.5", "whySimilar"], ["7.5", "nested"], ["7.5", "hourglass"], ["7.5", "nestedPart"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"], ["7.2", "twoWays"], ["7.2", "copyTwice"], ["7.3", "mapArea"], ["7.3", "heavier"], ["7.4", "perimeterSide"], ["7.4", "sideFromArea"], ["7.5", "similarPyth"], ["7.5", "towerShadow"]], "rev": true}
    ],
    "3VT": [
      {"id": "D1", "title": "Lesson · 7.1 A Proofs", "sub": "Tue 25 May · ex 1, 2, 7, 8, 9, 10", "date": "2027-05-25", "gens": [["7.1", "triSum"], ["7.1", "isoTri"], ["7.1", "quadAngles"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"]]},
      {"id": "D2", "title": "Lesson · 7.1 B Proofs", "sub": "Thu 27 May · ex 11, 12, 13, 14, 15, 16", "date": "2027-05-27", "gens": [["7.1", "quadAngles"], ["7.1", "straightVert"], ["7.1", "parallel"], ["7.1", "angleName"], ["7.1", "exteriorAngle"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"]]},
      {"id": "D3", "title": "Lesson · 7.2 Similar and congruent triangles", "sub": "Fri 28 May · ex 20, 21, 22, 23, 24", "date": "2027-05-28", "gens": [["7.2", "whichPostulate"], ["7.2", "congruentFactor"], ["7.2", "nested"]], "xg": [["7.2", "similarPyth"], ["7.2", "towerShadow"]]},
      {"id": "D4", "title": "Lesson · 7.2 Similar and congruent triangles + 7.3 Angle bisectors and perpendicular bisectors", "sub": "Tue 1 Jun · ex 25, 26, 27, 28, 35", "date": "2027-06-01", "gens": [["7.2", "congruentFactor"], ["7.2", "nested"], ["7.2", "hourglass"], ["7.3", "whichLocus"], ["7.3", "midpoint"]], "xg": [["7.2", "similarPyth"], ["7.2", "towerShadow"], ["7.3", "bisectorAngleD"], ["7.3", "equalDistanceAxis"]]},
      {"id": "D5", "title": "Lesson · 7.3 Angle bisectors and perpendicular bisectors", "sub": "Thu 3 Jun · ex 36, 37, 38, 39, 40", "date": "2027-06-03", "gens": [["7.3", "whichLocus"], ["7.3", "midpoint"]], "xg": [["7.3", "bisectorAngleD"], ["7.3", "equalDistanceAxis"]]},
      {"id": "D6", "title": "Lesson · 7.3 Angle bisectors and perpendicular bisectors + 7.4 Altitudes and medians", "sub": "Fri 4 Jun · ex 41, 42, 43, 44, 50", "date": "2027-06-04", "gens": [["7.3", "whichLocus"], ["7.3", "midpoint"], ["7.4", "altitudeFromArea"], ["7.4", "vertexFromCentroid"]], "xg": [["7.3", "bisectorAngleD"], ["7.3", "equalDistanceAxis"], ["7.4", "medianLength"], ["7.4", "altitudeOnHyp"]]},
      {"id": "D7", "title": "Lesson · 7.4 Altitudes and medians", "sub": "Tue 8 Jun · ex 51, 52, 53, 54, 55", "date": "2027-06-08", "gens": [["7.4", "altitudeFromArea"], ["7.4", "vertexFromCentroid"]], "xg": [["7.4", "medianLength"], ["7.4", "altitudeOnHyp"]]},
      {"id": "D8", "title": "Lesson · 7.4 Altitudes and medians + 7.5 Inscribed and circumscribed circles", "sub": "Thu 10 Jun · ex 56, 57, 58, 62, 63", "date": "2027-06-10", "gens": [["7.4", "altitudeFromArea"], ["7.4", "vertexFromCentroid"], ["7.5", "whichCentre"], ["7.5", "rightCircumcentre"], ["7.5", "circumRadius"]], "xg": [["7.4", "medianLength"], ["7.4", "altitudeOnHyp"], ["7.5", "equilateralCentre"], ["7.5", "circumCentre"]]},
      {"id": "D9", "title": "Lesson · 7.5 A Inscribed and circumscribed circles", "sub": "Fri 11 Jun · ex 64, 65, 66, 67, 68", "date": "2027-06-11", "gens": [["7.5", "whichCentre"], ["7.5", "rightCircumcentre"], ["7.5", "circumRadius"]], "xg": [["7.5", "equilateralCentre"], ["7.5", "circumCentre"]]},
      {"id": "D10", "title": "Lesson · 7.5 B Inscribed and circumscribed circles", "sub": "Tue 15 Jun · ex 69, 70, 71", "date": "2027-06-15", "gens": [["7.5", "whichCentre"], ["7.5", "rightCircumcentre"], ["7.5", "circumRadius"]], "xg": [["7.5", "equilateralCentre"], ["7.5", "circumCentre"]]},
      {"id": "D11", "title": "Test prep · chapter 7", "sub": "Thu 17 Jun", "date": "2027-06-17", "gens": [["7.1", "triSum"], ["7.1", "isoTri"], ["7.1", "quadAngles"], ["7.1", "straightVert"], ["7.1", "parallel"], ["7.1", "angleName"], ["7.1", "exteriorAngle"], ["7.1", "defOrTheorem"], ["7.2", "whichPostulate"], ["7.2", "congruentFactor"], ["7.2", "nested"], ["7.2", "hourglass"], ["7.2", "whySimilar"], ["7.2", "nestedPart"], ["7.3", "whichLocus"], ["7.3", "midpoint"], ["7.4", "altitudeFromArea"], ["7.4", "vertexFromCentroid"], ["7.4", "whichLine"], ["7.5", "whichCentre"], ["7.5", "rightCircumcentre"], ["7.5", "circumRadius"]], "xg": [["7.1", "parallelTriangle"], ["7.1", "isoParallel"], ["7.2", "similarPyth"], ["7.2", "towerShadow"], ["7.3", "bisectorAngleD"], ["7.3", "equalDistanceAxis"], ["7.4", "medianLength"], ["7.4", "altitudeOnHyp"], ["7.5", "equilateralCentre"], ["7.5", "circumCentre"]], "rev": true}
    ]
  }[P.cls] || []).map(o => Object.assign({}, o, { gens: o.gens.filter(g => __has(G, g)), xg: [...new Set(o.gens.map(g => g[0]))].reduce((a, s) => a.concat((XG[s] || []).map(f => [s, f.name])), []) })).filter(o => o.gens.length);
  /* ---------- end lessons ---------- */
return { key: 'nx-' + P.cls.toLowerCase() + '-ch7-v1', SECTIONS, LESSONS: __LESSONS, G, XG, TEST: { skip: SKIP7.concat((/* not in the study guide of this class: free practice only (checked 2026-12-22) */ { '2HT': ['findK'], '2VT': ['findK'], '3VT': ['shadow', 'bisectorsMeet', 'centroidSplit'] })[P.cls] || []) }, defaultMode: __LESSONS.length ? 'lesson' : 'para', GOALS };

})(NX, {"cls": "1HVT"});
window.Ch3 = NX.engine(__def); window.Ch3.GOALS = __def.GOALS;

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};