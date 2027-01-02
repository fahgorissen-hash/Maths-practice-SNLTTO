/* Test countdown: node _src/tests/countdown.js [folder for screenshots]
   1. planning rules for every test, many start days and settings; 2. the page in the browser, with real answers on a chapter page. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), assert = require('assert');
const ROOT = path.join(__dirname, '..', '..'), OUT = process.argv[2];
global.window = {}; require(ROOT + '/test-countdown/data.js'); const D = window.TCD; delete global.window;
const { TCP: T } = require(ROOT + '/test-countdown/plan.js');
const sl = (t, n) => t.cls.toLowerCase() + '-chapter-' + n;

/* ---- 1. rules ---- */
let plans = 0; const all = [1, 1, 1, 1, 1, 1, 1].map(Boolean), week = [1, 1, 1, 1, 1, 0, 0].map(Boolean), two = [0, 1, 0, 0, 1, 0, 0].map(Boolean);
for (const t of D.tests) {
  const scope = {}; t.ch.forEach(n => { scope[sl(t, n)] = T.defaultSecs(D.ch[sl(t, n)], t); assert(scope[sl(t, n)].length, t.id); });
  for (let back = 1; back <= 90; back++) for (const slots of [1, 2, 3]) for (const days of [all, week, two]) for (const hol of [false, true]) for (const mood of [0, 1, 2]) {
    const from = T.add(t.date, -back), S = {};
    if (mood) t.ch.forEach(n => { const c = D.ch[sl(t, n)]; S[c.key] = { res: Object.fromEntries(c.goals.map((g, i) => [g.id, mood === 1 ? [1, 1, 1, 1] : i % 2 ? [0, 0, 1, 0] : [1, 1, 1, 0]])) }; });
    const P = { date: t.date, start: from, slots, days, hol, scope, hist: [] }, r = T.make(D, P, S, from, []), id = [t.id, from, slots, hol, mood].join(' '); plans++;
    const seen = {};
    r.days.forEach((x, i) => {
      assert(x.d >= from && x.d < t.date && days[T.dow(x.d)], id); assert(hol || !T.holiday(D, x.d), id + ' holiday');
      assert(x.tasks.reduce((a, y) => a + (y.k === 'mock' ? Math.min(2, slots) : 1), 0) <= slots, id + ' too much on ' + x.d);
      const secs = x.tasks.filter(y => y.sec).map(y => y.slug + y.sec); assert(new Set(secs).size === secs.length, id + ' same paragraph twice');
      x.tasks.forEach(y => { assert(y.title && y.why && !/undefined|NaN/.test(y.title + y.why), id); if (y.sec) { const f = T.firstLesson(D.ch[y.slug], y.sec); assert(!f || f <= x.d, id + ' before the lesson ' + y.sec); seen[y.slug + y.sec] = 1; } });
    });
    if (r.n >= 2) assert(r.days.some(x => x.tasks.some(y => y.k === 'mock')), id + ' no practice test');
    t.ch.forEach(n => scope[sl(t, n)].forEach(s => assert(seen[sl(t, n) + s] || r.left.some(y => y.sec === s && y.r === 0) || !r.n || (T.firstLesson(D.ch[sl(t, n)], s) || '') > r.days[r.n - 1].d || r.left.some(y => y.sec === s), id + ' forgotten ' + s)));
  }
}
assert.equal(T.newAnswers([1, 0], [1, 0, 1, 1]), 2); const o = Array.from({ length: 30 }, (_, i) => i % 3 ? 1 : 0); assert.equal(T.newAnswers(o, o.slice(4).concat([1, 1, 1, 1])), 4); assert.equal(T.newAnswers(o, o), 0); assert.equal(T.newAnswers(o.slice(0, 28), o.slice(0, 28).concat([1, 1, 1, 1]).slice(-30)), 4);
console.log(plans, 'plans follow the rules');

/* ---- 2. the page ---- */
const TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', png: 'image/png' };
const srv = http.createServer((q, r) => { let f = path.join(ROOT, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[f.split('.').pop()] || 'text/plain' }); r.end(b); }); });
srv.listen(0, async () => {
  const U = 'http://localhost:' + srv.address().port + '/', b = await chromium.launch(), errs = [];
  const open = async (o, day) => { const c = await b.newContext(o); await c.clock.install({ time: new Date(day + 'T10:00:00') }); const p = await c.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/favicon/.test(m.text()) && errs.push(m.text())); return p; };
  const shot = (p, n) => OUT && p.screenshot({ path: OUT + '/' + n + '.png', fullPage: true });
  const wide = async (p, n) => assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'sideways scrolling: ' + n);
  const p = await open({ viewport: { width: 1100, height: 850 } }, '2027-01-20');
  await p.goto(U); await p.click('a[href="test-countdown/"]'); await p.waitForSelector('input[name=cls]', { state: 'attached' });
  await p.click('label.pick:has(input[value="2HT"])'); await shot(p, '1-class');
  await p.click('label.pick:has(input[value="2ht-ch4"])'); assert.equal(await p.inputValue('#date'), '2027-01-29');
  await p.fill('#date', '2027-01-20'); await p.click('#go'); assert.match(await p.textContent('#err'), /after today/); await p.fill('#date', '2027-01-29');
  await p.click('label.pick:has(input[name=slots][value="2"])'); await shot(p, '2-form'); await p.click('#go');
  assert.match(await p.textContent('.big'), /^9days/); assert.equal(await p.locator('.task').count(), 2); await shot(p, '3-plan');
  // theory of a skill opens in the page
  await p.locator('.th button').first().click(); const fr = p.frameLocator('#df iframe'); await fr.locator('.th h2, .th p').first().waitFor(); if (OUT) await p.screenshot({ path: OUT + '/4-theory.png' }); await p.click('#skx');
  // start: the paragraph opens; eight finished questions tick the task
  await p.locator('.task a.btn').first().click(); await p.waitForSelector('#chk'); assert.equal(await p.getAttribute('#nav .sec[aria-current=true]', 'class'), 'sec'); assert.match(await p.textContent('#nav .sec[aria-current=true] .t'), /^4\.1/);
  await p.evaluate(() => { const k = window.Ch3.KEY, st = { prog: {}, res: {} }; st.res = { g0: [0, 1, 0, 0, 0, 1, 0, 0] }; localStorage.setItem(k, JSON.stringify(st)); });
  await p.click('text=← My plan'); await p.waitForSelector('.task.done'); assert.equal(await p.locator('.task.done').count(), 1); assert.match(await p.textContent('.weak'), /17% right/); await shot(p, '5-done');
  // tick by hand, then an extra task
  await p.click('.task:not(.done) [data-done]'); assert.equal(await p.locator('.task.done').count(), 2); await p.click('#more'); assert.equal(await p.locator('.task').count(), 3);
  await p.reload(); assert.equal(await p.locator('.task').count(), 3); assert.equal(await p.locator('.task.done').count(), 2);
  // next days: the weak paragraph comes back as a repair with its own questions
  await p.clock.setFixedTime(new Date('2027-01-24T10:00:00')); await p.reload(); assert.match(await p.textContent('.big'), /^5days/); assert.match(await p.textContent('main'), /Repair 4\.1/); await shot(p, '6-later');
  assert.match(await p.textContent('main'), /did not finish 1 task/);
  const href = await p.locator('.task a[href*="goals="]').first().getAttribute('href'); await p.goto(U + href.slice(3)); await p.waitForSelector('.pmnote'); assert.match(await p.textContent('.pmnote'), /Focused practice/);
  // a real answer is counted
  const before = await p.evaluate(() => (JSON.parse(localStorage.getItem(Ch3.KEY)).res.g0 || []).length);
  await p.evaluate(() => { document.querySelector('#sol').style.display = ''; document.querySelector('#sol').click(); }); assert.equal(await p.evaluate(() => (JSON.parse(localStorage.getItem(Ch3.KEY)).res.g0 || []).length), before + 1);
  // practice test: opens straight away and ticks when it is finished
  await p.clock.setFixedTime(new Date('2027-01-27T10:00:00')); await p.goto(U + 'test-countdown/'); const mk = p.locator('.task a[href$="#plan:test"]'); assert.equal(await mk.count(), 1); await mk.click(); await p.waitForSelector('text=Question 1 of 24');
  for (let i = 0; i < 24; i++) { await p.evaluate(() => { document.querySelectorAll('#ans input').forEach(x => { x.value = '1'; x.dispatchEvent(new Event('input')); }); const c = document.querySelector('.choice'); if (c) c.click(); document.querySelector('#chk').click(); });
    if (!await p.locator('#nxt').isVisible()) { await p.evaluate(() => { const x = document.querySelector('#nxt'); x.style.display = ''; }); } await p.click('#nxt'); }
  await p.waitForSelector('.res'); await p.goto(U + 'test-countdown/'); await p.waitForSelector('.task.done'); assert.match(await p.textContent('.task.done h3'), /Practice test/);
  await p.clock.setFixedTime(new Date('2027-01-29T08:00:00')); await p.reload(); assert.match(await p.textContent('main'), /Good luck/); await shot(p, '7-testday');
  // phone, in the holidays, a test week, two chapters
  const m = await open({ viewport: { width: 375, height: 740 }, hasTouch: true, isMobile: true }, '2026-12-23');
  await m.goto(U + 'test-countdown/'); await m.click('label.pick:has(input[value="3VT"])'); await m.click('label.pick:has(input[value="3vt-ch3b"])'); await wide(m, 'form'); await shot(m, '8-phone-form'); await m.click('#go'); assert.match(await m.textContent('main'), /school holiday/); await wide(m, 'plan'); await shot(m, '9-phone-plan');
  await m.click('#more'); assert.equal(await m.locator('.task').count(), 1); await m.click('.task [data-done]');
  await m.click('#new'); await m.click('label.pick:has(input[value="3vt-tw2"])'); assert.match(await m.textContent('main'), /Test week 2 starts/); await m.fill('#date', '2027-03-22'); await m.click('#go'); assert.equal(await m.locator('[data-plan]').count(), 2); assert.equal(await m.locator('#more').count(), 0, 'nothing of this test has been taught yet'); await m.click('#all'); await wide(m, 'two'); await shot(m, '10-phone-two');
  // own test, change, delete
  await m.click('#new'); await m.click('label.pick:has(input[value="own"])'); await m.fill('#date', '2027-01-15'); await m.click('label.pick:has(input[name=ch][value="1"])'); await m.uncheck('input[value="3vt-chapter-1#1.0"]'); await m.click('#go'); assert.match(await m.textContent('.hero'), /Chapter 1/);
  await m.click('#edit'); assert.equal(await m.isChecked('input[value="3vt-chapter-1#1.0"]'), false); m.on('dialog', d => d.accept()); await m.click('#del'); assert.equal(await m.locator('[data-plan]').count(), 2);
  // a plan for a test that is no longer in the study guide gets a warning
  await m.evaluate(() => { const A = JSON.parse(localStorage.getItem('mp-countdown')); A.plans['3vt-ch5'] = Object.assign({}, A.plans['3vt-tw2'], { id: '3vt-ch5', name: 'Chapter 5', date: '2027-02-12', scope: { '3vt-chapter-5': ['5.1'] }, now: null, hist: [] }); A.cur = '3vt-ch5'; localStorage.setItem('mp-countdown', JSON.stringify(A)); });
  await m.reload(); assert.match(await m.textContent('main'), /study guide has changed/); await m.click('#del'); assert.equal(await m.locator('[data-plan]').count(), 2); assert.doesNotMatch(await m.textContent('main'), /study guide has changed/);
  await m.click('#new'); await m.click('label.pick:has(input[value="3VT"])'); assert.equal(await m.locator('input[value="3vt-ch5"]').count(), 0); await m.click('label.pick:has(input[value="3vt-ch7"])'); assert.match(await m.textContent('main'), /in week 20, from Tue 18 May/); await wide(m, 'week 20'); await m.click('#back');
  // the entry check, when there is one
  const c = await open({ viewport: { width: 1000, height: 800 } }, '2027-02-04'); await c.goto(U); await c.evaluate(() => localStorage.setItem('entry-check|2ht-chapter-6', JSON.stringify({ v: 1, date: '2027-02-03', done: true, res: { eqboth: 'ok', order: 'gap' } })));
  await c.goto(U + 'test-countdown/'); await c.click('label.pick:has(input[value="2HT"])'); await c.click('label.pick:has(input[value="2ht-ch6a"])'); await c.click('#go'); assert.match(await c.textContent('main'), /First repair: /); await c.click('.task [data-v=practice]'); await c.frameLocator('#df iframe').locator('#chk').waitFor(); if (OUT) await c.screenshot({ path: OUT + '/11-entry.png' });
  assert.deepEqual(errs, []); console.log('page works'); await b.close(); srv.close();
});
