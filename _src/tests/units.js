/* A unit behind a right answer: the right unit counts in every way of typing it (cm³, cm^3, cm3), and a wrong unit gets "Check the unit", never "Not yet".
   Goes through every question with a number (or a number times π) as answer on every page and in the knowledge web. LIST=1 shows which unit every kind of question asks for, LIST=2 also shows the questions.
   Run: NODE_PATH=$(npm root -g) node _src/tests/units.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const H = 'window.__T={want:q=>unitWant(q),out:(q,u)=>unitOut(q,u),ok:(q,u)=>chk(q,u).ok,get E(){return E}};\nfunction renderQ(){';
const scan = full => {
  let s = 5; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const out = [], list = {}, n = { q: 0, t: 0 }, pl = h => String(h).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  document.querySelector('#main').innerHTML = '<div class="fb" id="fb"></div>'; const fb = document.querySelector('#fb');
  for (const D of [__T.E.G, __T.E.XG]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < 3; i++) {
    let q; try { q = __T.E.tidy(f(l)); } catch (e) { continue; } if (q.type !== 'num' && !(q.type === 'expr' && /^\d*π$/.test(String(q.ans)))) continue; q.gen = f.name; q.sec = k; n.q++;
    const a = String(q.ans), w = __T.want(q), bad = m => out.push(f.name + ' | L' + l + ' ' + pl(q.html).slice(0, 150) + ' | ' + m); if (/e/.test(a) || q.pct) continue;
    if (!w) { if (__T.out(q, a) !== a) bad('changes an answer without a unit'); continue; } (list[f.name] = list[f.name] || new Set()).add(w[2] + (full ? ' {' + pl(q.html).slice(-90) + ' = ' + a + '}' : ''));
    const u = w[2], W = [u, u.replace('²', '^2').replace('³', '^3'), u.replace('²', '2').replace('³', '3')];
    for (const x of new Set(W)) for (const g of [' ', '']) { n.t++; const r = __T.out(q, a + g + x); if (r !== a) bad(a + g + x + ' gives ' + (r === true ? fb.innerText.replace(/\s+/g, ' ') : r)); }
    if (/^(?:m|cm|dm|mm|km)[²³]?$/.test(u)) { const v = /³/.test(u) ? 'cm²' : /²/.test(u) ? 'cm' : 'cm²'; n.t++; if (__T.out(q, a + ' ' + v) !== true) bad(a + ' ' + v + ' is not refused'); } }
  return { out, n, list: Object.entries(list).map(([g, s]) => g + ': ' + [...s].join(', ')) };
};
(async () => {
  const b = await chromium.launch(), seen = new Set(); let bad = 0; const N = { q: 0, t: 0 };
  const run = async (name, url, file, glob, type) => { const p = await b.newPage(); p.on('pageerror', e => { bad++; console.log('ERR', name, e.message); });
    await p.route(glob, r => r.fulfill({ contentType: type, body: fs.readFileSync(file, 'utf8').replace('function renderQ(){', () => H) })); await p.goto(url); await p.waitForFunction(() => window.__T);
    const r = await p.evaluate(scan, process.env.LIST === '2'); N.q += r.n.q; N.t += r.n.t; if (process.env.LIST && r.list.length) console.log(name + '\n  ' + r.list.join('\n  ')); r.out.forEach(x => { const k = x.split(' |')[0]; if (!seen.has(k)) { seen.add(k); bad++; console.log(name, x); } }); await p.close(); };
  const K = JSON.parse(fs.readFileSync(O + '/knowledge-web/skills.js', 'utf8').trim().slice('window.KWS='.length).replace(/;$/, ''));
  const jobs = fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).map(f => () => run(f, 'file://' + O + '/' + f + '/index.html', path.join(O, f, 'index.html'), '**/index.html', 'text/html'))
    .concat(Object.keys(K).filter(id => K[id].p.some(p => p.c === 'own')).map(id => () => run('web/' + id, 'file://' + O + '/knowledge-web/skill.html#' + id + '.practice.own', O + '/knowledge-web/ui.js', '**/ui.js', 'text/javascript')));
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()(); }));
  await b.close(); console.log(bad ? bad + ' problems' : 'no problems', '(' + N.q + ' questions, ' + N.t + ' answers with a unit)'); process.exitCode = bad ? 1 : 0;
})();
