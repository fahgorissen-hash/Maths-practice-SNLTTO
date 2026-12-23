/* Test of the word trainer (words/). Run: node _src/tests/words.js [folder for screenshots]
   Checks every word (picture, explanation without the word, answer options), plays full rounds and looks for sideways scrolling. */
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const url = 'file://' + path.resolve(__dirname, '../../words/index.html'), out = process.argv[2];
(async () => {
  const b = await chromium.launch(), errs = [], bad = [];
  const ctx = await b.newContext({ viewport: { width: 1200, height: 860 }, deviceScaleFactor: out ? 2 : 1 }), p = await ctx.newPage();
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto(url + '#1hvt-1');
  bad.push(...await p.evaluate(() => {
    const r = [], T = TRAINER, ids = new Set();
    for (const w of WORDS) {
      if (ids.has(w.id)) r.push('double id ' + w.id); ids.add(w.id);
      const names = [w.word.replace(/ \(.*/, ''), ...w.also], pic = w.pic(), txt = pic.replace(/<[^>]*>/g, ' ');
      if (/NaN|undefined|[«»]/.test(pic + KWF.fmt(w.text) + KWF.fmt(w.example)) || !pic) r.push('picture or text ' + w.id);
      for (const n of names) { const re = new RegExp('(^|[^a-z])' + n.toLowerCase().replace(/[^a-z ]/g, '.') + '(s|es)?($|[^a-z])'); if (re.test(w.text.toLowerCase())) r.push('gives the answer away: ' + w.id + ' / ' + n); if (re.test(txt.toLowerCase())) r.push('picture gives the answer away: ' + w.id); if (T.judge(w, n.toUpperCase() + ' ') !== 'ok') r.push('own word not accepted: ' + w.id + ' / ' + n); }
      if (T.judge(w, 'xyzzy') !== 'no') r.push('accepts nonsense: ' + w.id);
      const n = names[0]; if (n.length > 6 && /[a-z]/i.test(n[3])) { const j = T.judge(w, n.slice(0, 3) + n.slice(4)); if (j !== 'near') r.push('small spelling mistake is "' + j + '": ' + w.id); }
      for (const c of new Set(w.at.map(a => a.split(':')[0]))) { T.st.c = c; T.st.n = +w.at.find(a => a.startsWith(c)).split(':')[1][0]; for (let i = 0; i < 4; i++) { const o = T.options(w); if (o.length !== 4 || new Set(o.map(x => x.word)).size !== 4 || !o.includes(w)) r.push('options ' + w.id); } }
    }
    KWF.fmt(''); return [...new Set(r)];
  }));
  /* every class and chapter opens, and has words */
  for (const c of ['1hvt', '2ht', '2vt', '3ht', '3vt']) for (let n = 1; n <= 8; n++) { await p.goto(url + '?' + c + n + '#' + c + '-' + n); const k = await p.locator('.w').count(); if (k < 5) bad.push(c + ' chapter ' + n + ': only ' + k + ' words'); }
  /* play until a paragraph is known: three steps per word */
  await p.goto(url + '?play#2vt-7.5'); await p.click('#mprac');
  let steps = 0;
  const answer = async good => {
    const id = await p.evaluate(() => TRAINER.run.q[0].id);
    if (await p.locator('.opt').count()) await p.locator(good ? `.opt[data-id="${id}"]` : `.opt:not([data-id="${id}"])`).first().click();
    else { await p.fill('.type input', good ? await p.evaluate(i => TRAINER.byId[i].word.replace(/ \(.*/, ''), id) : 'something else'); await p.keyboard.press('Enter'); }
    if (!await p.locator(good ? '.fb.ok' : '.fb.no').count()) bad.push('feedback for ' + id); await p.click('.after .btn'); steps++;
  };
  await answer(false);
  for (let i = 0; i < 60 && !(await p.locator('.quiz h2').count() && /know all/.test(await p.locator('.quiz').innerText())); i++) { if (await p.locator('.quiz h2').count()) await p.click('.after .btn'); else await answer(true); }
  if (!/know all 3/.test(await p.locator('.quiz').innerText())) bad.push('never finished'); console.log('answers needed for 3 words with one mistake:', steps);
  await p.reload(); if (!/You know 3 of 3/.test(await p.locator('.known').innerText())) bad.push('progress not saved');
  await p.fill('input[type=search]', 'angle'); if (await p.locator('.w').count() < 5) bad.push('search');
  /* phone */
  for (const w of [360, 390, 768, 1200]) { await p.setViewportSize({ width: w, height: 800 }); for (const h of ['1hvt-2', '2vt-8', '3ht-4', '3vt-3', '3vt-6', '3ht-7']) { await p.goto(url + '?' + w + '#' + h); const o = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, ...[...document.querySelectorAll('.w .pic')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.parentNode.querySelector('h2').textContent)]); if (o[0] > 0 || o.length > 1) bad.push(w + ' px ' + h + ': ' + o); } }
  if (out) {
    fs.mkdirSync(out, { recursive: true }); const shot = async (n, w, h, hash, prac) => { await p.setViewportSize({ width: w, height: h }); await p.goto(url + '?' + n + '#' + hash); if (prac) await prac(); await p.screenshot({ path: out + '/' + n + '.png' }); };
    await shot('cards', 1200, 860, '1hvt-7'); await shot('cards-phone', 390, 800, '3ht-6');
    const set = l => p.evaluate(l => { const o = {}; WORDS.forEach(w => { o[w.id] = [l, 1]; }); localStorage.setItem('mp-words', JSON.stringify(o)); }, l);
    await set(0); await shot('choose-word', 1200, 860, '2ht-2', () => p.click('#mprac'));
    await set(1); await shot('choose-meaning', 1200, 860, '3vt-3', async () => { await p.click('#mprac'); await p.locator('.opt').first().click(); await p.waitForTimeout(500); });
    await set(2); await shot('type-phone', 390, 800, '1hvt-5', async () => { await p.click('#mprac'); await p.click('text=Hint'); });
  }
  await b.close(); if (errs.length) bad.push(...errs); console.log(bad.length ? bad.join('\n') : 'all checks passed'); process.exit(bad.length ? 1 : 0);
})();
