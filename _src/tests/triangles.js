/* Every triangle that a question gives with three sides must exist: the two short sides together are longer than the longest one.
   All pages and the knowledge web's own questions, every type at every level. canMake asks "Can you construct this triangle?", so there "no" is a right answer.
   Run: NODE_PATH=$(npm root -g) node _src/tests/triangles.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const scan = () => {
  let s = 5; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const E = window.Ch3, out = {}; let n = 0;
  const N = '(\\d+(?:\\.\\d+)?)(?:\\s*(?:mm|cm|dm|m))?', and = ',? (?:and )?', RE = [
    'AB = ' + N + and + 'BC = ' + N + and + '(?:CA|AC) = ' + N, 'AB = ' + N + and + 'AC = ' + N + and + 'BC = ' + N, 'DE = ' + N + and + 'EF = ' + N + and + '(?:FD|DF) = ' + N,
    'PQ = ' + N + and + 'QR = ' + N + and + '(?:PR|RP) = ' + N, 'sides[^.?#\\d]*' + N + ', ' + N + and + N].map(r => new RegExp(r, 'gi'));
  for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) if (f.name !== 'canMake') for (let i = 0; i < 90; i++) {
    let q; try { q = E.tidy(f(i % 3)); } catch (e) { continue; }
    const t = [q.html].concat(q.opts || []).join(' ## ').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '').replace(/\u00a0/g, ' ');
    for (const re of RE) for (const m of t.matchAll(re)) { n++; const v = m.slice(1, 4).map(Number).sort((a, b) => a - b); if (v[0] + v[1] <= v[2]) out[f.name] = v.join(', ') + ' | ' + t.slice(0, 200); }
  }
  return { out, n };
};
(async () => {
  const b = await chromium.launch(); let bad = 0, n = 0;
  const run = async (name, url) => { const p = await b.newPage(); await p.goto(url); await p.waitForFunction(() => window.Ch3); const r = await p.evaluate(scan); n += r.n; for (const k in r.out) { bad++; console.log(name, k, r.out[k]); } await p.close(); };
  const K = JSON.parse(fs.readFileSync(O + '/knowledge-web/skills.js', 'utf8').trim().slice('window.KWS='.length).replace(/;$/, ''));
  const jobs = fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f)).map(f => () => run(f, 'file://' + O + '/' + f + '/index.html'))
    .concat(Object.keys(K).filter(id => K[id].p.some(p => p.c === 'own')).map(id => () => run('web/' + id, 'file://' + O + '/knowledge-web/skill.html#' + id + '.practice.own')));
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await jobs.shift()(); }));
  await b.close(); console.log(bad ? bad + ' problems' : 'no problems', '(' + n + ' triangles)'); process.exitCode = bad || !n ? 1 : 0;
})();
