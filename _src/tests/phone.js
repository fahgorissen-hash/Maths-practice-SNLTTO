/* The pages on a phone (360 x 680), also with the keyboard open (the page is then 400 high, as on Android):
   - no page is wider than the screen, the topics are behind one button, and the question and Check are in view together when they fit
   - with the keyboard open, the answer box and Check are in view; after Check the first lines of the feedback are in view
   Run: NODE_PATH=$(npm root -g) node _src/tests/phone.js [root of the site]        About 1 minute. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), R = path.resolve(process.argv[2] || path.join(__dirname, '..', '..'));
(async () => {
  const b = await chromium.launch(), bad = {}, n = { q: 0, fit: 0, typed: 0, whole: 0, box: 0, fb: 0, fbSeen: 0 }, say = (k, x) => (bad[k] = bad[k] || []).push(x);
  const jobs = fs.readdirSync(R).filter(d => /-chapter-\d$/.test(d)).map(d => [d, '/' + d + '/index.html']);
  jobs.push(['web skill', '/knowledge-web/skill.html#pyth.practice.2HT'], ['web skill', '/knowledge-web/skill.html#leg.practice.2HT']);
  await Promise.all([0, 1, 2, 3].map(async () => { let j; while ((j = jobs.shift())) {
    const c = await b.newContext({ viewport: { width: 360, height: 680 }, isMobile: true, hasTouch: true }), p = await c.newPage(); p.on('pageerror', e => say('ERROR', j[0] + ' ' + e.message));
    await p.goto('file://' + R + j[1]); await p.waitForTimeout(300);
    const secs = await p.evaluate(() => document.querySelectorAll('nav button.sec:not(.mm)').length);
    for (let i = 0; i < Math.max(1, secs - 1); i++) {
      await p.setViewportSize({ width: 360, height: 680 });
      const r = await p.evaluate(async i => {
        const w = t => new Promise(r => setTimeout(r, t)), T = s => { const e = typeof s === 'string' ? document.querySelector(s) : s; return e && e.getBoundingClientRect(); }, out = [];
        const a = document.activeElement; if (a) a.blur(); const B = document.querySelectorAll('nav button.sec:not(.mm)')[i]; if (B) B.click(); await w(80);
        for (let k = 0; k < 4; k++) { if (k) { scrollTo(0, 9999); document.querySelector('#nxt').click(); await w(20); }
          const q = T('#main>.q'), c = T('#chk'); if (!q || !c) continue;
          const Q = document.querySelector('#main>.q'); const ends = [...document.querySelectorAll('#main .q,#main .ans,#main .kp,#main .choices')].map(e => T(e).bottom);
          out.push({ sw: document.documentElement.scrollWidth, qt: q.top, check: c.bottom <= innerHeight + 1 && c.top > 0, fit: q.top >= 0 && Math.max(...ends) <= T('.btns').top + 2, cut: Q.scrollHeight - Q.clientHeight }); }
        const f = document.querySelector('nav.fold'); return { out, menu: f ? f.offsetHeight : 0, typed: !!document.querySelector('#in0') };
      }, i);
      for (const x of r.out) { n.q++; if (x.fit && x.check) n.fit++; if (x.sw > 361) say('WIDE', j[0] + ' ' + i + ': ' + x.sw); if (x.qt < 0 || x.qt > 420) say('START', j[0] + ' ' + i + ': ' + Math.round(x.qt)); if (!x.check) say('CHECK', j[0] + ' ' + i); if (x.cut > 2) say('CUT', j[0] + ' ' + i + ': ' + x.cut); }
      if (r.menu > 90) say('MENU', j[0] + ' ' + i + ': ' + r.menu);
      if (!r.typed) continue;
      await p.evaluate(() => document.querySelector('#in0').focus()); await p.setViewportSize({ width: 360, height: 400 }); await p.waitForTimeout(150);
      const k = await p.evaluate(async () => {
        const T = e => e.getBoundingClientRect(), vis = document.querySelector('.fe') || document.querySelector('#in0'), btn = document.querySelector('.btns'), q = document.querySelector('#main>.q');
        const o = { kb: document.body.classList.contains('kb'), whole: T(q).top >= 0 && T(vis).bottom <= T(btn).top + 2, box: T(vis).top >= 0 && T(vis).bottom <= T(btn).top + 2, check: T(document.querySelector('#chk')).bottom <= innerHeight + 1 };
        const i = document.querySelector('#in0'); i.value = '987'; i.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#chk').click(); await new Promise(r => setTimeout(r, 60));
        const f = document.querySelector('#fb'), b = T(f); return Object.assign(o, { shown: !!f.offsetHeight, top: Math.round(b.top), bar: Math.round(T(btn).top) });
      });
      n.typed++; if (!k.kb) say('KEYBOARD', j[0] + ' ' + i); if (k.whole) n.whole++; if (k.box && k.check) n.box++; else say('BOX', j[0] + ' ' + i);
      if (k.shown) { n.fb++; if (k.top >= 0 && k.top < k.bar - 30) n.fbSeen++; else say('FEEDBACK', j[0] + ' ' + i + ': ' + k.top + ' ' + k.bar); }
    }
    await c.close();
  } }));
  console.log(n); for (const k in bad) console.log(k, bad[k].length, [...new Set(bad[k])].slice(0, 8).join(' | '));
  console.log(Object.keys(bad).length ? 'NOT OK' : 'OK'); await b.close(); process.exit(Object.keys(bad).length ? 1 : 0);
})();
