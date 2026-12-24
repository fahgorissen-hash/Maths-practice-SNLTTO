/* Typed working in answer boxes (Frank, 2026-12-07): labels like "x = 2:", x or * as times,
   and broken = chains (3x0=0+1=1) rejected with an explanation.
   Run: NODE_PATH=$(npm root -g) node _src/tests/typed-working.js */
const { chromium } = require('playwright');
const ROOT = 'file://' + require('path').resolve(__dirname, '..', '..');
const cases = [
 ['label + correct working', (a,b,x,y)=>`x = ${x}: y = ${a}x${x}+${b} = ${y}`, /Correct/],
 ['label, no space, * times', (a,b,x,y)=>`x=${x}:y=${a}*${x}+${b}=${y}`, /Correct/],
 ['no label, x as times', (a,b,x,y)=>`y = ${a}x${x}+${b} = ${y}`, /Correct/],
 ['separate steps', (a,b,x,y)=>`x = ${x}: ${a} x ${x} = ${a*x}, ${a*x} + ${b} = ${y}`, /Show the substitution first/],
 ['formula first', (a,b,x,y)=>`y = ${a}x + ${b} = ${a} x ${x} + ${b} = ${y}`, /Correct/],
 ['brackets', (a,b,x,y)=>`x = ${x}: y = ${a}x(${x})+${b} = ${y}`, /Correct/],
 ['plain number', (a,b,x,y)=>`${y}`, /Show the substitution first/],
 ['broken chain (screenshot)', (a,b,x,y)=>`x = ${x}: y = ${a}x${x}=${a*x}+${b||1}=${a*x+(b||1)}`, /One = sign is not true/],
 ['label for wrong x', (a,b,x,y)=>`x = ${x+7}: y = ${a}x${x}+${b} = ${y}`, /this box is for/],
 ['wrong final number', (a,b,x,y)=>`y = ${a}*${x}+${b}; ${y+1}`, /Not yet/],
 ['true chain, wrong answer', (a,b,x,y)=>`y = ${a}x${x+1}+${b} = ${a*(x+1)+b}`, /Show the substitution first/],
];
(async () => {
  const br = await chromium.launch(); const pg = await br.newPage(); let fail = 0;
  pg.on('pageerror', e => { console.log('PAGEERR', e.message); fail++; });
  await pg.addInitScript(() => { window.__force = 'table'; });
  for (const [name, mk, want] of cases) {
    await pg.goto(ROOT + '/1hvt-chapter-3/index.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(300);
    await (await pg.$('text=/3\\.2/')).click(); await pg.waitForTimeout(300);
    const q = await pg.evaluate(() => ({ html: document.querySelector('#main').innerText, fields: [...document.querySelectorAll('#ans label:not(#subt)')].map(l => l.textContent) }));
    const m = q.html.match(/y = (\d*)x(?: \+ (\d+))?/); const a = +(m[1] || 1), b = +(m[2] || 0);
    const xs = q.fields.map(f => +f.match(/x = (-?\d+)/)[1]);
    for (let i = 0; i < xs.length; i++) {
      const y = a * xs[i] + b;
      // the first box gets the tested form; the other boxes the plain substitution, because every substitution must be shown (or a bare number, when that is the test)
      await pg.fill('#in' + i, i === 0 || name === 'plain number' ? mk(a, b, xs[i], y) : `${a}*${xs[i]}+${b} = ${y}`);
    }
    const typed = await pg.$eval('#in0', e => e.value);
    await pg.click('#chk'); await pg.waitForTimeout(150);
    const fbt = await pg.$eval('#fb', e => e.innerText.replace(/\s+/g, ' '));
    const ok = want.test(fbt); if (!ok) fail++;
    console.log(ok ? 'PASS' : 'FAIL', name, '|', typed, '=>', fbt.slice(0, 230));
  }
  // num question (substitute) with a label + broken chain
  const NC = [['label', /Correct/]]; for (let k = 0; k < 20; k++) NC.push(['broken', /One = sign is not true/]); let doneBroken = false;
  for (const [t, want] of NC) { if (t === 'broken' && doneBroken) continue;
    await pg.addInitScript(() => { window.__force = 'substitute'; });
    await pg.goto(ROOT + '/1hvt-chapter-3/index.html'); await pg.evaluate(()=>localStorage.clear()); await pg.reload(); await pg.waitForTimeout(300);
    await (await pg.$('text=/3\\.2/')).click(); await pg.waitForTimeout(300);
    const h = await pg.evaluate(() => document.querySelector('#main').innerText); const q = { gen: /Calculate y when/.test(h) ? 'substitute' : '?', html: h };
    const mm = q.html.replace(/<[^>]+>/g,'').match(/y = (\d*)x(?: \+ (\d+))?\. Calculate y when x = (\d+)/);
    if (!mm || q.gen !== 'substitute') { console.log('skip num', q.gen, q.html.slice(0,120)); continue; }
    const a = +(mm[1]||1), b = +(mm[2]||0), x = +mm[3]; q.ans = a*x+b;
    const s = t === 'label' ? `x = ${x}: y = ${a}x${x}+${b} = ${q.ans}` : `x = ${x}: y = ${a}x${x}=${a*x}+${b||1}=${a*x+(b||1)}`;
    await pg.fill('#in0', s); await pg.click('#chk'); await pg.waitForTimeout(150);
    const fbt = await pg.$eval('#fb', e => e.innerText.replace(/\s+/g, ' ')); const ok = want.test(fbt); if (!ok) fail++;
    if (t === 'broken') doneBroken = true; console.log(ok ? 'PASS' : 'FAIL', 'num ' + t, '|', s, '=>', fbt.slice(0, 200));
  }
  console.log('failures', fail); process.exitCode = fail ? 1 : 0; await br.close();
})();
