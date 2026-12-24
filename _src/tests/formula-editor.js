/* Formula editor (formula-editor/editor.js): typing a line gives back exactly that line, buttons give text that means what the picture shows,
   and a real answer is accepted.   NODE_PATH=$(npm root -g) node _src/tests/formula-editor.js [question samples per level, default 4] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..'), N = +process.argv[2] || 4;
(async () => {
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1000, height: 1000 } }); let bad = 0, n = 0;
  const no = (...a) => { bad++; if (bad < 60) console.log('FAIL', ...a); }; pg.on('pageerror', e => no('page error', e.message));
  await pg.addInitScript(() => { let v; Object.defineProperty(window, 'NX', { configurable: true, get: () => v, set(x) { v = x; let e = x.engine; Object.defineProperty(x, 'engine', { configurable: true, get: () => e && function (d) { return (window.__E = e(d)); }, set(f) { e = f; } }); } }); });
  const open = async s => { await pg.goto('file://' + ROOT + '/' + s + '/index.html'); await pg.waitForSelector('#main'); };
  /* 1. every line comes out as it went in: answers and worked solutions of all questions, plus lines students type */
  const lines = ['2*((4)/(7))*((3)/(6))', '1/2+1/3', '2 1/3', '-2 1/3 + 4', '3/4x+2', 'y = 1/2x - 3', '5/(2x)', '(x+1)/2', '(x+1)/(x-1)', '2(x+1)/3', 'x^2+3x', 'x^-3', '2^(n+1)', '10^-3', '3*10^4', 'x^2/3', '5/x^2', '4/7^2', '(4/7)^2', '√16+3', '√(9+16)', '3√2', '√2x', '√x^2', '2√3/3', '3V27', '3V(27)+1', '³√27', '∛8', 'sqrt(16)', 'sin(30)=x/8', 'x=8*sin(30)', 'cos^-1(3/5)', 'sin⁻¹(3/5)', '8/sin(40)', '8/sin(40)+1', 'x = 3 or x = 5', 'x=3 or x=-1/2', 'x = 2: y = 3x2+1 = 7', '56 : 7 = 8', '4/33 : 4/11', '12,5%', '€ 3.50', '20% of 480', '(2, 3)', '(-1/2, 3)', '1/2/3', '4 / 7', '3 * 4 / 7 + 2', '((2+3)*4)/5', '(2+3)(4+5)', '25pi', 'pi*3^2', 'πr²', '3²+4²=25', '√(3²+4²)', '/5', '5/', 'x^', '√', '())', '-(3/4)', 'twenty-one', '3:30', '1,5/2', '2^3^2', '7/(2/3)', '1/2, 3/4', '12 km/h', '∠A = 180-90-35 = 55°', '1/-2', 'x^(1/2)', '[2+3]*4', '√(x)/2', '6/√3', '(√5)/5', '(6+1)/(10/3)^2', '1/(x+1)^2+3', '2/(3)^2x', 'x^(2)^3', '√(9)^2', '(1/2)^(3)/4', '1/(2)(3)', '1/(2)/(3)^2'];
  const pages = fs.readdirSync(ROOT).filter(f => /-chapter-\d$/.test(f));
  for (const s of pages) {
    await open(s);
    const r = await pg.evaluate(([N, extra]) => {
      const E = window.__E, F = window.FormulaEditor, out = [], T = new Set(extra), d = document.createElement('div'); let n = 0; if (!E) return { n: 0, out: ['no engine'] };
      const val = t => { try { return JSON.stringify(E.parse(t)); } catch (e) { return 'x'; } };
      for (const S of E.SECTIONS) for (let l = 0; l < 4; l++) for (let k = 0; k < N * 5; k++) { let q; try { q = E.make(S.id, l, []); } catch (e) { continue; } if (q.type === 'expr') T.add(String(q.ans)); d.innerHTML = String(q.steps || '').replace(/<br>|<\/p>/g, '\n'); d.textContent.split('\n').forEach(t => t.length < 90 && T.add(t.trim())); }
      T.forEach(t => { n++; const c = new F.Doc(); let g; try { c.load(t); g = c.text(); } catch (e) { g = 'ERROR ' + e.stack; } if (g !== t.replace(/[\u00a0\n\t]/g, ' ')) out.push(t + '  =>  ' + g); });
      return { n, out };
    }, [N, s === pages[0] ? lines : []]);
    n += r.n; r.out.slice(0, 4).forEach(x => no(s, x));
  }
  console.log('lines unchanged:', n);
  /* 2. buttons and keys: [what to press, text for the checker] */
  await open('2ht-chapter-2');
  const K = [['2 · FR 4 → 7 → · FR 3 → 6', '2·4/7·3/6'], ['2 FR 1 → 3', '2 1/3'], ['FR 1 → 2 → FR 3 → 4', '1/(2)3/4'], ['FR x+1 → 2x', '(x+1)/(2x)'], ['√ 9+16 → +1', '√(9+16)+1'], ['√ 9 → 3', '√(9)3'], ['x ^ 2 + 3', 'x^2+3'],
    ['³√ 27', '³√27'], ['FR 1 → 2 → ^ 2', '(1/2)^2'], ['F:sin⁻¹ FR 3 → 5', 'sin⁻¹(3/5)'], ['FR FR 1 → 2 → → 3', '1/2/3'], ['FR 1 → FR 2 → 3', '1/(2/3)'], ['4/7 ⌫ 8', '4/8'], ['4/7 ⌫ ⌫ ⌫ 3', '3'], ['√ 2 → · √ 8', '√2·√8'], ['y = FR 1 → 2 → x + 3', 'y=1/2x+3'], ['1/ (2) → ^ 2', '(1/(2))^2'], ['√ x^2 → =4', '√(x^2)=4'], ['FR 6 → 2 =3', '6/2=3']];
  for (const [k, want] of K) { const got = await pg.evaluate(k => { const d = new FormulaEditor.Doc(); k.split(' ').forEach(x => d.key(x)); return d.text(); }, k); n++; if (got !== want) no('keys', k, '=>', got, 'expected', want); }
  /* an answer shown back has the same boxes as the answer in the box: 7/12*5/11 is two fractions, not one */
  for (const [t, want] of [['7/12*5/11', 2], ['2*4/7*3/6', 2], ['(x+1)/(2x)', 1], ['x = 3 or x = 5', 0]]) { const got = await pg.evaluate(t => { const d = document.createElement('div'); d.innerHTML = FormulaEditor.html(t); return d.querySelectorAll('.r > .f').length + (d.querySelector('.f .f') ? ' nested' : ''); }, t); n++; if (String(got) !== String(want)) no('shown back', t, got); }
  /* 3. on the page: real keyboard, Enter, mouse, and the box is emptied and locked by the page */
  for (const [slug, sec] of [['2ht-chapter-4', null], ['1hvt-chapter-1', null], ['3ht-chapter-1', null]]) {
    await open(slug); let done = 0;
    for (let t = 0; t < 40 && done < 6; t++) {
      if (!await pg.$('#kp [data-k="FR"]')) { await pg.evaluate(() => __next()); continue; }
      await pg.click('.fe'); await pg.keyboard.type('1/2+3^2='); const v = await pg.$eval('#in0', e => e.value); if (v !== '1/2+3^2=') no(slug, 'typed', v);
      await pg.keyboard.press('Control+a'); await pg.keyboard.press('Backspace'); if (await pg.$eval('#in0', e => e.value)) no('select all + delete');
      await pg.click('#kp [data-k="FR"]'); await pg.keyboard.type('5'); await pg.keyboard.press('Tab'); await pg.keyboard.type('8'); await pg.keyboard.press('Tab');
      const w = await pg.$eval('#in0', e => e.value); if (w !== '5/8') no(slug, 'fraction button', w);
      await pg.keyboard.press('Enter'); if (!await pg.$eval('#fb', e => e.innerText.trim())) no(slug, 'Enter does not check');
      await pg.evaluate(() => { document.getElementById('in0').value = ''; }); if (await pg.$eval('.fe', e => !!e.querySelector('.f'))) no('not emptied');
      done++; await pg.evaluate(() => __next());
    }
    if (done < 6) no(slug, 'only', done, 'questions tried');
  }
  console.log(n, 'checks, failures', bad); process.exitCode = bad ? 1 : 0; await br.close();
})();
