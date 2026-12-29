
/* NX core: shared helpers, expression parser/grader, renderer, engine builder. No DOM. */
(function (root) {
'use strict';
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const nz = (a, b) => { let v = 0; while (v === 0) v = ri(a, b); return v; };
const f = n => (n < 0 ? '−' : '') + (Math.round(Math.abs(n) * 1e6) / 1e6);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
const primeFactors = n => { const r = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { r.push(p); n /= p; } if (n > 1) r.push(n); return r; };
const squarefree = n => { for (let p = 2; p * p <= n; p++) if (n % (p * p) === 0) return false; return true; };
const sqrtSplit = n => { let o = 1, r = n; for (let p = 2; p * p <= r; p++) while (r % (p * p) === 0) { o *= p; r /= p * p; } return [o, r]; };  // n = o^2 * r
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/* ================= tokenizer / parser ================= */
function tokenize(src, o) {
  o = o || {};
  let s = String(src).replace(/[−–—]/g, '-').replace(/ /g, ' ');
  s = s.replace(/(^|[^\d.,])(-?)(\d+)[ ]+(\d+)[ ]*\/[ ]*(\d+)/g, (m, pre, sg, w, n, d) => pre + (sg ? '-' : '') + '(' + w + '+' + n + '/' + d + ')');   // mixed number 2 1/3
  s = s.replace(/⁻¹/g, '^-1').replace(/(sin|cos|tan)\s*-\s*1(?=\s*\()/gi, '$1^-1').replace(/sqrt/gi, '√').replace(/(?<![a-zA-Z])pi(?![a-zA-Z])/gi, 'π').replace(/°/g, '');
  s = s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)√/g, (m, d) => '\u0001' + d.split('').map(c => SUP.indexOf(c)).join('') + ';');
  s = s.replace(/(\d+)\s*V/g, (m, d) => '\u0001' + d + ';');   // 3V27 = cube root of 27
  s = s.replace(/∛/g, '\u00013;').replace(/∜/g, '\u00014;');
  s = s.replace(/[⁰¹²³⁴⁻⁵⁶⁷⁸⁹]+/g, m => '^(' + m.split('').map(c => c === '⁻' ? '-' : SUP.indexOf(c)).join('') + ')');
  const t = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '\u0001') { const j = s.indexOf(';', i); t.push({ k: 'sqrt', n: +s.slice(i + 1, j) }); i = j + 1; continue; }
    if (c === '√') { t.push({ k: 'sqrt', n: 2 }); i++; continue; }
    let m;
    if ((m = /^\d+(?:[.,]\d+)?|^[.,]\d+/.exec(s.slice(i)))) { t.push({ k: 'num', v: parseFloat(m[0].replace(',', '.')), s: m[0].replace(',', '.') }); i += m[0].length; continue; }
    if (c === 'π') { t.push({ k: 'pi' }); i++; continue; }
    if ((m = /^(?:(sin|cos|tan)\s*\^\s*\(?\s*-\s*1\s*\)?|(?:arc|a)(sin|cos|tan)|(sin|cos|tan))/i.exec(s.slice(i)))) { t.push({ k: 'fn', n: (m[1] || m[2] ? 'a' : '') + (m[1] || m[2] || m[3]).toLowerCase() }); i += m[0].length; continue; }   // trig in degrees; sin^-1 = inverse
    if (/[×·⋅*]/.test(c)) { t.push({ k: 'op', v: '*' }); i++; continue; }
    if (/[x]/i.test(c) && o.noVars) { t.push({ k: 'op', v: '*' }); i++; continue; }
    if (/[a-zA-Z]/.test(c)) { if (o.noVars) throw new Error('var'); t.push({ k: 'var', n: c }); i++; continue; }
    if (c === '÷' || c === ':') { t.push({ k: 'op', v: '÷' }); i++; continue; }
    if ('+-/^()'.indexOf(c) >= 0) { t.push({ k: 'op', v: c }); i++; continue; }
    if (c === '[') { t.push({ k: 'op', v: '(' }); i++; continue; }
    if (c === ']') { t.push({ k: 'op', v: ')' }); i++; continue; }
    throw new Error('char ' + c);
  }
  return t;
}
function parse(src, o) {
  if (/[:÷]/.test(src) && /\//.test(src)) src = String(src).replace(/(^|[^\d.^√)\w\/])(\d+)\/(\d+)(?![\d.\/^])/g, '$1($2/$3)');   // in 4/33 : 4/11 and 30 : 5/13 the / makes a fraction
  const T = tokenize(src, o); let p = 0;
  const peek = () => T[p], isOp = v => T[p] && T[p].k === 'op' && T[p].v === v;
  const startsFactor = () => { const k = T[p]; return k && (k.k === 'num' || k.k === 'var' || k.k === 'pi' || k.k === 'sqrt' || k.k === 'fn' || (k.k === 'op' && k.v === '(')); };
  function expr() {
    let a = term();
    while (isOp('+') || isOp('-')) { const op = T[p++].v; const b = term(); a = { t: op === '+' ? 'add' : 'sub', a, b }; }
    return a;
  }
  function term() {
    let a = unary();
    for (;;) {
      if (isOp('*')) { p++; a = { t: 'mul', a, b: unary() }; }
      else if (isOp('/')) { p++; let b = unary(); if (b.t === 'n' && T[p] && T[p].k === 'pi' && hasPi(a)) { p++; b = { t: 'mul', a: b, b: { t: 'pi' }, imp: true }; } a = { t: 'div', a, b }; }   // 36π/144π is (36π)/(144π)
      else if (isOp('÷')) { p++; a = { t: 'div', a, b: unary(), inl: true }; }
      else if (startsFactor()) { a = { t: 'mul', a, b: unary(), imp: true }; }
      else break;
    }
    return a;
  }
  function hasPi(n) { return !!n && typeof n === 'object' && (n.t === 'pi' || hasPi(n.a) || hasPi(n.b)); }
  function unary() {
    if (isOp('-')) { p++; return { t: 'neg', a: unary() }; }
    if (isOp('+')) { p++; return unary(); }
    return power();
  }
  function power() {
    const a = atom();
    if (isOp('^')) { p++; let sgn = 1; if (isOp('-')) { p++; sgn = -1; } else if (isOp('+')) p++; let b = power(); if (sgn < 0) b = { t: 'neg', a: b }; return { t: 'pow', a, b }; }
    return a;
  }
  function atom() {
    const k = T[p]; if (!k) throw new Error('end');
    if (k.k === 'num') { p++; return { t: 'n', v: k.v, s: k.s }; }
    if (k.k === 'var') { p++; return { t: 'v', n: k.n }; }
    if (k.k === 'pi') { p++; return { t: 'pi' }; }
    if (k.k === 'sqrt') {
      p++; let neg = false;
      if (isOp('-')) { p++; neg = true; }
      let r; const q = T[p];
      if (isOp('(')) r = atom();
      else if (q && q.k === 'num') { p++; r = { t: 'n', v: q.v, s: q.s }; }
      else if (q && q.k === 'var') { p++; r = { t: 'v', n: q.n }; }
      else if (q && q.k === 'pi') { p++; r = { t: 'pi' }; }
      else throw new Error('sqrt');
      if (neg) r = { t: 'neg', a: r };
      return { t: 'sqrt', a: r, k: k.n };
    }
    if (k.k === 'fn') { p++; return { t: 'fn', n: k.n, a: power() }; }
    if (isOp('(')) { p++; const e = expr(); if (!isOp(')')) throw new Error('paren'); p++; e.par = true; return e; }
    throw new Error('atom');
  }
  const e = expr(); if (p < T.length) throw new Error('trailing'); return e;
}
function evalAst(n, env) {
  switch (n.t) {
    case 'n': return n.v; case 'v': { if (!(n.n in env)) env[n.n] = 0.6 + Math.random() * 2.2; return env[n.n]; }
    case 'pi': return Math.PI; case 'neg': return -evalAst(n.a, env);
    case 'add': return evalAst(n.a, env) + evalAst(n.b, env); case 'sub': return evalAst(n.a, env) - evalAst(n.b, env);
    case 'mul': return evalAst(n.a, env) * evalAst(n.b, env); case 'div': return evalAst(n.a, env) / evalAst(n.b, env);
    case 'pow': return Math.pow(evalAst(n.a, env), evalAst(n.b, env));
    case 'sqrt': { const x = evalAst(n.a, env); if (n.k % 2 === 1) return (x < 0 ? -1 : 1) * Math.pow(Math.abs(x), 1 / n.k); return x < 0 ? NaN : Math.pow(x, 1 / n.k); }
    case 'fn': { const x = evalAst(n.a, env), D = Math.PI / 180; return n.n === 'sin' ? Math.sin(x * D) : n.n === 'cos' ? Math.cos(x * D) : n.n === 'tan' ? Math.tan(x * D) : n.n === 'asin' ? Math.asin(x) / D : n.n === 'acos' ? Math.acos(x) / D : Math.atan(x) / D; }
  }
  return NaN;
}
function numEq(a, b) {                       // asts equivalent? (random numeric test)
  for (let i = 0; i < 6; i++) {
    const env = {}; const x = evalAst(a, env), y = evalAst(b, env);  // vars filled lazily, shared env
    const y2 = evalAst(b, env);
    if (!isFinite(x) || !isFinite(y2)) { if (i < 5) continue; return false; }
    if (Math.abs(x - y2) > 1e-7 * Math.max(1, Math.abs(x), Math.abs(y2))) return false;
  }
  return true;
}
const isInt = v => Math.abs(v - Math.round(v)) < 1e-9;
const lit = n => n.t === 'n' ? n.v : (n.t === 'neg' && n.a.t === 'n' ? -n.a.v : null);

/* ----- polynomials: Map(key -> coef) ; key = 'a1b2' sorted ----- */
const PK = m => Object.keys(m).sort().map(v => v + m[v]).join('');
const Poly = {
  c: v => (v === 0 ? {} : { '': v }),
  v: n => ({ [n + '1']: 1 }),
  add(a, b, s) { const r = Object.assign({}, a); for (const k in b) { r[k] = (r[k] || 0) + (s || 1) * b[k]; if (Math.abs(r[k]) < 1e-12) delete r[k]; } return r; },
  mulm(k1, k2) { const m = {}; const re = /([^\d])(\d+)/g; let x; [k1, k2].forEach(k => { re.lastIndex = 0; while ((x = re.exec(k))) m[x[1]] = (m[x[1]] || 0) + +x[2]; }); return PK(m); },
  mul(a, b) { const r = {}; for (const k1 in a) for (const k2 in b) { const k = Poly.mulm(k1, k2); r[k] = (r[k] || 0) + a[k1] * b[k2]; if (Math.abs(r[k]) < 1e-12) delete r[k]; } return r; },
  pow(a, n) { let r = Poly.c(1); for (let i = 0; i < n; i++) r = Poly.mul(r, a); return r; },
  isConst: a => Object.keys(a).every(k => k === ''),
  cval: a => a[''] || 0
};
function toRF(n) {                           // rational function {N,D} or null
  switch (n.t) {
    case 'n': return { N: Poly.c(n.v), D: Poly.c(1) };
    case 'v': return { N: Poly.v(n.n), D: Poly.c(1) };
    case 'pi': return { N: Poly.v('π'), D: Poly.c(1) };
    case 'neg': { const a = toRF(n.a); return a && { N: Poly.mul(a.N, Poly.c(-1)), D: a.D }; }
    case 'add': case 'sub': { const a = toRF(n.a), b = toRF(n.b); if (!a || !b) return null; return { N: Poly.add(Poly.mul(a.N, b.D), Poly.mul(b.N, a.D), n.t === 'add' ? 1 : -1), D: Poly.mul(a.D, b.D) }; }
    case 'mul': { const a = toRF(n.a), b = toRF(n.b); return a && b && { N: Poly.mul(a.N, b.N), D: Poly.mul(a.D, b.D) }; }
    case 'div': { const a = toRF(n.a), b = toRF(n.b); if (!a || !b || !Object.keys(b.N).length) return null; return { N: Poly.mul(a.N, b.D), D: Poly.mul(a.D, b.N) }; }
    case 'pow': { const e = lit(n.b); if (e === null || !isInt(e) || Math.abs(e) > 12) return null; const a = toRF(n.a); if (!a) return null; if (e >= 0) return { N: Poly.pow(a.N, e), D: Poly.pow(a.D, e) }; if (!Object.keys(a.N).length) return null; return { N: Poly.pow(a.D, -e), D: Poly.pow(a.N, -e) }; }
  }
  return null;
}
/* ----- structural analysis ----- */
function flat(n, s, out) {
  if (n.t === 'add') { flat(n.a, s, out); flat(n.b, s, out); }
  else if (n.t === 'sub') { flat(n.a, s, out); flat(n.b, -s, out); }
  else if (n.t === 'neg') flat(n.a, -s, out);
  else out.push({ s, n });
  return out;
}
function monoTerm(n, allowNegExp) {           // {c, vars} or null
  switch (n.t) {
    case 'n': return { c: n.v, vars: {} };
    case 'pi': return { c: 1, vars: { 'π': 1 } };
    case 'v': return { c: 1, vars: { [n.n]: 1 } };
    case 'neg': { const a = monoTerm(n.a, allowNegExp); return a && { c: -a.c, vars: a.vars }; }
    case 'mul': { const a = monoTerm(n.a, allowNegExp), b = monoTerm(n.b, allowNegExp); if (!a || !b) return null; const vars = Object.assign({}, a.vars); for (const k in b.vars) { if (k in vars) return null; vars[k] = b.vars[k]; } return { c: a.c * b.c, vars }; }
    case 'div': { const a = monoTerm(n.a, allowNegExp), b = monoTerm(n.b, allowNegExp); if (!a || !b || Object.keys(b.vars).length || b.c === 0) return null; return { c: a.c / b.c, vars: a.vars }; }
    case 'pow': { const e = lit(n.b); if (e === null || !isInt(e)) return null; if (e < 0 && !allowNegExp) return null; if (n.a.t === 'v') return { c: 1, vars: { [n.a.n]: e } }; if (n.a.t === 'pi') return { c: 1, vars: { 'π': e } }; return null; }
  }
  return null;
}
const hasBrackets = (n) => { if (n.par && n.t !== 'n' && !(n.t === 'neg' && n.a.t === 'n') && !(n.t === 'div' && n.a.t === 'n' && n.b.t === 'n')) return true; for (const k of ['a', 'b']) if (n[k] && hasBrackets(n[k])) return true; return false; };
function sigOf(vars) { return Object.keys(vars).sort().map(k => k + vars[k]).join(''); }

function formCheck(form, ast, q) {            // returns null if ok else message
  if (!form || form === 'any') return null;
  if (form === 'mono') {
    const t = flat(ast, 1, []); if (t.length !== 1) return 'Write your answer as a single term.';
    if (!monoTerm(t[0].n, q && q.negExp)) return 'Not fully simplified yet: write it as one number times each letter to a single power.'; return null;
  }
  if (form === 'poly') {
    const t = flat(ast, 1, []); const seen = {};
    for (const x of t) { const m = monoTerm(x.n); if (!m) return 'Not finished yet: expand the brackets and write every term as a number times letters.'; const s = sigOf(m.vars); if (seen[s]) return 'Not finished yet: add the like terms.'; seen[s] = 1; if (m.c === 0) return 'Remove the terms that are 0.'; }
    return null;
  }
  if (form === 'lowest') {
    const rf = toRF(ast); if (!rf) return 'I cannot read that as a fraction.';
    const D = rf.D, N = rf.N; if (Object.keys(D).length !== 1) return 'Write one fraction with a single term in the denominator.';
    const dk = Object.keys(D)[0]; let dc = D[dk]; if (!isInt(dc)) return null;
    const cs = Object.keys(N).map(k => N[k]); if (!cs.length) return null;
    if (cs.some(c => !isInt(c))) { return null; }
    let g = Math.abs(dc); cs.forEach(c => { g = gcd(g, c); }); if (g > 1) return 'Not fully simplified: the numbers still have a common factor.';
    const vs = (dk.match(/[^\d]/g) || []);
    for (const v of vs) { if (Object.keys(N).every(k => k.indexOf(v) >= 0)) return 'Not fully simplified: you can still cancel the letter ' + v + '.'; }
    // the user must not leave nested fractions / brackets-free requirement: ok
    return null;
  }
  if (form === 'root') {
    const terms = flat(ast, 1, []); const rads = {};
    function rootTerm(n) {            // {c, r} or null
      switch (n.t) {
        case 'n': return { c: n.v, r: 1 };
        case 'neg': { const a = rootTerm(n.a); return a && { c: -a.c, r: a.r }; }
        case 'sqrt': { if (n.k !== 2) return null; const v = lit(n.a); if (v === null || !isInt(v) || v <= 1) return null; if (!squarefree(v)) return { bad: 'sq' }; return { c: 1, r: v }; }
        case 'mul': { const a = rootTerm(n.a), b = rootTerm(n.b); if (!a || !b || a.bad || b.bad) return a && a.bad ? a : b && b.bad ? b : null; if (a.r > 1 && b.r > 1) return { bad: 'two' }; return { c: a.c * b.c, r: a.r * b.r }; }
        case 'div': { const a = rootTerm(n.a), b = rootTerm(n.b); if (!a || !b) return null; if (a.bad) return a; if (b.bad) return b; if (b.r > 1) return { bad: 'den' }; if (isInt(a.c) && isInt(b.c) && gcd(a.c, b.c) > 1) return { bad: 'cancel' }; return { c: a.c / b.c, r: a.r }; }
      }
      return null;
    }
    for (const x of terms) {
      const r = rootTerm(x.n); if (!r) return 'Not in the simplest form: write each term as a number times √ of a whole number.';
      if (r.bad === 'sq') return 'Not fully simplified: there is still a square factor under the root.';
      if (r.bad === 'two') return 'Not fully simplified: combine the roots into one.';
      if (r.bad === 'den') return 'There is still a root in the denominator.';
      if (r.bad === 'cancel') return 'Not fully simplified: the fraction can still be cancelled.';
      if (rads[r.r]) return 'Not finished: add the like radicals.'; rads[r.r] = 1;
    }
    return null;
  }
  if (form === 'primes') {
    let bad = null;
    (function walk(n, inPow) {
      if (n.t === 'n') { if (!isInt(n.v) || !isPrime(n.v)) bad = 'Every factor must be a prime number.'; }
      else if (n.t === 'mul') { walk(n.a); walk(n.b); }
      else if (n.t === 'pow') { walk(n.a); if (n.b.t !== 'n') bad = 'Use whole-number exponents.'; }
      else bad = 'Write only prime numbers multiplied together, like 2^3 · 5.';
    })(ast); return bad;
  }
  if (form === 'sci') {
    let n = ast; if (n.t !== 'mul') return 'Write it as a number between 1 and 10 times a power of 10.';
    const a = lit(n.a), p = n.b; if (a === null || Math.abs(a) < 1 || Math.abs(a) >= 10) return 'The first number must be at least 1 and less than 10.';
    if (p.t !== 'pow' || lit(p.a) !== 10 || lit(p.b) === null || !isInt(lit(p.b))) return 'Write it as a · 10^n.'; return null;
  }
  if (form === 'frac') {       // one fraction a/b in lowest terms (or a whole number)
    if (ast.t === 'n' || (ast.t === 'neg' && ast.a.t === 'n')) return isInt(lit(ast)) ? null : 'Write your answer as a fraction, like 5/33.';
    if (ast.t === 'div') { const a = lit(ast.a), b = lit(ast.b); if (a === null || b === null || !isInt(a) || !isInt(b)) return 'Write your answer as one fraction of two whole numbers, like 5/33.'; if (gcd(a, b) > 1) return 'Not fully simplified: the top and bottom still have a common factor.'; if (Math.abs(b) === 1) return 'Write a whole number without the 1 below it.'; return null; }
    return 'Write your answer as one fraction, like 5/33.';
  }
  if (form === 'powfrac') { if (ast.t !== 'pow') return 'Write it as a single power, like (2/5)^3.'; const e = lit(ast.b); if (e === null || !isInt(e) || ast.a.t !== 'div') return 'Write it as a power of a fraction, like (2/5)^3.'; return null; }
  if (form === 'power') {
    if (ast.t !== 'pow') return 'Write it as a single power.'; const b = lit(ast.a), e = lit(ast.b);
    if (b === null || e === null || !isInt(e)) return 'Write it as a single power.'; if (q && q.base !== undefined && b !== q.base) return 'Use the base ' + q.base + '.'; return null;
  }
  return null;
}
function gradeExpr(q, u) {
  let ua, ea; const o = q.noVars ? { noVars: true } : {};
  try { ua = parse(u, o); } catch (e) { return { ok: false, why: 'parse' }; }
  ea = parse(q.ans, o);
  if (!numEq(ea, ua)) return { ok: false, why: 'value' };
  if (q.form === 'mixed') { const t = String(u).replace(/[−–—]/g, '-').trim(); const mm = /^-?\d+[ ]+(\d+)[ ]*\/[ ]*(\d+)$/.exec(t); const isI = /^-?\d+$/.test(t); const pf_ = /^-?(\d+)[ ]*\/[ ]*(\d+)$/.exec(t); if (!isI && pf_ && !mm) { const n1 = +pf_[1], d1 = +pf_[2]; if (n1 >= d1) return { ok: false, why: 'form', msg: 'Write it as a mixed number: a whole number, a space and a fraction, like 2 1/3.' }; if (gcd(n1, d1) > 1) return { ok: false, why: 'form', msg: 'Not fully simplified: the fraction can still be simplified.' }; return { ok: true }; } if (!isI) { if (!mm) return { ok: false, why: 'form', msg: 'Write it as a mixed number: a whole number, a space and a fraction, like 2 1/3.' }; const nn = +mm[1], dd = +mm[2]; if (nn >= dd) return { ok: false, why: 'form', msg: 'The fraction part must be smaller than 1.' }; if (gcd(nn, dd) > 1) return { ok: false, why: 'form', msg: 'Not fully simplified: the fraction part can still be simplified.' }; } return { ok: true }; }
  if (q.form === 'improper') { if (/\d[ ]+\d+[ ]*\/[ ]*\d/.test(String(u).trim())) return { ok: false, why: 'form', msg: 'Write it as one fraction (no whole number in front), like 7/4.' }; const m2 = formCheck('lowest', ua, q); if (m2) return { ok: false, why: 'form', msg: m2 }; return { ok: true }; }
  const m = formCheck(q.form, ua, q); if (m) return { ok: false, why: 'form', msg: m };
  if (q.needPi && !/π|pi/i.test(String(u))) return { ok: false, why: 'form', msg: 'Give the exact answer, with π.' };
  return { ok: true };
}

/* ================= rendering ================= */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function R(src, o) {
  let ast; try { ast = parse(src, o); } catch (e) { return null; }
  function P(n, strip) {
    const w = (n.par && !strip) ? x => '(' + x + ')' : x => x;
    switch (n.t) {
      case 'n': return w(esc(n.s !== undefined ? String(n.s) : n.v));   // decimal point, as in the English books (2026-12-04)
      case 'v': return '<i>' + n.n + '</i>';
      case 'pi': return 'π';
      case 'neg': return w('−' + P(n.a));
      case 'add': return w(P(n.a) + ' + ' + P(n.b));
      case 'sub': return w(P(n.a) + ' − ' + P(n.b));
      case 'mul': return w(n.imp ? P(n.a) + P(n.b) : P(n.a) + ' · ' + P(n.b));
      case 'div': return n.inl ? w(P(n.a) + ' ÷ ' + P(n.b)) : w('<span class="fr"><span class="nu">' + P(n.a, true) + '</span><span class="de">' + P(n.b, true) + '</span></span>');
      case 'pow': return w(P(n.a) + '<sup>' + P(n.b, true) + '</sup>');
      case 'sqrt': return w('<span class="rt' + (n.k > 2 ? ' rn' : '') + '">' + (n.k > 2 ? '<sup class="ix">' + n.k + '</sup>' : '') + '<span class="sq"></span><span class="ov">' + P(n.a, true) + '</span></span>');
      case 'fn': return w((n.n[0] === 'a' ? n.n.slice(1) + '<sup>−1</sup>' : n.n) + '(' + P(n.a, true) + (n.n[0] === 'a' ? ')' : '°)'));
    }
    return '';
  }
  return '<span class="mx">' + P(ast) + '</span>';
}
const M = (s, o) => R(s, o) || esc(s);                       // render math
const fr = (a, b) => '<span class="mx"><span class="fr"><span class="nu">' + a + '</span><span class="de">' + b + '</span></span></span>';
const mixed = (w, n, d) => '<span class="mx">' + w + fr(n, d) + '</span>';
const tbl = (rows) => '<table class="tbl">' + rows.map(r => '<tr>' + r.map((c, i) => (i === 0 ? '<th>' : '<td>') + c + (i === 0 ? '</th>' : '</td>')).join('') + '</tr>').join('') + '</table>';

/* ---- number formatting for answers ---- */
function fmtNum(n) {
  if (isInt(n)) return f(Math.round(n));
  if (Math.abs(n * 1e4 - Math.round(n * 1e4)) > 1e-6) for (let d = 5; d <= 9; d++) { const v = Math.abs(n) * Math.pow(10, d); if (Math.abs(v - Math.round(v)) < 1e-6) return Math.round(v) ? (n < 0 ? '−' : '') + Math.abs(n).toFixed(d) : f(n); }   // an exact answer such as 0.00015 is shown in full
  return f(Math.round(n * 1e4) / 1e4); }
/* an angle answer: the worked solution writes the answer with a degree sign */
function isDeg(q) { const t = String(q.steps || '').replace(/<[^>]+>/g, '').replace(/−/g, '-').replace(/(\d),(\d)/g, '$1.$2'), a = String(Math.round(q.ans * 1e4) / 1e4).replace(/^-/, ''); return new RegExp('(^|[^\\d.])' + a.replace('.', '\\.') + '\\s*°(?!\\s*C)').test(t); }
function ratText(n, d) { const g = gcd(n, d); n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : n + '/' + d; }

/* ================= grading ================= */
/* English number words (0-999) so "two", "twenty-one" or "one hundred and five" count as typed numbers */
const NUMW = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
function wordBelow100(t) {
  if (Object.prototype.hasOwnProperty.call(NUMW, t)) return NUMW[t];
  const m = t.match(/^(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (one|two|three|four|five|six|seven|eight|nine)$/);
  return m ? NUMW[m[1]] + NUMW[m[2]] : NaN;
}
function wordNum(s) {
  let t = String(s).toLowerCase().replace(/[−–—]/g, '-').trim();
  if (!/^[a-z][a-z -]*$/.test(t)) return NaN;
  let neg = false; const m0 = t.match(/^(?:minus|negative) (.+)$/); if (m0) { neg = true; t = m0[1]; }
  t = t.replace(/-/g, ' ').replace(/\s+/g, ' ');
  let v; const mh = t.match(/^(one|two|three|four|five|six|seven|eight|nine) hundred(?: (?:and )?(.+))?$/);
  if (mh) { v = NUMW[mh[1]] * 100; if (mh[2] !== undefined) { const r = wordBelow100(mh[2]); if (isNaN(r) || r === 0) return NaN; v += r; } }
  else v = wordBelow100(t);
  return isNaN(v) ? NaN : (neg ? -v : v);
}
function parseNum(s) {
  if (s === null || s === undefined) return NaN;
  const wn = wordNum(s); if (!isNaN(wn)) return wn;
  s = String(s).replace(/[−–—]/g, '-').replace(/\s*(?:°|degrees?|%)\s*$/i, '').replace(/\s+/g, '').replace(',', '.');
  const fr_ = s.match(/^([+-]?\d+\.?\d*)\/([+-]?\d+\.?\d*)$/);
  if (fr_ && parseFloat(fr_[2]) !== 0) return parseFloat(fr_[1]) / parseFloat(fr_[2]);
  if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
  return parseFloat(s);
}
function parsePoint(s) {
  s = String(s || '').replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/^\(|\)$/g, '');
  const m = s.split(/[;,]/); if (m.length === 2 && /^[+-]?\d+(\.\d+)?$/.test(m[0]) && /^[+-]?\d+(\.\d+)?$/.test(m[1])) return [parseFloat(m[0]), parseFloat(m[1])];
  return null;
}
function check(q, u) {                      // -> {ok, why?, msg?}
  if (typeof q.grade === 'function') { let r = false; try { r = q.grade(u); } catch (e) { } return r && typeof r === 'object' ? r : { ok: !!r }; }   // own grading (protractor questions, roots with letters): true/false or {ok, why, msg}
  if (q.type === 'num') { const n = parseNum(u); if (isNaN(n)) return { ok: false, why: 'parse' }; if (q.pct && !/%\s*$/.test(String(u))) return { ok: false, why: 'form', msg: 'This answer is a percentage: write the % sign after it (for example 12.5%).' }; const ok = Math.abs(n - q.ans) <= (q.tol || 1e-9); const rq = /round(?:ed)?\s+(?:your answers?\s+|it\s+)?to\s+(1|2|3|one|two|three)\s+decimal/i.exec(String(q.html || '').replace(/<[^>]+>/g, '')); if (ok && rq) { const want = { one: 1, two: 2, three: 3 }[rq[1].toLowerCase()] || +rq[1], got = (String(u).trim().replace(/\s*%$/, '').split(/[.,]/)[1] || '').length; if (got > want) return { ok: false, why: 'form', msg: 'Round your answer to ' + want + ' decimal' + (want > 1 ? 's' : '') + '.' }; } return { ok }; }   // more decimals than asked: right value, not finished
  if (q.type === 'multi') { const ok = Array.isArray(u) && u.length === q.ans.length && u.every((v, i) => { const n = parseNum(v); return !isNaN(n) && Math.abs(n - q.ans[i]) <= (q.tol || 1e-9); }); return { ok }; }
  if (q.type === 'point') { const p = parsePoint(u); return { ok: !!p && Math.abs(p[0] - q.ans[0]) < 1e-9 && Math.abs(p[1] - q.ans[1]) < 1e-9 }; }
  if (q.type === 'choice') return { ok: Number(u) === q.ans };
  if (q.type === 'expr') return gradeExpr(q, u);
  if (q.type === 'click') { const got = Array.isArray(u) ? u : []; if (q.valid) { let ok = false; try { ok = !!q.valid(got); } catch (e) { } return { ok }; } const k = p => p[0] + ',' + p[1]; return { ok: got.map(k).sort().join('|') === (q.ans || []).map(k).sort().join('|') }; }
  return { ok: false };
}
const grade = (q, u) => check(q, u).ok;
function answerText(q) {
  if (q.ansText) return q.ansText;
  if (q.type === 'num') return fmtNum(q.ans) + (isDeg(q) ? '°' : q.pct ? '%' : '');
  if (q.type === 'multi') return q.ans.map(fmtNum).join(' and ');
  if (q.type === 'point') return '(' + f(q.ans[0]) + ', ' + f(q.ans[1]) + ')';
  if (q.type === 'choice') return q.opts[q.ans];
  if (q.type === 'expr') return M(q.ans, q.noVars ? { noVars: true } : {});
  if (q.type === 'click') return (q.ans || []).map(p => '(' + f(p[0]) + ', ' + f(p[1]) + ')').join(' and ');
  return '';
}

/* ================= tidy up shown maths ================= */
// one place for the notation rules: real minus signs, brackets round a negative number after an operator, no "1x", "1 hour" not "1 hours", no step shown twice.
// Works on the shown text only, never inside drawings or tags. Answers are not touched.
const ONE = { people: 'person', branches: 'branch' };
function tidyHtml(s) {
  if (typeof s !== 'string' || !s) return s;
  return s.split(/(<svg[\s\S]*?<\/svg>)/).map((part, i) => {
    if (i % 2) return part;
    part = part.replace(/(<[^>]*>)(-(?=\d))?|(^|[\s(=≈,·:;√∛∜[⟨])-(?=\d)/g, (m, tag, dash, pre) => tag ? tag + (dash ? '−' : '') : pre + '−');
    part = part.replace(/(^|[^\d.,/^])1(?=<i>[a-z]<\/i>)/g, '$1');
    part = part.replace(/(\([^()]*\))\((<i>[a-z]<\/i>)\)(?!<sup>|[²³])/g, '$2$1').replace(/(^|[\s=·+−\d>])\((<i>[a-z]<\/i>)\)(?=\()/g, '$1$2');
    part = part.replace(/([+·×−÷]) −(\d+(?:[.,]\d+)?)((?:<i>[a-z]<\/i>(?:<sup>[^<]*<\/sup>|[²³⁴])?)*)(<sup>|[²³⁴])?(%|°)?(?![\d/(√²³]|\.\d|<s|<i)/g, (m, op, n, v, pow, u) => pow ? m : op + ' (−' + n + v + (u || '') + ')');
    part = part.split(/(<[^>]+>)/).map((t, j) => j % 2 ? t : t
      .replace(/(^|[\s(=+−])1(?=x(?![a-z]))/g, '$1')
      .replace(/(^|[^\d\s]\s|\()1 (hours|days|weeks|months|years|minutes|seconds|students|people|birds|units|dimensions|points|cells|ways|metres|cards|outcomes|parts|litres|squares|branches|cubes)\b/g, (m, pre, w) => pre + '1 ' + (ONE[w] || w.slice(0, -1)))
      .replace(/\ba (?=(?:edge|octagon|isosceles|equilateral|acute|obtuse|altitude|angle bisector|odd|even|irrational|integer|exponential|enlargement)\b)/g, 'an ')).join('');
    return part.replace(/(<p>(?:(?!<\/p>)[\s\S])*<\/p>)(?:\s*\1)+/g, '$1').replace(/(^|<br>|<p>)((?:(?!<br>|<\/?p>)[\s\S])+)(?:<br>\2)+(?=<br>|<\/p>|$)/g, '$1$2');
  }).join('');
}
// solutions only: "= 4 = 4" becomes "= 4", "3 · 5 + 0 = 15 + 0 = 15" becomes "3 · 5 = 15", and ≈ becomes = where the result is exact
function tidySteps(s) {
  if (typeof s !== 'string' || !/[=≈]/.test(s)) return s;
  const tags = [], mark = '\uE000', isTag = c => c >= mark && c <= '\uF8FF';
  let t = s.replace(/<svg[\s\S]*?<\/svg>|<[^>]+>/g, m => { let i = tags.indexOf(m); if (i < 0) i = tags.push(m) - 1; return i < 6000 ? String.fromCharCode(0xE000 + i) : m; });
  const tag = c => tags[c.charCodeAt(0) - 0xE000] || '', line = c => /^<\/?(?:p|br|t[rdh]|table|div|li|ul|svg)\b/.test(tag(c));
  t = t.replace(/((?:· (?:\d+(?:\.\d+)?|\(−?\d+(?:\.\d+)?\))|\)²|\)[\uE000-\uF8FF]2[\uE000-\uF8FF])) [+−] 0(?= = )/g, '$1');
  t = t.replace(/= (−?\d+(?:\.\d+)?) [+−] 0 = \1(?![\d.]*\d)/g, '= $1');
  const flat = x => [...x].filter(c => !/^<\/span>$|class="mx"/.test(isTag(c) ? tag(c) : '')).join('').replace(/[\s\u00a0\u2009\u202f]+/g, ' ').trim(), brk = tags.map((x, i) => String.fromCharCode(0xE000 + i)).filter(line).join('') || '\n';
  t = t.replace(new RegExp('([=≈]) ([^=≈;:' + brk + ']+?) = ([^=≈;:' + brk + ']+?)(?=\\s*(?:$|[;,' + brk + ']|\\.(?!\\d)))', 'g'), (m, e, a, b2) => flat(a) === flat(b2) ? e + ' ' + a : m);
  const val = x => { x = [...x].map(c => isTag(c) ? (g => g === '<sup>' ? '^(' : g === '</sup>' ? ')' : /class="nu"/.test(g) ? '((' : /class="de"/.test(g) ? ')/(' : /class="sq"/.test(g) ? '√' : /class="(?:fr|frac)/.test(g) ? '' : '')(tag(c)) : c).join('');
    if (/\(\(|\)\/\(/.test(x) || /\^\(/.test(x) && !/\)/.test(x)) return NaN;   // stacked fractions are left alone
    x = x.replace(/−/g, '-').replace(/[·×]/g, '*').replace(/[:÷]/g, '/').replace(/(\d)[ \u2009\u202f\u00a0](?=\d{3}(?!\d))/g, '$1').replace(/½/g, '(1/2)').replace(/⅓/g, '(1/3)').trim();
    if (!/\d/.test(x) || /[A-Za-z%°]/.test(x) || !/[+*\/√^²³]|\d\s*-/.test(x)) return NaN; try { return evalAst(parse(x, { noVars: true }), {}); } catch (e) { return NaN; } };
  t = t.replace(/≈/g, (m, i) => {
    let j = i - 1; while (j >= 0 && !/[=≈;→,]/.test(t[j]) && !(isTag(t[j]) && line(t[j]))) j--;
    if (t[j] === '≈') return m;
    const v = val(t.slice(j + 1, i)), r = t.slice(i + 1).match(/^\s*(−?\d[\d \u00a0]*(?:\.\d+)?)/); if (!r || !isFinite(v)) return m;
    const w = parseFloat(r[1].replace(/−/g, '-').replace(/[ \u00a0]/g, '')); return Math.abs(v - w) < 1e-9 * Math.max(1, Math.abs(v)) ? '=' : m; });
  return t.replace(/[\uE000-\uF8FF]/g, c => tag(c));
}
/* "Type for example 3√2" may not show the answer itself: then another number is used */
function otherExample(q) {
  const flat = t => String(t === undefined ? '' : t).replace(/<[^>]+>/g, '').replace(/[\s()]/g, '').replace(/−/g, '-').replace(/\*/g, '·');
  q.html = q.html.replace(/((?:Type )?for example <b>)([^<]+)(<\/b>)/g, (m, a, x, z) => {
    const f = flat(x); if (!/\d/.test(x) || f !== flat(q.ans) && f !== flat(q.ansText) && !(/π/.test(x) && f.replace('π', '') === flat(q.ans))) return m;
    const y = /\^\d/.test(x) ? x.replace(/\^(\d+)/, (n, e) => '^' + (+e + 1)) : /π/.test(x) ? x.replace(/^\d+/, n => 2 * n) : /^3√/.test(x) ? x.replace(/^3/, '2') : x.replace(/\d+/, n => +n + 2);
    return a + y + z; });
}
function tidy(q) {
  if (!q) return q;
  if (typeof q.html === 'string' && /for example <b>/.test(q.html)) otherExample(q);
  ['html', 'hint', 'steps', 'ansText'].forEach(k => { if (typeof q[k] === 'string') q[k] = tidyHtml(q[k]); else if (Array.isArray(q[k])) q[k] = q[k].map(tidyHtml); });
  if (typeof q.steps === 'string') q.steps = tidySteps(q.steps);
  if (Array.isArray(q.opts)) { const o = q.opts.map(tidyHtml); if (new Set(o).size === new Set(q.opts).size) q.opts = o; }
  return q;
}

/* ================= engine builder ================= */
function engine(def) {
  const { SECTIONS, LESSONS, G, XG } = def;
  const fnOf = (list, sec, name) => (list[sec] || []).find(x => x.name === name);
  const BOOK = def.BOOK || (typeof window !== 'undefined' && window.__BOOK) || {};   // generator name -> matching book exercises, e.g. '4.1 ex. 10, 11' (Frank, 2026-12-03)
  function makeOne(key, lvl) {
    const mixq = lvl === 'mix'; if (mixq) lvl = pick([0, 1, 1, 2, 2, 3, 3]);
    const lesson = LESSONS.find(x => x.id === key);
    let gens, xgs;
    if (lesson) { gens = lesson.gens.map(e => [e[1], fnOf(G, e[0], e[1])]).filter(e => e[1]); xgs = (lesson.xg || []).map(e => [e[1], fnOf(XG, e[0], e[1])]).filter(e => e[1]); }
    else { gens = (G[key] || []).map(x => [x.name, x]); xgs = (XG[key] || []).map(x => [x.name, x]); }
    let q, e;
    const easy = new Set(((def.TEST || {}).skip) || []), hard = gens.filter(g => !easy.has(g[0]));   // extra spicy never serves the trivial items that test prep skips (Frank, 2026-10-30)
    if (lvl === 3 && xgs.length && (Math.random() < 0.7 || !hard.length)) { e = pick(xgs); q = e[1](2); }
    else { e = pick(lvl === 3 && hard.length ? hard : gens); q = e[1](Math.min(lvl, 2)); }
    q.gen = e[0]; q.sec = key; q.lvl = lvl; q.mix = mixq; if (BOOK[q.gen]) q.book = BOOK[q.gen]; return numOrder(tidy(q));
  }
  function numOrder(q) {   // number options (2, 3, 1 or 120°, 60°) are shown from small to large
    if (!q || q.type !== 'choice' || !Array.isArray(q.opts) || q.opts.length < 2) return q;
    const v = o => { const m = /^\s*([−-]?\d+(?:[.,]\d+)?)\s*(?:°|%|cm²?|cm³|m²?|km|kg|g|points?|cubes?|times|solutions?|diagonals?|faces?|edges?|vertices)?\s*$/.exec(String(o).replace(/<[^>]+>/g, '')); return m ? parseFloat(m[1].replace('−', '-').replace(',', '.')) : NaN; };
    const nums = q.opts.map(v); if (nums.some(isNaN) || new Set(nums).size < nums.length) return q;
    const idx = q.opts.map((_, i) => i).sort((i, j) => nums[i] - nums[j]), right = q.opts[q.ans];
    q.opts = idx.map(i => q.opts[i]); q.ans = q.opts.indexOf(right); if (typeof q.correct === 'number') q.correct = q.ans; return q;
  }
  const fingerprint = q => String(q.html || '').replace(/<svg[\s\S]*?<\/svg>/g, '') + '|' + JSON.stringify(q.ans);
  function make(key, lvl, recent) {
    recent = Array.isArray(recent) ? recent : [];
    const fps = recent.map(r => r.f), gens = recent.slice(-3).map(r => r.g);
    let q;
    for (let t = 0; t < 60; t++) {
      try { q = makeOne(key, lvl); } catch (e) { if (t > 50) throw e; continue; }
      q.fp = fingerprint(q);
      if (fps.includes(q.fp)) continue;
      if (q.type === 'choice' && q.opts && q.opts.length <= 2 && typeof q.lvl === 'number' && q.lvl > 0 && t < 55) continue;
      if (t < 30 && gens.includes(q.gen)) continue;
      break;
    }
    return q;
  }
  function makeGen(name, lvl) {   // a new question of one question type, with new numbers (My mistakes); null when the type is not on this page
    const own = new Set(SECTIONS.map(s => s.id));
    for (const T of [G, XG || {}]) for (const s of Object.keys(T).sort((a, b) => own.has(b) - own.has(a))) {
      const fn = T[s].find(x => x.name === name); if (!fn) continue;
      const q = fn(T === G ? Math.min(lvl, 2) : 2); q.gen = name; q.sec = s; q.lvl = lvl; q.mix = false; if (BOOK[name]) q.book = BOOK[name];
      q.fp = fingerprint(q); return numOrder(tidy(q));
    }
    return null;
  }
  function makeTest() {   // 24 questions, test level: levels 1-2 only, every generator once before any repeats, def.TEST.skip leaves out practice-only items
    const N = 24, skip = new Set(((def.TEST || {}).skip) || []);
    const pool = SECTIONS.map(s => ({ id: s.id, gens: (G[s.id] || []).filter(fn => !skip.has(fn.name)) })).filter(s => s.gens.length);
    const total = pool.reduce((a, s) => a + s.gens.length, 0), slots = [];
    pool.forEach(s => { s.n = Math.max(2, Math.round(N * s.gens.length / total)); s.used = {}; });
    while (pool.reduce((a, s) => a + s.n, 0) > N) pool.filter(s => s.n > 2).sort((a, b) => b.n / b.gens.length - a.n / a.gens.length)[0].n--;
    while (pool.reduce((a, s) => a + s.n, 0) < N) pool.slice().sort((a, b) => a.n / a.gens.length - b.n / b.gens.length)[0].n++;
    pool.forEach(s => { for (let i = 0; i < s.n; i++) { const c = Math.min(...s.gens.map(fn => s.used[fn.name] || 0)), fn = pick(s.gens.filter(g => (s.used[g.name] || 0) === c)); s.used[fn.name] = c + 1; slots.push([s.id, fn]); } });
    const lv = shuffle([1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]), seen = [];
    return shuffle(slots).map((e, i) => {
      let q;
      for (let t = 0; t < 40; t++) { try { q = e[1](lv[i]); } catch (err) { if (t > 30) throw err; continue; } q.fp = fingerprint(q); if (!seen.includes(q.fp)) break; }
      q.gen = e[1].name; q.sec = e[0]; q.lvl = lv[i]; q.mix = false; seen.push(q.fp); q.hint = null; q.html = q.html.replace(/<div class="ptree">[\s\S]*?<\/div>/, ''); return numOrder(tidy(q));
    });
  }
  return { KEY: def.key, SECTIONS, LESSONS, G, XG, make, makeGen, makeTest, grade, check, tidy, answerText, evalNum: s => evalAst(parse(String(s), { noVars: true }), {}), evalAt: (s, env) => evalAst(parse(String(s)), env), parseNum, parsePoint, f, M, parse, defaultMode: def.defaultMode || 'lesson' };
}

/* ---------- click grid (shared) ---------- */
let _gid = 0;
function clipLine(p, d, xmin, xmax, ymin, ymax) {   // line through p with direction d, clipped to the rectangle
  let t0 = -1e9, t1 = 1e9;
  for (const [pp, dd, lo, hi] of [[p[0], d[0], xmin, xmax], [p[1], d[1], ymin, ymax]]) {
    if (Math.abs(dd) < 1e-12) { if (pp < lo || pp > hi) return null; continue; }
    let a = (lo - pp) / dd, b = (hi - pp) / dd; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b);
  }
  if (t0 > t1) return null; return { a: [p[0] + d[0] * t0, p[1] + d[1] * t0], b: [p[0] + d[0] * t1, p[1] + d[1] * t1] };
}
function gridSVG(o) {
  const u = o.u || 26, pad = 24, xmin = o.xmin, xmax = o.xmax, ymin = o.ymin, ymax = o.ymax, cells = !!o.cells;
  const w = (xmax - xmin + (cells ? 1 : 0)) * u + 2 * pad, h = (ymax - ymin + (cells ? 1 : 0)) * u + 2 * pad;
  const off = cells ? u / 2 : 0;
  const X = x => pad + off + (x - xmin) * u, Y = y => pad + off + (ymax - y) * u;
  const id = 'g' + (++_gid);
  let s = '<svg class="grid" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="grid"' + (o.click ? ' data-click="1"' : '') + ' data-xmin="' + xmin + '" data-ymax="' + ymax + '" data-u="' + u + '" data-pad="' + (pad + off) + '" data-w="' + w + '"' + (cells ? ' data-cell="1"' : '') + '>';
  s += '<defs><clipPath id="' + id + '"><rect x="' + (X(xmin) - off) + '" y="' + (Y(ymax) - off) + '" width="' + (w - 2 * pad) + '" height="' + (h - 2 * pad) + '"/></clipPath></defs>';
  s += '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="#fff"/>';
  if (cells) {
    for (let x = xmin; x <= xmax + 1; x++) s += '<line x1="' + (X(x) - u / 2) + '" y1="' + pad + '" x2="' + (X(x) - u / 2) + '" y2="' + (h - pad) + '" stroke="#b9c6d3" stroke-width="1"/>';
    for (let y = ymin; y <= ymax + 1; y++) s += '<line x1="' + pad + '" y1="' + (Y(y) + u / 2) + '" x2="' + (w - pad) + '" y2="' + (Y(y) + u / 2) + '" stroke="#b9c6d3" stroke-width="1"/>';
    (o.fill || []).forEach(p => { s += '<rect x="' + (X(p[0]) - u / 2 + 1) + '" y="' + (Y(p[1]) - u / 2 + 1) + '" width="' + (u - 2) + '" height="' + (u - 2) + '" fill="#9cc3ea" stroke="#345" stroke-width="1.2"/>'; });
  } else {
    for (let x = xmin; x <= xmax; x++) s += '<line x1="' + X(x) + '" y1="' + Y(ymin) + '" x2="' + X(x) + '" y2="' + Y(ymax) + '" stroke="#dbe3ea" stroke-width="1"/>';
    for (let y = ymin; y <= ymax; y++) s += '<line x1="' + X(xmin) + '" y1="' + Y(y) + '" x2="' + X(xmax) + '" y2="' + Y(y) + '" stroke="#dbe3ea" stroke-width="1"/>';
    if (!o.noAxes) {
      s += '<line x1="' + X(xmin) + '" y1="' + Y(0) + '" x2="' + X(xmax) + '" y2="' + Y(0) + '" stroke="#334" stroke-width="1.6"/>';
      if (xmin <= 0) s += '<line x1="' + X(0) + '" y1="' + Y(ymin) + '" x2="' + X(0) + '" y2="' + Y(ymax) + '" stroke="#334" stroke-width="1.6"/>';
      const stx = xmax - xmin > 12 ? 2 : 1, sty = ymax - ymin > 12 ? 2 : 1;
      for (let x = xmin; x <= xmax; x++) if (x !== 0 && x % stx === 0) s += '<text x="' + X(x) + '" y="' + (Y(0) + 14) + '" font-size="10" text-anchor="middle" fill="#556">' + f(x) + '</text>';
      for (let y = ymin; y <= ymax; y++) if (y !== 0 && y % sty === 0) s += '<text x="' + (X(Math.max(0, xmin)) - 5) + '" y="' + (Y(y) + 3.5) + '" font-size="10" text-anchor="end" fill="#556">' + f(y) + '</text>';
    }
  }
  (o.polys || []).forEach(g => { s += '<polygon points="' + g.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ') + '" fill="' + (g.fill || 'rgba(27,95,168,.12)') + '" stroke="' + (g.stroke || '#1b5fa8') + '" stroke-width="2.2" clip-path="url(#' + id + ')"/>'; });
  (o.segs || []).forEach(g => { s += '<line x1="' + X(g.a[0]) + '" y1="' + Y(g.a[1]) + '" x2="' + X(g.b[0]) + '" y2="' + Y(g.b[1]) + '" stroke="' + (g.color || '#1b5fa8') + '" stroke-width="' + (g.w || 2.4) + '"' + (g.dash ? ' stroke-dasharray="6 4"' : '') + ' stroke-linecap="round" clip-path="url(#' + id + ')"/>'; });
  (o.pts || []).forEach(p => {
    s += '<circle cx="' + X(p.x) + '" cy="' + Y(p.y) + '" r="4.6" fill="' + (p.color || '#1b5fa8') + '" stroke="#fff" stroke-width="1.2"/>';
    if (p.label) s += '<text x="' + (X(p.x) + 7) + '" y="' + (Y(p.y) - 7) + '" font-size="13" font-weight="700" fill="#123">' + p.label + '</text>';
  });
  return s + '<g class="marks"></g></svg>';
}
const U = { gridSVG, clipLine, ri, pick, shuffle, nz, f, gcd, lcm, isPrime, primeFactors, squarefree, sqrtSplit, parse, evalAst, numEq, R, M, fr, mixed, tbl, fmtNum, ratText, formCheck, gradeExpr, toRF, flat, monoTerm, Poly, engine, esc, parseNum };
if (typeof module !== 'undefined' && module.exports) module.exports = U; else root.NX = U;
})(typeof window !== 'undefined' ? window : globalThis);

