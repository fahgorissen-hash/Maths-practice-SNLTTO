/* Wording that is wrong on a screen or on paper, in every question type at every level (question, hint, solution and choices):
   €0.5 (must be €0.50), £, pounds or pence (all prices are in €), 31th, "copy the table", an answer that is not a mixed fraction although the question asks for one, a list that must be put in order
   but already is, the same word twice, "a(n)", -1(x + 3) instead of -(x + 3), school hours at night, and "smallest solution first" (both orders count).   Run: NODE_PATH=$(npm root -g) node _src/tests/wording.js */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), O = path.resolve(__dirname, '..', '..');
const scan = () => {
  let s = 9; Math.random = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const E = window.Ch3, out = {}, text = h => { const d = document.createElement('div'); d.innerHTML = String(h || '').replace(/<\/p>|<br\s*\/?>|<\/t[dh]>/g, ' ; '); d.querySelectorAll('svg').forEach(e => e.remove()); return d.textContent.replace(/\s+/g, ' ').replace(/−/g, '-'); };
  for (const D of [E.G, E.XG]) for (const k in D) for (const f of D[k]) for (const l of [0, 1, 2]) for (let i = 0; i < 40; i++) {
    let q; try { q = E.tidy(f(l)); } catch (e) { continue; } const Q = text(q.html), T = Q + ' | ' + text(q.hint) + ' | ' + text(q.steps) + ' | ' + (q.opts || []).map(text).join(' | '), add = w => { out[w + ' ' + f.name] = out[w + ' ' + f.name] || 'L' + l + ' ' + T.slice(0, 260) + ' || ' + q.ans; };
    if (/[£€]\s?\d+\.\d(?!\d)/.test(T)) add('MONEY');
    if (/£|\bpounds?\b|\bpence\b/i.test(T)) add('POUND');
    if (/(?<!1)(?<![\d.])(?:\d*[02-9])?[123]th\b/.test(T) || /\d*1[123](?:st|nd|rd)\b/.test(T)) add('ORDINAL');
    if (/\b(\w{4,}) \1\b/i.test(Q) && !/\b(\d+) \1\b/.test(Q)) add('SAME WORD TWICE');
    if (/\ba\(n\)|\bundefined\b|\bNaN\b/.test(T)) add('UNFINISHED TEXT');
    if (/(?<![\w\d])-\s?1\s?\([^)]*[a-z]/.test(Q)) add('-1(…)');
    if (/copy and complete|copy the table/i.test(Q)) add('COPY');
    if (/(?:smallest|smaller|largest)[a-z ]{0,12} first\b|from small to large\./i.test(Q)) add('ORDER OF THE SOLUTIONS');
    if (/(?:as|is) a mixed (?:fraction|number)/i.test(Q)) { const m = String(q.ans).match(/^(-?\d+)(?:\/(\d+))?$/); if (m && (!m[2] || Math.abs(m[1]) < +m[2])) add('MIXED'); }
    if (/smallest to largest|largest to smallest|in order/i.test(Q)) { const L = Q.split('?').slice(1).join('?').split(/\s;\s/).map(x => x.trim()).filter(x => /^-?[\d.]+(\/\d+)?$/.test(x)).map(x => x.split('/').reduce((a, b) => a / b)); const g = /largest to smallest/i.test(Q) ? -1 : 1; if (L.length > 2 && L.every((x, i) => !i || g * (x - L[i - 1]) >= 0)) add('IN ORDER'); }
    const t = Q.match(/at school at (\d+):(\d+)\. The trip takes (\d+)/); if (t && (+t[1] < 8 || +t[1] > 12 || +t[3] > 90)) add('SCHOOL');
  }
  return out;
};
(async () => {
  const b = await chromium.launch(); let bad = 0; const seen = new Set();
  const show = (f, r) => { for (const k in r) if (!seen.has(k)) { seen.add(k); bad++; console.log(k, '|', f, '|', r[k]); } };
  for (const f of fs.readdirSync(O).filter(f => /-chapter-\d$/.test(f))) { const p = await b.newPage(); await p.goto('file://' + O + '/' + f + '/index.html'); await p.waitForFunction(() => window.Ch3); show(f, await p.evaluate(scan)); await p.close(); }
  const K = JSON.parse(fs.readFileSync(O + '/knowledge-web/skills.js', 'utf8').trim().slice('window.KWS='.length).replace(/;$/, ''));
  for (const id in K) if (K[id].p.some(p => p.c === 'own')) { const p = await b.newPage(); await p.goto('file://' + O + '/knowledge-web/skill.html#' + id + '.practice.own'); await p.waitForFunction(() => window.Ch3); show('web/' + id, await p.evaluate(scan)); await p.close(); }
  await b.close(); console.log(bad ? bad + ' problems' : 'no problems'); process.exitCode = bad ? 1 : 0;
})();
