/* Daily mix: which skills come, when they come back, and the screen from first question to result.
   Run: NODE_PATH=$(npm root -g) node _src/tests/daily-mix.js [folder for screenshots] */
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path');
const O = path.resolve(__dirname, '..', '..'), SH = process.argv[2], TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  let f = path.join(O, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); r.end(d); });
}).listen(0);
const ok = (c, t) => { console.log(c ? 'ok  ' : 'FAIL', t); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(), u = 'http://localhost:' + srv.address().port + '/daily-mix/', er = [];
  const open = async (w, h) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })).newPage(); p.on('pageerror', e => er.push(e.message)); p.on('console', m => m.type() === 'error' && er.push(m.text())); p.setDefaultTimeout(8000); return p; };
  const shot = (p, n) => SH && p.screenshot({ path: path.join(SH, n + '.png'), fullPage: true });
  const master = (p, ids, c, half) => p.evaluate(([ids, c, half]) => ids.forEach(id => localStorage.setItem('kweb-p|' + id + '|' + (c || KWS[id].p[0].c), JSON.stringify(half ? { prog: { q: 4 }, lvl: { q: 2 } } : { prog: { q: 12 }, lvl: { q: 3 }, done: { q: true } }))), [ids, c, half]);
  const state = p => p.evaluate(() => JSON.parse(localStorage['daily-mix-v1'] || '{}'));
  /* finish the current question; right = true answers it, false shows the solution */
  const answer = async (p, right) => {
    if (!right) { await p.evaluate(() => document.querySelector('#sol').click()); }
    else await p.evaluate(async () => { const s = JSON.parse(localStorage['daily-mix-v1']), i = s.day.items.findIndex(x => x.w === null); KWresult(1); return i; });
    await p.waitForTimeout(450);
  };

  // 1. nothing mastered yet
  let p = await open(390, 800); await p.goto(u); await p.waitForSelector('.few');
  ok(/You have 0 now/.test(await p.innerText('main')), 'new student: told to master skills first');
  const year1 = await p.evaluate(() => Object.keys(KWS).filter(k => KWS[k].p.some(x => x.c === '1HVT') && KWS[k].p[0].c === '1HVT' && KWS[k].n.length === 0 || ['round', 'area', 'percent', 'ratio', 'negline', 'scale', 'pctcalc'].includes(k)));
  await master(p, ['round'], '1HVT'); await p.evaluate(() => localStorage.setItem('kweb-p|time|1HVT', JSON.stringify({ prog: { q: 2 }, lvl: { q: 1 } })));
  await p.reload(); await p.waitForSelector('.few'); await shot(p, 'few'); ok(await p.isVisible('.sk a'), 'closest skill is offered');

  // 2. a full mix on a phone
  await p.evaluate(() => localStorage.clear()); await master(p, year1.slice(0, 8), '1HVT'); await p.reload(); await p.waitForSelector('#chk');
  let s = await state(p); ok(s.day.items.length === 5 && new Set(s.day.items.map(i => i.id)).size === 5, 'five different skills: ' + s.day.items.map(i => i.id));
  ok(!(await p.isVisible('.pmbar')) && !(await p.isVisible('#main .top')), 'chapter levels are hidden');
  await shot(p, 'question');
  const plan = JSON.stringify(s.day.items.map(i => i.id));
  await answer(p, false); s = await state(p); ok(s.day.items[0].w === 0, 'shown solution counts as not right');
  await p.click('#nxt'); await p.waitForTimeout(100); ok(/question 2 of 5/.test(await p.innerText('#day')), 'next question');
  await answer(p, false); await p.click('#nxt'); await p.waitForTimeout(100); await answer(p, false);
  ok(!/easier|Level up|badge/i.test(await p.innerText('#main')), 'no level messages after three wrong answers'); await shot(p, 'wrong');
  await p.reload(); await p.waitForSelector('#chk'); s = await state(p);
  ok(JSON.stringify(s.day.items.map(i => i.id)) === plan && /question 4 of 5/.test(await p.innerText('#day')), 'reload: same mix, goes on at question 4');
  await answer(p, true); await p.evaluate(() => __next()); await p.waitForTimeout(100); await answer(p, false);
  ok(await p.innerText('#nxt') === 'See my result', 'last question leads to the result'); await p.click('#nxt'); await p.waitForSelector('.end'); await shot(p, 'result');
  ok(/1 of 5 right first time/.test(await p.innerText('.end')), 'result'); ok(await p.locator('.week .d').count() === 1, 'today is ticked in the week');
  await p.reload(); await p.waitForSelector('.end'); ok(true, 'finished mix stays finished today');
  await p.click('#more'); await p.waitForSelector('#chk'); const s2 = await state(p);
  ok(s2.day.round === 2 && s2.day.items.filter(i => plan.includes('"' + i.id + '"')).length <= 2, 'five more: skills that were not in the first mix come first');

  // 3. dates: a year of daily practice in the plan itself
  const sim = await p.evaluate(ids => {
    localStorage.clear(); ids.forEach(id => localStorage.setItem('kweb-p|' + id + '|1HVT', JSON.stringify({ prog: { q: 12 }, lvl: { q: 3 }, done: { q: true } })));
    const real = Date, t0 = real.now(), S = DMP.load(), seen = {}; let gap = 0, dup = 0;
    for (let d = 0; d < 120; d++) {
      window.Date = class extends real { constructor(...a) { a.length ? super(...a) : super(t0 + d * 864e5); } };
      const day = DMP.start(S); if (new Set(day.items.map(i => i.id)).size < 5) dup++;
      day.items.forEach((it, i) => { gap = Math.max(gap, d - (seen[it.id] === undefined ? 0 : seen[it.id])); seen[it.id] = d; DMP.answer(S, i, it.id === ids[0] ? 0 : 1); });
    }
    window.Date = real; const n = id => S.sk[id].n; return { gap, dup, all: ids.every(i => seen[i] !== undefined), hard: n(ids[0]), easy: Math.max(...ids.slice(1).map(n)), pool: DMP.pool().all.length };
  }, await p.evaluate(() => Object.keys(KWS).filter(k => KWS[k].p.some(x => x.c === '1HVT') && KWL[k] && !KWL[k].some(e => e[0] === '1HVT' && e[4] === 2)).slice(0, 40)));
  ok(sim.all && !sim.dup, '120 days: every skill comes back, never the same skill twice in one mix ' + JSON.stringify(sim)); ok(sim.hard > sim.easy, 'a skill that goes wrong comes back more often');

  // 4. every question set of every skill gives questions at both levels
  const sets = await p.evaluate(async () => {
    const bad = []; let n = 0;
    for (const id in KWS) for (const x of KWS[id].p) { const e = await DMP.engineFor({ id, c: x.c }); n++; for (const l of [1, 2]) for (let k = 0; k < 6; k++) try { const q = e.make('q', l, []); if (!q.html || /NaN|undefined/.test(q.html + q.steps)) bad.push(id + x.c); } catch (err) { bad.push(id + x.c + err.message); } }
    return { n, bad: [...new Set(bad)] };
  }); ok(!sets.bad.length, sets.n + ' question sets work ' + sets.bad.slice(0, 5));

  // 5. mastery through later skills, and three skills only
  const via = await p.evaluate(() => { localStorage.clear(); const id = Object.keys(KWS).find(k => KWS[k].p.some(x => x.c === '3HT') && KWS[k].s.length > 1 && KWS[k].s.every(a => KWS[a].p.some(x => x.c !== 'own'))); localStorage.setItem('kweb-p|' + id + '|3HT', JSON.stringify({ prog: { q: 12 }, lvl: { q: 3 }, done: { q: true } })); return DMP.pool().all.map(x => x.c); });
  ok(via.length > 1 && !via.includes('own') && !via.includes('2VT') && !via.includes('3VT'), 'skills known through a 3HT skill: ' + via.length + ', classes ' + [...new Set(via)]);
  await p.evaluate(() => localStorage.clear()); await master(p, ['round', 'percent', 'time'], '1HVT', true); await p.reload(); await p.waitForSelector('#chk'); s = await state(p);
  ok(s.day.items.length === 5 && s.day.items.every((x, i) => !i || x.id !== s.day.items[i - 1].id), 'three almost mastered skills: five questions, not twice in a row');

  // 6. laptop, typed answers in the real answer box
  p = await open(1280, 800); await p.goto(u); await master(p, ['round', 'percent', 'pctcalc', 'fracof', 'decimals'], '1HVT'); await p.reload(); await p.waitForSelector('#chk'); await shot(p, 'laptop');
  let typed = 0;
  for (let i = 0; i < 5; i++) {
    const q = await p.evaluate(() => { const q = __dbg(); return { t: q.type, a: q.ans }; }), w = () => p.evaluate(() => JSON.parse(localStorage['daily-mix-v1']).day.items.filter(x => x.w === 1).length), n0 = await w();
    if (q.t === 'num') await p.fill('#in0', String(q.a)); else if (q.t === 'choice') await p.click('.choice[data-i="' + q.a + '"]');
    await p.click('#chk'); await p.waitForTimeout(50); if (await w() > n0) typed++; else if (await p.isVisible('#chk:enabled')) await p.evaluate(() => document.querySelector('#sol').click());
    if (await p.locator('.end').count() === 0) { await p.waitForTimeout(450); if (await p.isVisible('#nxt')) await p.click('#nxt'); await p.waitForTimeout(700); }
  }
  await p.waitForSelector('.end'); ok(typed > 0 && /right first time/.test(await p.innerText('.end')), typed + ' of 5 answered in the real answer box'); await shot(p, 'laptop-result');
  await p.goto(u + '../'); ok(await p.isVisible('.tools a[href="daily-mix/"]'), 'linked on the home page'); await shot(p, 'home');
  const wd = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); ok(wd <= 0, 'no sideways scrolling');
  ok(!er.length, 'no page errors ' + er.slice(0, 3)); await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
