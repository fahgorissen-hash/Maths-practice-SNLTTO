// node _src/tests/class-overview.js [folder for screenshots]
// The result code and both ends of it: the student's button (switched on for the test only) and the teacher's page.
const { chromium } = require('playwright'), fs = require('fs'), http = require('http'), path = require('path');
const O = path.resolve(__dirname, '../..'), SH = process.argv[2], TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  let f = path.join(O, decodeURIComponent(q.url.split(/[?#]/)[0])); if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'text/plain' }); r.end(d); });
}).listen(0);
const ok = (c, t) => { console.log(c ? 'ok  ' : 'FAIL', t); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(), u = 'http://localhost:' + srv.address().port, er = [];
  const page = async (w, h) => { const p = await (await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 })).newPage(); p.on('pageerror', e => er.push(e.message)); p.setDefaultTimeout(8000); return p; };
  const shot = (p, n) => SH && p.screenshot({ path: path.join(SH, n + '.png') });

  // the live site as it is in the repo
  const src = fs.readFileSync(path.join(O, 'class-overview/send.js'), 'utf8'), on = /ON: true/.test(src);
  const s = await page(390, 800); await s.goto(u + '/');
  ok(!!(await s.$('.sendb')) === on, 'student button is ' + (on ? 'on' : 'off'));
  ok(!on || !/example\.org/.test(src), 'no placeholder address while the button is on');

  // student: practise on the practice site for real, solutions shown only; other results are put in storage
  await s.route('**/class-overview/send.js', r => r.fulfill({ contentType: 'text/javascript', body: src.replace('ON: false', 'ON: true').replace(/TO: '[^']*'/, "TO: 'teacher@example.org'") }));
  await s.goto(u + '/?on#2ht'); await s.click('.sendb'); await s.fill('#sendn', 'Zoë V'); await s.click('#send .main');
  ok(/no practice/.test(await s.textContent('#send .err')), 'no practice yet: nothing to send');
  await s.goto(u + '/2ht-chapter-1/');
  for (let i = 0; i < 6; i++) { await s.evaluate(() => document.querySelector('#sol').click()); await s.waitForTimeout(410); await s.evaluate(() => document.querySelector('#nxt').click()); }
  await s.goto(u + '/knowledge-web/'); const want = await s.evaluate(() => {
    localStorage['kweb-p|percent|1HVT'] = JSON.stringify({ prog: { q: 9 }, lvl: { q: 3 }, done: { q: 1 }, res: {} });
    localStorage['kweb-p|ratio|1HVT'] = JSON.stringify({ prog: { q: 2 }, lvl: { q: 1 }, done: {}, res: { g0: [1, 0, 1, 0, 1] } });
    localStorage['kweb-p|scale|1HVT'] = JSON.stringify({ prog: { q: 2 }, lvl: { q: 2 }, done: {}, res: { g0: [0, 0, 1, 1, 1, 1, 1] } });
    return Object.keys(KWS);
  });
  await s.goto(u + '/#2ht'); await s.click('.sendb'); await s.fill('#sendn', 'Zoë V'); await shot(s, 'student-popup');
  const st = await s.evaluate(() => CODE.states()), ids = await s.evaluate(() => CODE.IDS);
  ok(want.every(k => ids.includes(k)) && new Set(ids).size === ids.length, 'every skill of the web has its own place in the code');
  ok(st.percent === 5 && st.ratio === 6 && st.scale === 3, 'mastered, stuck, and no longer stuck: ' + [st.percent, st.ratio, st.scale]);
  const first = await s.evaluate(() => Object.keys(KWS).filter(k => CODE.states()[k] === 6 && k !== 'ratio')); ok(first.length > 0, 'failing on the practice site shows as stuck: ' + first);
  // catch the mailto address instead of opening it
  const cdp = await s.context().newCDPSession(s); await cdp.send('Page.enable'); const link = new Promise(r => cdp.on('Page.frameRequestedNavigation', e => r(e.url)));
  await s.click('#send .main'); const href = await Promise.race([link, new Promise(r => setTimeout(r, 4000, ''))]), m = href && new URL(href), body = m ? m.searchParams.get('body') : '';
  ok(m && m.protocol === 'mailto:' && m.pathname === 'teacher@example.org' && m.searchParams.get('subject') === 'Maths progress 2HT Zoë V', 'email opens, ' + href.length + ' characters: ' + (m && m.searchParams.get('subject')));
  const code = (body.match(/\[MP1:.*\]/) || [''])[0]; console.log('     code of', code.length, 'characters');

  // teacher
  const t = await page(1280, 900); await t.goto(u + '/class-overview/');
  const paste = async x => { await t.fill('#in', x); await t.click('#add'); return t.textContent('#msg'); };
  ok(/1 code added/.test(await paste('Hi sir,\n> ' + code.replace(/(.{60})/g, '$1\r\n> ') + '\nBye')), 'code broken over lines with > is read');
  ok(JSON.stringify(await t.evaluate(c => CODE.decode(c).states, code)) === JSON.stringify(Object.fromEntries(ids.filter(i => st[i]).map(i => [i, st[i]]))), 'every state arrives unchanged');
  ok(/Zoë V/.test(await t.textContent('#grid')) && /Zoë V/.test(await t.textContent('#top')), 'student is in the table and in the stuck list');
  ok(/not complete/.test(await paste(code.slice(0, 80))) && /not complete/.test(await paste(code.replace(/.{3}\]/, 'AAA]'))), 'half or damaged code is refused');
  ok(/No code found/.test(await paste('hello')), 'text without a code');
  const mk = o => t.evaluate(o => CODE.encode(o), o);
  const many = [await mk({ name: '<img src=x onerror=alert(1)>', cls: '2HT', states: { percent: 6 } }), await mk({ name: 'Sam', cls: '3VT', states: { percent: 6 } }), await mk({ name: 'zoë v', cls: '2HT', states: {}, day: 10 })].join(' text ');
  const r = await paste(many); ok(/2 codes added/.test(r) && /1 skipped/.test(r), 'many at once, an older code does not replace a newer one');
  await t.reload(); await t.click('.tab[data-c="2HT"]'); ok(!(await t.$('#grid img')) && (await t.$$('#grid thead button')).length === 2, 'kept after reload; a name with HTML is shown as text');
  await t.click('#wipe'); await t.click('#wipe'); ok((await t.$$('.tab')).length === 1, 'a class can be removed');
  await t.click('#demo'); await shot(t, 'overview'); await t.selectOption('#chap', '1'); await t.locator('#grid').scrollIntoViewIfNeeded(); await shot(t, 'overview-table');
  await t.click('#grid thead button'); await shot(t, 'overview-student'); await t.click('#sx'); await t.click('#demo'); await t.reload();
  ok((await t.textContent('#tabs')) === '3VT', 'the example leaves the real overview alone');
  const ph = await page(390, 800); await ph.goto(u + '/class-overview/'); await ph.click('#demo'); ok(await ph.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'fits a phone'); await shot(ph, 'overview-phone');
  ok(!er.length, 'no page errors ' + er.slice(0, 2)); await b.close(); srv.close();
})();
