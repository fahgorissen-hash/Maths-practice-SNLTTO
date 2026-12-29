/* Findings of the question type check of 29 December 2026:
   - every Extra spicy type can come up (a question with only two choices is never drawn there)
   - "Type for example 3√2" is never the answer itself, and "what does the number 2 mean?" has that number once in the formula
   - right working that was refused: an equation where x is not the answer, tan(x) = 11/5 for half of an angle, trying values, tan A = 12/9, √(2² + 3²),
     the arc of a cone, prime factors, 0.72 for 18/25, and one-step questions without a step
   - the Check button stays in its place while a fraction is typed
   Run: NODE_PATH=$(npm root -g) node _src/tests/question-types.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const H = 'window.__T={set:q=>{q.asked=0;q.gapOK=null;q.shown=null;q.warned=false;q.noWork=false;(q.subs||[]).forEach(s=>{s.ok=false;s.ask=0});cur=q;tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];clicked=[];choiceSel=null;test=null;renderQ()},get E(){return E}};\nfunction renderQ(){';
const scan = () => {
  let s = 7; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const E = window.Ch3, out = {}, tx = h => String(h === undefined ? '' : h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/[\u00a0\u2009\u202f]/g, ' ').replace(/−/g, '-'), fl = t => tx(t).replace(/[\s()]/g, '').replace(/\*/g, '·');
  for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) { let two = 0, n = 0;
    for (let i = 0; i < 90; i++) { let q; try { q = E.tidy(f(D === E.XG ? 2 : i % 3)); } catch (e) { continue; } const t = tx(q.html); n++; if (q.type === 'choice' && q.opts.length < 3) two++;
      const m = t.match(/[Tt]ype for example ([^.)]*)/); if (m && [q.ans, q.ansText].some(a => a !== undefined && fl(a) === fl(m[1].split(' or ')[0]))) out['the example is the answer: ' + f.name] = t.slice(0, 200) + ' [' + q.ans + ']';
      const w = t.match(/What does the number (\d+) mean/), F = w && (t.match(/[A-Z] = [^.]*/) || [''])[0]; if (w && (F.match(new RegExp('(?<!\\d)' + w[1] + '(?!\\d)', 'g')) || []).length > 1) out['the number stands there twice: ' + f.name] = t.slice(0, 200);
      const one = t.match(/(?:^|[.,;(] ?|and |only )1 (?:marbles|people|rolls|cars|students|balls)\b/); if (one) out['1 + plural: ' + f.name] = t.slice(0, 200); }
    if (D === E.XG && n && two === n) out['never comes up at Extra spicy: ' + f.name] = 'only two choices'; }
  return out;
};
const D2 = 180 / Math.PI;
const CASES = [   // page, type, level, lines for a question; the last line must be "Correct", the lines before it a good step
  ['3ht-chapter-1', 'divByTerm', 1, (q, t) => { const s = q.html.replace(/\s/g, '').match(/class="nu">(\d+)<i>(\w)<\/i><\/span><spanclass="de">(\d+)<i>(\w)<\/i>[\s\S]*?÷(\d+)/); const g = (a, b) => b ? g(b, a % b) : a, d = g(+s[1], s[3] * s[5]); return [[s[1] / d + '/(' + s[3] * s[5] / d + s[4] + ')']]; }],
  ['2ht-chapter-6', 'rectangleEq', 2, (q, t) => { const m = t.match(/is (\d+) cm more than (twice|three times|four times) the width.*perimeter is (\d+)/), k = { twice: 2, 'three times': 3, 'four times': 4 }[m[2]], d = +m[1], P = +m[3], x = (P - 2 * d) / (2 + 2 * k); return [[`2x+2(${k}x+${d})=${P}`, `${2 + 2 * k}x+${2 * d}=${P}`, `${2 + 2 * k}x=${P - 2 * d}`, `x=${x}`, k * x + d], [`${2 + 2 * k}x=${P - 2 * d}`, `${k}*${x}+${d}`, k * x + d]]; }],
  ['3ht-chapter-6', 'rhombusAngle', 1, (q, t) => { const m = t.match(/AC = (\d+) and BD = (\d+)/), r = `${m[2] / 2}/${m[1] / 2}`, a = Math.atan(m[2] / m[1]) * D2; return [[`tan(x)=${r}`, `x=${a.toFixed(2)}`, Math.round(2 * a)], [`2*tan^-1(${r})`, Math.round(2 * a)]]; }],
  ['3ht-chapter-7', 'townsMeet', 1, (q, t) => { const m = t.match(/Town A has ([\d ]+) inhabitants and grows by (\d)%.*Town B has ([\d ]+) inhabitants and (shrinks|grows) by (\d)/), A = m[1].replace(/ /g, ''), B = m[3].replace(/ /g, ''), g = (1 + m[2] / 100).toFixed(2), h = (m[4] === 'grows' ? 1 + m[5] / 100 : 1 - m[5] / 100).toFixed(2); return [[`${A}*${g}^${q.ans - 2}`, `${B}*${h}^${q.ans - 2}`, `${A}*${g}^${q.ans}`, `${B}*${h}^${q.ans}`, q.ans]]; }],
  ['3vt-chapter-2', 'ratioFromTriangle', 1, (q, t) => { const m = tx(q.steps).match(/(sin|cos|tan) ([A-Z]) = (\d+)\/(\d+)/); return [[`${m[1]} ${m[2]}=${m[3]}/${m[4]}`, q.ans]]; }],
  ['3vt-chapter-2', 'exactRatios', 1, (q, t) => { const m = t.match(/legs are (\d+) and (\d+)/); return [[`√(${m[1]}^2+${m[2]}^2)`, q.ans]]; }],
  ['2vt-chapter-2', 'coneSector', 1, (q, t) => { const m = t.match(/radius (\d+) cm and angle (\d+)/), a = m[2] / 360 * 2 * Math.PI * m[1]; return [[`${m[2]}/360*2*π*${m[1]}`, `${a.toFixed(2)}/(2*π)`, q.ans], [`2*π*${m[1]}`, `${m[2]}:360*${m[1]}`, q.ans]]; }],
  ['3vt-chapter-1', 'hcfLcmPrimes', 1, (q, t) => { const m = t.match(/of (\d+) and (\d+)/), pf = n => { const r = []; for (let d = 2; n > 1;) n % d ? d++ : (r.push(d), n /= d); return r.join('*'); }; return [[`${m[1]}=${pf(m[1])}`, `${m[2]}=${pf(m[2])}`, q.ans]].concat(/\*/.test(pf(q.ans)) ? [[pf(q.ans), q.ans]] : []); }],
  ['2ht-chapter-1', 'tenPower', 1, q => [[q.ans]]], ['2ht-chapter-4', 'convertProb', 0, (q, t) => [[/% sign/.test(t) ? q.ans + '%' : q.ans]]], ['3ht-chapter-1', 'nthRootPow', 1, q => [[q.ans]]],
  ['2ht-chapter-4', 'pinAllDifferent', 0, (q, t) => !/3 digits/.test(t) ? [] : [['10*9*8/1000', '0.72'], ['1*0.9*0.8', '72%'], ['10*9*8/1000', '18/25']]]];
(async () => {
  const b = await chromium.launch(), seen = new Set(); let bad = 0, n = 0; const say = (...a) => { bad++; console.log(...a); };
  const K = JSON.parse(fs.readFileSync(O + '/knowledge-web/skills.js', 'utf8').trim().slice('window.KWS='.length).replace(/;$/, ''));
  const jobs = fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).map(f => [f, 'file://' + O + '/' + f + '/index.html']).concat(Object.keys(K).filter(id => K[id].p.some(p => p.c === 'own')).map(id => ['web/' + id, 'file://' + O + '/knowledge-web/skill.html#' + id + '.practice.own'])).map(j => async () => {
    const p = await b.newPage(); await p.goto(j[1]); await p.waitForFunction(() => window.Ch3); const r = await p.evaluate(scan); for (const k in r) if (!seen.has(k)) { seen.add(k); say(k, '|', j[0], '|', r[k]); } await p.close(); });
  CASES.forEach(([pg, gen, l, fn]) => jobs.push(async () => { const p = await b.newPage(), f = O + '/' + pg + '/index.html'; p.on('pageerror', e => say('ERR', pg, e.message));
    await p.route('**/index.html', r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(f, 'utf8').replace('function renderQ(){', () => H) })); await p.goto('file://' + f); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(([gen, l, src]) => { const D2 = 180 / Math.PI, tx = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/[\u00a0\u2009\u202f]/g, ' ').replace(/−/g, '-'), fn = eval('(' + src + ')'), E = __T.E, out = []; let g, sec, n = 0;
      for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) if (f.name === gen) { g = f; sec = k; } if (!g) return { out: ['type not found'], n };
      for (let i = 0; i < 12; i++) { const q = E.tidy(g(l)), t = tx(q.html); Object.assign(q, { gen, sec, lvl: l }); for (const L of fn(q, t)) { __T.set(q); n++; const R = L.map((u, k) => { const e = document.querySelector('#in0'); if (!e || e.disabled) return 'closed'; e.value = String(u); document.querySelector('#chk').click(); return document.querySelector('#fb').innerText.replace(/\s+/g, ' ').slice(0, 110); });
        if (!R.every((x, k) => k === R.length - 1 ? /^Correct/.test(x) : /^✓/.test(x))) out.push(t.slice(0, 160) + ' | ' + L.map((u, k) => u + ' => ' + R[k]).join(' >> ')); } }
      return { out, n }; }, [gen, l, fn.toString()]); n += r.n; r.out.slice(0, 2).forEach(x => say(pg, gen, x)); await p.close(); }));
  ['fracadd.practice.1HVT', 'circarea.practice.1HVT', 'rootsimp.practice.2VT'].forEach(u => jobs.push(async () => { const p = await b.newPage({ viewport: { width: 1395, height: 770 } }); await p.goto('file://' + O + '/knowledge-web/skill.html#' + u); await p.waitForSelector('.fe'); await p.waitForTimeout(300);
    const y = () => p.evaluate(() => document.querySelector('#chk').getBoundingClientRect().top + scrollY), a = await y(); let d = 0; for (const c of '1/2+3^2') { await p.keyboard.type(c); d = Math.max(d, Math.abs(await y() - a)); } if (d > 3) say('Check moves ' + Math.round(d) + ' px while typing', u); await p.close(); }));
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()(); }));
  await b.close(); console.log(bad ? bad + ' problems' : 'no problems', '(' + n + ' lines of working tried)'); process.exitCode = bad ? 1 : 0;
})();
