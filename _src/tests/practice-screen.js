/* The practice screen of the knowledge web and the map:
   - on a low screen (1395 x 550) every new question starts in view, also after scrolling down (toTop)
   - one point asked: a second click moves the point; several points asked: the message says how many are right (onePt, nearMiss)
   - Adaptive (or a level, or the section) that is already on keeps the question and the streak; another level starts the streak again
   - each Pythagoras skill asks only for its own side
   - the map: several hits give a list, a typing mistake gives a suggestion, Fit shows the skills of the chosen class
   Run: NODE_PATH=$(npm root -g) node _src/tests/practice-screen.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), W = path.resolve(__dirname, '..', '..') + '/knowledge-web';
const HOOK = 'window.__T={next:()=>next(false),set:q=>{cur=q;clicked=[];tries=0;done=false;hintUsed=false;stepLines=[];attempts=[];test=null;renderQ()},one:q=>onePt(q),get clicked(){return clicked},get E(){return E},get cur(){return cur},get streak(){return streak},set streak(v){streak=v}};\nfunction renderQ(){';
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0, one = 0, some = 0; const say = (...a) => { bad++; console.log(...a); };
  const K = JSON.parse(fs.readFileSync(W + '/skills.js', 'utf8').trim().slice('window.KWS='.length).replace(/;$/, ''));
  const jobs = []; for (const id in K) { const c = K[id].p.map(p => p.c); jobs.push([id, c[c.length - 1]]); } jobs.push(['pyth', '2HT'], ['leg', '2HT']);
  await Promise.all([0, 1, 2].map(async () => { let j; while ((j = jobs.shift())) {
    const [id, c] = j, p = await b.newPage({ viewport: { width: 1395, height: 550 } }); p.on('pageerror', e => say('ERR', id, e.message));
    await p.route('**/ui.js', r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(W + '/ui.js', 'utf8').replace('function renderQ(){', () => HOOK) }));
    await p.goto('file://' + W + '/skill.html#' + id + '.practice.' + c); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(id => {
      const out = [], T = window.__T; let one = 0, some = 0;
      for (let i = 0; i < 8; i++) { if (i) { window.scrollTo(0, 9999); T.next(); } const t = document.querySelector('#main .q').getBoundingClientRect().top; if (t < 0 || t > 400) out.push('question starts at ' + Math.round(t) + ' px'); }
      { const pm = f => document.querySelector('.pmbar .pm[data-f="' + f + '"]'), q = T.cur; T.streak = 2; pm('a').click(); if (T.cur !== q || T.streak !== 2) out.push('Adaptive again: new question or streak lost');
        pm('1').click(); if (T.streak !== 0 || T.cur === q) out.push('Medium: the streak does not start again'); T.streak = 2; const m = T.cur; pm('1').click(); if (T.cur !== m || T.streak !== 2) out.push('Medium again: new question or streak lost'); pm('a').click(); }
      for (const D of [T.E.G, T.E.XG]) for (const k in D) for (const f of D[k]) for (let i = 0; i < 6; i++) {
        let q; try { q = T.E.tidy(f(i % 3)); } catch (e) { continue; }
        if (id === 'pyth' && /you SUBTRACT/.test(q.hint) || id === 'leg' && /^(rootSides|findLeg|legInt)$/.test(f.name) && !/you SUBTRACT/.test(q.hint)) out.push(f.name + ' asks for the other side');
        if (q.type !== 'click' || q.valid || q.example || !(q.ans || []).length) continue;
        Object.assign(q, { gen: f.name, sec: k, lvl: i % 3 }); T.set(q);
        const s = document.querySelector('#main svg.grid'); if (!s) continue;
        const v = s.getAttribute('viewBox').split(' ').map(Number), hit = (fx, fy) => { const b = s.getBoundingClientRect(); s.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.left + b.width * fx, clientY: b.top + b.height * fy })); };
        hit(.3, .3); const a = T.clicked.length; hit(.7, .7); const z = T.clicked.length; if (!a || !z) continue;
        if (T.one(q)) { one++; if (z !== 1) out.push(f.name + ': two points stay while one is asked'); }
        else if (q.ans.length > 1) { some++; if (z !== 2) out.push(f.name + ': ' + z + ' points after two clicks'); }
      }
      return { out: [...new Set(out)], one, some };
    }, id);
    n += 8; one += r.one; some += r.some; r.out.forEach(x => say(id, c, x)); await p.close();
  } }));
  const p = await b.newPage({ viewport: { width: 1395, height: 770 } }); p.on('pageerror', e => say('ERR map', e.message)); await p.goto('file://' + W + '/index.html?student'); await p.waitForTimeout(500);
  const find = async v => { await p.fill('#find', v); await p.press('#find', 'Enter'); await p.waitForTimeout(100); return p.evaluate(() => document.querySelector('#hits').hidden ? '' : document.querySelector('#hits').innerText); };
  if (!/skills with/.test(await find('area'))) say('map: no list for "area"');
  if (!/Did you mean/.test(await find('parabla'))) say('map: no suggestion for "parabla"');
  await p.click('#hits button'); await p.waitForTimeout(400); if (!/parabola/i.test(await p.textContent('#card h2'))) say('map: the suggestion does not open its skill');
  await p.evaluate(() => document.querySelector('#close').click());
  for (const c of await p.evaluate(() => [...document.querySelector('#cls').options].map(o => o.value))) { await p.selectOption('#cls', c); await p.click('#zf'); await p.waitForTimeout(400);
    const x = await p.evaluate(() => { const v = [...document.querySelectorAll('.n')].filter(e => e.offsetParent && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden').map(e => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }); return [Math.min(...v), Math.max(...v), v.length]; });
    if (!x[2] || x[0] < 0 || x[1] > 1395 || x[1] - x[0] < 800) say('map: Fit for ' + (c || 'all') + ' shows skills from ' + x.map(Math.round).join(' to ')); }
  await b.close(); console.log(bad ? bad + ' problems' : 'no problems', '(' + n + ' questions opened, ' + one + ' with one point, ' + some + ' with more)'); process.exitCode = bad || !one || !some ? 1 : 0;
})();
