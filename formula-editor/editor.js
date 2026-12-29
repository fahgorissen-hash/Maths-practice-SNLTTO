/* Formula editor for the answer boxes: fractions, powers and roots look the way you write them on paper.

   It changes nothing in the pages themselves. The normal text box stays in the page (hidden) and always holds the answer as
   plain text, such as 2*4/7*3/6, so the checker keeps reading exactly what it always read. Without this file the plain box is back.

   Typing works as before: / makes a fraction of what stands before it, ^ a power, √ (or 3V, sqrt) a root, and the next + − · =
   leaves it again: 1/2+1/3 is typed like that. Boxes made with a button stay open until the student leaves them (→, Tab or a click).
   Rule: text typed or loaded on a line comes out unchanged (serialise(load(t)) === t). Test: node _src/tests/formula-editor.js */
(function () {
'use strict';
if (window.FormulaEditor) return;

/* ---------- model: a row is a list of characters {c} and boxes {t:'fr',n,d} {t:'sup',e} {t:'rt',pre,b} ----------
   np/dp/ep/bp: that part was typed between brackets (not drawn, but kept in the text). auto: closes by itself while typing. */
const SLOTS = { fr: ['n', 'd'], sup: ['e'], rt: ['b'] }, PAR = { n: 'np', d: 'dp', e: 'ep', b: 'bp' };
const NUM = /^\d*[.]?\d*$/, SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹', FNPRE = /^(?:s|si|sin|c|co|cos|t|ta|tan)$/i, FN = /(?:sin|cos|tan)$/i;
const STOP = /[+\-−–*·⋅×:÷=,;\s<>≤≥≈|]/, OPEN = /[([]/, CLOSE = /[)\]]/;
const isCh = (a, re) => !!a && !a.t && re.test(a.c);
const raw = row => row.map(a => a.t ? '\u0001' : a.c).join('');
const depth = row => row.reduce((n, a) => n + (isCh(a, OPEN) ? 1 : isCh(a, CLOSE) ? -1 : 0), 0);
/* is the whole row one pair of brackets? */
function oneGroup(row) {
  if (row.length < 2 || !isCh(row[0], OPEN)) return false; let n = 0;
  for (let i = 0; i < row.length; i++) { if (isCh(row[i], OPEN)) n++; else if (isCh(row[i], CLOSE) && --n === 0) return i === row.length - 1; }
  return false;
}
function topOps(row, re) { let n = 0; return row.some((a, i) => { if (isCh(a, OPEN)) n++; else if (isCh(a, CLOSE)) n--; return n === 0 && isCh(a, re) && !(/\s/.test(a.c) && (row.slice(0, i).every(b => isCh(b, /\s/)) || row.slice(i).every(b => isCh(b, /\s/)))); }); }
/* one factor: a number, a letter, a root, a bracket or a function, perhaps with a power */
function single(row, noPow) {
  const r = row.filter(a => !isCh(a, /\s/)); if (!r.length) return true;
  const s = raw(r); let k = r;
  if (!noPow && k[k.length - 1].t === 'sup') k = k.slice(0, -1);
  while (!noPow && k.length > 1 && isCh(k[k.length - 1], /[⁰¹²³⁴-⁹]/)) k = k.slice(0, -1);
  if (NUM.test(raw(k)) || /^(?:Δ?[A-Za-z]|[π?…])$/.test(raw(k)) || /^\d*[.,]?\d+$/.test(raw(k)) && !noPow) return true;
  if (k.length === 1) return k[0].t === 'rt' && !noPow;
  if (oneGroup(k)) return true;
  const m = /^(sin|cos|tan)(⁻¹)?/i.exec(s); return !noPow && !!m && oneGroup(r.slice(m[0].length));
}
function needs(node, slot) {
  const row = node[slot]; if (!row.length) return false;
  if (slot === 'n') return topOps(row, STOP);
  if (slot === 'd') return !single(node.auto && isCh(row.find(a => !isCh(a, /\s/)), /[-−+]/) ? row.filter(a => !isCh(a, /\s/)).slice(1) : row);
  let r = row; if ((slot === 'e' || node.auto) && isCh(row[0], /[-−+]/) && row.length > 1) r = row.slice(1);
  if (slot === 'e' && r[r.length - 1].t === 'sup' && single(r)) return false;
  return !single(r, true) || r.some(a => isCh(a, /\s/));
}
function text(row) {
  let out = '';
  row.forEach((a, i) => {
    if (!a.t) { out += a.c; return; }
    const nx = row[i + 1], after = nx && (nx.t === 'fr' ? text(nx.n)[0] : nx.c) || '';
    const part = (sl, last) => { const s = text(a[sl]); return a[PAR[sl]] || needs(a, sl) || last && !a.auto && /\d$/.test(s) && /[\d.]/.test(after) ? '(' + s + ')' : s; };
    if (a.t === 'fr') {
      let s = part('n') + '/' + part('d', true);
      if (!a.auto) {   // made with a button: the text needs a space or brackets to mean what the picture shows
        if (/\d$/.test(out) && /^\d/.test(s)) s = ' ' + s;
        else if (FN.test(out) || /[:÷]\s*$/.test(out) && !/^\d+\/\d+$/.test(s)) s = '(' + s + ')';
      }
      out += s;
    } else if (a.t === 'sup') out += '^' + part('e', true);
    else out += a.pre + part('b', true);
  });
  return out;
}

/* ---------- editing ---------- */
function Doc() { this.row = []; this.at = { row: this.row, i: 0 }; this.sel = null; }
const D = Doc.prototype;
/* the box that a row belongs to: {node, slot, row, i} */
D.owner = function (row) {
  const find = r => { for (let i = 0; i < r.length; i++) { const a = r[i]; if (a.t) for (const s of SLOTS[a.t]) { if (a[s] === row) return { node: a, slot: s, row: r, i }; const f = find(a[s]); if (f) return f; } } return null; };
  return row === this.row ? null : find(this.row);
};
D.set = function (row, i) { this.at = { row, i }; this.sel = null; };
D.leave = function () { const o = this.owner(this.at.row); if (o) this.set(o.row, o.i + 1); return !!o; };
D.put = function (a) { this.at.row.splice(this.at.i, 0, a); this.at.i++; };
/* does c still belong in this box while typing on a line? */
function takes(node, slot, row, c) {
  if (c === '=') return false;
  if (!node.auto || slot === 'n') return true;
  if (depth(row) > 0) return true;
  const s = raw(row).trim(), sign = slot !== 'd' || !s ? /^[-−+]?$/.test(s) : /^[-−+]$/.test(s);
  if (!s || sign) return s ? /[\d.A-Za-zπ([√^⁰¹²³⁴-⁹∛∜€]/.test(c) : slot === 'b' || slot === 'e' ? /[\d.A-Za-zπ([√\-−+∛∜]/.test(c) : !/[*·×:÷/,;)\]]/.test(c);
  if (c === '^') return slot !== 'b';
  if (/[\d.]/.test(c)) return NUM.test(s.replace(/^[-−+]/, ''));
  if (/[A-Za-z]/.test(c)) return slot === 'd' && (FNPRE.test(s + c) || s === 'Δ');
  if (c === '(') return slot === 'd' && /^(?:sin|cos|tan)(?:⁻¹|\u0001)?$/i.test(s);
  if (/[⁻¹²³⁴-⁹⁰°]/.test(c)) return slot === 'd';
  if (c === '√') return /^[⁰¹²³⁴-⁹]+$/.test(s);
  return false;
}
D.cut = function () {
  if (!this.sel || this.sel.i === this.at.i) { this.sel = null; return []; }
  const a = Math.min(this.sel.i, this.at.i), b = Math.max(this.sel.i, this.at.i), x = this.at.row.splice(a, b - a); this.set(this.at.row, a); return x;
};
D.type = function (c) {
  if (this.sel) { const x = this.cut(); if (c === '/' && x.length) { const f = { t: 'fr', n: x, d: [], auto: true }; this.group(f, 'n'); this.put(f); this.set(f.d, 0); return; } }
  for (;;) { const { row, i } = this.at, o = this.owner(row); if (!o || i < row.length || takes(o.node, o.slot, row, c)) break; this.leave(); }
  const { row, i } = this.at, prev = row[i - 1];
  if (c === '/') {
    let k = i, n = 0; while (k > 0 && isCh(row[k - 1], /\s/)) k--;
    if (k > 0 && isCh(row[k - 1], STOP)) k = i;
    else for (; k > 0; k--) { const a = row[k - 1]; if (isCh(a, CLOSE)) n++; else if (isCh(a, OPEN)) { if (!n) break; n--; } else if (!n && isCh(a, STOP)) break; }
    const f = { t: 'fr', n: row.splice(k, i - k), d: [], auto: true }; this.group(f, 'n');
    this.at.i = k; this.put(f); this.set(f.d, 0); return;
  }
  if (c === '^') {
    if (prev && prev.t === 'sup' && !prev.auto) return this.set(prev.e, prev.e.length);
    if (prev && prev.t === 'fr' && prev.auto && prev.dp) {   // 7/(10/3)^2: the power belongs to the bracket in the bottom
      prev.d.unshift({ c: '(' }); prev.d.push({ c: ')' }); prev.dp = false; const s = { t: 'sup', e: [], auto: true }; prev.d.push(s); return this.set(s.e, 0);
    }
    if (prev && prev.t === 'fr') { row.splice(i - 1, 1, { c: '(' }, prev, { c: ')' }); this.at.i += 2; }
    const s = { t: 'sup', e: [], auto: true }; this.put(s); return this.set(s.e, 0);
  }
  if (c === '√' || c === '∛' || c === '∜') { let k = i; if (c === '√') while (k > 0 && isCh(row[k - 1], /^[⁰¹²³⁴-⁹]$/)) k--; return this.root(raw(row.splice(k, i - k)) + c, k); }
  if (c === 'V') { let k = i; while (k > 0 && isCh(row[k - 1], /\s/)) k--; const e = k; while (k > 0 && isCh(row[k - 1], /\d/)) k--; if (k < e) return this.root(raw(row.splice(k, i - k)) + c, k); }
  if (/t/i.test(c) && /sqr$/i.test(raw(row.slice(0, i)))) return this.root(raw(row.splice(i - 3, 3)) + c, i - 3);
  if (CLOSE.test(c) && isCh(row[i], CLOSE) && depth(row) === 0) { this.at.i++; return; }   // the bracket is already there
  this.put({ c });
  if (CLOSE.test(c)) { const o = this.owner(row); if (o && o.node.auto && this.at.i === row.length && this.group(o.node, o.slot)) this.leave(); }
};
D.root = function (pre, k) { const r = { t: 'rt', pre, b: [], auto: true }; this.at.i = k; this.put(r); this.set(r.b, 0); return r; };
/* (x + 1) alone in a box: the box replaces the brackets */
D.group = function (node, slot) {
  const r = node[slot]; if (!oneGroup(r) || r[0].c !== '(' || r[r.length - 1].c !== ')') return false;
  r.pop(); r.shift(); node[PAR[slot]] = true; return true;
};
D.load = function (t) { this.row = []; this.set(this.row, 0); this.insert(t); };
D.insert = function (t) { for (const c of String(t)) this.type(/[\u00a0\n\t]/.test(c) ? ' ' : c); };
/* boxes made with a button: they stay open */
D.key = function (k) {
  if (k === 'FR') { const f = { t: 'fr', n: this.cut(), d: [] }; this.put(f); f.n.length ? this.set(f.d, 0) : this.set(f.n, 0); }
  else if (/^(?:[²³⁴-⁹]?√)$/.test(k)) { const x = this.cut(), r = this.root(k, this.at.i); r.auto = false; r.b.push(...x); this.at.i = x.length; if (x.length) this.leave(); }
  else if (k.slice(0, 2) === 'F:') { const x = this.cut(); for (const c of k.slice(2) + '(') this.type(c); this.at.row.splice(this.at.i, 0, ...x, { c: ')' }); this.at.i += x.length + (x.length ? 1 : 0); }
  else if (k === '⌫') this.back();
  else if (k === '→') { if (!this.next()) { const a = this.at.row[this.at.i - 1]; if (a && a.t) a.auto = false; this.move(1); } }
  else this.insert(k);
};
D.back = function () {
  if (this.sel && this.cut().length) return;
  const { row, i } = this.at;
  if (i > 0) {
    const a = row[i - 1]; if (!a.t) { row.splice(i - 1, 1); this.at.i--; return; }
    const s = SLOTS[a.t].slice(-1)[0]; if (SLOTS[a.t].every(x => !a[x].length)) { row.splice(i - 1, 1); this.at.i--; } else { this.set(a[s], a[s].length); if (a[s].length && !a[s][a[s].length - 1].t) this.back(); }
    return;
  }
  const o = this.owner(row); if (!o) return;   // at the start of a box: take the box away, keep what is in it
  const n = o.node, ins = []; let at = 0;
  SLOTS[n.t].forEach(s => { if (s === o.slot) at = ins.length; const b = n[PAR[s]] && n[s].length; if (b) ins.push({ c: '(' }); ins.push(...n[s]); if (b) ins.push({ c: ')' }); });
  o.row.splice(o.i, 1, ...ins); this.set(o.row, o.i + at);
};
D.move = function (d) {
  const { row, i } = this.at, a = row[d > 0 ? i : i - 1], open = (n, s, e) => { n.auto = false; this.set(n[s], e ? n[s].length : 0); };
  if (a) { if (!a.t) return this.set(row, i + d); const S = SLOTS[a.t]; return d > 0 ? open(a, S[0]) : open(a, S[S.length - 1], true); }
  const o = this.owner(row); if (!o) return;
  const S = SLOTS[o.node.t], k = S.indexOf(o.slot) + d; if (S[k]) open(o.node, S[k], d < 0); else this.set(o.row, o.i + (d > 0 ? 1 : 0));
};
D.upDown = function (d) {
  for (let r = this.at.row, o; (o = this.owner(r)); r = o.row) {
    if (o.node.t === 'fr' && o.slot === (d < 0 ? 'd' : 'n')) { const s = o.node[d < 0 ? 'n' : 'd']; o.node.auto = false; return this.set(s, s.length); }
    if (o.node.t === 'sup' && d > 0) return this.set(o.row, o.i + 1);
  }
  const a = this.at.row[this.at.i]; if (d < 0 && a && a.t === 'sup') this.set(a.e, 0);
};
/* Tab and the → key: the next box, or out of this one */
D.next = function () {
  const o = this.owner(this.at.row); if (!o) return false; o.node.auto = false;
  if (o.slot === 'n') { this.set(o.node.d, o.node.d.length); } else this.set(o.row, o.i + 1); return true;
};
D.hole = function () { const f = r => { for (const a of r) if (a.t) for (const s of SLOTS[a.t]) { if (!a[s].length) return a[s]; const x = f(a[s]); if (x) return x; } return null; }; return f(this.row); };
D.text = function () { return text(this.row); };

/* ---------- screen ---------- */
const CSS = `
.fe-src{position:absolute!important;opacity:0!important;width:2px!important;height:2px!important;padding:0!important;border:0!important;pointer-events:none!important}
.fe{position:relative;display:inline-block;vertical-align:middle;box-sizing:border-box;max-width:100%;min-height:46px;padding:6px 11px;border:2px solid #9fb0bf;border-radius:9px;background:#fff;cursor:text;overflow-x:auto;overflow-y:hidden;white-space:nowrap;font-size:22px;line-height:1.35;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.fe.on{border-color:var(--brand,#1b5fa8);box-shadow:0 0 0 3px var(--brand2,#e8f1fb)}.fe.off{background:#f1f4f7;color:#5b6b7a;cursor:default}
.fe textarea{position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;padding:0;border:0;resize:none;font-size:16px;pointer-events:none}
.fe-m .r{display:inline-block;white-space:nowrap;min-width:2px}.fe-m .c{display:inline-block;white-space:pre}.fe-m .v{font-style:italic;padding-right:.03em}.fe-m .o{margin:0 .2em}.fe-m .sp{width:.28em}.fe-m .sp.t{width:.04em}
.fe-m .f{display:inline-flex;flex-direction:column;vertical-align:middle;align-items:stretch;text-align:center;margin:0 .12em;font-size:.92em;line-height:1.2}.fe-m .f>.r{padding:1px .25em}.fe-m .f>.r:first-child{border-bottom:2px solid currentColor}
.fe-m .f .f{font-size:.85em}.fe-m .s{display:inline-block;font-size:.72em;vertical-align:.52em;line-height:1;margin-left:.04em}.fe-m .f+.s{vertical-align:1.6em}
.fe-m .q{display:inline-flex;align-items:stretch;vertical-align:middle;margin:0 .1em;position:relative}.fe-m .q svg{width:.62em;flex:none;overflow:visible}.fe-m .q>.r{border-top:2px solid currentColor;padding:1px .15em 0 .1em;margin-left:-1px}.fe-m .q sup{font-size:.58em;line-height:1;align-self:flex-start;margin:0 -.45em 0 0;vertical-align:0}
.fe-m .e{min-width:.85em;min-height:1.1em;background:#eaf1f8;outline:1.5px dashed #9fb0bf;outline-offset:-2px;border-radius:3px}
.fe-m .car{display:inline-block;width:2px;height:1.15em;margin:0 -1px;vertical-align:-.2em;background:var(--brand,#1b5fa8);animation:feb 1.1s steps(1) infinite}@keyframes feb{55%{opacity:0}}@media(prefers-reduced-motion:reduce){.fe-m .car{animation:none}}
.fe-m .ph{color:#76838f;font-size:20px}.fe-m .sel{background:#bcd8f5}.fe:not(.on) .car{display:none}
.fe-t{display:inline-block;max-width:100%;overflow-x:auto;overflow-y:hidden;vertical-align:middle;white-space:nowrap;line-height:1.35;padding:1px 0}
.kp .fek,.subk .fek{display:inline-flex;align-items:center;gap:1px}.fek i{display:inline-block;width:.6em;height:.72em;border:1.5px solid currentColor;border-radius:2px}.fek sup{line-height:0;font-size:1em;position:relative;top:-.4em}.fek sup i{width:.42em;height:.5em}.fek u{text-decoration:none;border-top:1.5px solid currentColor;padding:2px 2px 0;line-height:1}
.pv.fe-hide{visibility:hidden;height:34px;overflow:hidden}.pv{box-sizing:border-box}`;   /* hidden, but the place stays: otherwise the Check button jumps while you type */
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h !== undefined) e.textContent = h; return e; };

function drawRow(row, doc, spots) {
  const r = el('span', 'r'), me = doc.at.row === row, s = me && doc.sel ? [Math.min(doc.sel.i, doc.at.i), Math.max(doc.sel.i, doc.at.i)] : null, t = raw(row);
  if (!row.length && row !== doc.row) r.classList.add('e');
  const spot = (i, e, side) => spots && spots.push({ row, i, e, side });
  if (!row.length) spot(0, r, 'mid');
  row.forEach((a, i) => {
    if (me && doc.at.i === i) r.append(el('span', 'car'));
    let e;
    if (a.t === 'fr') { e = el('span', 'f'); e.append(drawRow(a.n, doc, spots), drawRow(a.d, doc, spots)); }
    else if (a.t === 'sup') { e = el('span', 's'); e.append(drawRow(a.e, doc, spots)); }
    else if (a.t === 'rt') {
      e = el('span', 'q'); const n = a.pre.replace(/[√∛∜V\s]|sqrt/gi, '').replace(/[⁰¹²³⁴-⁹]/g, c => SUPS.indexOf(c)) || (/∛/.test(a.pre) ? '3' : /∜/.test(a.pre) ? '4' : '');
      if (n) e.append(el('sup', '', n)); e.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 10 20" preserveAspectRatio="none"><path d="M0 12L2.5 10.5L5.5 19L10 .8" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'); e.append(drawRow(a.b, doc, spots));
    } else {
      const p = t[i - 1] || '', n = t[i + 1] || '', bin = i > 0 && !/[+\-−*·×:÷=(,;]/.test(t.slice(0, i).trim().slice(-1)) && t.slice(0, i).trim();
      let c = a.c, k = 'c'; const word = /[A-Za-z]/;
      if (c === '*' || c === '⋅') c = '·'; if (c === '-') c = '−';
      if (/[=≈<>≤≥]/.test(c) || /[+−·×÷]/.test(c) && bin) k += ' o';
      else if (c === ' ') k += /[=≈<>≤≥+\-−·*×÷]/.test(p + n) ? ' sp t' : ' sp';
      else if (/p/i.test(c) && /i/i.test(n) && !word.test(p) && !word.test(t[i + 2] || '')) c = '';
      else if (/i/i.test(c) && /p/i.test(p) && !word.test(t[i - 2] || '') && !word.test(n)) c = 'π';
      else if (word.test(c) && !word.test(p) && !word.test(n)) k += ' v';
      e = el('span', k, c); if (/[()[\]]/.test(c)) e.dataset.b = c;
    }
    if (s && i >= s[0] && i < s[1]) e.classList.add('sel');
    spot(i, e, 'l'); if (i === row.length - 1) spot(i + 1, e, 'r');
    r.append(e);
  });
  if (me && doc.at.i === row.length) r.append(el('span', 'car'));
  return r;
}
/* brackets as high as what is between them */
function stretch(view) {
  view.querySelectorAll('.r').forEach(r => { const st = []; [...r.children].forEach(e => {
    if (/[([]/.test(e.dataset.b || '')) st.push([e, []]); else if (e.dataset.b && st.length) { const [o, inn] = st.pop(); fit(o, e, inn); if (st.length) st[st.length - 1][1].push(...inn); }
    else if (st.length && /\b[fqs]\b/.test(e.className)) st[st.length - 1][1].push(e); }); });
  function fit(o, c, inn) { if (!inn.length) return; const h = o.getBoundingClientRect(); if (!h.height) return; const R = inn.map(e => e.getBoundingClientRect()), a = Math.min(h.top + h.height * .12, ...R.map(x => x.top)), b = Math.max(h.bottom - h.height * .12, ...R.map(x => x.bottom)), k = (b - a) / (h.height * .8);
    if (k > 1.15) [o, c].forEach(e => { e.style.transform = 'translateY(' + ((a + b) / 2 - (h.top + h.bottom) / 2) + 'px) scaleY(' + k + ')'; }), c.nextElementSibling && /\bs\b/.test(c.nextElementSibling.className) && (c.nextElementSibling.style.verticalAlign = (h.bottom - h.height * .3 - a) / h.height * 1.2 + 'em'); }
}
/* an answer shown back (accepted steps, recent answers): the same picture as in the box */
function html(t) {
  const d = new Doc(), e = el('span', 'fe-t fe-m'); d.load(t); d.at = { row: null, i: 0 }; e.append(drawRow(d.row, d)); e.dataset.fit = ''; e.setAttribute('role', 'img'); e.setAttribute('aria-label', String(t)); return e.outerHTML;
}
function fitAll() { document.querySelectorAll('.fe-t[data-fit]').forEach(e => { if (e.offsetHeight) { delete e.dataset.fit; stretch(e); } }); }

function Editor(inp) {
  const doc = new Doc(), box = el('span', 'fe'), kbd = el('textarea'), view = el('span', 'fe-m'), proto = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  const BASE = '\u200b\u200b'; let seen = BASE, quiet = false, spots = [], undo = [], drag = null;
  const label = (inp.id && document.querySelector('label[for="' + inp.id + '"]')) || null, name = label ? label.textContent.trim() : 'Your answer';
  ['autocapitalize', 'autocorrect', 'autocomplete'].forEach(a => kbd.setAttribute(a, 'off')); kbd.spellcheck = false; kbd.rows = 1;
  const w = inp.offsetWidth; box.style.minWidth = 'min(' + (w > 40 ? w : 210) + 'px,100%)';
  box.append(view, kbd); inp.after(box); inp.classList.add('fe-src'); inp.tabIndex = -1; inp.setAttribute('aria-hidden', 'true'); view.setAttribute('aria-hidden', 'true');

  function draw() {
    spots = []; view.textContent = ''; const on = document.activeElement === kbd, vis = on || !inp.value;
    if (!doc.row.length) { const p = el('span', 'ph', inp.placeholder || '\u00a0'); const r = drawRow(doc.row, doc, spots); view.append(r, p); }
    else view.append(drawRow(doc.row, doc, spots));
    stretch(view); box.classList.toggle('on', on); box.classList.toggle('off', inp.disabled); kbd.disabled = inp.disabled;
    kbd.setAttribute('aria-label', name + (inp.value ? ': ' + inp.value : '') + (inp.value || !inp.placeholder ? '' : ' (' + inp.placeholder + ')'));
    const c = view.querySelector('.car'); if (c && vis) { const b = box.getBoundingClientRect(), x = c.getBoundingClientRect(); if (x.right > b.right - 12) box.scrollLeft += x.right - b.right + 30; else if (x.left < b.left + 8) box.scrollLeft -= b.left - x.left + 30; }
    room();
  }
  /* a fraction makes the box higher: the place under it (#pv) becomes smaller, and the text of a fraction in a fraction too, so that the Check button stays where it is */
  function room() {
    const pv = document.getElementById('pv'); box.style.fontSize = ''; if (!pv) return;
    const grown = () => [...document.querySelectorAll('.fe')].reduce((a, e) => a + Math.max(0, e.offsetHeight - 46), 0);
    for (let z = 20; grown() > 40 && z > 15; z -= 2) box.style.fontSize = z + 'px';
    pv.style.height = pv.style.minHeight = Math.max(0, 40 - grown()) + 'px';
  }
  function changed() { quiet = true; proto.set.call(inp, doc.text()); inp.dispatchEvent(new Event('input', { bubbles: true })); quiet = false; draw(); preview(); }
  /* the old line "Your answer reads" is not needed any more; "I cannot read that" still is, once the answer looks finished */
  function preview() { const pv = document.getElementById('pv'); if (!pv || inp.id !== 'in0') return; pv.classList.toggle('fe-hide', !/cannot read/.test(pv.textContent) || !!doc.hole() || depth(doc.row) > 0 || /[+\-−*·×:÷]\s*$/.test(inp.value)); room(); }

  function edit(fn) { if (inp.disabled) return; const b = doc.text(); fn(); if (doc.text() !== b) { undo.push(b); if (undo.length > 100) undo.shift(); } changed(); }
  const rest = () => { kbd.value = seen = BASE; try { kbd.setSelectionRange(2, 2); } catch (e) { } };
  const focus = () => { if (inp.disabled) return; kbd.focus({ preventScroll: true }); };
  const load = v => { if (v === doc.text()) return draw(); doc.load(v); draw(); preview(); };

  kbd.addEventListener('input', e => {   // compares with what was there, so that phone keyboards (which rewrite words) work too
    const v = kbd.value; let k = 0; while (k < v.length && k < seen.length && v[k] === seen[k]) k++;
    const del = seen.length - k, ins = v.slice(k).replace(/\u200b/g, ''); seen = v;
    edit(() => { for (let i = 0; i < del; i++) doc.back(); doc.insert(ins); });
    if (!e.isComposing || v.length < 2) rest();
  });
  kbd.addEventListener('compositionend', () => setTimeout(rest, 0));
  kbd.addEventListener('focus', () => { rest(); draw(); }); kbd.addEventListener('blur', () => { doc.sel = null; draw(); });
  kbd.addEventListener('paste', e => { e.preventDefault(); const t = e.clipboardData.getData('text/plain').trim(); edit(() => doc.insert(t)); });
  const copy = e => { if (!doc.sel) return; const a = Math.min(doc.sel.i, doc.at.i), b = Math.max(doc.sel.i, doc.at.i); e.clipboardData.setData('text/plain', text(doc.at.row.slice(a, b))); e.preventDefault(); };
  kbd.addEventListener('copy', copy); kbd.addEventListener('cut', e => { copy(e); edit(() => doc.cut()); });
  kbd.addEventListener('keydown', e => {
    const k = e.key, cmd = e.ctrlKey || e.metaKey, go = f => { e.preventDefault(); f(); rest(); draw(); };
    if (e.isComposing && k !== 'Enter') return;
    if (cmd && /^a$/i.test(k)) return go(all);
    if (cmd && /^z$/i.test(k)) return go(() => { if (undo.length) { doc.load(undo.pop()); changed(); } });
    if (e.shiftKey && /^(ArrowLeft|ArrowRight|Home|End)$/.test(k)) return go(() => { const s = doc.sel || { i: doc.at.i }, L = doc.at.row.length, i = doc.at.i; doc.at.i = k === 'Home' ? 0 : k === 'End' ? L : Math.max(0, Math.min(L, i + (k === 'ArrowLeft' ? -1 : 1))); doc.sel = s.i === doc.at.i ? null : s; });
    if (k === 'ArrowLeft' || k === 'ArrowRight') return go(() => { const d = k === 'ArrowLeft' ? -1 : 1; if (doc.sel) doc.set(doc.at.row, d < 0 ? Math.min(doc.sel.i, doc.at.i) : Math.max(doc.sel.i, doc.at.i)); else doc.move(d); });
    if (k === 'ArrowUp' || k === 'ArrowDown') return go(() => doc.upDown(k === 'ArrowUp' ? -1 : 1));
    if (k === 'Home') return go(() => doc.set(doc.row, 0)); if (k === 'End') return go(() => doc.set(doc.row, doc.row.length));
    if (k === 'Delete') return go(() => edit(() => { if (doc.sel) return doc.cut(); const a = doc.at.row[doc.at.i]; if (!a) return; if (a.t) doc.move(1); else doc.at.row.splice(doc.at.i, 1); }));
    if (k === 'Tab' && !e.shiftKey && !cmd && doc.owner(doc.at.row)) return go(() => doc.next());
    if (k === 'Enter') { e.preventDefault(); const h = doc.hole(); if (h) return go(() => doc.set(h, 0)); inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); }
  });
  const all = () => { doc.at = { row: doc.row, i: doc.row.length }; doc.sel = doc.row.length ? { i: 0 } : null; };
  /* the place in the formula that is nearest to a click */
  function near(x, y, only) {
    let best = null, d0 = Infinity;
    spots.forEach(s => { if (only && s.row !== only) return; const b = s.e.getBoundingClientRect(), px = s.side === 'l' ? b.left : s.side === 'r' ? b.right : (b.left + b.right) / 2, dy = y < b.top ? b.top - y : y > b.bottom ? y - b.bottom : 0, d = Math.abs(px - x) + 3 * dy + (s.row === doc.row ? 0 : -.5) + (s.side !== 'mid' && b.height > 34 ? 4 : 0); if (d < d0) { d0 = d; best = s; } });
    return best;
  }
  box.addEventListener('pointerdown', e => { if (inp.disabled) return; e.preventDefault(); focus(); rest(); const s = near(e.clientX, e.clientY); if (s) { const o = doc.owner(s.row); if (o) o.node.auto = false; doc.set(s.row, s.i); drag = e.pointerType === 'mouse' ? s : null; } draw(); });
  box.addEventListener('pointermove', e => { if (!drag || !(e.buttons & 1)) return; const s = near(e.clientX, e.clientY, drag.row); if (s && s.i !== doc.at.i) { doc.at = { row: drag.row, i: s.i }; doc.sel = s.i === drag.i ? null : { i: drag.i }; draw(); } });
  box.addEventListener('mousedown', e => e.preventDefault()); box.addEventListener('click', focus);
  box.addEventListener('dblclick', () => { all(); draw(); });
  if (label) label.addEventListener('click', e => { e.preventDefault(); focus(); });

  /* the hidden box keeps working for the rest of the page */
  Object.defineProperty(inp, 'value', { configurable: true, get() { return proto.get.call(inp); }, set(v) { proto.set.call(inp, v); undo = []; rest(); load(proto.get.call(inp)); } });
  inp.focus = focus; inp.select = () => { all(); focus(); draw(); };
  inp.addEventListener('input', () => { if (!quiet) load(inp.value); });
  new MutationObserver(draw).observe(inp, { attributes: true, attributeFilter: ['disabled', 'placeholder'] });
  this.key = k => { focus(); edit(() => doc.key(k)); rest(); };
  this.doc = doc; inp.__fe = this;
  const had = document.activeElement === inp; doc.load(inp.value); draw(); if (had) focus();
}

/* ---------- the buttons under the box ---------- */
const FACE = { '^': '<span class="fek"><i></i><sup><i></i></sup></span>', '√': '<span class="fek">√<u><i></i></u></span>', '³√': '<span class="fek">³√<u><i></i></u></span>', '⁴√': '<span class="fek">⁴√<u><i></i></u></span>' };
const NAME = { '^': 'power', '√': 'square root', '³√': 'cube root', '⁴√': 'fourth root', '→': 'go to the next box, or out of the fraction, power or root' };
const FRK = '<span class="frk"><span>□</span><span>□</span></span>';
function pad(p, id) {
  if (p.dataset.fe) return; p.dataset.fe = 1; const target = () => document.getElementById(id);
  const bs = [...p.querySelectorAll('button')], fr = bs.find(b => b.dataset.k === 'FR');
  bs.forEach(b => { const k = b.dataset.k; if (k === '/') { if (fr) return b.remove(); b.dataset.k = 'FR'; b.innerHTML = FRK; b.setAttribute('aria-label', 'fraction'); } else if (FACE[k]) { b.innerHTML = FACE[k]; b.setAttribute('aria-label', NAME[k]); } });
  const go = el('button', '', '→'); go.type = 'button'; go.dataset.k = '→'; go.title = 'Next box, or out of the fraction, power or root (Tab)'; go.setAttribute('aria-label', NAME['→']);
  const bk = p.querySelector('[data-k="⌫"]'); bk ? bk.before(go) : p.append(go);
  p.addEventListener('mousedown', e => e.preventDefault());   // the box keeps the focus, and a phone keeps its keyboard
  p.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); e.preventDefault(); const i = target(); if (i && i.__fe && !b.disabled && !i.disabled) i.__fe.key(b.dataset.k); }, true);
}
function scan() {
  document.querySelectorAll('#ans input[type=text],#sub0').forEach(i => { if (!i.__fe) new Editor(i); });
  const k = document.getElementById('kp'), s = document.getElementById('subk'); fitAll(); if (k) pad(k, 'in0'); if (s) pad(s, 'sub0');
}
window.FormulaEditor = { Doc, scan, html };
function start() { const st = el('style'); st.textContent = CSS; document.head.append(st); scan(); document.addEventListener('toggle', fitAll, true); new MutationObserver(scan).observe(document.body, { childList: true, subtree: true }); }
document.body ? start() : document.addEventListener('DOMContentLoaded', start);
})();
