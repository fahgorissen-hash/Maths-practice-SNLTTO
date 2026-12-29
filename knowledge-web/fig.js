/* Figures and maths notation for the theory pages. Colours match the practice site's light style. */
(function (root) {
'use strict';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* notation: [a|b] fraction, x^2 or x^{n+1} power, a_1 or a_{12} index, √{...} and ³√{...} root, **word** key term */
function fmt(t) {
  let s = esc(t), p;
  const root_ = (m, n, x) => '<span class="rt' + (n ? ' rn' : '') + '">' + (n ? '<span class="ix">' + n + '</span>' : '') + '<span class="sq"></span><span class="ov">' + x + '</span></span>';
  do {
    p = s;
    s = s.replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>')
      .replace(/([²³⁴⁵ⁿ]?)√\{([^{}]*)\}/g, root_)
      .replace(/\[([^\[\]|]+)\|([^\[\]|]+)\]/g, '<span class="fr"><span class="nu">$1</span><span class="de">$2</span></span>');
  } while (s !== p);
  return s.replace(/\^([−-]?[0-9a-z])/g, '<sup>$1</sup>').replace(/_([0-9a-z])/g, '<sub>$1</sub>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}
const BLUE = '#1b5fa8', RED = '#c2410c', GREEN = '#16803c', INK = '#26343f';
const txt = (x, y, t, a, o) => '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (a || 'middle') + '" font-size="' + ((o && o.z) || 16) + '" fill="' + ((o && o.c) || INK) + '"' + (o && o.b ? ' font-weight="700"' : '') + ' stroke="#fff" stroke-width="4" paint-order="stroke">' + esc(t) + '</text>';
const svg = (w, h, s, mw) => '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:' + (mw || w) + 'px" role="img" aria-label="figure">' + s + '</svg>';
const line = (x1, y1, x2, y2, o) => '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + ((o && o.c) || INK) + '" stroke-width="' + ((o && o.w) || 2) + '"' + (o && o.d ? ' stroke-dasharray="6 5"' : '') + ' stroke-linecap="round"/>';

/* graph: gr([xmin,xmax,ymin,ymax], {f:[functions], p:[[x,y,label]], s:[[x1,y1,x2,y2,dash]], sx, sy step on the axes, lx, ly axis names, w, h}) */
let gid = 0;
function gr(r, o) {
  o = o || {}; const [x0, x1, y0, y1] = r, W = o.w || 340, H = o.h || 300, m = 30, X = x => m + (x - x0) / (x1 - x0) * (W - 2 * m), Y = y => H - m - (y - y0) / (y1 - y0) * (H - 2 * m), sx = o.sx || 1, sy = o.sy || 1, id = 'k' + (++gid);
  let s = '<defs><clipPath id="' + id + '"><rect x="' + m + '" y="' + m + '" width="' + (W - 2 * m) + '" height="' + (H - 2 * m) + '"/></clipPath></defs>';
  for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) s += line(X(x), Y(y0), X(x), Y(y1), { c: '#dbe3ea', w: 1 });
  for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) s += line(X(x0), Y(y), X(x1), Y(y), { c: '#dbe3ea', w: 1 });
  const ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
  s += line(X(x0), Y(ay), X(x1), Y(ay), { w: 1.6 }) + line(X(ax), Y(y0), X(ax), Y(y1), { w: 1.6 });
  const nx = Math.ceil((x1 - x0) / sx / 10) * sx, ny = Math.ceil((y1 - y0) / sy / 10) * sy, n = v => String(+v.toFixed(3)).replace('-', '−');
  for (let x = Math.ceil(x0 / nx) * nx; x <= x1 + 1e-9; x += nx) if (Math.abs(x) > 1e-9 || x0 >= 0) s += txt(X(x), Y(ay) + 15, n(x), 'middle', { z: 12, c: '#556' });
  for (let y = Math.ceil(y0 / ny) * ny; y <= y1 + 1e-9; y += ny) if (Math.abs(y) > 1e-9) s += txt(X(ax) - 5, Y(y) + 4, n(y), 'end', { z: 12, c: '#556' });
  s += txt(X(x1) + 6, Y(ay) + (o.lx ? 28 : 5), o.lx || 'x', o.lx ? 'end' : 'start', { z: 14 }) + txt(X(ax) + (o.ly ? 4 : 0), Y(y1) - 9, o.ly || 'y', o.ly ? 'start' : 'middle', { z: 14 });
  const col = [BLUE, RED, GREEN];
  (o.s || []).forEach(g => { s += line(X(g[0]), Y(g[1]), X(g[2]), Y(g[3]), { c: g[5] || (g[4] ? RED : BLUE), w: 2.4, d: g[4] }); });
  (o.f || []).forEach((f, i) => { let d = '', on = false; for (let k = 0; k <= 300; k++) { const x = x0 + (x1 - x0) * k / 300, y = f(x); if (!isFinite(y) || y > y1 + (y1 - y0) || y < y0 - (y1 - y0)) { on = false; continue; } d += (on ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); on = true; } s += '<path d="' + d + '" fill="none" stroke="' + col[i % 3] + '" stroke-width="2.6" clip-path="url(#' + id + ')"/>'; });
  (o.p || []).forEach(p => { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5" fill="' + (p[3] || RED) + '"/>'; if (p[2]) s += txt(X(p[0]) + 8, Y(p[1]) - 8, p[2], 'start', { z: 14, b: 1 }); });
  (o.t || []).forEach(t => { s += txt(X(t[0]), Y(t[1]), t[2], 'start', { z: 14, c: t[3] || INK }); });
  return svg(W, H, s);
}
/* polygon: poly([[x,y],...], {v:[vertex names], s:[side labels, AB BC ..], a:[angle labels], r:[index of right angles], x:[extra lines [x1,y1,x2,y2,dash,label,name of the end point]], k:[[i,ticks]]}); y goes down; units are free */
function poly(P, o) {
  o = o || {}; const all = P.concat((o.x || []).flatMap(l => [[l[0], l[1]], [l[2], l[3]]])), xs = all.map(p => p[0]), ys = all.map(p => p[1]), a = Math.min(...xs), b = Math.min(...ys), k = Math.min((o.w || 260) / (Math.max(...xs) - a || 1), (o.h || 180) / (Math.max(...ys) - b || 1)), m = 42;
  const Q = p => [m + (p[0] - a) * k, m + (p[1] - b) * k], q = P.map(Q), n = q.length; let far = 0; const c = [q.reduce((t, p) => t + p[0], 0) / n, q.reduce((t, p) => t + p[1], 0) / n];
  let s = '<polygon points="' + q.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ') + '" fill="#e8f1fb" stroke="' + BLUE + '" stroke-width="2.4" stroke-linejoin="round"/>';
  const u = (p, t) => { const d = Math.hypot(t[0] - p[0], t[1] - p[1]) || 1; return [(t[0] - p[0]) / d, (t[1] - p[1]) / d]; };
  (o.r || []).forEach(i => { const e = u(q[i], q[(i + 1) % n]), g = u(q[i], q[(i + n - 1) % n]), z = 13; s += '<path d="M' + (q[i][0] + e[0] * z) + ' ' + (q[i][1] + e[1] * z) + 'l' + g[0] * z + ' ' + g[1] * z + 'l' + -e[0] * z + ' ' + -e[1] * z + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>'; });
  (o.a || []).forEach((t, i) => { if (!t) return; const e = u(q[i], q[(i + 1) % n]), g = u(q[i], q[(i + n - 1) % n]); let b2 = [e[0] + g[0], e[1] + g[1]]; const l = Math.hypot(...b2) || 1, half = Math.acos(Math.max(-1, Math.min(1, e[0] * g[0] + e[1] * g[1]))) / 2, d = Math.min(62, Math.max(30, 15 / Math.sin(half))); b2 = [b2[0] / l * d, b2[1] / l * d]; const rr = 20; s += '<path d="M' + (q[i][0] + e[0] * rr) + ' ' + (q[i][1] + e[1] * rr) + 'A' + rr + ' ' + rr + ' 0 0 ' + (e[0] * g[1] - e[1] * g[0] > 0 ? 1 : 0) + ' ' + (q[i][0] + g[0] * rr) + ' ' + (q[i][1] + g[1] * rr) + '" fill="none" stroke="' + RED + '" stroke-width="2"/>' + txt(q[i][0] + b2[0], q[i][1] + b2[1] + 5, t, 'middle', { z: 14, c: RED }); });
  (o.s || []).forEach((t, i) => { if (!t) return; const p = q[i], w = q[(i + 1) % n], mx = (p[0] + w[0]) / 2, my = (p[1] + w[1]) / 2; let nx = w[1] - p[1], ny = p[0] - w[0]; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if ((mx + nx - c[0]) ** 2 + (my + ny - c[1]) ** 2 < (mx - c[0]) ** 2 + (my - c[1]) ** 2) { nx = -nx; ny = -ny; } if (nx > .4) far = Math.max(far, mx + nx * 16 + t.length * 8.5); s += txt(mx + nx * 16, my + ny * 14 + 5, t, nx > .4 ? 'start' : nx < -.4 ? 'end' : 'middle'); });
  (o.k || []).forEach(([i, t]) => { const p = q[i], w = q[(i + 1) % n], e = u(p, w); for (let j = 0; j < t; j++) { const x = (p[0] + w[0]) / 2 + e[0] * (j - (t - 1) / 2) * 6, y = (p[1] + w[1]) / 2 + e[1] * (j - (t - 1) / 2) * 6; s += line(x - e[1] * 6, y + e[0] * 6, x + e[1] * 6, y - e[0] * 6); } });
  (o.x || []).forEach(l => { const p = Q([l[0], l[1]]), w = Q([l[2], l[3]]); s += line(...p, ...w, { c: RED, d: l[4] }); if (l[5]) s += txt((p[0] + w[0]) / 2 + 8, (p[1] + w[1]) / 2, l[5], 'start', { c: RED }); if (l[6]) s += txt(w[0] + 8, w[1] + 5, l[6], 'start', { b: 1 }); });
  (o.v || []).forEach((t, i) => { if (!t) return; const d = u(c, q[i]); s += txt(q[i][0] + d[0] * 17, q[i][1] + d[1] * 17 + 5, t, 'middle', { b: 1 }); });
  return svg(Math.max(far, Math.max(...all.map(p => Q(p)[0])) + m), Math.max(...all.map(p => Q(p)[1])) + m, s);
}
/* free drawing: sh(w, h, [['L',x1,y1,x2,y2,'d'?,colour], ['T',x,y,text,anchor,colour], ['C',x,y,r,fill], ['P',[x,y,x,y..],fill], ['D',x,y,label], ['A',x,y,r,from°,to°,label]]) */
function sh(w, h, it) {
  return svg(w, h, it.map(i => i[0] === 'L' ? line(i[1], i[2], i[3], i[4], { d: i[5] === 'd', c: i[6] }) : i[0] === 'T' ? txt(i[1], i[2], i[3], i[4], { c: i[5] })
    : i[0] === 'C' ? '<circle cx="' + i[1] + '" cy="' + i[2] + '" r="' + i[3] + '" fill="' + (i[4] || 'none') + '" stroke="' + BLUE + '" stroke-width="2.4"/>'
    : i[0] === 'E' ? '<ellipse cx="' + i[1] + '" cy="' + i[2] + '" rx="' + i[3] + '" ry="' + i[4] + '" fill="' + (i[5] || 'none') + '" stroke="' + BLUE + '" stroke-width="2.4"/>'
    : i[0] === 'P' ? '<polygon points="' + i[1].join(' ') + '" fill="' + (i[2] || '#e8f1fb') + '" stroke="' + BLUE + '" stroke-width="2.2" stroke-linejoin="round"/>'
    : i[0] === 'D' ? '<circle cx="' + i[1] + '" cy="' + i[2] + '" r="4.5" fill="' + RED + '"/>' + (i[3] ? txt(i[1] + 8, i[2] - 8, i[3], 'start', { b: 1 }) : '')
    : (() => { const a = i[4] * Math.PI / 180, b = i[5] * Math.PI / 180, c = (a + b) / 2, r = i[3]; return '<path d="M' + (i[1] + r * Math.cos(a)) + ' ' + (i[2] - r * Math.sin(a)) + 'A' + r + ' ' + r + ' 0 ' + (i[5] - i[4] > 180 ? 1 : 0) + ' 0 ' + (i[1] + r * Math.cos(b)) + ' ' + (i[2] - r * Math.sin(b)) + '" fill="none" stroke="' + RED + '" stroke-width="2"/>' + (i[6] ? txt(i[1] + (r + 19) * Math.cos(c), i[2] - (r + 16) * Math.sin(c) + 5, i[6], 'middle', { c: RED, z: 14 }) : ''); })()).join(''));
}
/* number line: nl(min, max, step, [[x,label]], jumps [[from,to,label]]) */
function nl(a, b, st, pts, jumps) {
  const W = 460, X = x => 26 + (x - a) / (b - a) * (W - 52), y = jumps ? 74 : 44, n = Math.round((b - a) / st), ev = Math.ceil(n / 10); let s = line(12, y, W - 12, y);
  for (let i = 0; i <= n; i++) { const v = +(a + i * st).toFixed(4); s += line(X(v), y - 6, X(v), y + 6); if (i % ev === 0) s += txt(X(v), y + 25, String(v).replace('-', '−'), 'middle', { z: 14 }); }
  (jumps || []).forEach(j => { const p = X(j[0]), q = X(j[1]), h = Math.min(44, 14 + Math.abs(q - p) / 5); s += '<path d="M' + p + ' ' + (y - 8) + 'Q' + (p + q) / 2 + ' ' + (y - 8 - h) + ' ' + q + ' ' + (y - 8) + '" fill="none" stroke="' + RED + '" stroke-width="2.2"/><path d="M' + q + ' ' + (y - 7) + 'l' + (q > p ? -8 : 8) + ' -2l' + (q > p ? 5 : -5) + ' -6z" fill="' + RED + '"/>' + txt((p + q) / 2, y - 14 - h / 2, j[2], 'middle', { z: 14, c: RED }); });
  (pts || []).forEach(p => { s += '<circle cx="' + X(p[0]) + '" cy="' + y + '" r="6" fill="' + RED + '"/>' + txt(X(p[0]), y - 13, p[1], 'middle', { c: RED, b: 1 }); });
  return svg(W, y + 34, s);
}
/* bar chart: bars([[name, value], ...], step) */
function bars(d, st) {
  const W = 60 + d.length * 62, H = 210, mx = Math.ceil(Math.max(...d.map(v => v[1])) / st) * st, Y = v => H - 34 - v / mx * (H - 60); let s = '';
  for (let v = 0; v <= mx; v += st) s += line(38, Y(v), W - 8, Y(v), { c: v ? '#dbe3ea' : INK, w: v ? 1 : 1.6 }) + txt(32, Y(v) + 5, v, 'end', { z: 13 });
  d.forEach((v, i) => { s += '<rect x="' + (50 + i * 62) + '" y="' + Y(v[1]) + '" width="' + 42 + '" height="' + (Y(0) - Y(v[1])) + '" fill="#9cc3ea" stroke="' + BLUE + '"/>' + txt(71 + i * 62, H - 14, v[0], 'middle', { z: 14 }); });
  return svg(W, H, s);
}
/* boxplot: box([min,q1,median,q3,max], from, to, step) */
function box(q, a, b, st) {
  const W = 440, X = x => 24 + (x - a) / (b - a) * (W - 48), y = 46; let s = line(X(a), 92, X(b), 92);
  for (let v = a; v <= b; v += st) s += line(X(v), 88, X(v), 96) + txt(X(v), 113, v, 'middle', { z: 13 });
  s += line(X(q[0]), y, X(q[1]), y) + line(X(q[3]), y, X(q[4]), y) + line(X(q[0]), y - 9, X(q[0]), y + 9) + line(X(q[4]), y - 9, X(q[4]), y + 9) + '<rect x="' + X(q[1]) + '" y="' + (y - 17) + '" width="' + (X(q[3]) - X(q[1])) + '" height="34" fill="#e8f1fb" stroke="' + BLUE + '" stroke-width="2.4"/>' + line(X(q[2]), y - 17, X(q[2]), y + 17, { c: RED, w: 3 });
  return svg(W, 122, s);
}
/* tree: tree([[label, branch, [children]], ...]) */
function tree(t) {
  let y = 0; const L = []; let depth = 0;
  const walk = (n, d) => { depth = Math.max(depth, d); const kids = (n[2] || []).map(k => walk(k, d + 1)); const o = { l: n[0], b: n[1], d, kids, y: kids.length ? (kids[0].y + kids[kids.length - 1].y) / 2 : (y += 34) }; L.push(o); return o; };
  const r = walk(['', '', t], 0), W = depth * 118 + 60, X = d => 16 + d * 118; let s = '';
  L.forEach(o => o.kids.forEach(k => { s += line(X(o.d) + (o.d ? 26 : 0), o.y, X(k.d) - 14, k.y, { w: 1.6 }); if (k.b) s += txt((X(o.d) + (o.d ? 26 : 0)) * .42 + (X(k.d) - 14) * .58, o.y * .42 + k.y * .58 - 3, k.b, 'middle', { z: 13, c: RED }); }));
  L.forEach(o => { if (o.l) s += txt(X(o.d) + 6, o.y + 5, o.l, 'middle', { b: 1, z: 15 }); });
  return svg(W, y + 26, s);
}
/* clock face with hands */
function clock(h, m, mirror) {   // mirror: the clock as you see it in a mirror: the numbers are swapped and mirrored too
  const c = 80, P = (r, a) => [c + r * Math.sin(a * Math.PI / 180), c - r * Math.cos(a * Math.PI / 180)]; let s = '<circle cx="80" cy="80" r="72" fill="#fff" stroke="' + BLUE + '" stroke-width="3"/>';
  for (let i = 0; i < 60; i++) s += line(...P(i % 5 ? 68 : 64, i * 6), ...P(71, i * 6), { w: i % 5 ? 1 : 2.4 });
  for (let i = 1; i <= 12; i++) { const p = P(53, i * 30); const t = txt(p[0], p[1] + 5, i, 'middle', { z: 14 }); s += mirror ? '<g transform="translate(160 0) scale(-1 1)">' + t + '</g>' : t; }
  s += line(c, c, ...P(33, h % 12 * 30 + m / 2), { w: 6 }) + line(c, c, ...P(58, m * 6), { w: 3.5, c: BLUE });
  return svg(160, 160, s);
}
root.KWF = { fmt, gr, poly, sh, nl, bars, box, tree, clock, esc };
})(typeof window !== 'undefined' ? window : globalThis);
