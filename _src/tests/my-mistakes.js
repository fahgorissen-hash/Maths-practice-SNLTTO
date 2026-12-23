/* My mistakes: wrong questions are saved, come back with new numbers, and go off the list after two right days.
   Run: NODE_PATH=$(npm root -g) node _src/tests/my-mistakes.js [folder for screenshots] */
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path');
const O = path.resolve(__dirname, '..', '..'), SH = process.argv[2], TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  let f = path.join(O, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); r.end(d); });
}).listen(0);
const ok = (c, t) => { console.log(c ? 'ok  ' : 'FAIL', t); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(), u = 'http://localhost:' + srv.address().port, cx = await b.newContext({ viewport: { width: 1100, height: 800 }, deviceScaleFactor: SH ? 2 : 1 }), p = await cx.newPage(), er = [];
  p.on('pageerror', e => er.push(p.url().slice(-40) + ' ' + e.message)); p.setDefaultTimeout(8000);
  const shot = n => SH && p.screenshot({ path: path.join(SH, n + '.png') });
  let now = 0; const day = d => p.clock.setFixedTime(now = +new Date(2027, 0, d, 12)), tick = () => p.clock.setFixedTime(now += 1000);   // Next ignores clicks in the first 0.4 s
  const next = async () => { await tick(); await p.evaluate(() => document.querySelector('#nxt').click()); };
  const miss = k => p.evaluate(k => JSON.parse(localStorage[k]).miss, k);
  const nav = () => p.evaluate(() => { const m = document.querySelector('#msb .s'); return m && m.textContent; });

  // 1. every page: every question type can be made again at every level, and a shown solution comes back with new numbers
  let made = 0, bad = 0;
  const dirs = fs.readdirSync(O).filter(d => /-chapter-\d$/.test(d));
  const sweep = Promise.all([0, 1, 2, 3].map(async w => { const c = await b.newContext(), p = await c.newPage(); p.on('pageerror', e => er.push(p.url().slice(-40) + ' ' + e.message)); for (const d of dirs.filter((_, i) => i % 4 === w)) {
    await p.goto(u + '/' + d + '/');
    const r = await p.evaluate(() => {
      const E = window.Ch3, e = []; let n = 0;
      for (const T of [E.G, E.XG || {}]) for (const s in T) for (const f of T[s]) for (const l of [0, 1, 2, 3]) for (let i = 0; i < 3; i++) {
        try { const q = E.makeGen(f.name, l); n++; if (!q || !q.html || q.gen !== f.name || q.lvl !== l || /NaN|undefined/.test(q.html + q.steps)) e.push(f.name); } catch (x) { e.push(f.name + ' ' + x.message); }
      }
      const a = window.__dbg(), g = q => q.gen; document.querySelector('#sol').click(); const btn = document.querySelector('#msb'); if (!btn) return { n, e: ['no button'] };
      btn.click(); const c = window.__dbg(); if (g(c) !== g(a) || c.fp === a.fp) e.push('not the same type with new numbers: ' + g(a));
      const I = Object.values(JSON.parse(localStorage['mp-mistakes'])); if (I.length !== 1) e.push('index ' + I.length);
      const u = I[0].u + I[0].t; localStorage.clear(); return { n, e: [...new Set(e)], u };
    });
    made += r.n; if (r.e.length || r.u.indexOf(d + '/#mistakes') !== 0) { bad++; console.log(d, JSON.stringify(r)); }
  } await c.close(); }));

  // 2. the whole way on one page
  const K = 'nx-2ht-ch2-v1', P = u + '/2ht-chapter-2/';
  const answer = async good => {   // choice questions only; returns the feedback
    await p.evaluate(g => { const q = window.__dbg(), i = g ? q.ans : (q.ans + 1) % q.opts.length; document.querySelectorAll('.choice')[i].click(); document.querySelector('#chk').click(); }, good); return p.innerText('#fb');
  };
  await day(11); await p.goto(P);
  const C = await p.evaluate(() => { const E = Ch3, o = []; for (const s in E.G) for (const f of E.G[s]) { const q = E.makeGen(f.name, 0); if (q.type === 'choice' && q.opts.length > 2 && !E.G[s].some(h => h.name === f.name && h !== f)) o.push(f.name); } return o; });
  const force = async n => { await p.addInitScript(n => { window.__force = n; }, n); await p.goto(P); await p.evaluate(() => { localStorage.clear(); }); await p.reload(); };
  await force(C[0]); await p.click('.sec >> nth=0');
  // the forced type may belong to another paragraph: go there
  for (let i = 0; i < 9 && (await p.evaluate(() => window.__dbg().gen)) !== C[0]; i++) await p.evaluate(i => { const b = document.querySelectorAll('#nav .sec')[i]; if (b) b.click(); }, i);
  ok((await p.evaluate(() => window.__dbg().gen)) === C[0], 'practising ' + C[0]);
  await answer(false); ok(await nav() === null, 'wrong once: not saved yet');
  let f = await answer(false); ok(/Saved in My mistakes/.test(f), 'wrong twice: saved'); ok(await nav() === '1 question to try again', 'menu: ' + await nav()); await shot('1-saved');
  const doneBefore = await p.evaluate(k => JSON.stringify([JSON.parse(localStorage[k]).prog, JSON.parse(localStorage[k]).stat]), K);
  await p.goto(u + '/'); ok(/My mistakes: 1 question to try again/.test(await p.innerText('#miss')), 'home page: ' + (await p.innerText('#miss')).replace(/\n/g, ' | ')); await shot('2-home');
  await p.click('#miss a'); await p.waitForSelector('#msb'); ok(/My mistakes · /.test(await p.innerText('.top')), 'home link opens My mistakes'); await shot('3-mistake');
  await p.click('#hnt').catch(() => {}); f = await answer(true); let m = await miss(K); ok(/Correct/.test(f) && m.length === 1 && m[0].n === 0, 'right with a hint: stays on the list');
  await p.reload(); await p.click('#msb'); f = await answer(true); m = await miss(K);
  ok(/comes back once more/.test(f) && m[0].n === 1 && m[0].d === '2027-01-12', 'right on the first try: back on ' + m[0].d); await shot('4-right');
  await p.waitForTimeout(1300); ok(/Nothing to try again right now/.test(await p.innerText('#main')) && /back tomorrow/.test(await nav()), 'list empty for today: ' + await nav()); await shot('5-empty');
  await p.click('#back'); ok(!!(await p.$('#chk')), 'back to practice works');
  await p.goto(u + '/'); ok(await p.isHidden('#miss'), 'home page shows nothing today');
  await day(12); await p.goto(u + '/'); ok(await p.isVisible('#miss'), 'home page shows it the next day');
  await p.click('#miss a'); await p.waitForSelector('#msb'); f = await answer(false); f = await answer(false); m = await miss(K); ok(m[0].n === 0 && m[0].d === '2027-01-12', 'wrong again: starts over');
  await next();
  await answer(true); await day(14); await p.goto(P + '#mistakes'); await p.reload(); await p.click('#msb'); f = await answer(true); m = await miss(K);
  ok(/Mistake repaired/.test(f) && m.length === 0, 'right on two days: off the list'); ok(await nav() === null && !(await p.evaluate(() => JSON.parse(localStorage['mp-mistakes'])['nx-2ht-ch2-v1'])), 'button and home page entry gone');
  ok(await p.evaluate(k => JSON.stringify([JSON.parse(localStorage[k]).prog, JSON.parse(localStorage[k]).stat]), K) === doneBefore, 'My mistakes does not change Done or the levels');

  // 3. test preparation, and leaving it halfway; old saved progress without the list; types that no longer exist
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.click('#nav .sec:has-text("Test preparation")');
  for (let i = 0; i < 24; i++) { await p.evaluate(() => { const t = document.querySelectorAll('.choice')[0]; const q = window.__dbg(); if (t) document.querySelectorAll('.choice')[(q.ans + 1) % q.opts.length].click(); document.querySelectorAll('#ans input').forEach(i => i.value = q.type === 'point' ? '(91, 97)' : '98765'); const g = document.querySelector('svg.grid[data-click]'); if (g) { const r = g.getBoundingClientRect(); g.dispatchEvent(new MouseEvent('click', { clientX: r.left + 30, clientY: r.top + 30, bubbles: true })); } document.querySelector('#chk').click(); }); if (i === 2) ok((await miss(K)).length > 0, 'saved during the test: ' + (await miss(K)).length); await p.evaluate(() => document.querySelector('#nxt').click()); }
  ok(await p.isVisible('#tomiss'), 'result page offers My mistakes'); const nT = (await miss(K)).length; await p.click('#tomiss');
  const seen = []; for (let i = 0; i < nT; i++) { seen.push(await p.evaluate(() => window.__dbg().gen)); await p.evaluate(() => document.querySelector('#sol').click()); await next(); }
  ok(new Set(seen).size === nT, 'takes turns: ' + nT + ' types, each once before any comes back'); await p.click('#pbtn'); ok(await p.isVisible('#pmiss'), 'button on My progress'); await shot('6-progress');
  await p.evaluate(k => { localStorage[k] = JSON.stringify({ prog: { '2.1': 4 }, sec: '2.1', mode: 'para', modeSet: 1 }); }, K); await p.reload(); ok(/Done: 4\/10/.test(await p.innerText('.top')), 'old progress still works');
  await p.evaluate(k => { localStorage[k] = JSON.stringify({ prog: {}, miss: [{ g: 'gone', l: 1, n: 0, d: '2027-01-01', w: '2027-01-01' }] }); }, K); await p.reload(); ok((await miss(K)).length === 0, 'question types that are gone leave the list');

  // 4. knowledge web: same list per skill, and the home page link opens it
  await p.evaluate(() => localStorage.clear()); await p.goto(u + '/knowledge-web/?student');
  const sk = await p.evaluate(() => { const i = Object.keys(KWS).find(k => KWS[k].p.length > 1); return [i, KWS[i].p[1].c, KWS[i].t]; });
  await p.goto(u + '/knowledge-web/?student#mistakes=' + sk[0] + '.' + sk[1]); await p.reload(); let fr = await (await p.waitForSelector('#skf iframe')).contentFrame(); await fr.waitForSelector('#main .pg'); ok(/No mistakes on your list/.test(await fr.innerText('#main')), 'web: empty list');
  await fr.click('#back'); await fr.waitForSelector('#chk'); await fr.evaluate(() => document.querySelector('#sol').click()); ok(/1 question to try again/.test(await fr.innerText('#msb')), 'web: saved'); await shot('7-web');
  await p.goto(u + '/'); const li = await p.innerText('#miss a'); await p.click('#miss a'); fr = await (await p.waitForSelector('#skf iframe')).contentFrame(); await fr.waitForSelector('#chk');
  ok(li.includes(sk[2]) && /My mistakes · /.test(await fr.innerText('.top')) && (await fr.evaluate(() => name.split('|')[2])) === sk[1], 'web: home link "' + li + '" opens the right skill and class'); await shot('8-web-link');
  // 5. daily mix: a wrong question goes on the list of its skill, not on a list of the daily mix itself
  await p.goto(u + '/daily-mix/'); await p.evaluate(() => { localStorage.clear(); Object.keys(KWS).filter(k => KWS[k].p.some(x => x.c === '1HVT')).slice(0, 9).forEach(k => localStorage.setItem('kweb-p|' + k + '|1HVT', JSON.stringify({ prog: { q: 12 }, lvl: { q: 3 }, done: { q: true } }))); });
  await p.reload(); await p.waitForSelector('#chk'); const g5 = await p.evaluate(() => { const g = window.__dbg().gen; document.querySelector('#sol').click(); return g; }); await p.waitForTimeout(100);
  const I5 = await p.evaluate(() => JSON.parse(localStorage['mp-mistakes'])), k5 = Object.keys(I5); ok(k5.length === 1 && /^kweb-p/.test(k5[0]) && (await miss(k5[0]))[0].g === g5 && await nav() === null, 'daily mix: saved for ' + k5);
  await p.goto(u + '/'); await p.click('#miss a'); fr = await (await p.waitForSelector('#skf iframe')).contentFrame(); await fr.waitForSelector('#chk'); ok((await fr.evaluate(() => window.__dbg().gen)) === g5, 'daily mix: comes back in the web'); 
  await sweep; ok(!bad, made + ' questions made again on 40 pages, pages with a problem: ' + bad);
  ok(!er.length, 'page errors: ' + er.join(' ; ')); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
