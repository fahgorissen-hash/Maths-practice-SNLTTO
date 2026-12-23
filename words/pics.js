/* Drawing helpers for the word trainer. Uses fmt, gr, poly, nl, bars, box and tree from ../knowledge-web/fig.js.
   Orange is always the thing that the word is about. */
(function (root) {
'use strict';
const K = root.KWF, BLUE = '#1b5fa8', RED = '#c2410c', INK = '#26343f', GREY = '#aab7c3', LIGHT = '#e8f1fb', PEACH = '#fde3d3';
const has = (k, c) => String(k || '').includes(c);
const n1 = v => +(+v).toFixed(1);
/* line: r = orange and thick, b = blue, g = thin grey, d = dashed */
const L = (x1, y1, x2, y2, k) => '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + (has(k, 'r') ? RED : has(k, 'b') ? BLUE : has(k, 'g') ? GREY : INK) + '" stroke-width="' + (has(k, 'r') ? 4 : has(k, 'g') ? 1.2 : 2.2) + '" stroke-linecap="round"' + (has(k, 'd') ? ' stroke-dasharray="7 6"' : '') + '/>';
/* text: r = orange, b = bold, s = starts at x, e = ends at x, z = small, Z = large */
const T = (x, y, t, k) => '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (has(k, 's') ? 'start' : has(k, 'e') ? 'end' : 'middle') + '" font-size="' + (has(k, 'z') ? 13 : has(k, 'Z') ? 26 : 16) + '" fill="' + (has(k, 'r') ? RED : INK) + '"' + (has(k, 'b') || has(k, 'r') ? ' font-weight="700"' : '') + ' stroke="#fff" stroke-width="4" paint-order="stroke">' + K.esc(t) + '</text>';
/* polygon: r = orange, n = no fill, w = white fill, y = orange fill with a blue edge */
const P = (pts, k) => '<polygon points="' + pts + '" fill="' + (has(k, 'n') ? 'none' : has(k, 'w') ? '#fff' : has(k, 'r') || has(k, 'y') ? PEACH : LIGHT) + '" stroke="' + (has(k, 'r') ? RED : BLUE) + '" stroke-width="' + (has(k, 'r') ? 3.4 : 2.2) + '" stroke-linejoin="round"' + (has(k, 'd') ? ' stroke-dasharray="7 6"' : '') + '/>';
const E = (x, y, rx, ry, k) => '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + rx + '" ry="' + ry + '" fill="' + (has(k, 'n') ? 'none' : has(k, 'w') ? '#fff' : has(k, 'r') || has(k, 'y') ? PEACH : LIGHT) + '" stroke="' + (has(k, 'r') ? RED : BLUE) + '" stroke-width="' + (has(k, 'r') ? 3.4 : 2.2) + '"' + (has(k, 'd') ? ' stroke-dasharray="7 6"' : '') + '/>';
const C = (x, y, r, k) => E(x, y, r, r, k);
const D = (x, y, t, k) => '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="5" fill="' + (has(k, 'b') ? BLUE : has(k, 'i') ? INK : RED) + '"/>' + (t ? T(x + 9, y - 9, t, 'sb') : '');
/* path: r, b, g, d as with lines, f = filled orange */
const Q = (d, k) => '<path d="' + d + '" fill="' + (has(k, 'l') ? LIGHT : has(k, 'f') ? PEACH : 'none') + '" stroke="' + (has(k, 'r') ? RED : has(k, 'g') ? GREY : has(k, 'i') ? INK : BLUE) + '" stroke-width="' + (has(k, 'r') ? 3.4 : 2.2) + '" stroke-linecap="round" stroke-linejoin="round"' + (has(k, 'd') ? ' stroke-dasharray="7 6"' : '') + '/>';
/* arc from angle a to angle b (degrees, anticlockwise); f fills the sector */
const A = (x, y, r, a, b, k) => { const p = t => n1(x + r * Math.cos(t * Math.PI / 180)) + ' ' + n1(y - r * Math.sin(t * Math.PI / 180)); return Q((has(k, 'f') ? 'M' + x + ' ' + y + 'L' : 'M') + p(a) + 'A' + r + ' ' + r + ' 0 ' + (b - a > 180 ? 1 : 0) + ' 0 ' + p(b) + (has(k, 'f') ? 'Z' : ''), k === undefined ? 'r' : k); };
/* arrow; two = a head at both ends */
const V = (x1, y1, x2, y2, k, two) => { const a = Math.atan2(y2 - y1, x2 - x1), h = (x, y, s) => 'M' + n1(x - 9 * Math.cos(a - .45) * s) + ' ' + n1(y - 9 * Math.sin(a - .45) * s) + 'L' + n1(x) + ' ' + n1(y) + 'L' + n1(x - 9 * Math.cos(a + .45) * s) + ' ' + n1(y - 9 * Math.sin(a + .45) * s); return L(x1, y1, x2, y2, k) + Q(h(x2, y2, 1) + (two ? h(x1, y1, -1) : ''), k || 'i'); };
/* right-angle mark at (x,y) with legs in the directions (a,b) and (c,d) */
const R = (x, y, a, b, c, d) => Q('M' + (x + a * 12) + ' ' + (y + b * 12) + 'l' + c * 12 + ' ' + d * 12 + 'l' + -a * 12 + ' ' + -b * 12, 'i');
/* tick marks in the middle of a side */
const M = (x1, y1, x2, y2, n) => { const l = Math.hypot(x2 - x1, y2 - y1), e = [(x2 - x1) / l, (y2 - y1) / l]; let s = ''; for (let i = 0; i < n; i++) { const x = (x1 + x2) / 2 + e[0] * (i - (n - 1) / 2) * 7, y = (y1 + y2) / 2 + e[1] * (i - (n - 1) / 2) * 7; s += L(x - e[1] * 7, y + e[0] * 7, x + e[1] * 7, y - e[0] * 7); } return s; };
const G = (w, h, ...s) => '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + w + 'px" role="img" aria-label="picture">' + s.join('') + '</svg>';
const mark = h => h.replace(/«/g, '<mark>').replace(/»/g, '</mark>');
/* maths in large type; « » marks the part that the word is about; / starts a new line */
const N = (...t) => '<div class="nota">' + t.map(x => '<div>' + mark(K.fmt(x)) + '</div>').join('') + '</div>';
const TB = (...r) => '<table class="tbl">' + r.map(a => '<tr>' + a.map((c, i) => (i ? '<td>' : '<th>') + mark(K.fmt(String(c))) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table>';
const reg = (n, x, y, r, k, turn) => { const p = []; for (let i = 0; i < n; i++) { const t = (-90 + (turn || 0) + 360 * i / n) * Math.PI / 180; p.push(n1(x + r * Math.cos(t)) + ',' + n1(y + r * Math.sin(t))); } return P(p.join(' '), k); };
/* solids */
const cub = (x, y, w, h, d, k) => P([x, y, x + w, y, x + w, y + h, x, y + h].join(' '), k) + P([x, y, x + d, y - d * .6, x + w + d, y - d * .6, x + w, y].join(' '), k) + P([x + w, y, x + w + d, y - d * .6, x + w + d, y + h - d * .6, x + w, y + h].join(' '), k) +
  L(x + d, y - d * .6, x + d, y + h - d * .6, 'gd') + L(x, y + h, x + d, y + h - d * .6, 'gd') + L(x + d, y + h - d * .6, x + w + d, y + h - d * .6, 'gd');
const cyl = (x, y, r, h, s) => { s = s || 0; return Q('M' + (x - r) + ' ' + y + 'L' + (x - r - s) + ' ' + (y + h) + 'A' + r + ' ' + r * .3 + ' 0 0 0 ' + (x + r - s) + ' ' + (y + h) + 'L' + (x + r) + ' ' + y, 'l') + E(x, y, r, r * .3) + Q('M' + (x - r - s) + ' ' + (y + h) + 'A' + r + ' ' + r * .3 + ' 0 0 1 ' + (x + r - s) + ' ' + (y + h), 'gd'); };
const pyr = (o) => P('100,14 30,120 130,140') + P('100,14 130,140 184,104') + L(30, 120, 88, 88, 'gd') + L(88, 88, 184, 104, 'gd') + L(100, 14, 88, 88, 'gd') + (o || '');
/* triangle with right angle at the bottom left: hypotenuse, sides, angle */
const rt = (a, b, c, o) => P('40,20 40,130 210,130') + R(40, 130, 1, 0, 0, -1) + (a ? L(40, 20, 40, 130, 'r') : '') + (b ? L(40, 130, 210, 130, 'r') : '') + (c ? L(40, 20, 210, 130, 'r') : '') + (o || '');
Object.assign(root, { PICS: { K, L, T, P, E, C, D, Q, A, V, R, M, G, N, TB, reg, cub, cyl, pyr, rt } });
})(window);
