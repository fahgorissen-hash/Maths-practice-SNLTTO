/* Weekly check: every question type of every chapter page and of the knowledge web, answered the way a student would.
   Target: 0 broken questions and 0 correct answers marked wrong.
   BROKEN    a question that crashes, shows NaN or undefined, has a wrong list of options, or shows another answer than it marks
   REFUSED   a correct answer (with the steps the page asks for) that does not end in "Correct"; also typed in another correct way: 2,5 for 2.5, x = 5, 4 + 3x for 3x + 4
   STEP      a true calculation from the page's own solution, typed as a step, that is called wrong
   WEB       a skill of the knowledge web that does not open, or web questions that are not the same as on the chapter page
   The numbers are new every day; the same seed gives the same questions again.
   Run: NODE_PATH=$(npm root -g) node _src/tests/weekly-check.js [seed] [samples] [only this page, for example 2ht-chapter-4 or web/own] */
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path');
const O = path.resolve(__dirname, '..', '..'), SEED = +process.argv[2] || +new Date().toISOString().slice(0, 10).replace(/-/g, ''), N = +process.argv[3] || 4, ONLY = process.argv[4];
const HOOK = 'window.__T={lines:q=>solLines(q),two:q=>twoOf(q),show:l=>subShow(l),done:()=>done,pick:a=>{clicked=a},turn:a=>{protoAngle=a},set:q=>{q.asked=0;q.gaps=0;q.gapOK=null;q.shown=null;q.warned=false;q.noWork=false;q.pyOk=q.trOk=false;if(q.sub0===undefined)q.sub0=q.subs||null;q.subs=q.sub0&&q.sub0.map(s=>({t:s.t,p:s.p,alt:s.alt}));q.noSub=false;cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];clicked=[];choiceSel=null;protoAngle=null;test=null;clearTimeout(autoT);renderQ()},get E(){return E}};\nfunction renderQ(){';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  let f = path.join(O, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith(path.sep)) f += 'index.html';
  fs.readFile(f, (e, d) => {
    if (e) { r.writeHead(404); return r.end(); }
    if (/ui\.js$|-chapter-\d[\\/]index\.html$/.test(f)) d = String(d).replace('function renderQ(){', () => HOOK);
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); r.end(d);
  });
});

/* runs in the page */
const scan = ([file, SEED, N]) => {
  let s; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const T = __T, E = T.E, D = file ? KWC[file]() : E, $ = x => document.querySelector(x), out = []; let n = 0, tries = 0; const types = new Set();
  const plain = h => { const d = document.createElement('div'); d.innerHTML = String(h).replace(/<br\s*\/?>|<\/(?:p|td|th|tr)>/g, ' '); d.querySelectorAll('svg').forEach(e => e.remove());
    for (let e; (e = [...d.querySelectorAll('.rt,.fr,sup:not(.ix)')].find(x => !x.querySelector('.rt,.fr,sup:not(.ix)')));) e.replaceWith(e.matches('.rt') ? '√(' + e.textContent + ')' : e.matches('.fr') ? ' ' + e.querySelector('.nu').textContent + '/' + e.querySelector('.de').textContent + ' ' : '^' + e.textContent);
    return d.textContent.replace(/\s+/g, ' ').trim(); };
  const fb = () => (($('#fb') || {}).innerText || '').replace(/\s+/g, ' ').trim(), good = () => T.done() && /^Correct/.test(fb());
  /* the text of a shown line, as it is typed */
  const typed = e => { const x = e.cloneNode(true); x.querySelectorAll('sup').forEach(y => y.replaceWith('^' + (/^[\d.]+$/.test(y.textContent) ? y.textContent : '(' + y.textContent + ')'))); return x.textContent; };
  const put = (q, a) => {
    if (q.type === 'choice') { $('.choice[data-i="' + a + '"]').click(); return; }
    if (q.type === 'click') { T.pick(a); return; }
    if (q.type === 'proto') { T.turn(a); return; }
    if (Array.isArray(a)) a.forEach((v, i) => { $('#in' + i).value = v; }); else $('#in0').value = a;
  };
  /* the calculations with numbers only in a solution, worked out here, apart from the page's own reader: {u: as it is typed, ok: every = sign is true} */
  const calcs = h => String(h).split(/<br\s*\/?>|<\/?p>|<\/?t[dhr]>|; |\. (?=\S)|, (?=\S)/).map(x => {
    const d = document.createElement('div'); d.innerHTML = x; d.querySelectorAll('svg').forEach(e => e.remove());
    for (let e; (e = [...d.querySelectorAll('.rt,.fr,sup:not(.ix)')].find(x => !x.querySelector('.rt,.fr,sup:not(.ix)')));) {
      if (e.matches('.fr')) { const b = e.previousSibling, w = b && b.nodeType === 3 && b.data.match(/(\d+)\s*$/); if (w) b.data = b.data.slice(0, w.index); e.replaceWith((w ? '(' + w[1] + '+' : '(') + '(' + e.querySelector('.nu').textContent + ')/(' + e.querySelector('.de').textContent + '))'); }
      else if (e.matches('.rt')) { const ix = e.querySelector('.ix'); e.replaceWith(ix ? '#' : '√(' + e.querySelector('.ov').textContent + ')'); } else e.replaceWith('^(' + e.textContent + ')'); }
    const t = d.textContent.replace(/\s+/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').replace(/−/g, '-').replace(/[.,;]\s*$/, '').trim(), P = t.replace(/(\d+)\s*\((\(\d+\)\/\(\d+\))\)/g, '($1+$2)').replace(/½/g, '(1/2)').replace(/⅓/g, '(1/3)').replace(/⅔/g, '(2/3)').replace(/¼/g, '(1/4)').replace(/¾/g, '(3/4)').replace(/^.*?[^\s:]: /, '').split(/[=≈]/).map(y => y.trim()); while (P.length > 2 && /[a-zA-Zα-ω∠]/.test(P[0])) P.shift();
    if (P.length < 2 || !/[+·×:÷*√^]|\d\)?\s*[-\/]/.test(P[0]) || P.some(y => !/^[\d.\s+\-×·*:÷\/()^√²³]+$/.test(y) || /\d \d/.test(y))) return null;
    const V = P.map(y => { try { return Function('return ' + y.replace(/²/g, '^2').replace(/³/g, '^3').replace(/[×·]/g, '*').replace(/([\d)])\s*(?=[√(])/g, '$1*').replace(/\)\s*(?=\d)/g, ')*').replace(/(?<![\d.\/])(\d+)\/(\d+)(?=\s*[:÷])|(?<=[:÷]\s*)(\d+)\/(\d+)/g, (m, a, b, c, e) => '(' + (a || c) + '/' + (b || e) + ')').replace(/[:÷]/g, '/').replace(/^-([\d.]+)\^/, '-1*$1^').replace(/\^/g, '**').replace(/√\s*\(/g, 'Math.sqrt(').replace(/√\s*([\d.]+)/g, 'Math.sqrt($1)'))(); } catch (e) { return NaN; } });
    if (V.some(v => !isFinite(v))) return null;
    const off = V.map((v, i) => i ? Math.abs(v - V[i - 1]) - (/^-?[\d.]+$/.test(P[i]) ? .5 * 10 ** -(P[i].split('.')[1] || '').length : 0) : 0), plainLine = !/[√²³]|\(\(|\+\(|\d\s*\(|\^\(/.test(t);
    return { u: plainLine && plain(x).replace(/[.,;]$/, '').replace(/^.*?[^\s:]: |^so /, ''), t, ok: off.every((o, i) => o <= 1e-9), bad: off.some((o, i) => i && o > .01 * Math.abs(V[i]) + 1e-9) }; }).filter(Boolean);
  /* the lines such as cos(B) = AB / BC = 6/10 */
  const ratios = h => String(h).split(/<br\s*\/?>|<\/?p>|; |\. (?=\S)|→/).map(x => plain(x).replace(/[.,;]$/, '')).filter(t => /^(sin|cos|tan) ?\(?∠?[A-Zα-ω]{1,3}\)? = (?:[A-Z]{2} ?\/ ?[A-Z]{2} = )?[\d.√()\/ ½=≈]+$/.test(t) && !/√\d*\)?\s*\d|\d ?√/.test(t));
  /* answer; where the page asks for a step, type the line that it shows after three tries, and answer again */
  const solve = (q, a) => {
    T.set(q); let last = '';
    for (let j = 0; j < 24 && !T.done(); j++) {
      const i = $('#fb i'), sub = $('#sub0');
      if (i && /This is the line/.test(fb())) { (sub || $('#in0')).value = typed(i); $('#chk').click(); last = fb(); if (T.done()) break; if (!/✓|This is the line|Show|step/i.test(last)) return last; }
      if (T.done()) break;
      put(q, a); $('#chk').click(); last = fb(); if (/^Not yet|^The answer is/.test(last)) return last;
    }
    return good() ? '' : last || 'no reaction';
  };
  /* the same answer in the ways that a student may write it */
  const forms = q => {
    const num = v => Math.abs(v) < 1e-5 && +v ? (+v).toFixed(14).replace(/0+$/, '') : String(+(+v).toFixed(10)), pc = q.pct ? '%' : '', L = [];
    if (q.type === 'choice') return [q.ans];
    if (q.type === 'click') return [q.ans || q.targets];
    if (q.type === 'proto') return [q.target];
    if (q.type === 'point') { const [a, b] = q.ans; return ['(' + a + ', ' + b + ')', '(' + a + ',' + b + ')', a + ', ' + b, ('(' + a + '; ' + b + ')').replace(/-/g, '−')]; }
    if (T.two(q)) { const [a, b] = q.ans.map(num); return ['x = ' + a + ' or x = ' + b, 'x = ' + b + ' or x = ' + a, 'x=' + a + ' or x=' + b]; }
    if (q.type === 'multi') { const A = q.ans.map(num); L.push(A); if (A.some(v => v.includes('.'))) L.push(A.map(v => v.replace('.', ','))); if (A.some(v => v[0] === '-')) L.push(A.map(v => v.replace('-', '−'))); return L; }
    if (q.type === 'num') { const v = num(q.ans); if (/°$/.test(E.answerText(q)) !== /angle|°|degrees|turn/i.test(q.html.replace(/°C/g, '')) && /°$/.test(E.answerText(q))) throw new Error('the answer has a degree sign, but the question is not about an angle'); L.push(v + pc); if (v.includes('.')) L.push(v.replace('.', ',') + pc); if (v[0] === '-') L.push(v.replace('-', '−') + pc); if (q.eqStep) L.push(q.eqStep + ' = ' + v); if (/°$/.test(E.answerText(q))) L.push(v + '°'); if (pc) L.push(v + ' %'); return L; }
    const mx = /mixed fraction\b(?!s)/.test(q.html) && String(q.ans).match(/^(-?)(\d+)\/(\d+)$/), a = mx && +mx[2] > +mx[3] ? mx[1] + Math.floor(mx[2] / mx[3]) + ' ' + mx[2] % mx[3] + '/' + mx[3] : String(q.ans).replace(/\+\(-([\d.]+)\)/g, '-$1').replace(/\+\(([\d.]+)\)/g, '+$1'); L.push(a); if (/-/.test(a)) L.push(a.replace(/-/g, '−'));
    const m = a.replace(/\s/g, '').match(/^([\da-z*^.√]+)\+([\da-z*^.√]+)$/i); if (m) L.push(m[2] + ' + ' + m[1]);
    const u = a.replace(/(\d)\*(?=[a-z(√])/gi, '$1'); if (u !== a) L.push(u);
    return L;
  };
  const worth = t => { t = t.replace(/−/g, '-').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').trim(); const m = t.match(/^(-?)(?:(\d+) )?(\d+(?:\.\d+)?)(?:\/(\d+))?$/); return m ? (m[1] ? -1 : 1) * ((+m[2] || 0) + m[3] / (m[4] || 1)) : null; };
  const value = o => /class="rt"|√|<svg|overline|class="(?!fr|nu|de|mx)/.test(o) ? null : worth(plain(o));
  const shown = q => worth(plain(E.answerText(q)).replace(/^(?:[a-zA-Z] ?[=≈] ?|≈ ?|€ ?)/, '').replace(/ ?(?:%|°|[ckd]?m[²³]?|€)$/, ''));
  for (const [src, X] of [[D.G, 0], [D.XG || {}, 1]]) for (const k in src) src[k].forEach((f, fi) => { for (const l of X ? [2] : [0, 1, 2]) for (let i = 0; i < N; i++) {
    const sd = s = SEED * 7 + i * 977 + l * 31 + 7, make = () => { s = sd; const q = E.tidy(f(l)); q.gen = f.name; q.sec = k; q.lvl = l; return q; };
    const add = (w, a, r) => out.push({ w, g: f.name, l, k, x: X, seed: SEED, i, a: a === undefined ? '' : JSON.stringify(a), r: String(r).slice(0, 220), q: q ? plain(q.html).slice(0, 220) : '' });
    let q; try { q = make(); } catch (e) { add('BROKEN', undefined, 'crash: ' + e.message); continue; }
    n++; types.add(f.name); 
    const text = [q.html, q.steps, q.hint, ...(q.opts || [])].map(plain).join(' | '), bad = /.{0,40}(?:\bNaN\b|\bundefined\b|\bInfinity\b|\[object).{0,30}/.exec(text);
    if (bad) add('BROKEN', undefined, 'text: ' + bad[0]); if (!plain(q.steps)) add('BROKEN', undefined, 'no solution');
    const twice = /[=≈] ([^=≈|]{1,30}) = \1(?= ?(?:$|[.;]))/.exec(plain(q.steps)), one = /(?:^|[^\d.,:·+−×\/ ] )1 (?:cards|outcomes|parts|litres|squares|branches|seconds|hours|days|cells)\b/.exec(text);
    if (twice) add('BROKEN', undefined, 'the solution says the same twice: ' + twice[0]); if (one) add('BROKEN', undefined, 'text: ' + one[0]);
    const same = /[A-Z] ?(\([^()]*\)) and [A-Z] ?\1/.exec(plain(q.html)); if (same) add('BROKEN', undefined, 'two points at the same place: ' + same[0]);
    if (q.type === 'choice') { if (!q.opts || q.opts[q.ans] === undefined) add('BROKEN', q.ans, 'the right option does not exist'); else { if (new Set(q.opts).size < q.opts.length) add('BROKEN', undefined, 'the same option twice: ' + q.opts.map(plain).join(' | ')); else if (value(q.opts[q.ans]) !== null && q.opts.some((o, j) => j !== q.ans && value(o) !== null && Math.abs(value(o) - value(q.opts[q.ans])) < 1e-12)) add('BROKEN', undefined, 'two options are right: ' + q.opts.map(plain).join(' | ')); } }
    if (q.type === 'num') { const v = shown(q); if (v !== null && Math.abs(v - q.ans) > Math.max(q.tol || 0, 1e-6) * 1.001) add('BROKEN', q.ans, 'shows the answer ' + E.answerText(q)); }
    let F; try { F = forms(q); } catch (e) { add('BROKEN', undefined, 'answer: ' + e.message); continue; }
    F.forEach(a => { tries++; let r; try { r = solve(make(), a); } catch (e) { r = 'crash: ' + e.message; } if (r) add('REFUSED', a, r); });
    const C = calcs(q.steps), wrong = C.find(c => c.bad); if (wrong) add('BROKEN', undefined, 'the solution has an = sign that is not true: ' + wrong.t);
    /* a line of working in a question that asks for a point, and the last line of the balance method with its calculation */
    const own = i < 2 && T.two && !T.two(q) ? q.type === 'point' ? ['x = ' + q.ans[0], 'y = ' + 2 * q.ans[1] + ' : 2 = ' + q.ans[1]] : q.type === 'num' && q.eqStep && q.eqAt === undefined && Number.isInteger(q.ans) ? [q.eqStep + ' = ' + 3 * q.ans + ' : 3 = ' + q.ans] : [] : [];
    for (const u of own) { tries++; let r; try { T.set(make()); $('#in0').value = u; $('#chk').click(); r = fb(); } catch (e) { r = 'crash: ' + e.message; } if (!/^(?:✓|Correct|Show the|Show your)/.test(r)) add('STEP', u, r); }
    if ((q.type === 'num' || q.type === 'expr') && i < 2) for (const u of C.filter(c => c.ok && c.u).map(c => c.u).concat(ratios(q.steps))) { tries++; let r; try { T.set(make()); $('#in0').value = u; $('#chk').click(); r = fb(); if (/not true|not right|^Not yet|cannot read|could not read|does not (?:give|lead)/.test(r)) add('STEP', u, r); } catch (e) { add('STEP', u, 'crash: ' + e.message); } }
  } });
  return { out, n, tries, types: types.size };
};

(async () => {
  await new Promise(ok => srv.listen(0, ok)); const base = 'http://localhost:' + srv.address().port + '/', b = await chromium.launch(), found = [], sum = { questions: 0, answers: 0, types: 0, pages: 0, skills: 0 };
  const chapters = fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)), web = fs.readdirSync(O + '/knowledge-web/ch').map(f => f.replace('.js', ''));
  const jobs = [...chapters.map(f => ({ at: f, url: f + '/index.html' })), ...web.map(f => ({ at: 'web/' + f, url: 'knowledge-web/skill.html', file: f }))].filter(j => !ONLY || j.at === ONLY);
  const skillsText = fs.readFileSync(O + '/knowledge-web/skills.js', 'utf8'), K = JSON.parse(skillsText.slice(skillsText.indexOf('{'), skillsText.lastIndexOf('}') + 1)), open = [];
  if (!ONLY) for (const id in K) { open.push([id, 'theory', '']); K[id].p.forEach(p => open.push([id, 'practice', p.c])); }
  const say = (at, w, r, x) => found.push(Object.assign({ at, w, r, g: '', l: '', a: '', q: '' }, x));
  const work = async (list, fn) => { let i = 0; await Promise.all([0, 1, 2, 3].map(async () => { while (i < list.length) await fn(list[i++]); })); };
  await work(jobs, async j => {
    const cx = await b.newContext(), p = await cx.newPage(); p.on('pageerror', e => say(j.at, 'BROKEN', 'page error: ' + e.message));
    try {
      if (j.file) await p.addInitScript(() => { window.name = 'ops|practice|own'; });
      await p.goto(base + j.url); await p.waitForFunction(() => window.__T && document.querySelector('#main .q, #main button'), null, { timeout: 20000 });
      if (j.file) await p.evaluate(f => (window.KWC || {})[f] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'ch/' + f + '.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); }), j.file);
      const r = await p.evaluate(scan, [j.file || '', SEED, j.file && j.file !== 'own' && !ONLY ? 1 : N]); r.out.forEach(x => found.push(Object.assign({ at: j.at }, x)));
      sum.questions += r.n; sum.answers += r.tries; sum.types += r.types; sum.pages++; if (!r.n) say(j.at, 'BROKEN', 'no questions');
    } catch (e) { say(j.at, 'BROKEN', 'page does not work: ' + e.message.slice(0, 200)); }
    await cx.close();
  });
  if (!ONLY) for (const f of web) if (f !== 'own') { const own = fs.readFileSync(O + '/' + f + '/index.html', 'utf8').match(/<script[^>]*>[\s\S]*?<\/script>/g)[1].replace(/<\/?script[^>]*>/g, '').trim(); if (!fs.readFileSync(O + '/knowledge-web/ch/' + f + '.js', 'utf8').includes(own)) say('web/' + f, 'WEB', 'not the same questions as on the chapter page: build the knowledge web again'); }
  const cx = await b.newContext();
  await work([0, 1, 2, 3].map(w => open.filter((_, i) => i % 4 === w)), async list => {
    const p = await cx.newPage(); let er = []; p.on('pageerror', e => er.push(e.message)); p.on('response', r => { if (r.status() >= 400 && !/favicon/.test(r.url())) er.push('missing file ' + r.url().replace(base, '')); });
    for (const o of list) { er = []; try {
      await p.goto('about:blank'); await p.evaluate(n => { window.name = n; }, o.join('|')); await p.goto(base + 'knowledge-web/skill.html');
      await p.waitForSelector(o[1] === 'practice' ? '#main .q' : '#new', { timeout: 10000 });
      const t = await p.$eval('#main', e => e.innerText); if (/could not load|undefined|NaN/.test(t)) er.push(t.slice(0, 100));
    } catch (e) { er.push(e.message.slice(0, 120)); } sum.skills++; if (er.length) say('web/' + o[0] + ' ' + o[1] + ' ' + o[2], 'WEB', er[0]); }
  });
  await b.close(); srv.close();
  /* one line per question type and kind of problem */
  const G = {}; for (const x of found) { const k = x.w + ' ' + (x.g || x.at) + ' ' + String(x.r).replace(/[\d.,−-]+/g, '#').slice(0, 40); (G[k] = G[k] || Object.assign({ n: 0, on: new Set() }, x)).n++; G[k].on.add(x.at); }
  const count = w => new Set(found.filter(x => x.w === w).map(x => x.g || x.at)).size;
  console.log('seed', SEED, '|', sum.pages, 'pages,', sum.questions, 'questions,', sum.answers, 'answers typed,', sum.skills, 'skill screens opened');
  console.log('question types with a problem: BROKEN', count('BROKEN'), '| REFUSED', count('REFUSED'), '| STEP', count('STEP'), '| WEB', count('WEB'));
  Object.keys(G).sort().forEach(k => { const x = G[k]; console.log('\n' + x.w, x.g, 'x' + x.n, 'on', [...x.on].slice(0, 6).join(', ') + (x.on.size > 6 ? ' and ' + (x.on.size - 6) + ' more' : ''), x.g ? 'level ' + x.l : ''); if (x.q) console.log('   question:', x.q); if (x.a) console.log('   typed:   ', x.a); console.log('   page:    ', x.r); });
  process.exitCode = found.length ? 1 : 0;
})();
