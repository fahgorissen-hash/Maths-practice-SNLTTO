(window.KWC=window.KWC||{})["1hvt-chapter-3"]=function(){let __d;window.__BOOK={};const __e=NX.engine,NXs=NX;NX.engine=d=>{__d=d;return{}};try{(function(){

window.__BOOK = {"axisDist": "3.1 ex. 6, 15", "breakEven": "3.5 ex. 83", "candle": "3.5 ex. 80", "changePer": "3.4 ex. 59", "clickPoint": "3.1 ex. 8, 10", "equalCost": "3.5 ex. 83", "farValue": "3.4 ex. 57", "findFormula": "3.4 ex. 58", "formulaFromPoints": "3.4 ex. 58", "formulaFromText": "3.5 ex. 75, 76", "growth": "3.4 ex. 54, 59", "howManyOn": "3.3 ex. 47", "isLinear": "3.4 ex. 55, 56, 57", "lineFormula": "3.2 ex. 29, 30", "matchFormula": "3.2 ex. 23, 24, 25", "meaning": "3.5 ex. 82", "mirror": "3.1 ex. 19", "nextValue": "3.4 ex. 57", "onGraph": "3.3 ex. 47", "parallelogram": "3.1 ex. 11, 12", "plotLine": "3.3 ex. 44, 46", "plotParabola": "3.3 ex. 45; 3.4 ex. 64", "plotPoints": "3.1 ex. 10, 12", "quadTable": "3.4 ex. 63", "quadrant": "3.1 ex. 13, 14", "readLineY": "3.2 ex. 29, 30", "readPoint": "3.1 ex. 6, 7", "rectangle": "3.1 ex. 11, 12", "shape": "3.4 ex. 62, 67", "solveNeg": "3.2 ex. 31", "solveX": "3.2 ex. 30", "squareArea": "3.5 ex. 77", "substQuad": "3.4 ex. 63", "substitute": "3.2 ex. 22, 27", "table": "3.2 ex. 28, 31", "timeFor": "3.5 ex. 80, 82", "twoReflections": "3.1 ex. 19", "valueAt": "3.5 ex. 75, 82", "vertex": "3.4 ex. 63, 64", "whereCrossesX": "3.3 ex. 45", "whichIsLinear": "3.4 ex. 57", "yAxisCross": "3.3 ex. 44"};
/* 1HVT Chapter 3: relations.  */
const __def = (function (NX, P) {
/* 1hvt-chapter-3: moved from the older engine to NX on 2026-10-22. Generators unchanged; only the engine around them changed. */
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nz = (a, b) => { let v = 0; while (v === 0) v = ri(a, b); return v; };
  const f = n => (n < 0 ? '−' : '') + Math.abs(n);           // number with real minus
  const par = n => n < 0 ? '(' + f(n) + ')' : String(n);           // (−2)
  const pt = (x, y) => '(' + f(x) + ', ' + f(y) + ')';
  const fh = n => { const a = Math.abs(n), w = Math.floor(a), h = a - w > 0.25; return (n < 0 ? '−' : '') + (w || !h ? w : '') + (h ? '½' : ''); };   // 1.5 -> 1½, -0.5 -> −½
  const pth = (x, y) => '(' + fh(x) + ', ' + fh(y) + ')';
  const linTxt = (a, b, v) => {                                    // "3x − 2"
    v = v || 'x'; let s = '';
    if (a === 1) s = v; else if (a === -1) s = '−' + v; else if (a !== 0) s = f(a) + v;
    if (b !== 0) s += (s === '' ? f(b) : (b < 0 ? ' − ' : ' + ') + Math.abs(b));
    return s === '' ? '0' : s;
  };
  const quadTxt = (a, c) => {                                      // "−x² + 3"
    let s = a === 1 ? 'x²' : a === -1 ? '−x²' : f(a) + 'x²';
    if (c !== 0) s += (c < 0 ? ' − ' : ' + ') + Math.abs(c);
    return s;
  };
  const ev = (a, b, x) => a * x + b;
  const subStep = (a, b, x, v) => {
    v = v || 'x';
    let s = a === 0 ? '' : (a === 1 ? par(x) : a === -1 ? '−' + par(x) : f(a) + ' · ' + par(x));
    if (b !== 0) s += (s === '' ? f(b) : (b < 0 ? ' − ' : ' + ') + Math.abs(b));
    return s + ' = ' + f(ev(a, b, x));
  };
  /* "for which x is y = …?" in ch3: students do NOT know the balance method yet (equations come in ch6).
     The book works backwards (undo the operations in reverse order) and checks by putting the answer in the formula. */
  const back = (a, b, y, v) => {
    v = v || 'x'; const r = n => Math.round(n * 1000) / 1000, m = r(y - b), x = r(m / a), out = [];
    if (b !== 0) out.push((b > 0 ? 'Undo + ' + b + ': ' + f(y) + ' − ' + b : 'Undo − ' + Math.abs(b) + ': ' + f(y) + ' + ' + Math.abs(b)) + ' = ' + f(m));
    if (a !== 1) out.push('Undo · ' + par(a) + ': ' + f(m) + ' : ' + par(a) + ' = ' + f(x));
    out.push('So ' + v + ' = ' + f(x) + '. Check: ' + subStep(a, b, x, v).replace(/ = [^=]*$/, '') + ' = ' + f(y) + ' ✓');
    const ops = [a !== 1 ? 'multiplies ' + v + ' by ' + par(a) : '', b !== 0 ? (b > 0 ? 'adds ' + b : 'subtracts ' + Math.abs(b)) : ''].filter(Boolean).join(' and then ');
    const und = [b !== 0 ? (b > 0 ? 'subtract ' + b + ' from ' + f(y) : 'add ' + Math.abs(b) + ' to ' + f(y)) : '', a !== 1 ? 'divide by ' + par(a) : ''].filter(Boolean).join(', then ');
    return { hint: 'Work backwards. The formula ' + ops + '. Undo that in reverse order: ' + und + '. Then check your answer by putting it in the formula. (Trying values of ' + v + ' in a table also works.)',
      steps: out.join('<br>') };
  };
  const tbl = (xs, ys, xl, yl) => {
    let h = '<table class="tbl"><tr><th>' + (xl || 'x') + '</th>' + xs.map(x => '<td>' + f(x) + '</td>').join('') + '</tr>';
    h += '<tr><th>' + (yl || 'y') + '</th>' + ys.map(y => '<td>' + (y === null ? '?' : f(y)) + '</td>').join('') + '</tr></table>';
    return h;
  };

  /* ---------- SVG grid ---------- */
  let gid = 0;
  function grid(o) {
    const u = o.u || 26, pad = 24, xmin = o.xmin, xmax = o.xmax, ymin = o.ymin, ymax = o.ymax, k = o.half ? 2 : 1;   // half: grid lines every ½, clicks snap to halves (click answers are then in half units: 2x, 2y)
    const w = (xmax - xmin) * u + 2 * pad, h = (ymax - ymin) * u + 2 * pad;
    const X = x => pad + (x - xmin) * u, Y = y => pad + (ymax - y) * u;
    const id = 'c' + (++gid);
    let s = '<svg class="grid" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="coordinate grid"' +
      (o.click ? ' data-click="1" data-xmin="' + xmin * k + '" data-ymax="' + ymax * k + '" data-u="' + u / k + '" data-pad="' + pad + '" data-w="' + w + '"' : '') + '>';
    s += '<defs><clipPath id="' + id + '"><rect x="' + X(xmin) + '" y="' + Y(ymax) + '" width="' + (xmax - xmin) * u + '" height="' + (ymax - ymin) * u + '"/></clipPath></defs>';
    s += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
    for (let i = xmin * k; i <= xmax * k; i++) s += '<line x1="' + X(i / k) + '" y1="' + Y(ymin) + '" x2="' + X(i / k) + '" y2="' + Y(ymax) + '" stroke="' + (i % k ? '#eef2f6' : '#dbe3ea') + '" stroke-width="1"/>';
    for (let i = ymin * k; i <= ymax * k; i++) s += '<line x1="' + X(xmin) + '" y1="' + Y(i / k) + '" x2="' + X(xmax) + '" y2="' + Y(i / k) + '" stroke="' + (i % k ? '#eef2f6' : '#dbe3ea') + '" stroke-width="1"/>';
    s += '<line x1="' + X(xmin) + '" y1="' + Y(0) + '" x2="' + X(xmax) + '" y2="' + Y(0) + '" stroke="#334" stroke-width="1.6"/>';
    if (xmin <= 0) s += '<line x1="' + X(0) + '" y1="' + Y(ymin) + '" x2="' + X(0) + '" y2="' + Y(ymax) + '" stroke="#334" stroke-width="1.6"/>';
    s += '<text x="' + (X(xmax) + 4) + '" y="' + (Y(0) + 4) + '" font-size="12" font-style="italic" fill="#334">x</text>';
    s += '<text x="' + (X(Math.max(0, xmin)) + (xmin > 0 ? -14 : 6)) + '" y="' + (Y(ymax) - 8) + '" font-size="12" font-style="italic" fill="#334">y</text>';
    const stx = xmax - xmin > 12 ? 2 : 1, sty = ymax - ymin > 12 ? 2 : 1;
    for (let x = xmin; x <= xmax; x++) if (x !== 0 && x % stx === 0) s += '<text x="' + X(x) + '" y="' + (Y(0) + 14) + '" font-size="10" text-anchor="middle" fill="#556">' + f(x) + '</text>';
    for (let y = ymin; y <= ymax; y++) if (y !== 0 && y % sty === 0) s += '<text x="' + (X(Math.max(0, xmin)) - 5) + '" y="' + (Y(y) + 3.5) + '" font-size="10" text-anchor="end" fill="#556">' + f(y) + '</text>';
    (o.curves || []).forEach(c => {
      let d = '', pen = false;
      for (let x = xmin; x <= xmax + 1e-9; x += 0.05) {
        const y = c.f(x);
        if (y < ymin - 2 || y > ymax + 2) { pen = false; continue; }
        d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); pen = true;
      }
      s += '<path d="' + d + '" fill="none" stroke="' + (c.color || '#d1471f') + '" stroke-width="2.4" clip-path="url(#' + id + ')"/>';
    });
    (o.pts || []).forEach(p => {
      s += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="4.6" fill="' + (p.color || '#1b5fa8') + '" stroke="#fff" stroke-width="1.2"/>';
      if (p.label) s += '<text x="' + (X(p.x) + 7) + '" y="' + (Y(p.y) - 7) + '" font-size="13" font-weight="700" fill="#123">' + p.label + '</text>';
    });
    s += '<g class="marks"></g></svg>';
    return s;
  }

  /* ---------- Question builders. Each returns a question object ----------
     type: num | multi | point | choice | click
     correct: a right answer in "user format" (used by tests)                  */
  const G = {};   // section id -> array of generators (lvl)=>Q

  /* 3.1 Coordinates */
  G['3.1'] = [
    function readPoint(l) {
      if (l >= 2) {   // spicy: read the point, then move it
        const r = 8, x = nz(-6, 6), y = nz(-6, 6), dx = nz(-7, 7), dy = nz(-7, 7), X = x + dx, Y = y + dy;
        return { type: 'point', ans: [X, Y], correct: pt(X, Y),
          html: '<p>Point P moves <b>' + Math.abs(dx) + ' to the ' + (dx > 0 ? 'right' : 'left') + '</b> and <b>' + Math.abs(dy) + ' ' + (dy > 0 ? 'up' : 'down') + '</b>. The new point is Q. Which are the coordinates of <b>Q</b>?</p>' + grid({ xmin: -r, xmax: r, ymin: -r, ymax: r, pts: [{ x, y, label: 'P' }] }),
          hint: 'First read the coordinates of P. Left and right change x, up and down change y.',
          steps: 'P = ' + pt(x, y) + '. x: ' + f(x) + (dx < 0 ? ' − ' : ' + ') + Math.abs(dx) + ' = ' + f(X) + ' and y: ' + f(y) + (dy < 0 ? ' − ' : ' + ') + Math.abs(dy) + ' = ' + f(Y) + ', so Q = ' + pt(X, Y) + '.' };
      }
      const r = [4, 6, 8][l], x = l === 0 ? ri(1, r) : nz(-r, r), y = l === 0 ? ri(1, r) : nz(-r, r);
      return { type: 'point', ans: [x, y], correct: pt(x, y),
        html: '<p>What are the coordinates of point <b>P</b>?</p>' + grid({ xmin: -r, xmax: r, ymin: -r, ymax: r, pts: [{ x, y, label: 'P' }] }),
        hint: 'Start at the origin. Go left or right first (x), then up or down (y).',
        steps: 'x = ' + f(x) + ', y = ' + f(y) + ', so P = ' + pt(x, y) + '.' };
    },
    function quadrant(l) {
      let x = nz(-6, 6), y = nz(-6, 6);
      if (l === 2) { if (Math.random() < .5) x += x > 0 ? -0.5 : 0.5; else y += y > 0 ? -0.5 : 0.5; }   // spicy: a coordinate like 1½ (test 2026-12)
      const q = x > 0 && y > 0 ? 0 : x < 0 && y > 0 ? 1 : x < 0 && y < 0 ? 2 : 3;
      const showGrid = l === 0;
      const html = '<p>In which quadrant is the point <b>' + pth(x, y) + '</b>?</p>' + (showGrid ? grid({ xmin: -6, xmax: 6, ymin: -6, ymax: 6, pts: [{ x, y }] }) : '');
      return { type: 'choice', opts: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'], ans: q, correct: q, html,
        hint: 'Is x positive or negative (right or left)? Is y positive or negative (up or down)? Quadrant I is right and up, (+, +). Then go around anticlockwise: II, III, IV. Example: (−2, 3) is left and up, so quadrant II.',
        steps: 'x is ' + (x > 0 ? 'positive' : 'negative') + ' and y is ' + (y > 0 ? 'positive' : 'negative') + '. That is quadrant ' + ['I', 'II', 'III', 'IV'][q] + '.' };
    },
    function clickPoint(l) {
      const r = [5, 6, 8][l], x = l === 0 ? ri(1, r) : nz(-r, r), y = l === 0 ? ri(1, r) : nz(-r, r);
      return { type: 'click', targets: [[x, y]], correct: [[x, y]],
        html: '<p>Click the point <b>' + pt(x, y) + '</b> on the grid. (Click again to remove a point.)</p>' + grid({ xmin: -r, xmax: r, ymin: -r, ymax: r, click: true }),
        hint: 'First x (left/right), then y (up/down).', steps: 'Go ' + Math.abs(x) + ' ' + (x >= 0 ? 'right' : 'left') + ' and ' + Math.abs(y) + ' ' + (y >= 0 ? 'up' : 'down') + '.' };
    },
    function rectangle(l) {
      const r = [5, 6, 8][l];
      let x1 = l === 0 ? ri(1, 3) : ri(-r, -1), x2 = x1 + ri(2, 4), y1 = l === 0 ? ri(1, 3) : ri(-r, -2), y2 = y1 + ri(2, 4);
      if (x2 > r) x2 = r; if (y2 > r) y2 = r;
      const names = [['A', x1, y1], ['B', x2, y1], ['C', x2, y2], ['D', x1, y2]];
      const sh = l === 2 ? ri(0, 3) : 0, shown = [0, 1, 2].map(i => names[(i + sh) % 4]), miss = names[(3 + sh) % 4];
      const html = '<p>ABCD is a rectangle with its sides parallel to the axes. ' + shown.map(p => p[0] + ' = ' + pt(p[1], p[2])).join(', ') + '. What are the coordinates of <b>' + miss[0] + '</b>?</p>' +
        (l < 2 ? grid({ xmin: -r, xmax: r, ymin: -r, ymax: r, pts: shown.map(p => ({ x: p[1], y: p[2], label: p[0] })) }) : '');
      return { type: 'point', ans: [miss[1], miss[2]], correct: pt(miss[1], miss[2]), html,
        hint: 'In a rectangle the opposite corners share their x-values or y-values. Look at which x and y are already used.',
        steps: miss[0] + ' = ' + pt(miss[1], miss[2]) + '.' };
    },
    function axisDist(l) {
      const x = nz(-7, 7), y = nz(-7, 7), toX = Math.random() < 0.5;
      return { type: 'num', ans: toX ? Math.abs(y) : Math.abs(x), correct: String(toX ? Math.abs(y) : Math.abs(x)),
        html: '<p>How far is the point <b>' + pt(x, y) + '</b> from the <b>' + (toX ? 'x' : 'y') + '-axis</b>? (Give a positive number.)</p>' + (l === 0 ? grid({ xmin: -7, xmax: 7, ymin: -7, ymax: 7, pts: [{ x, y }] }) : ''),
        hint: toX ? 'The distance to the x-axis is how far up or down you go: use the y-coordinate.' : 'The distance to the y-axis is how far left or right you go: use the x-coordinate.',
        steps: 'Distance = |' + f(toX ? y : x) + '| = ' + Math.abs(toX ? y : x) + '.' };
    }
  ];

  /* 3.2 Formulas and tables */
  G['3.2'] = [
    function substitute(l) {
      let a, b, x, kind = 'lin';
      if (l === 0) { a = ri(2, 5); b = 0; x = ri(1, 6); }
      else if (l === 1) { a = nz(-4, 5); b = nz(-6, 6); x = ri(-4, 5); }
      else if (Math.random() < .5) { kind = 'quad'; a = pick([1, 1, 2, -1]); b = ri(-5, 6); x = nz(-4, 4); }
      else { a = nz(-5, 5); b = nz(-9, 9); x = ri(-6, 6); }
      const y = kind === 'lin' ? ev(a, b, x) : a * x * x + b;
      const ftxt = kind === 'lin' ? linTxt(a, b) : quadTxt(a, b);
      const st = kind === 'lin' ? 'y = ' + subStep(a, b, x) : 'y = ' + (a === 1 ? '' : a === -1 ? '−' : f(a) + ' · ') + par(x) + '²' + (b ? (b < 0 ? ' − ' : ' + ') + Math.abs(b) : '') + ' = ' + f(y);
      return { type: 'num', ans: y, correct: String(y),
        html: '<p>Given: <b>y = ' + ftxt + '</b>. Calculate <b>y</b> when <b>x = ' + f(x) + '</b>.</p>',
        hint: 'Replace x by ' + f(x) + ' and calculate. Do · and powers first, then + and −.', steps: st };
    },
    function table(l) {
      const a = l === 0 ? ri(2, 4) : nz(-4, 4), b = l === 0 ? ri(0, 3) : nz(-5, 5);
      const xs = l === 0 ? [0, 1, 2, 3] : l === 1 ? shuffle([-3, -2, -1, 0, 1, 2, 3]).slice(0, 4).sort((p, q) => p - q) : shuffle([-5, -3, -2, 0, 2, 4, 6]).slice(0, 4).sort((p, q) => p - q);
      const show = [0, 1, 2, 3], hid = shuffle(show).slice(0, 2).sort();
      return { type: 'multi', fields: hid.map(i => 'y when x = ' + f(xs[i])), ans: hid.map(i => ev(a, b, xs[i])), correct: hid.map(i => String(ev(a, b, xs[i]))),
        html: '<p>Formula: <b>y = ' + linTxt(a, b) + '</b>. Fill in the two missing values in the table.</p>' + tbl(xs, xs.map((x, i) => hid.includes(i) ? null : ev(a, b, x))),
        hint: 'Do the same calculation for each missing x. Write it out: y = ' + subStep(a, b, xs[hid[0]]).split(' = ')[0] + ' …',
        steps: hid.map(i => 'x = ' + f(xs[i]) + ': y = ' + subStep(a, b, xs[i])).join('<br>') };
    },
    function solveX(l) {
      let a = l === 0 ? ri(2, 5) : nz(-5, 5), b = l === 0 ? ri(0, 6) : nz(-8, 8), x = l === 0 ? ri(1, 6) : ri(-6, 7);
      if (l === 2) { a = nz(-6, 6); }
      const y = ev(a, b, x);
      const bk = back(a, b, y), P = pick(['A', 'B', 'C', 'D', 'P']);
      return { type: 'num', ans: x, correct: String(x), needStep: true,
        html: Math.random() < .5 ? '<p>Given: <b>y = ' + linTxt(a, b) + '</b>. For which <b>x</b> is <b>y = ' + f(y) + '</b>?</p>'
          : '<p>Point <b>' + P + '(…, ' + f(y) + ')</b> lies on the graph of the formula <b>y = ' + linTxt(a, b) + '</b>. Calculate the <b>x-coordinate</b> of point ' + P + '.</p>',
        hint: bk.hint, steps: bk.steps };
    },
    function onGraph(l) {
      const lin = l < 2 || Math.random() < .5;
      let a, b, ftxt, fn;
      if (lin) { a = nz(-4, 4); b = ri(-5, 5); ftxt = linTxt(a, b); fn = x => ev(a, b, x); }
      else { a = pick([1, -1, 2]); b = ri(-4, 5); ftxt = quadTxt(a, b); fn = x => a * x * x + b; }
      const x = ri(-4, 4), yes = Math.random() < .5, y = yes ? fn(x) : fn(x) + pick([-2, -1, 1, 2]);
      return { type: 'choice', opts: ['Yes, it is on the graph', 'No, it is not on the graph'], ans: yes ? 0 : 1, correct: yes ? 0 : 1,
        html: '<p>Is the point <b>' + pt(x, y) + '</b> on the graph of <b>y = ' + ftxt + '</b>?</p>',
        hint: 'Put the x-coordinate in the formula. If you get the y-coordinate of the point, it is on the graph.',
        steps: 'x = ' + f(x) + ' gives y = ' + f(fn(x)) + '. The point has y = ' + f(y) + ', so the answer is ' + (yes ? 'yes' : 'no') + '.' };
    },
    function matchFormula(l) {
      const a = l === 0 ? ri(1, 4) : nz(-4, 4), b = l === 0 ? ri(0, 4) : nz(-5, 5);
      const xs = l === 0 ? [0, 1, 2] : [-1, 0, 2];
      const opts = [[a, b], [b === 0 ? a + 1 : b, a], [a, -b === b ? b + 1 : -b], [-a, b]].map(p => linTxt(p[0], p[1]));
      const uniq = Array.from(new Set(opts)); while (uniq.length < 4) uniq.push(linTxt(a + uniq.length, b + 1));
      const order = shuffle(uniq.slice(0, 4)), correctTxt = linTxt(a, b);
      return { type: 'choice', opts: order.map(t => 'y = ' + t), ans: order.indexOf(correctTxt), correct: order.indexOf(correctTxt),
        html: '<p>Which formula belongs to this table?</p>' + tbl(xs, xs.map(x => ev(a, b, x))),
        hint: 'Find the y-intercept b: the y-value at x = 0. Find the gradient m: how much y changes when x goes up 1. Then the formula is y = mx + b.',
        steps: 'y-intercept: at x = 0, y = ' + f(b) + ', so b = ' + f(b) + '.<br>Gradient: from x = ' + f(xs[0]) + ' to x = ' + f(xs[0] + 1) + ', y goes from ' + f(ev(a, b, xs[0])) + ' to ' + f(ev(a, b, xs[0] + 1)) + ', so m = ' + f(ev(a, b, xs[0] + 1)) + ' − ' + par(ev(a, b, xs[0])) + ' = ' + f(a) + '.<br>So y = ' + correctTxt + '.' };
    }
  ];

  /* 3.3 Graphs of formulas */
  G['3.3'] = [
    function readLineY(l) {
      if (l >= 2) {   // spicy: outside the picture, so find the gradient first
        const a = nz(-3, 3), b = nz(-4, 4), k = pick([10, 12, 15, 20, -10, -12]), y = ev(a, b, k);
        return { type: 'num', ans: y, correct: String(y), needStep: true,
          html: '<p>This is the graph of a line. The line goes on outside the picture. Which <b>y</b> belongs to <b>x = ' + f(k) + '</b>?</p>' + grid({ xmin: -5, xmax: 5, ymin: -8, ymax: 8, curves: [{ f: x => ev(a, b, x) }] }),
          hint: 'Read where the line crosses the y-axis (b). Then find how much y changes for every step of 1 to the right (m).',
          steps: 'The line crosses the y-axis at y = ' + f(b) + ', and y changes by ' + f(a) + ' for each step of 1 to the right, so y = ' + linTxt(a, b) + '. At x = ' + f(k) + ': y = ' + subStep(a, b, k) + '.' };
      }
      const a = l === 0 ? pick([1, 2]) : nz(-3, 3), b = l === 0 ? 0 : ri(-3, 3);
      const k = (() => { let t; do { t = ri(-4, 4); } while (Math.abs(ev(a, b, t)) > 8 || t === 0); return t; })();
      return { type: 'num', ans: ev(a, b, k), correct: String(ev(a, b, k)),
        html: '<p>This is the graph of a line. Which <b>y</b> belongs to <b>x = ' + f(k) + '</b>?</p>' + grid({ xmin: -5, xmax: 5, ymin: -8, ymax: 8, curves: [{ f: x => ev(a, b, x) }] }),
        hint: 'Find x = ' + f(k) + ' on the horizontal axis. Go up or down to the line, then read the y-value.',
        steps: 'At x = ' + f(k) + ' the line is at y = ' + f(ev(a, b, k)) + '.' };
    },
    function lineFormula(l) {
      if (l >= 2) {   // spicy: the y-intercept is not in the picture
        const s = pick([-1, 1]), a = s * pick([1, 2, 3]), x0 = ri(3, 5), y0 = nz(-4, 4), b = y0 - a * x0;
        return { type: 'multi', fields: ['gradient m', 'y-intercept b'], ans: [a, b], correct: [String(a), String(b)],
          html: '<p>The line has the formula <b>y = mx + b</b>. The y-axis is not in the picture. Find the <b>gradient m</b> and the <b>y-intercept b</b>.</p>' + grid({ xmin: 1, xmax: 9, ymin: -8, ymax: 8, curves: [{ f: x => ev(a, b, x) }], pts: [{ x: x0, y: y0, color: '#16803c' }] }),
          hint: 'Gradient m: how much y goes up (or down) when you go 1 to the right. Then count back from the green point to x = 0.',
          steps: 'Gradient: from x = ' + x0 + ' to x = ' + (x0 + 1) + ', y goes from ' + f(y0) + ' to ' + f(y0 + a) + ', so m = ' + f(a) + '.<br>Count back ' + x0 + ' steps from ' + pt(x0, y0) + ' to x = 0: b = ' + f(y0) + ' − ' + x0 + ' · ' + par(a) + ' = ' + f(b) + '.<br>y = ' + linTxt(a, b) };
      }
      const a = l === 0 ? pick([1, 2, 3]) : nz(-3, 3), b = l === 0 ? 0 : l === 1 ? ri(-4, 4) : nz(-5, 5), help = l < 2;   // spicy: no helper points, read them yourself
      return { type: 'multi', fields: ['gradient m', 'y-intercept b'], ans: [a, b], correct: [String(a), String(b)],
        html: '<p>The line has the formula <b>y = mx + b</b>. Find the <b>gradient m</b> and the <b>y-intercept b</b>.</p>' + grid({ xmin: -5, xmax: 5, ymin: -8, ymax: 8, curves: [{ f: x => ev(a, b, x) }], pts: help ? [{ x: 0, y: b, color: '#16803c' }, { x: 1, y: a + b, color: '#16803c' }] : [] }),
        hint: help ? 'y-intercept b: the y-value where the line crosses the y-axis (the green point at x = 0). Gradient m: how much y goes up (or down) when you go 1 to the right (compare the two green points).' : 'y-intercept b: the y-value where the line crosses the y-axis (x = 0). Gradient m: how much y goes up (or down) when you go 1 to the right. Read two grid points on the line.',
        steps: 'y-intercept: the line crosses the y-axis at ' + pt(0, b) + ', so b = ' + f(b) + '.<br>Gradient: from x = 0 to x = 1, y goes from ' + f(b) + ' to ' + f(a + b) + ', so m = ' + f(a + b) + ' − ' + par(b) + ' = ' + f(a) + '.<br>y = ' + linTxt(a, b) };
    },
    function plotLine(l) {
      const a = l === 0 ? ri(1, 2) : nz(-2, 2), b = l === 0 ? 0 : ri(-3, 3);
      const xs = l === 2 ? pick([[-2, 2], [-1, 3], [1, 3]]) : pick([[0, 2], [0, 1], [1, 3]]);
      const t = xs.map(x => [x, ev(a, b, x)]);
      return { type: 'click', targets: t, correct: t,
        html: '<p>Draw points of the graph of <b>y = ' + linTxt(a, b) + '</b>. Click the points with <b>x = ' + f(xs[0]) + '</b> and <b>x = ' + f(xs[1]) + '</b>.</p>' + grid({ xmin: -5, xmax: 5, ymin: -8, ymax: 8, click: true }),
        hint: 'Calculate y for both x-values first. Then click the two points.',
        steps: t.map(p => 'x = ' + f(p[0]) + ': y = ' + subStep(a, b, p[0])).join('<br>') };
    },
    function vertex(l) {   // test 2026-12: 'Write the ordered pair for the vertex' after making the table, no graph given
      const a = l === 0 ? pick([1, -1]) : pick([1, -1, 2, -2]), c = l === 0 ? ri(0, 4) : ri(-5, 6), fn = x => a * x * x + c;
      const lowHigh = a > 0 ? 'lowest' : 'highest', xs = [-3, -2, -1, 0, 1, 2, 3];
      const fT = l === 1 && Math.random() < .6 ? 'table' : l === 2 ? 'formula' : 'graph';
      const html = fT === 'graph' ? '<p>This is the graph of <b>y = ' + quadTxt(a, c) + '</b>. Write the ordered pair for the <b>vertex</b> of the graph.</p>' + grid({ xmin: -5, xmax: 5, ymin: -8, ymax: 8, curves: [{ f: fn }] })
        : fT === 'table' ? '<p>The table of values belongs to the formula <b>y = ' + quadTxt(a, c) + '</b>. Write the ordered pair for the <b>vertex</b> of its graph.</p>' + tbl(xs, xs.map(fn))
        : '<p>Consider the formula <b>y = ' + quadTxt(a, c) + '</b>. Think first: does the parabola open upwards or downwards? Then write the ordered pair for its <b>vertex</b>. (You only type the vertex.)</p>';
      return { type: 'point', ans: [0, c], correct: pt(0, c), html,
        hint: 'The vertex is the ' + lowHigh + ' point of the parabola, where the graph turns. ' + (fT === 'graph' ? 'Read its x and y.' : 'In a table the y-values are the same on both sides of the vertex (mirror image). For y = ax² + c it is at x = 0.'),
        steps: (a > 0 ? 'The number in front of x² is positive, so the parabola opens upwards: the vertex is the lowest point.' : 'The number in front of x² is negative, so the parabola opens downwards: the vertex is the highest point.') + '<br>At x = 0: y = ' + (a === 1 ? '' : a === -1 ? '−' : f(a) + ' · ') + '0²' + (c ? (c < 0 ? ' − ' : ' + ') + Math.abs(c) : '') + ' = ' + f(c) + '. Vertex ' + pt(0, c) + '.' };
    },
    function shape(l) {   // book 3.4 ex. 62, 67 and the 2026-12 test: increasing/decreasing line, parabola opening upwards/downwards
      const lin = Math.random() < .5, a = l === 0 ? nz(-3, 3) : nz(-7, 7), b = l === 0 ? ri(0, 5) : nz(-9, 9);
      const front = l >= 1 && b > 0 && Math.random() < (l === 2 ? .7 : .4);   // "8 − 3x", "6 − x²": the number in front comes first
      const term = lin ? (a === 1 ? 'x' : a === -1 ? '−x' : f(a) + 'x') : (a === 1 ? 'x²' : a === -1 ? '−x²' : f(a) + 'x²');
      const ftxt = front ? b + (a < 0 ? ' − ' + term.slice(1) : ' + ' + term) : lin ? linTxt(a, b) : quadTxt(a, b);
      const opts = ['an increasing line', 'a decreasing line', 'a parabola that opens upwards', 'a parabola that opens downwards'];
      const ans = (lin ? 0 : 2) + (a > 0 ? 0 : 1), xw = lin ? 'x' : 'x²';
      return { type: 'choice', opts, ans, correct: ans,
        html: '<p>What does the graph of <b>y = ' + ftxt + '</b> look like?</p>',
        hint: 'Is there an x² in the formula? Then it is a parabola, otherwise a line. Then look at the number in front of ' + (lin ? 'x' : 'x²') + ' (with its sign): positive means increasing / opens upwards, negative means decreasing / opens downwards. Careful with formulas like y = 8 − 3x: the number in front of x is −3.',
        steps: (lin ? 'There is no x², so the graph is a straight line.' : 'There is an x², so the graph is a parabola.') + '<br>The number in front of ' + xw + ' is ' + f(a) + (a > 0 ? ' (positive)' : ' (negative)') + ', so it is ' + opts[ans] + '.' };
    },
    function yAxisCross(l) {
      if (l >= 2) {   // spicy: the y-intercept is missing in the formula
        const a = nz(-4, 4), b = nz(-8, 8), x = pick([-3, -2, 2, 3, 4, 5]), y = ev(a, b, x), t = a * x;
        return { type: 'point', ans: [0, b], correct: pt(0, b), subs: [],
          html: '<p>A line has <b>gradient ' + f(a) + '</b> and goes through the point <b>' + pt(x, y) + '</b>. Where does this line cross the <b>y-axis</b>? Give the coordinates.</p>',
          hint: 'The line has the formula y = ' + linTxt(a, 0) + ' + b. Fill in the point to find b. Or walk from ' + pt(x, y) + ' to x = 0 in steps of 1.',
          steps: 'At x = ' + f(x) + ': ' + f(a) + ' · ' + par(x) + ' = ' + f(t) + ', and y must be ' + f(y) + '. So b = ' + f(y) + ' − ' + par(t) + ' = ' + f(b) + '. The point is ' + pt(0, b) + '.' };
      }
      const a = nz(-4, 4), b = nz(-8, 8);
      return { type: 'point', ans: [0, b], correct: pt(0, b),
        html: '<p>Where does the graph of <b>y = ' + linTxt(a, b) + '</b> cross the <b>y-axis</b>? Give the coordinates.</p>',
        hint: 'On the y-axis x is 0. Put x = 0 in the formula.', steps: 'x = 0: y = ' + subStep(a, b, 0) + '. The point is ' + pt(0, b) + '.' };
    }
  ];

  /* 3.4 Linear or not? Patterns in tables */
  G['3.4'] = [
    function isLinear(l) {
      const lin = Math.random() < .5, xs = l === 0 ? [0, 1, 2, 3, 4] : l === 1 ? [-2, -1, 0, 1, 2] : [-3, -2, -1, 0, 1, 2];
      let ys, st;
      if (lin) { const a = nz(-4, 4), b = ri(-5, 6); ys = xs.map(x => ev(a, b, x)); st = 'y changes by ' + f(a) + ' every step: the same each time. It is linear.'; }
      else { const c = ri(-3, 5), a = l === 2 ? -1 : 1; ys = xs.map(x => a * x * x + c); st = 'The steps are ' + ys.slice(1).map((v, i) => f(v - ys[i])).join(', ') + ': not the same. It is not linear.'; }
      const opts = ['Yes, because y changes by the same amount for every step of 1 in x', 'No, because y does not change by the same amount every step', 'Yes, because the x-values go up by 1 every time', 'No, because the table does not start at y = 0'];
      return { type: 'choice', opts, ans: lin ? 0 : 1, correct: lin ? 0 : 1,
        html: '<p>Does this table represent a linear relationship? Choose the answer with the right explanation.</p>' + tbl(xs, ys),
        hint: 'Look at how y changes from one column to the next. For a linear relationship the change is always the same.', steps: st };
    },
    function nextValue(l) {
      const a = nz(-5, 5), b = ri(-6, 8);
      let xs = [1, 2, 3, 4, 5], ys = xs.map(x => ev(a, b, x)), ask;
      if (l === 0) { ask = 5; ys[4] = null; }
      else if (l === 1) { const i = ri(1, 3); ask = xs[i]; ys[i] = null; }
      else { xs = [1, 2, 3]; ys = xs.map(x => ev(a, b, x)); ask = 10; }
      const answer = ev(a, b, ask);
      return { type: 'num', ans: answer, correct: String(answer),
        html: '<p>The table shows a linear relationship. ' + (l === 2 ? 'Calculate <b>y</b> when <b>x = 10</b>.' : 'Fill in the missing value (<b>?</b>).') + '</p>' + tbl(xs, ys),
        hint: 'Find the gradient: the change in y for each step of 1 in x. ' + (l === 2 ? 'Then count on, or first find the formula y = mx + b.' : 'Use it to fill the gap.'),
        steps: 'Gradient: y changes by ' + f(a) + ' for each step of 1 in x. At x = ' + ask + ': y = ' + f(answer) + '.' };
    },
    function findFormula(l) {   // gradient + y-intercept (Frank, 2026-11-18: no Kern-style pattern formulas)
      const a = l === 0 ? ri(1, 4) : nz(-4, 4), b = ri(-5, 6), xs = l === 0 ? [0, 1, 2, 3, 4] : l === 1 ? [1, 2, 3, 4, 5] : [1, 3, 5, 7, 9];   // spicy: x goes up 2 each step, and no x = 0
      const dx = xs[1] - xs[0], x0 = xs[0], y0 = ev(a, b, x0), y1 = ev(a, b, xs[1]);
      const grad = 'Gradient: m = change in y : change in x = (' + f(y1) + ' − ' + par(y0) + ') : (' + xs[1] + ' − ' + x0 + ') = ' + f(y1 - y0) + ' : ' + dx + ' = ' + f(a) + '.';
      const icpt = x0 === 0 ? 'y-intercept: at x = 0, y = ' + f(b) + ', so b = ' + f(b) + '.' :
        'y-intercept: put the point ' + pt(x0, y0) + ' in y = ' + linTxt(a, 0) + ' + b: ' + f(y0) + ' = ' + f(a * x0) + ' + b, so b = ' + f(y0) + ' − ' + par(a * x0) + ' = ' + f(b) + '.';
      return { type: 'multi', fields: ['gradient m', 'y-intercept b'], ans: [a, b], correct: [String(a), String(b)],
        html: '<p>This table belongs to a linear relationship <b>y = mx + b</b>. Find the <b>gradient m</b> and the <b>y-intercept b</b>.</p>' + tbl(xs, xs.map(x => ev(a, b, x))),
        hint: 'Gradient m = change in y : change in x. y-intercept b = the y-value at x = 0' + (x0 === 0 ? '.' : '. x = 0 is not in the table: put one point in y = mx + b and calculate b.'),
        steps: grad + '<br>' + icpt + '<br>y = ' + linTxt(a, b) };
    },
    function changePer(l) {
      const a = nz(-6, 6), b = ri(-8, 8), down = l === 2 && Math.random() < .5, v = down ? 'down 1' : 'up 1';
      return { type: 'num', ans: down ? -a : a, correct: String(down ? -a : a),
        html: '<p>Given: <b>y = ' + linTxt(a, b) + '</b>. By how much does <b>y</b> change when <b>x goes ' + v + '</b>? (A decrease is a negative number.)</p>',
        hint: 'Look at the gradient: the number in front of x.', steps: 'The gradient (the number in front of x) is ' + f(a) + '. ' + (down ? 'Going down 1 gives the opposite: ' + f(-a) + '.' : 'So y changes by ' + f(a) + '.') };
    },
    function growth(l) {
      const a = nz(-5, 5), b = ri(0, 9);
      const opts = ['y increases', 'y decreases', 'y stays the same'];
      const ans = a > 0 ? 0 : 1;
      return { type: 'choice', opts: opts.slice(0, 2), ans, correct: ans,
        html: '<p>Given: <b>y = ' + linTxt(a, b) + '</b>. When <b>x gets bigger</b>, what happens to <b>y</b>?</p>',
        hint: 'Is the gradient (the number in front of x) positive or negative?', steps: 'The gradient is ' + f(a) + (a > 0 ? ' (positive): y increases.' : ' (negative): y decreases.') };
    }
  ];

  /* ---------- added 2026-12-21: question types from the 1HVT ch3 test (PW CH3 2627) that the page did not practise ---------- */
  G['3.1'].push(
    function plotPoints(l) {   // test: 'Plot the points P(−3, 2), Q(1½, 3), R(4, −1) and S(−2, −3)'
      const n = l === 0 ? 3 : 4, halves = l === 0 ? 0 : l === 1 ? 1 : 2, names = ['P', 'Q', 'R', 'S'], quads = shuffle([[1, 1], [-1, 1], [-1, -1], [1, -1]]), P = [];
      for (let i = 0; i < n; i++) {
        let x, y, key;
        do { x = quads[i][0] * ri(1, 4); y = quads[i][1] * ri(1, 4);
          if (i < halves) { if (Math.random() < .5) x -= Math.sign(x) * 0.5; else y -= Math.sign(y) * 0.5; }
          key = x + ',' + y; } while (P.some(p => p[0] + ',' + p[1] === key));
        P.push([x, y]);
      }
      const order = shuffle(P), half = halves > 0, k = half ? 2 : 1, t = order.map(p => [p[0] * k, p[1] * k]);
      return { type: 'click', targets: t, ans: t, correct: t, reveal: { pts: t, segs: [] },
        ansText: order.map((p, i) => names[i] + pth(p[0], p[1])).join(', '),
        html: '<p>Plot the points ' + order.map((p, i) => (i === order.length - 1 ? 'and ' : '') + '<b>' + names[i] + pth(p[0], p[1]) + '</b>').join(', ').replace(/, and /, ' and ') + ' in the coordinate system. (Click again to remove a point.)' + (half ? ' The thin lines are halfway between the grid lines.' : '') + '</p>' + grid({ xmin: -5, xmax: 5, ymin: -5, ymax: 5, click: true, half, u: half ? 34 : 26 }),
        hint: 'For each point: start at the origin, go left or right first (x), then up or down (y).' + (half ? ' A coordinate like 1½ is halfway between 1 and 2.' : ''),
        steps: order.map((p, i) => names[i] + ': ' + (p[0] >= 0 ? fh(p[0]) + ' right' : fh(-p[0]) + ' left') + ', ' + (p[1] >= 0 ? fh(p[1]) + ' up' : fh(-p[1]) + ' down')).join('<br>') };
    },
    function vocab(l) {   // test assignment 1: match words with meanings (book VOCABULARY boxes 3.1-3.4)
      const W = [['origin', 'the point (0, 0), where the x-axis and the y-axis intersect'], ['gridpoint', 'a point whose coordinates are both integers'],
        ['quadrant', 'one of the four parts of a coordinate system'], ['parabola', 'the graph of a quadratic relationship'],
        ['ordered pair', 'two numbers in brackets, (x, y), that give the position of a point'], ['vertex', 'the lowest or highest point of a parabola'],
        ['table of values', 'a table with x-values and the y-values that belong to them'], ['linear relationship', 'a relationship whose graph is a straight line'],
        ['x-coordinate', 'the first number of an ordered pair: how far to the left or right'], ['y-coordinate', 'the second number of an ordered pair: how far up or down']];
      const four = shuffle(W).slice(0, 4);
      if (l < 2) {
        const w = four[0], askWord = l === 1 && Math.random() < .6, opts = shuffle(four.map(x => askWord ? x[0] : x[1])), right = askWord ? w[0] : w[1];
        return { type: 'choice', opts, ans: opts.indexOf(right), correct: opts.indexOf(right),
          html: askWord ? '<p>Which word means: <b>' + w[1] + '</b>?</p>' : '<p>What does <b>' + w[0] + '</b> mean?</p>',
          hint: 'Think of an example. ' + (w[0] === 'origin' ? 'Where do the axes cross?' : 'Use the VOCABULARY box of the paragraph.'), steps: '<b>' + w[0] + '</b>: ' + w[1] + '.' };
      }
      const L = 'ABCD', mean = shuffle(four.map((_, i) => i)), right = four.map((_, i) => (i + 1) + '-' + L[mean.indexOf(i)]).join(', ');   // mean[j] = word index shown at letter j
      const wrongs = new Set(); let tries = 0;
      while (wrongs.size < 3 && tries++ < 200) { const pm = shuffle([0, 1, 2, 3]), t = four.map((_, i) => (i + 1) + '-' + L[pm[i]]).join(', '); if (t !== right) wrongs.add(t); }
      const opts = shuffle([right].concat(Array.from(wrongs)));
      return { type: 'choice', opts, ans: opts.indexOf(right), correct: opts.indexOf(right), noStep: true,
        html: '<p>Match each word with its meaning.</p><table class="tbl"><tr><th>Word</th><th>Meaning</th></tr>' + four.map((w, i) => '<tr><td>' + (i + 1) + ' ' + w[0] + '</td><td style="text-align:left">' + L[i] + ' ' + four[mean[i]][1] + '</td></tr>').join('') + '</table>',
        hint: 'Start with the word you are surest about, then cross off that meaning.', steps: four.map((w, i) => (i + 1) + ' ' + w[0] + ' = ' + L[mean.indexOf(i)] + ': ' + w[1]).join('<br>') };
    }
  );
  const sqStep = (a, c, x) => {   // "2 · (−3)² + 1 = 2 · 9 + 1 = 18 + 1 = 19": square first
    const x2 = x * x, ax = a * x2, y = ax + c, cT = v => v ? (v < 0 ? ' − ' : ' + ') + Math.abs(v) : '';
    const first = (a === 1 ? par(x) : a === -1 ? '−(' + f(x) + ')' : f(a) + ' · ' + par(x)) + '²' + cT(c), second = (a === 1 ? '' : a === -1 ? '−' : f(a) + ' · ') + x2 + cT(c);
    const chain = [first, second]; if (Math.abs(a) !== 1 && c) chain.push(f(ax) + cT(c)); chain.push(f(y));
    return chain.filter((v, i) => i === 0 || v !== chain[i - 1]).join(' = ');
  };
  G['3.2'].push(
    function substQuad(l) {   // test 2b: y = 2x² + 1 at x = 3 (square first, not (2·3)²)
      const a = l === 0 ? 1 : l === 1 ? pick([1, 2, 3]) : pick([2, 3, -1, -2]), c = l === 0 ? ri(0, 6) : nz(-9, 9), x = l === 0 ? ri(1, 5) : l === 1 ? nz(-4, 4) : -ri(2, 4);
      const front = l === 2 && a < 0 && c > 0 && Math.random() < .5, ftxt = front ? c + ' − ' + (a === -1 ? '' : Math.abs(a)) + 'x²' : quadTxt(a, c), y = a * x * x + c;
      return { type: 'num', ans: y, correct: String(y), needStep: true,
        html: '<p>Consider the formula <b>y = ' + ftxt + '</b>. Calculate the <b>y-coordinate</b> that corresponds to <b>x = ' + f(x) + '</b>.</p>',
        hint: 'Replace x by ' + par(x) + '. Square first, then multiply, then add or subtract. ' + (x < 0 ? 'A negative number squared is positive: ' + par(x) + '² = ' + par(x) + ' · ' + par(x) + ' = ' + x * x + '.' : (Math.abs(a) !== 1 ? 'Careful: ' + a + ' · ' + x + '² is not (' + a + ' · ' + x + ')².' : '')),
        steps: 'y = ' + sqStep(a, c, x) };
    }
  );
  G['3.3'].push(
    function quadTable(l) {   // test 3a / book 3.4 ex. 63: complete the table of a quadratic formula, x from −3 to 3
      const a = l === 0 ? 1 : l === 1 ? pick([1, 1, 2]) : pick([-1, 2, -2, -1]), c = l === 0 ? ri(0, 4) : ri(-5, 9), xs = l === 0 ? [-2, -1, 0, 1, 2] : [-3, -2, -1, 0, 1, 2, 3];
      const front = a < 0 && c > 0 && Math.random() < .5, ftxt = front ? c + ' − ' + (a === -1 ? '' : Math.abs(a)) + 'x²' : quadTxt(a, c), fn = x => a * x * x + c;
      return { type: 'multi', fields: xs.map(x => 'y at x = ' + f(x)), ans: xs.map(fn), correct: xs.map(x => String(fn(x))),
        html: '<p>Consider the formula <b>y = ' + ftxt + '</b>. Complete the table.</p>' + tbl(xs, xs.map(() => null)),
        hint: 'Do the same calculation for every x. Square first: (−3)² = (−3) · (−3) = 9, so a negative x gives the same square as the positive x. The table is symmetric around x = 0.',
        steps: xs.map(x => 'x = ' + f(x) + ': y = ' + sqStep(a, c, x)).join('<br>') };
    },
    function plotParabola(l) {   // test 3b / book 3.3 ex. 45, 3.4 ex. 64: draw the graph of a quadratic formula
      const a = l === 2 ? pick([-1, 2]) : 1, xs = l === 0 || a === 2 ? [-2, -1, 0, 1, 2] : [-3, -2, -1, 0, 1, 2, 3];
      const c = a === 1 ? (l === 0 ? ri(-2, 2) : ri(-5, 1)) : a === 2 ? ri(-4, 1) : ri(3, 9), fn = x => a * x * x + c, t = xs.map(x => [x, fn(x)]);
      const ys = t.map(p => p[1]), ymin = Math.min(-1, Math.min(...ys) - 1), ymax = Math.max(1, Math.max(...ys) + 1), segs = [];
      for (let x = xs[0]; x < xs[xs.length - 1] - 1e-9; x += 0.25) segs.push({ a: [x, fn(x)], b: [x + 0.25, fn(x + 0.25)], solid: true, w: 2 });
      return { type: 'click', targets: t, ans: t, correct: t, reveal: { pts: t, segs },
        ansText: t.map(p => pt(p[0], p[1])).join(', ') + ', joined by a smooth curve',
        html: '<p>Draw the graph of <b>y = ' + quadTxt(a, c) + '</b>. ' + (l === 0 ? 'Here is the table of values. Click its ' + xs.length + ' points.</p>' + tbl(xs, ys) : 'First make a table for x = ' + f(xs[0]) + ' to ' + f(xs[xs.length - 1]) + ', then click the ' + xs.length + ' points.</p>') + grid({ xmin: -4, xmax: 4, ymin, ymax, click: true, u: 22 }),
        hint: (l === 0 ? 'Every column of the table is a point: the first one is ' + pt(t[0][0], t[0][1]) + '. ' : 'Make a table of values first. Square first, then multiply and add. ') + (a > 0 ? 'The vertex is the lowest point, at x = 0.' : 'The vertex is the highest point, at x = 0.') + ' On paper you then join the points with a smooth curve, not with straight pieces.',
        steps: t.map(p => 'x = ' + f(p[0]) + ': y = ' + sqStep(a, c, p[0])).join('<br>') + '<br>Plot these points and join them with a smooth curve: a parabola that opens ' + (a > 0 ? 'upwards' : 'downwards') + ', vertex ' + pt(0, c) + '.' };
    }
  );

  /* 3.5 Relations in context */
  const CTX = [
    { t: (s, r) => 'A taxi has a start price of €' + s + ' and costs €' + r + ' for every km.', v: 'k', y: 'C', xn: 'km', yn: 'cost (€)', sn: 'the start price', rn: 'the price per km' },
    { t: (s, r) => 'A gym has a joining fee of €' + s + ' and costs €' + r + ' per month.', v: 'm', y: 'C', xn: 'months', yn: 'cost (€)', sn: 'the joining fee', rn: 'the price per month' },
    { t: (s, r) => 'A plant is ' + s + ' cm tall. It grows ' + r + ' cm every week.', v: 'w', y: 'H', xn: 'weeks', yn: 'height (cm)', sn: 'the height at the start', rn: 'the growth per week' },
    { t: (s, r) => 'A tank holds ' + s + ' litres of water. Every minute ' + r + ' litres are added.', v: 't', y: 'V', xn: 'minutes', yn: 'volume (litres)', sn: 'the water at the start', rn: 'the water added per minute' }
  ];
  const cf = (c, s, r) => c.y + ' = ' + r + c.v + ' + ' + s;   // slope-intercept order: rate · v + start
  const kTxt = (a, b) => (a === 1 ? '' : a) + 'k' + (b ? ' + ' + b : '');   // "2k + 5", "k + 5"
  G['3.5'] = [
    function formulaFromText(l) {
      const c = pick(CTX), s = ri(2, 12); let r = ri(2, 6); while (r === s) r = ri(2, 6);
      const right = cf(c, s, r);
      const wrong = [c.y + ' = ' + s + c.v + ' + ' + r, c.y + ' = ' + (s + r) + c.v, c.y + ' = ' + r + c.v];
      const order = shuffle([right].concat(wrong));
      return { type: 'choice', opts: order, ans: order.indexOf(right), correct: order.indexOf(right),
        html: '<p>' + c.t(s, r) + ' Which formula gives the ' + c.yn.split(' ')[0] + ' <b>' + c.y + '</b> after <b>' + c.v + '</b> ' + c.xn + '?</p>',
        hint: 'Write it as ' + c.y + ' = m' + c.v + ' + b. The gradient m is the amount per ' + c.xn.replace(/s$/, '') + '. The y-intercept b is the value at the start (' + c.v + ' = 0).',
        steps: 'Gradient (per ' + c.xn.replace(/s$/, '') + '): ' + r + '. y-intercept (start): ' + s + '. So ' + right + '.' };
    },
    function valueAt(l) {
      if (l >= 2) {   // spicy: the difference between two values
        const c = pick(CTX), s = ri(2, 12), r = ri(3, 9), x1 = ri(3, 9), x2 = x1 + ri(4, 12), A = s + r * x1, B = s + r * x2;
        return { type: 'num', ans: B - A, correct: String(B - A), needStep: true, subs: [],
          html: '<p>' + c.t(s, r) + ' The formula is <b>' + cf(c, s, r) + '</b>. How much bigger is ' + c.y + ' when ' + c.v + ' = ' + x2 + ' than when ' + c.v + ' = ' + x1 + '?</p>',
          hint: 'Calculate ' + c.y + ' two times. Then subtract.', steps: c.v + ' = ' + x2 + ': ' + r + ' · ' + x2 + ' + ' + s + ' = ' + B + '<br>' + c.v + ' = ' + x1 + ': ' + r + ' · ' + x1 + ' + ' + s + ' = ' + A + '<br>Difference: ' + B + ' − ' + A + ' = ' + (B - A) + '<br>(Shorter: ' + (x2 - x1) + ' · ' + r + ' = ' + (B - A) + '.)' };
      }
      const c = pick(CTX), s = ri(2, 12), r = ri(2, 7), x = l === 0 ? ri(2, 5) : ri(3, 15);
      return { type: 'num', ans: s + r * x, correct: String(s + r * x),
        html: '<p>' + c.t(s, r) + ' The formula is <b>' + cf(c, s, r) + '</b>. Calculate ' + c.y + ' when <b>' + c.v + ' = ' + x + '</b>.</p>',
        hint: 'Put ' + c.v + ' = ' + x + ' in the formula. Multiply first.', steps: c.y + ' = ' + r + ' · ' + x + ' + ' + s + ' = ' + (r * x) + ' + ' + s + ' = ' + (s + r * x) };
    },
    function timeFor(l) {
      const c = pick(CTX), sp = l >= 2, s = ri(2, 12), r = sp ? ri(1, 6) + pick([0.25, 0.75]) : ri(2, 7), x = ri(3, 14), tot = Math.round((s + r * x) * 100) / 100;   // spicy: decimals and you write the formula yourself
      return { type: 'num', ans: x, correct: String(x), needStep: true,
        html: '<p>' + c.t(s, r) + (sp ? ' Write a formula for <b>' + c.y + '</b> with the variable <b>' + c.v + '</b>' + ' (' + c.xn + '). For which ' + c.v + ' is <b>' + c.y + ' = ' + tot + '</b>?</p>' : ' The formula is <b>' + cf(c, s, r) + '</b>. For which ' + c.v + ' is <b>' + c.y + ' = ' + tot + '</b>?</p>'),
        hint: (sp ? 'First write the formula: ' + c.y + ' = ' + r + c.v + ' + ' + s + '. ' : '') + back(r, s, tot, c.v).hint, steps: (sp ? 'The formula is ' + cf(c, s, r) + '.<br>' : '') + back(r, s, tot, c.v).steps };
    },
    function meaning(l) {
      const c = pick(CTX), s = ri(2, 12), r = ri(2, 7), askStart = Math.random() < .5;
      if (l >= 2) {   // spicy: what does a number in a worked-out calculation mean?
        const x = ri(3, 12), tot = s + r * x; if (new Set([s, r, x, tot]).size < 4) return G['3.5'].find(g => g.name === 'meaning')(l);   // every number stands for one thing
        const askX = Math.random() < .5, what = 'the ' + c.yn.replace(/ \(.*\)/, '') + ' after ' + x + ' ' + c.xn;
        const o2 = [c.sn, c.rn, 'the number of ' + c.xn, what], a2 = askX ? 2 : 3;
        return { type: 'choice', opts: o2, ans: a2, correct: a2,
          html: '<p>' + c.t(s, r) + ' The formula is <b>' + cf(c, s, r) + '</b>. Tom calculates <b>' + c.y + ' = ' + r + ' × ' + x + ' + ' + s + ' = ' + tot + '</b>. What does the number <b>' + (askX ? x : tot) + '</b> mean?</p>',
          hint: 'Look at where the number is in the formula: ' + c.v + ' stands for the number of ' + c.xn + ', ' + c.y + ' is the result.',
          steps: askX ? x + ' is put in for ' + c.v + ', so it is the number of ' + c.xn + '.' : tot + ' is the result ' + c.y + ' for ' + c.v + ' = ' + x + ', so it is ' + what + '.' };
      }
      if (s === r) return G['3.5'].find(g => g.name === 'meaning')(l);   // the same number twice: you cannot see which one is meant
      const opts = [c.sn, c.rn, 'the total after ' + c.xn];
      const ans = askStart ? 0 : 1;
      return { type: 'choice', opts, ans, correct: ans,
        html: '<p>' + c.t(s, r) + ' The formula is <b>' + cf(c, s, r) + '</b>. What does the number <b>' + (askStart ? s : r) + '</b> mean?</p>',
        hint: askStart ? 'This is the y-intercept: the value of ' + c.y + ' when ' + c.v + ' = 0.' : 'This is the gradient: it is multiplied by ' + c.v + ', so it is what you get for each step.',
        steps: (askStart ? s + ' is the y-intercept: when ' + c.v + ' = 0, ' + c.y + ' = ' + s + '. So ' + s + ' is ' + c.sn + '.' : r + ' is the gradient: it is multiplied by ' + c.v + '. So it is ' + c.rn + '.') };
    },
    function breakEven(l) {
      const x0 = ri(2, 8), a1 = ri(1, 3), a2 = a1 + ri(1, 3), b2 = ri(0, 6), b1 = b2 + (a2 - a1) * x0;
      if (l === 0) {
        const x = ri(1, 3), ca = ev(a1, b1, x), cb = ev(a2, b2, x), cheaper = ca < cb ? 0 : 1;
        if (ca === cb) return G['3.5'][4](l);
        return { type: 'choice', opts: ['Plan A', 'Plan B'], ans: cheaper, correct: cheaper,
          html: '<p>Plan A: <b>C = ' + kTxt(a1, b1) + '</b>. Plan B: <b>C = ' + kTxt(a2, b2) + '</b> (C in €, k in km). Which plan is cheaper for <b>k = ' + x + '</b>?</p>',
          hint: 'Calculate C for both plans with k = ' + x + '.', steps: 'A: ' + (a1 === 1 ? '' : a1 + ' · ') + x + ' + ' + b1 + ' = ' + ca + '<br>B: ' + (a2 === 1 ? '' : a2 + ' · ') + x + ' + ' + b2 + ' = ' + cb };
      }
      return { type: 'num', ans: x0, correct: String(x0),
        html: '<p>Plan A: <b>C = ' + kTxt(a1, b1) + '</b>. Plan B: <b>C = ' + kTxt(a2, b2) + '</b>. For which <b>k</b> do both plans cost the same?</p>',
        hint: 'Make the two costs equal: ' + kTxt(a1, b1) + ' = ' + kTxt(a2, b2) + '. Or make a table for k = 1, 2, 3, … and look for equal values.',
        steps: 'Try k = ' + x0 + ': A = ' + (b1 + a1 * x0) + ' and B = ' + (b2 + a2 * x0) + '. They are equal, so k = ' + x0 + '.' };
    },
    function squareArea(l) {
      const side = ri(2, 9), mode = l === 0 ? 0 : ri(0, 1);
      if (mode === 0) return { type: 'num', ans: side * side, correct: String(side * side),
        html: '<p>The area of a square with side <b>s</b> cm is <b>A = s²</b>. Calculate <b>A</b> when <b>s = ' + side + '</b>.</p>',
        hint: 's² means s · s.', steps: 'A = ' + side + ' · ' + side + ' = ' + side * side };
      const h0 = pick([20, 45, 80]), t = ri(1, 2), hh = h0 - 5 * t * t;
      return { type: 'num', ans: hh, correct: String(hh),
        html: '<p>A stone falls from a tower of ' + h0 + ' m. The height is <b>h = ' + h0 + ' − 5t²</b> (h in metres, t in seconds). How high is the stone after <b>t = ' + t + '</b> second' + (t === 1 ? '' : 's') + '?</p>',
        hint: 'Do t² first, then multiply by 5, then subtract from ' + h0 + '.', steps: 'h = ' + h0 + ' − 5 · ' + t + '² = ' + h0 + ' − ' + 5 * t * t + ' = ' + hh };
    }
  ];

  const XG = {};   // extra spicy generators per section
  /* ---------- Extra spicy (level 4): challenge questions ---------- */
  XG['3.1'] = [
    function mirror(l) {   // challenge only since the 2026-11-10 guide: reflections were only in 3.1 Exploring & investigating (ex 16-19), which the guide skips
      const x = nz(-6, 6), y = nz(-6, 6);
      const modes = l === 0 ? ['x'] : l === 1 ? ['x', 'y'] : ['x', 'y', 'o'];
      const m = pick(modes);
      const nm = { x: 'the x-axis', y: 'the y-axis', o: 'the origin (0, 0)' }[m];
      const a = m === 'x' ? [x, -y] : m === 'y' ? [-x, y] : [-x, -y];
      return { type: 'point', ans: a, correct: pt(a[0], a[1]),
        html: '<p>Point <b>A = ' + pt(x, y) + '</b> is reflected in ' + nm + '. What are the coordinates of the image A′?</p>' + (l === 0 ? grid({ xmin: -6, xmax: 6, ymin: -6, ymax: 6, pts: [{ x, y, label: 'A' }] }) : ''),
        hint: m === 'x' ? 'Reflecting in the x-axis: the x-coordinate stays, the y-coordinate becomes the opposite number (3 becomes −3, −3 becomes 3). Example: (2, 3) becomes (2, −3).' : m === 'y' ? 'Reflecting in the y-axis: the y-coordinate stays, the x-coordinate becomes the opposite number. Example: (2, 3) becomes (−2, 3).' : 'Reflecting in the origin: both numbers become their opposite. Example: (2, 3) becomes (−2, −3).',
        steps: 'A′ = ' + pt(a[0], a[1]) + '.' };
    },
    function parallelogram() {
      let A, B, C, D, n = 0;
      do { A = [ri(-5, 3), ri(-5, 3)]; B = [A[0] + ri(2, 5), A[1] + ri(-1, 2)]; const v = [ri(-3, 3), ri(2, 4)]; C = [B[0] + v[0], B[1] + v[1]]; D = [A[0] + v[0], A[1] + v[1]]; n++; }
      while (n < 300 && ![A, B, C, D].every(p => Math.abs(p[0]) <= 7 && Math.abs(p[1]) <= 7));
      return { type: 'point', ans: D, correct: pt(D[0], D[1]),
        html: '<p>ABCD is a parallelogram with <b>A = ' + pt(A[0], A[1]) + '</b>, <b>B = ' + pt(B[0], B[1]) + '</b> and <b>C = ' + pt(C[0], C[1]) + '</b>. What are the coordinates of <b>D</b>?</p>' + grid({ xmin: -8, xmax: 8, ymin: -8, ymax: 8, pts: [{ x: A[0], y: A[1], label: 'A' }, { x: B[0], y: B[1], label: 'B' }, { x: C[0], y: C[1], label: 'C' }] }),
        hint: 'In a parallelogram the sides AD and BC are equal and parallel. Go from B to C (count the steps), and do the same steps from A.',
        steps: 'From B to C: ' + f(C[0] - B[0]) + ' in x and ' + f(C[1] - B[1]) + ' in y. From A: D = ' + pt(D[0], D[1]) + '.' };
    },
    function twoReflections() {
      const x = nz(-6, 6), y = nz(-6, 6), first = Math.random() < .5 ? 'y' : 'x';
      const B = first === 'y' ? [-x, y] : [x, -y], C = first === 'y' ? [B[0], -B[1]] : [-B[0], B[1]];
      return { type: 'point', ans: C, correct: pt(C[0], C[1]),
        html: '<p>Point <b>A = ' + pt(x, y) + '</b> is reflected in the <b>' + first + '-axis</b>. The image B is then reflected in the <b>' + (first === 'y' ? 'x' : 'y') + '-axis</b>. What are the coordinates of the final image C?</p>',
        hint: 'Do it in two steps. Reflecting in the y-axis turns x into its opposite number. Reflecting in the x-axis turns y into its opposite number. Example: (2, 3) → y-axis → (−2, 3) → x-axis → (−2, −3).',
        steps: 'B = ' + pt(B[0], B[1]) + ', so C = ' + pt(C[0], C[1]) + '.' };
    }
  ];
  XG['3.2'] = [
    function solveNeg() {
      const a = pick([-5, -4, -3, -2, 2, 3, 4]), b = ri(-8, 8), x = ri(-6, 6), y = a * x + b;
      const bk = back(a, b, y);
      return { type: 'num', ans: x, correct: String(x), needStep: true,
        html: '<p>Given: <b>y = ' + linTxt(a, b) + '</b>. For which <b>x</b> is <b>y = ' + f(y) + '</b>?</p>',
        hint: bk.hint, steps: bk.steps };
    },
    function howManyOn() {
      const a = nz(-3, 3), b = ri(-5, 5), pts = [], on = [];
      for (let i = 0; i < 4; i++) { let x; do x = ri(-4, 4); while (pts.some(p => p[0] === x)); const hit = Math.random() < .5; const y = ev(a, b, x) + (hit ? 0 : pick([-2, -1, 1, 2])); pts.push([x, y]); if (hit) on.push(1); }
      return { type: 'num', ans: on.length, correct: String(on.length),
        html: '<p>How many of the points <b>' + pts.map(p => pt(p[0], p[1])).join(', ') + '</b> lie on the graph of <b>y = ' + linTxt(a, b) + '</b>?</p>',
        hint: 'Put the x of each point in the formula. Is the y you get equal to the y of the point?',
        steps: pts.map(p => pt(p[0], p[1]) + ': y = ' + subStep(a, b, p[0]) + (ev(a, b, p[0]) === p[1] ? ' ✓' : ' ✗ (not ' + f(p[1]) + ')')).join('<br>') + '<br>Answer: ' + on.length };
    }
  ];
  XG['3.3'] = [
    function formulaFromPoints() {
      const a = nz(-3, 3), b = ri(-5, 5), x1 = ri(-3, 1), x2 = x1 + ri(1, 3), P = [x1, ev(a, b, x1)], Q = [x2, ev(a, b, x2)];
      return { type: 'multi', fields: ['gradient m', 'y-intercept b'], ans: [a, b], correct: [String(a), String(b)],
        html: '<p>A straight line <b>y = mx + b</b> goes through <b>' + pt(P[0], P[1]) + '</b> and <b>' + pt(Q[0], Q[1]) + '</b>. Find the <b>gradient m</b> and the <b>y-intercept b</b>.</p>' + grid({ xmin: -6, xmax: 6, ymin: -9, ymax: 9, pts: [{ x: P[0], y: P[1] }, { x: Q[0], y: Q[1] }] }),
        hint: 'Gradient m = change in y : change in x. Then put one point in y = mx + b to find the y-intercept b.',
        steps: 'Gradient: m = (' + f(Q[1]) + ' − ' + par(P[1]) + ') : (' + f(x2) + ' − ' + par(x1) + ') = ' + f(Q[1] - P[1]) + ' : ' + (x2 - x1) + ' = ' + f(a) + '.<br>y-intercept: put ' + pt(P[0], P[1]) + ' in y = ' + linTxt(a, 0) + ' + b: ' + f(P[1]) + ' = ' + f(a * x1) + ' + b, so b = ' + f(P[1]) + ' − ' + par(a * x1) + ' = ' + f(b) + '.<br>y = ' + linTxt(a, b) };
    },
    function whereCrossesX() {
      const a = pick([2, 4, -2, -4, 6]), x0 = (2 * ri(-5, 4) + 1) / 2, b = -a * x0;
      return { type: 'num', ans: x0, correct: String(x0),
        html: '<p>The graph of <b>y = ' + linTxt(a, b) + '</b> crosses the <b>x-axis</b>. At which <b>x</b>?</p>',
        needStep: true, hint: 'On the x-axis y = 0. So: for which x is y = 0? ' + back(a, b, 0).hint, steps: 'On the x-axis y = 0.<br>' + back(a, b, 0).steps };
    }
  ];
  XG['3.4'] = [
    function farValue() {
      const a = nz(-4, 4), b = ri(-6, 6), x1 = ri(0, 3), x2 = x1 + ri(2, 4), x3 = x2 + ri(3, 6);
      return { type: 'num', ans: ev(a, b, x3), correct: String(ev(a, b, x3)),
        html: '<p>The table is <b>linear</b> (the points are on a straight line). Find the missing value.</p>' + tbl([x1, x2, x3], [ev(a, b, x1), ev(a, b, x2), null]),
        hint: 'Find the gradient: (change in y) : (change in x). Then continue to the new x.',
        steps: 'Gradient: (' + f(ev(a, b, x2)) + ' − ' + par(ev(a, b, x1)) + ') : ' + (x2 - x1) + ' = ' + f(a) + ' per 1 in x. From x = ' + x2 + ' to x = ' + x3 + ' is ' + (x3 - x2) + ' steps: ' + f(ev(a, b, x2)) + ' + ' + (x3 - x2) + ' · ' + par(a) + ' = ' + f(ev(a, b, x3)) + '.' };
    },
    function whichIsLinear() {   // four tables: a question with only two choices never comes up at Extra spicy
      const a = nz(-3, 3), b = ri(-4, 4), xs = [0, 1, 2, 3, 4], good = xs.map(x => ev(a, b, x)), c = ri(-3, 3), s = pick([1, -1]);
      const lin = t => t.every((y, i) => !i || y - t[i - 1] === t[1] - t[0]); let one, two, three;
      do { const m = nz(-3, 3), k = ri(1, 3), n = ri(-4, 4); one = xs.map(x => m * x + n); one[k + 1] += pick([-2, -1, 1, 2]); } while (lin(one));   // one value is wrong
      two = xs.map(x => s * x * x + c);   // a parabola
      do { const m = nz(-3, 3), n = ri(-4, 4); three = xs.map(x => m * x + n + (x > 2 ? (x - 2) * pick([1, -1]) : 0)); } while (lin(three));   // another gradient from x = 2
      const T = shuffle([good, one, two, three]), ans = T.indexOf(good);
      return { type: 'choice', opts: T.map(t => tbl(xs, t)), ans, correct: ans,
        html: '<p>Which table is <b>linear</b>?</p>',
        hint: 'In a linear table y changes by the same amount for every step of 1 in x. Check the differences.',
        steps: 'In that table y changes by ' + f(a) + ' every step. In the other tables the steps are not all the same.' };
    }
  ];
  XG['3.5'] = [
    function equalCost() {
      const x0 = ri(3, 9), a1 = ri(1, 3), a2 = a1 + ri(1, 3), b2 = ri(0, 6), b1 = b2 + (a2 - a1) * x0, cost = b1 + a1 * x0;
      return { type: 'multi', fields: ['k (km)', 'cost in €'], ans: [x0, cost], correct: [String(x0), String(cost)],
        html: '<p>Taxi A: <b>C = ' + kTxt(a1, b1) + '</b>. Taxi B: <b>C = ' + kTxt(a2, b2) + '</b> (C in €, k in km). For some distance both taxis cost the same. Find that distance and the cost.</p>',
        hint: 'Make a table for k = 1, 2, 3, … for both taxis, or solve ' + kTxt(a1, b1) + ' = ' + kTxt(a2, b2) + '.',
        steps: 'At k = ' + x0 + ': A = ' + (a1 === 1 ? '' : a1 + ' · ') + x0 + ' + ' + b1 + ' = ' + cost + ' and B = ' + (a2 === 1 ? '' : a2 + ' · ') + x0 + ' + ' + b2 + ' = ' + cost + '. Same cost: €' + cost + ' at ' + x0 + ' km.' };
    },
    function candle() {
      const r = ri(2, 5), t1 = ri(1, 3), t2 = t1 + ri(2, 4), H0 = r * t2 + ri(4, 25), h1 = H0 - r * t1, h2 = H0 - r * t2;
      return { type: 'num', ans: H0, correct: String(H0),
        html: '<p>A candle burns down at a constant speed. After <b>' + t1 + ' hour' + (t1 > 1 ? 's' : '') + '</b> it is <b>' + h1 + ' cm</b> tall. After <b>' + t2 + ' hours</b> it is <b>' + h2 + ' cm</b> tall. How tall was the candle at the start (at 0 hours)? (Give the number of cm.)</p>',
        hint: 'First find the gradient: how many cm the candle loses per hour. The height at 0 hours is the y-intercept.',
        steps: 'Loss per hour: (' + h1 + ' − ' + h2 + ') : ' + (t2 - t1) + ' = ' + r + ' cm. Back to 0 hours: ' + h1 + ' + ' + t1 + ' · ' + r + ' = ' + H0 + ' cm.' };
    }
  ];

  /* the book teaches parabolas (vertex, opens upwards/downwards) in 3.4 Linear and quadratic relationships (Kern 1HVTTO, Dec 2026) */
  ['vertex', 'shape'].forEach(n => { const i = G['3.3'].findIndex(f => f.name === n); if (i >= 0) G['3.4'].push(G['3.3'].splice(i, 1)[0]); });
  const SECTIONS = [
    { id: '3.1', title: '3.1 The coordinate system', sub: 'x- and y-coordinates, ordered pairs, plotting points, quadrants' },
    { id: '3.2', title: '3.2 Relationships', sub: 'Relationships, formulas, table of values and graph' },
    { id: '3.3', title: '3.3 Formulas and graphs', sub: 'Working with formulas, drawing graphs' },
    { id: '3.4', title: '3.4 Linear and quadratic relationships', sub: 'Linear relationships (increasing, decreasing), quadratic relationships (parabola, vertex)' },
    { id: '3.5', title: '3.5 Variables', sub: 'Other types of relationships, variables, tables of values and graphs · extra, not in the ch3 test' }
  ];

  /* ---------- NX glue ---------- */
  const __gradeOld = (q, u) => {   // grading of the older engine for the question types NX does not know
    if (q.type === 'proto') return typeof u === 'number' && Math.abs(u - q.target) <= q.tol;
    if (q.type === 'click' && q.rel) {   // parallel/perpendicular line: any number of clicked points (at least the number asked), all on one line in the right direction
      const pts = Array.isArray(u) ? u : [], d = q.dir, e = q.rel === 'perp' ? [-d[1], d[0]] : d;
      const word = q.rel === 'perp' ? 'perpendicular' : 'parallel', no = msg => ({ ok: false, why: 'form', msg });
      const off = (p, o) => (p[0] - o[0]) * e[1] - (p[1] - o[1]) * e[0];   // 0 when p lies on the line through o in direction e
      if (q.through) {
        if (!pts.some(p => p[0] !== q.through[0] || p[1] !== q.through[1])) return no('Click a point on line n other than P.');
        return pts.every(p => off(p, q.through) === 0) || no('Not all your points are on line n. Line n goes through P and is ' + word + ' to m.');
      }
      if (pts.length < 2) return no('Click at least two points.');
      if (!pts.every(p => off(p, pts[0]) === 0)) return no('Your points are not all on one line that is ' + word + ' to m.');
      if (q.rel === 'par' && off(pts[0], q.base) === 0) return no('Those points are on m itself. Choose points on a different line.');
      return true;
    }
    return false;
  };
  const __noStep = new Set(['xIntercept', 'missingCoord', 'breakEven']);   // breakEven is found by trying values; solveX/solveNeg/timeFor/whereCrossesX need working-backwards steps (no balance method in ch3, Frank 2026-12-09)
  const __conv = (q, name) => {
    if (!q) return q;
    if (__noStep.has(name) && q.type === 'num') q.noStep = true;
    if (q.type === 'proto') { q.grade = u => __gradeOld(q, u); q.ansText = 'the green arm on the protractor'; }
    else if (q.type === 'click' && q.rel) { q.grade = u => __gradeOld(q, u); q.ansText = 'see the green point' + ((q.targets || []).length > 1 ? 's' : '') + ' on the grid'; }
    else if (q.type === 'click' && q.targets && !q.ans) { q.ans = q.targets; q.ansText = q.targets.map(p => '(' + String(p[0]).replace('-', '−') + ', ' + String(p[1]).replace('-', '−') + ')').join(' and '); }
    return q;
  };
  const __wrap = L => { for (const k in L) L[k] = L[k].map(fn => { const g = l => __conv(fn(l), fn.name); Object.defineProperty(g, 'name', { value: fn.name }); return g; }); };
  __wrap(G); __wrap(XG);
  const GOALS = [["3.1", "I can draw a coordinate system, plot points and read off the coordinates of a point", ["readPoint", "quadrant", "clickPoint", "plotPoints", "axisDist", "vocab"]], ["3.1", "I can plot all points that meet certain conditions in a coordinate system", ["rectangle", "mirror", "parallelogram", "twoReflections"]], ["3.2", "I can set up a formula for a relationship and fill in a table of values", ["substitute", "substQuad", "table", "solveX", "matchFormula", "solveNeg"]], ["3.2", "I can check whether a point lies on a graph", ["onGraph", "howManyOn"]], ["3.3", "I can work with formulas and draw their graphs", ["readLineY", "lineFormula", "plotLine", "quadTable", "plotParabola", "yAxisCross", "formulaFromPoints", "whereCrossesX"]], ["3.4", "I can determine whether a relationship is linear, and whether its graph is increasing or decreasing", ["isLinear", "nextValue", "findFormula", "changePer", "growth", "farValue", "whichIsLinear"]], ["3.4", "I can recognise a quadratic relationship: a parabola that opens upwards or downwards, and its vertex", ["vertex", "shape"]], ["3.5", "I can set up and use formulas with variables in real-life situations", ["formulaFromText", "valueAt", "timeFor", "meaning", "breakEven", "squareArea", "equalCost", "candle"]]];
  /* ---------- lessons (generated from the 2026-27 study guides) ---------- */
  const __has = (L, g) => (L[g[0]] || []).some(f => f.name === g[1]);
  const __LESSONS = ({
    "1HVT": [
      {"id": "D1", "title": "Lesson · 3.1 A The coordinate system", "sub": "Wed 11 Nov · ex 5, 6, 7, 8, 9", "date": "2026-11-11", "gens": [["3.1", "plotPoints"], ["3.1", "readPoint"], ["3.1", "quadrant"], ["3.1", "clickPoint"]], "xg": [["3.1", "mirror"], ["3.1", "parallelogram"], ["3.1", "twoReflections"]]},
      {"id": "D2", "title": "Lesson · 3.1 B The coordinate system", "sub": "Thu 12 Nov · ex 10, 11, 12, 13, 14, 15", "date": "2026-11-12", "gens": [["3.1", "plotPoints"], ["3.1", "vocab"], ["3.1", "quadrant"], ["3.1", "clickPoint"], ["3.1", "rectangle"]], "xg": [["3.1", "mirror"], ["3.1", "parallelogram"], ["3.1", "twoReflections"]]},
      {"id": "D3", "title": "Lesson · 3.1 C The coordinate system", "sub": "Fri 13 Nov · ex 16, 17, 20", "date": "2026-11-13", "gens": [["3.1", "clickPoint"], ["3.1", "rectangle"], ["3.1", "axisDist"]], "xg": [["3.1", "mirror"], ["3.1", "parallelogram"], ["3.1", "twoReflections"]]},
      {"id": "D4", "title": "Lesson · 3.2 A Relationships", "sub": "Tue 17 Nov · ex 22abc, 23, 24abce", "date": "2026-11-17", "gens": [["3.2", "substitute"], ["3.2", "table"], ["3.2", "solveX"]], "xg": [["3.2", "solveNeg"], ["3.2", "howManyOn"]]},
      {"id": "D5", "title": "Lesson · 3.2 B Relationships", "sub": "Wed 18 Nov · ex 27, 28", "date": "2026-11-18", "gens": [["3.2", "substQuad"], ["3.2", "substitute"], ["3.2", "table"], ["3.2", "solveX"]], "xg": [["3.2", "solveNeg"], ["3.2", "howManyOn"]]},
      {"id": "D6", "title": "Lesson · 3.2 C Relationships", "sub": "Thu 19 Nov · ex 29a, 30abd", "date": "2026-11-19", "gens": [["3.2", "table"], ["3.2", "solveX"], ["3.2", "onGraph"]], "xg": [["3.2", "solveNeg"], ["3.2", "howManyOn"]]},
      {"id": "D7", "title": "Lesson · 3.2 D Relationships", "sub": "Fri 20 Nov · ex 35, 36", "date": "2026-11-20", "gens": [["3.2", "substQuad"], ["3.2", "solveX"], ["3.2", "onGraph"], ["3.2", "matchFormula"]], "xg": [["3.2", "solveNeg"], ["3.2", "howManyOn"]]},
      {"id": "D8", "title": "Lesson · 3.3 A Formulas and graphs", "sub": "Tue 24 Nov · ex 37, 38, 39, 40", "date": "2026-11-24", "gens": [["3.3", "readLineY"], ["3.3", "lineFormula"], ["3.3", "plotLine"]], "xg": [["3.3", "formulaFromPoints"], ["3.3", "whereCrossesX"]]},
      {"id": "D9", "title": "Lesson · 3.3 B Formulas and graphs", "sub": "Wed 25 Nov · ex 41, 42, 43", "date": "2026-11-25", "gens": [["3.3", "readLineY"], ["3.3", "lineFormula"], ["3.3", "plotLine"]], "xg": [["3.3", "formulaFromPoints"], ["3.3", "whereCrossesX"]]},
      {"id": "D10", "title": "Lesson · 3.3 C Formulas and graphs", "sub": "Thu 26 Nov · ex 44, 45, 46", "date": "2026-11-26", "gens": [["3.3", "quadTable"], ["3.3", "plotParabola"], ["3.3", "lineFormula"], ["3.3", "plotLine"], ["3.4", "vertex"]], "xg": [["3.3", "formulaFromPoints"], ["3.3", "whereCrossesX"]]},
      {"id": "D11", "title": "Lesson · 3.3 D Formulas and graphs", "sub": "Fri 27 Nov · ex 47, 48, 49, 50", "date": "2026-11-27", "gens": [["3.3", "quadTable"], ["3.3", "plotParabola"], ["3.3", "plotLine"], ["3.4", "vertex"], ["3.4", "shape"]], "xg": [["3.3", "formulaFromPoints"], ["3.3", "whereCrossesX"]]},
      {"id": "D12", "title": "Lesson · 3.4 A Linear and quadratic relationships", "sub": "Wed 2 Dec · ex 54, 55, 56, 57", "date": "2026-12-02", "gens": [["3.4", "isLinear"], ["3.4", "nextValue"], ["3.4", "growth"]], "xg": [["3.4", "farValue"], ["3.4", "whichIsLinear"]]},
      {"id": "D13", "title": "Lesson · 3.4 B Linear and quadratic relationships", "sub": "Thu 3 Dec · ex 58, 59, 60", "date": "2026-12-03", "gens": [["3.4", "findFormula"], ["3.4", "changePer"], ["3.4", "growth"]], "xg": [["3.4", "farValue"], ["3.4", "whichIsLinear"]]},
      {"id": "D14", "title": "Lesson · 3.4 C Linear and quadratic relationships", "sub": "Fri 4 Dec · ex 61, 62, 63, 64", "date": "2026-12-04", "gens": [["3.3", "quadTable"], ["3.3", "plotParabola"], ["3.4", "shape"], ["3.4", "vertex"], ["3.4", "isLinear"]], "xg": [["3.4", "farValue"], ["3.4", "whichIsLinear"]]},
      {"id": "D15", "title": "Lesson · 3.4 D Linear and quadratic relationships", "sub": "Tue 8 Dec · ex 65, 66, 67", "date": "2026-12-08", "gens": [["3.1", "vocab"], ["3.3", "plotParabola"], ["3.4", "vertex"], ["3.4", "shape"], ["3.3", "plotLine"]], "xg": [["3.4", "farValue"], ["3.4", "whichIsLinear"]]},
      {"id": "D16", "title": "Test prep A · chapter 3", "sub": "Wed 9 Dec", "date": "2026-12-09", "gens": [["3.1", "plotPoints"], ["3.1", "quadrant"], ["3.1", "vocab"], ["3.1", "rectangle"], ["3.2", "substitute"], ["3.2", "substQuad"], ["3.2", "table"], ["3.2", "solveX"], ["3.2", "onGraph"], ["3.2", "matchFormula"], ["3.3", "lineFormula"], ["3.3", "plotLine"], ["3.3", "quadTable"], ["3.3", "plotParabola"], ["3.4", "vertex"], ["3.4", "shape"], ["3.4", "isLinear"], ["3.4", "nextValue"], ["3.4", "findFormula"]], "xg": [["3.1", "mirror"], ["3.1", "parallelogram"], ["3.1", "twoReflections"], ["3.2", "solveNeg"], ["3.2", "howManyOn"], ["3.3", "formulaFromPoints"], ["3.3", "whereCrossesX"], ["3.4", "farValue"], ["3.4", "whichIsLinear"]], "rev": true},
      {"id": "D17", "title": "Test prep B · chapter 3", "sub": "Thu 10 Dec", "date": "2026-12-10", "gens": [["3.1", "plotPoints"], ["3.1", "quadrant"], ["3.1", "vocab"], ["3.1", "rectangle"], ["3.2", "substitute"], ["3.2", "substQuad"], ["3.2", "table"], ["3.2", "solveX"], ["3.2", "onGraph"], ["3.2", "matchFormula"], ["3.3", "lineFormula"], ["3.3", "plotLine"], ["3.3", "quadTable"], ["3.3", "plotParabola"], ["3.4", "vertex"], ["3.4", "shape"], ["3.4", "isLinear"], ["3.4", "nextValue"], ["3.4", "findFormula"]], "xg": [["3.1", "mirror"], ["3.1", "parallelogram"], ["3.1", "twoReflections"], ["3.2", "solveNeg"], ["3.2", "howManyOn"], ["3.3", "formulaFromPoints"], ["3.3", "whereCrossesX"], ["3.4", "farValue"], ["3.4", "whichIsLinear"]], "rev": true}
    ]
  }[P.cls] || []).map(o => Object.assign({}, o, { gens: o.gens.filter(g => __has(G, g)), xg: [...new Set(o.gens.map(g => g[0]))].reduce((a, s) => a.concat((XG[s] || []).map(f => [s, f.name])), []) })).filter(o => o.gens.length);
  /* ---------- end lessons ---------- */
  return { key: 'ch3-relations-v1', SECTIONS, LESSONS: __LESSONS, G, XG, TEST: { skip: ['clickPoint', 'axisDist', 'readPoint', 'readLineY', 'yAxisCross', 'changePer', 'growth', /* 3.5 is not in the 2026-27 study guide (12 Nov 2026): practice only, not in test prep */ 'formulaFromText', 'valueAt', 'timeFor', 'meaning', 'breakEven', 'squareArea'] }, defaultMode: __LESSONS.length ? 'lesson' : 'para', GOALS };

})(NX, {"cls": "1HVT"});
window.Ch3 = NX.engine(__def); window.Ch3.GOALS = __def.GOALS;

})();}finally{NX.engine=__e;}__d.BOOK=window.__BOOK;window.__BOOK=undefined;return __d;};