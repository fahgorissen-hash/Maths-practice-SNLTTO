// node _src/entry-check/tests/checks.js [folder for screenshots]     runs all entry checks in a browser
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path');
const O = path.resolve(__dirname, '../../..'), SH = process.argv[2], TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  let f = path.join(O, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); r.end(d); });
}).listen(0);
const ok = (c, t) => { console.log(c ? 'ok  ' : 'FAIL', t); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(), U = 'http://localhost:' + srv.address().port + '/', W = U + 'entry-check/';
  const cx = await b.newContext({ viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 }), p = await cx.newPage(), er = []; p.setDefaultTimeout(8000);
  p.on('pageerror', e => { er.push(e.message); console.log('  page error', e.message); }); p.on('console', m => m.type() === 'error' && console.log('  console', m.text())); p.on('response', r => r.status() >= 400 && er.push(r.status() + ' ' + r.url()));
  const shot = (n, full) => SH && p.screenshot({ path: path.join(SH, n + '.png'), fullPage: !!full });
  const open = async s => { await p.goto('about:blank'); await p.goto(W + '#' + s); }, store = s => p.evaluate(k => JSON.parse(localStorage['entry-check|' + k] || 'null'), s);
  // give the right answer in the way a student does; questions that need a click on a picture are marked right directly
  const answer = async (right, w = p) => {
    const p = w;
    if (!right) { await p.click('#dk'); return 'dk'; }
    const t = await p.evaluate(() => { const q = __dbg(); return { type: q.type, ans: q.ans, pct: q.pct, own: !!q.grade, html: q.html.replace(/<svg[\s\S]*?<\/svg>/g, '').slice(0, 200), gen: q.gen }; });
    if (t.type === 'choice') { await p.click('.choice[data-i="' + t.ans + '"]'); await p.click('#chk'); }
    else if (t.type === 'num' && !t.own) { await p.fill('#in0', String(+(+t.ans).toFixed(10)) + (t.pct ? '%' : '')); await p.click('#chk'); }
    else if (t.type === 'expr' && !t.own) { await p.fill('#in0', String(t.ans)); await p.click('#chk'); }
    else if (t.type === 'point') { await p.fill('#in0', '(' + t.ans.join(', ') + ')'); await p.click('#chk'); }
    else if (t.type === 'multi' && !await p.$('#in1')) { await p.fill('#in0', t.ans.map(a => 'x = ' + a).join(' or ')); await p.click('#chk'); }
    else if (t.type === 'multi') { for (let i = 0; i < t.ans.length; i++) await p.fill('#in' + i, String(t.ans[i])); await p.click('#chk'); }
    else { await p.evaluate(() => { const g = Ch3.grade; Ch3.grade = () => true; EC.unknown(); Ch3.grade = g; }); return 'direct ' + t.type; }
    if (await p.isVisible('#dk')) { await p.evaluate(() => { const g = Ch3.grade; Ch3.grade = () => true; EC.unknown(); Ch3.grade = g; }); return 'other form ' + t.gen; }   // right value, but the page asks for a certain way of writing
    const cls = await p.getAttribute('#fb', 'class'); if (!/ ok/.test(cls)) { console.log('  not accepted:', JSON.stringify(t), await p.innerText('#fb')); return 'bad'; }
    return t.type;
  };
  await p.goto(W); const slugs = await p.evaluate(() => Object.keys(ECD)), kinds = {}; let bad = 0; await shot('1-choose');
  const todo = slugs.slice(), part = async () => {   // everything right: ten questions, ready; four windows side by side
    const cx = await b.newContext({ viewport: { width: 390, height: 800 } }), p = await cx.newPage(), er = []; p.setDefaultTimeout(8000); p.on('pageerror', e => er.push(e.message));
    for (let s; s = todo.shift();) {
      er.length = 0; await p.goto('about:blank'); await p.goto(W + '#' + s); await p.click('#go'); let n = 0;
      while (await p.waitForSelector('#dk, #new').then(e => e.getAttribute('id')) === 'dk') { const k = await answer(true, p); kinds[k] = (kinds[k] || 0) + 1; n++; await p.click('#nxt'); if (n > 30) break; }
      const o = await p.evaluate(k => JSON.parse(localStorage['entry-check|' + k] || 'null'), s), h = await p.innerText('#main h2'), want = await p.evaluate(s => ECD[s].q.reduce((a, x) => a + x.n, 0), s);
      if (n !== want || !o.done || o.run || Object.values(o.res).some(v => v !== 'ok') || !/You are ready/.test(h) || er.length) { bad++; console.log(s, n, want, JSON.stringify(o), h, er); }
    }
    await cx.close();
  };
  await Promise.all([part(), part(), part(), part()]);
  ok(slugs.length === 40 && !bad, slugs.length + ' checks, all answers right: ready. Bad: ' + bad); console.log('     answered as', JSON.stringify(kinds)); ok(!kinds.bad, 'every right answer is accepted');

  // one chapter with mistakes, closed half way
  const s = '2ht-chapter-6'; await p.evaluate(() => localStorage.clear()); await open(s); await shot('2-start'); await p.click('#go');
  const wrong = async () => { await p.evaluate(() => { const g = Ch3.grade; Ch3.grade = () => false; const c = document.querySelector('#chk'); document.querySelectorAll('#ans input').forEach(i => { i.value = '987654'; }); const b = document.querySelector('.choice'); if (b) b.click(); c.click(); Ch3.grade = g; }); if (!/ no/.test(await p.getAttribute('#fb', 'class'))) await p.click('#dk'); };
  await p.waitForSelector('#dk'); await shot('3-question'); const ids = []; const cur = () => p.evaluate(() => __dbg().skill);
  ids.push(await cur()); await p.click('#dk'); await shot('4-dont-know', true); await p.click('#nxt');                      // 1: I don't know
  ids.push(await cur()); await wrong(); await p.click('#nxt'); ids.push(await cur()); await wrong(); await p.click('#nxt');   // 2 and 3: wrong
  await open(s); ok(/Go on/.test(await p.innerText('#go')), 'a closed check can go on'); await p.click('#go'); await p.waitForSelector('#dk'); ok(/Question 4 of/.test(await p.innerText('.streak')), 'it goes on at question 4: ' + await p.innerText('.streak'));
  let n = 3; const extra = [];
  while (await p.waitForSelector('#dk, #new').then(e => e.getAttribute('id')) === 'dk') { n++; if (n > 10) extra.push(await cur()); if (n === 11) await wrong(); else await answer(true); await p.click('#nxt'); }
  const o = await store(s); ok(n === 12 && extra.join() === ids.slice(1).join(), 'only the two mistakes come back: ' + extra);
  ok(o.res[ids[0]] === 'gap' && o.res[ids[1]] === 'gap' && o.res[ids[2]] === 'check' && Object.values(o.res).filter(v => v === 'ok').length === 7, 'result ' + JSON.stringify(o));
  await shot('5-result', true); ok(await p.locator('.fix li').count() === 3, 'list: ' + (await p.locator('.fix li>b').allInnerTexts()).join(' / '));
  ok(await p.evaluate(() => EntryCheck.weak('2HT').length === 3 && !EntryCheck.weak('3HT').length), 'EntryCheck.weak');
  ok(await p.evaluate(() => Object.keys(localStorage).every(k => /^(entry-check\||mp-home)/.test(k))), 'a check does not count as practice');
  // theory and practice of a skill
  await p.click('.fix li >> nth=0 >> text=Theory'); const f = () => p.frames().find(x => /skill\.html/.test(x.url())); await p.waitForTimeout(500); ok((await f().innerText('#main')).includes('Worked examples'), 'theory opens'); await shot('6-theory');
  await p.click('#tab-practice'); await p.waitForTimeout(900); ok(await f().locator('#chk').count() === 1, 'practice opens'); await shot('7-practice');
  for (let i = 0; i < 2; i++) { await f().evaluate(() => { document.querySelector('#sol').click(); }); await p.waitForTimeout(450); if (!i) await f().click('#nxt'); await p.waitForTimeout(100); }
  await f().click('.stuck .btn'); await p.waitForTimeout(400); ok(await p.isVisible('#skb'), 'stuck: ' + await p.innerText('#skt') + ', ' + await p.innerText('#skb')); await p.click('#skb'); await p.evaluate(() => { const k = 'kweb-p|factors|2HT', o = JSON.parse(localStorage[k] || '{}'); o.prog = { q: 4 }; o.lvl = { q: 1 }; localStorage[k] = JSON.stringify(o); }); await p.click('#skx'); await p.waitForTimeout(200);
  ok(/practice so far/.test(await p.innerText('.fix')), 'practice shows in the list');
  // second round
  await p.click('#again'); n = 0; while (await p.waitForSelector('#dk, #new').then(e => e.getAttribute('id')) === 'dk') { await answer(true); n++; await p.click('#nxt'); }
  ok(n === 6 && /You are ready/.test(await p.innerText('#main h2')), 'second round: ' + n + ' questions, ready'); await shot('8-ready', true);
  await p.goto(W); await p.click('.tab[data-c="2HT"]'); ok(/Ready/.test(await p.innerText('.chs a:nth-child(6)')), 'overview shows it');
  for (const w of [390, 1100]) { await p.setViewportSize({ width: w, height: 800 }); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scrolling at ' + w); }
  ok(!er.length, 'no errors ' + er.slice(0, 3));
  await b.close(); srv.close();
})();
