/* Test countdown: the screen. The rules are in plan.js, the chapters and test dates in data.js.
   Saved on this device only, in localStorage "mp-countdown": {cls, cur, plans: {test id: plan}}. */
(function () {
  'use strict';
  const D = window.TCD, T = window.TCP, KEY = 'mp-countdown', $ = s => document.querySelector(s), main = $('#main');
  const CLS = ['1HVT', '2HT', '2VT', '3HT', '3VT'], DN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], MN = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const read = k => { try { const o = JSON.parse(localStorage.getItem(k) || 'null'); return o && typeof o === 'object' ? o : null; } catch (e) { return null; } };
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const nice = d => DN[T.dow(d)] + ' ' + +d.slice(8) + ' ' + MN[+d.slice(5, 7) - 1];
  const okDate = d => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d));
  let A = Object.assign({ cls: null, cur: null, plans: {} }, read(KEY)), saveOk = true, F = null, all = false;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); saveOk = true; } catch (e) { saveOk = false; } };
  const slug = (cls, n) => cls.toLowerCase() + '-chapter-' + n;
  const states = () => { const S = {}; for (const s in D.ch) { const o = read(D.ch[s].key); if (o) S[D.ch[s].key] = o; } return S; };
  const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
  function testName(t) {
    const ch = t.ch.map(n => D.ch[slug(t.cls, n)]);
    return t.secs ? 'Chapter ' + t.ch[0] + ' · ' + T.name(ch[0], t.secs) : t.ch.length > 1 ? 'Chapters ' + t.ch.join(' & ') : 'Chapter ' + t.ch[0] + ' · ' + ch[0].title;
  }
  /* skills from earlier years or chapters that the entry check found (optional: only when the student did the check) */
  function base(scope) {
    const out = []; Object.keys(scope).forEach(s => { const o = read('entry-check|' + s); if (!o || !o.done || !o.res) return;
      Object.keys(o.res).filter(k => o.res[k] === 'gap' && D.skill[k] && !out.some(b => b.id === k)).forEach(k => out.push({ id: k, t: D.skill[k], slug: s })); });
    return out;
  }
  function skillCount(id) { let n = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith('kweb-p|' + id + '|')) { const o = read(k); n += o && o.prog && o.prog.q || 0; } } } catch (e) {} return n; }

  /* ================= choosing ================= */
  function startForm(p) {
    let cls = A.cls; if (!cls) { let h = null; try { h = localStorage.getItem('mp-home-class'); } catch (e) {} cls = CLS.find(c => 'c-' + c.toLowerCase() === h) || null; }
    F = p ? { edit: p.id, cls: p.cls, test: /^own-/.test(p.id) ? 'own' : p.id, date: p.date, scope: JSON.parse(JSON.stringify(p.scope)), slots: p.slots, days: p.days.slice(), hol: !!p.hol } : { cls, test: null, date: '', scope: {}, slots: 1, days: [1, 1, 1, 1, 1, 0, 1].map(Boolean), hol: false };
    form(); scrollTo(0, 0);
  }
  const upcoming = cls => D.tests.filter(t => t.cls === cls && t.date > today());
  const radio = (name, val, on, label) => '<label class="pick"><input type="radio" name="' + name + '" value="' + esc(val) + '"' + (on ? ' checked' : '') + '><span>' + label + '</span></label>';
  const pbox = (name, val, on, label) => '<label class="pick"><input type="checkbox" name="' + name + '" value="' + esc(val) + '"' + (on ? ' checked' : '') + '><span>' + label + '</span></label>';
  function chooseTest(id) {
    F.test = id; F.scope = {}; const t = D.tests.find(x => x.id === id); F.date = '';
    if (t) { F.date = t.date; t.ch.forEach(n => { const s = slug(F.cls, n); F.scope[s] = T.defaultSecs(D.ch[s], t); }); }
  }
  function form(focus) {
    const t = D.tests.find(x => x.id === F.test), own = F.test === 'own', chosen = !!F.test, tom = T.add(today(), 1);
    let h = '<div class="box"><h2>' + (F.edit ? 'Change your plan' : 'Make your plan') + '</h2><p style="margin:0 0 16px">Choose your test. You get a plan for each day, until the day before the test.</p>' +
      '<fieldset><legend>Your class</legend><div class="row">' + CLS.map(c => radio('cls', c, F.cls === c, c)).join('') + '</div></fieldset>';
    if (F.cls) h += '<fieldset><legend>Your test</legend><div class="tests">' + upcoming(F.cls).map(x => radio('test', x.id, F.test === x.id, esc(testName(x)) + '<em>' + (x.week ? 'test week ' + x.week + ', from ' : x.wk ? 'week ' + x.wk + ', from ' : '') + nice(x.date) + '</em>')).join('') + radio('test', 'own', own, 'Another test<em>choose the chapters and the date yourself</em>') + '</div></fieldset>';
    if (chosen) {
      h += '<fieldset><legend><label for="date">Date of the test</label></legend><input class="date" type="date" id="date" value="' + esc(F.date) + '" min="' + tom + '">' +
        (t && t.week ? '<p class="tip warn">Test week ' + t.week + ' starts on ' + nice(t.date) + '. Look in your test schedule and fill in the day of your maths test.</p>' : t && t.wk ? '<p class="tip warn">This test is in week ' + t.wk + ', from ' + nice(t.date) + '. Fill in the day when your teacher tells you.</p>' : t ? '<p class="tip">This date comes from the study guide. Did your teacher change it? Then change it here too.</p>' : '') + '</fieldset>';
      if (own) h += '<fieldset><legend>Chapters in the test</legend><div class="row">' + [1, 2, 3, 4, 5, 6, 7, 8].map(n => pbox('ch', n, !!F.scope[slug(F.cls, n)], n)).join('') + '</div></fieldset>';
      const sl = Object.keys(F.scope).sort();
      if (sl.length) h += '<fieldset><legend>Paragraphs in the test</legend>' + sl.map(s => '<div class="chh">Chapter ' + D.ch[s].n + ' · ' + esc(D.ch[s].title) + '</div>' + D.ch[s].secs.map(x => '<label class="chk"><input type="checkbox" name="sec" value="' + s + '#' + x.id + '"' + (F.scope[s].includes(x.id) ? ' checked' : '') + '><span>' + x.id + ' ' + esc(x.t) + '</span></label>').join('')).join('') + '</fieldset>';
      h += '<fieldset><legend>Days you can practise</legend><div class="row">' + DN.map((d, i) => pbox('day', i, F.days[i], d)).join('') + '</div><label class="chk"><input type="checkbox" name="hol"' + (F.hol ? ' checked' : '') + '><span>Also plan tasks in the school holidays</span></label></fieldset>' +
        '<fieldset><legend>Time on a day</legend><div class="row">' + [1, 2, 3].map(n => radio('slots', n, F.slots === n, n * 15 + ' min')).join('') + '</div><p class="tip">This is extra, next to your homework. A practice test takes about 30 minutes.</p></fieldset>' +
        '<p class="tip warn" id="err" role="alert" hidden></p><div class="row" style="margin-top:10px"><button type="button" class="btn" id="go">' + (F.edit ? 'Save my plan' : 'Make my plan') + '</button>' + (F.edit ? '<button type="button" class="btn alt" id="back">Cancel</button><button type="button" class="btn alt" id="del">Delete this plan</button>' : '') + '</div>';
    }
    main.innerHTML = h + '</div>' + (!F.edit && Object.keys(A.plans).length ? '<button type="button" class="lk" id="back">← Back to my plan</button>' : '') + note();
    if (focus) { const e = main.querySelector(focus); if (e) e.focus(); }
  }
  const note = () => '<p class="note">' + (saveOk ? 'Your plan and your progress are saved in this browser on this device. Nothing is sent anywhere.' : 'This browser does not save your plan. Is private browsing on?') + '</p>';
  main.addEventListener('change', e => {
    const i = e.target; if (!F) return;
    if (i.name === 'cls') { F.cls = i.value; F.test = null; F.scope = {}; F.edit = null; form('input[name=cls]:checked'); }
    else if (i.name === 'test') { F.edit = null; chooseTest(i.value); form('input[name=test]:checked'); }
    else if (i.id === 'date') { F.date = i.value; $('#err').hidden = true; }
    else if (i.name === 'ch') { const s = slug(F.cls, i.value); if (i.checked) F.scope[s] = T.defaultSecs(D.ch[s]); else delete F.scope[s]; form('input[name=ch][value="' + i.value + '"]'); }
    else if (i.name === 'sec') { const [s, x] = i.value.split('#'), l = F.scope[s]; F.scope[s] = D.ch[s].secs.map(y => y.id).filter(y => y === x ? i.checked : l.includes(y)); }
    else if (i.name === 'day') F.days[+i.value] = i.checked;
    else if (i.name === 'hol') F.hol = i.checked;
    else if (i.name === 'slots') F.slots = +i.value;
  });
  function submit() {
    const err = m => { const e = $('#err'); e.textContent = m; e.hidden = false; }, scope = {};
    Object.keys(F.scope).sort().forEach(s => { if (F.scope[s].length) scope[s] = F.scope[s]; });
    if (!okDate(F.date)) return err('Fill in the date of your test.');
    if (F.date <= today()) return err('The test has to be after today.');
    if (T.diff(today(), F.date) > 300) return err('This date is too far away. Check the year.');
    if (!Object.keys(scope).length) return err('Choose at least one paragraph.');
    if (!F.days.some(Boolean)) return err('Choose at least one day.');
    const t = D.tests.find(x => x.id === F.test), id = F.test === 'own' ? (F.edit || 'own-' + F.cls + '-' + F.date) : F.test, old = A.plans[id];
    const ns = Object.keys(scope).map(s => D.ch[s].n), nm = testName(t || { cls: F.cls, ch: ns });
    A.cls = F.cls; A.cur = id;
    A.plans[id] = Object.assign({ hist: [], start: today() }, old, { id, cls: F.cls, name: nm, date: F.date, scope, slots: F.slots, days: F.days, hol: F.hol });
    if (old && old.now) A.plans[id].now = Object.assign(old.now, { d: old.now.d, redo: true });
    F = null; save(); show(); scrollTo(0, 0);
  }

  /* ================= the plan ================= */
  const histOf = t => ({ d: t.d, k: t.k, slug: t.slug, sec: t.sec, skill: t.skill, title: t.title });
  const snap = (P, S) => { const o = {}; Object.keys(P.scope).forEach(s => { const k = D.ch[s].key, v = S[k] || {}; o[k] = { res: v.res || {}, tests: v.tests || [] }; }); return JSON.parse(JSON.stringify(o)); };
  /* the tasks of today are chosen once a day and then stay the same */
  function sync(P, S) {
    const d = today(); let N = P.now;
    if (N) { T.tick(D, N.tasks, N.snap, S, skillCount); }
    if (N && N.d !== d) { N.tasks.filter(t => t.done).forEach(t => P.hist.push(Object.assign(histOf(t), { d: N.d }))); P.missed = N.tasks.filter(t => !t.done).length; N = null; }
    if (d >= P.date) { P.now = null; save(); return { days: [], left: [], n: 0 }; }
    if (!N || N.redo) {
      const keep = N ? N.tasks.filter(t => t.done) : [], r = T.make(D, Object.assign({}, P, { hist: P.hist.concat(keep.map(t => Object.assign(histOf(t), { d }))) }), S, d, base(P.scope));
      let list = r.days.length && r.days[0].d === d ? r.days[0].tasks.map(t => T.settle(D, P, S, t)) : [];
      if (keep.length) list = list.slice(0, Math.max(0, P.slots - keep.length));
      list.forEach(t => { if (t.k === 'skill') t.from = skillCount(t.skill); });
      P.now = N = { d, tasks: keep.concat(list), snap: N ? N.snap : snap(P, S) };
    }
    save();
    // the days after today: as if the tasks of today are done
    return T.make(D, Object.assign({}, P, { hist: P.hist.concat(N.tasks.map(t => Object.assign(histOf(t), { d }))) }), S, T.add(d, 1), base(P.scope));
  }
  /* a task from later in the plan that can be done now (the class has had the lesson) */
  const early = r => { for (const x of r.days) for (const t of x.tasks) if (t.k === 'skill' || t.sec && !(T.firstLesson(D.ch[t.slug], t.sec) > today())) return t; return null; };
  function more(P) {
    const S = states(); let t = early(sync(P, S)); if (!t) return;
    t = T.settle(D, P, S, t); if (t.k === 'skill') t.from = skillCount(t.skill);
    P.now.snap = snap(P, S); P.now.tasks.forEach(x => { x.old = 1; }); P.now.tasks.push(t);   // everything of today was done, so counting starts again
    save(); show();
  }
  const theory = t => { const ks = []; if (t.k === 'skill') ks.push(t.skill); else if (t.k === 'sec' || t.k === 'fix') D.ch[t.slug].goals.filter(g => t.goals ? t.goals.includes(g.id) : g.s === t.sec).forEach(g => (g.k || []).forEach(k => { if (!ks.includes(k)) ks.push(k); })); return ks.slice(0, 3); };
  function taskHTML(t, i, P) {
    const url = T.link(t), th = theory(t);
    return '<div class="task' + (t.done ? ' done' : '') + '"><h3>' + esc(t.title) + '</h3><p>' + esc(t.done ? 'Done. Well done!' : t.why) + '</p><div class="row">' +
      (url ? '<a class="btn' + (t.done ? ' alt' : '') + ' sm" href="' + esc(url) + '">' + (t.done ? 'Practise more' : t.got ? 'Continue' : 'Start') + '</a>' : '<button type="button" class="btn sm" data-skill="' + esc(t.skill) + '" data-v="practice">' + (t.done ? 'Practise more' : 'Start') + '</button>') +
      '<button type="button" class="btn alt sm" data-done="' + i + '">' + (t.done ? 'Not done yet' : 'I have done this') + '</button><span class="got">about ' + t.min + ' min' + (t.want && !t.done && t.k !== 'skill' ? ' · ' + (t.got || 0) + ' of ' + t.want + ' questions' : '') + '</span></div>' +
      (th.length ? '<div class="th">Need help? Theory: ' + th.map(k => '<button type="button" class="lk" data-skill="' + esc(k) + '" data-v="theory">' + esc(D.skill[k]) + '</button>').join('') + '</div>' : '') + '</div>';
  }
  const TAG = { fix: ['fix', 'Repair'], repair: ['fix', 'Repair'], skill: ['fix', 'Repair'], mock: ['mock', 'Practice test'], mix: ['mix', 'Mix'], sec: ['', 'Practise'] };
  const short = t => { const g = TAG[t.k], s = t.title.replace(/^(Practise|Repair|Practice test:|Short mix:|First repair:) /, ''); return '<li><span class="tag ' + g[0] + '">' + g[1] + '</span>' + esc(s.charAt(0).toUpperCase() + s.slice(1)) + '</li>'; };
  function weakList(P, S) {
    const o = []; Object.keys(P.scope).forEach(s => { const c = D.ch[s]; c.goals.filter(g => P.scope[s].includes(g.s)).forEach(g => { const v = T.goalState(S[c.key], g); if (v.weak) o.push({ s, g, p: v.pct, t: g.t || 'Harder and mixed questions about ' + c.secs.find(x => x.id === g.s).t }); }); });
    return o.sort((a, b) => a.p - b.p).slice(0, 5);
  }
  function show() {
    const ids = Object.keys(A.plans); let P = A.plans[A.cur];
    if (!P) { if (ids.length) { A.cur = ids[0]; P = A.plans[A.cur]; } else return startForm(); }
    F = null; const S = states(), r = sync(P, S), d = today(), left = T.diff(d, P.date), N = P.now ? P.now.tasks : [];
    const done = P.hist.length + N.filter(t => t.done).length, total = done + N.filter(t => !t.done).length + r.days.reduce((a, x) => a + x.tasks.length, 0);
    let h = '<div class="hero">' + (left > 0 ? '<div class="big">' + left + '<small>' + (left === 1 ? 'day to go' : 'days to go') + '</small></div>' : '') + '<div class="what"><b>' + esc(P.cls + ' · ' + P.name) + '</b>' + (left > 0 ? 'Test on ' : '') + nice(P.date) +
      (total ? '<div class="bar" role="img" aria-label="' + done + ' of ' + plural(total, 'task') + ' done"><i style="width:' + Math.round(100 * done / total) + '%"></i></div>' + done + ' of ' + plural(total, 'task') + ' done' : '') + '</div><div class="row">' + (left > 0 ? '<button type="button" class="btn alt sm" id="edit">Change</button>' : '') + '<button type="button" class="btn alt sm" id="new">Another test</button></div></div>';
    if (ids.length > 1) h += '<div class="row" role="group" aria-label="Your tests" style="margin-top:10px">' + ids.sort((a, b) => A.plans[a].date < A.plans[b].date ? -1 : 1).map(i => '<button type="button" class="btn sm' + (i === A.cur ? '" aria-pressed="true"' : ' alt" aria-pressed="false"') + ' data-plan="' + esc(i) + '">' + esc(A.plans[i].cls + ' ch ' + Object.keys(A.plans[i].scope).map(s => D.ch[s].n).join(' & ') + ' · ' + nice(A.plans[i].date)) + '</button>').join('') + '</div>';
    if (left <= 0) {
      h += '<div class="box" style="margin-top:14px"><h2>' + (left === 0 ? 'Today is your test. Good luck!' : 'This test is over') + '</h2><p>' + (left === 0 ? 'No new tasks today. You did ' + plural(done, 'task') + ' for this test.' : 'You did ' + plural(done, 'task') + ' for this test. Make a plan for the next one.') + '</p><div class="row"><button type="button" class="btn" id="new2">Plan my next test</button><button type="button" class="btn alt" id="del">Delete this plan</button></div></div>';
      main.innerHTML = h + note(); return;
    }
    const hol = T.holiday(D, d), nextDay = r.days.find(x => x.tasks.length), undone = N.filter(t => !t.done).length, extra = undone ? null : early(r);
    if (!/^own-/.test(P.id) && !D.tests.some(x => x.id === P.id)) h += '<p class="tip warn">The study guide has changed: this test is not in it any more, or it is about other chapters. Press “Another test” and choose again. <button type="button" class="lk" id="del">Delete this plan</button></p>';
    h += '<h2>Today, ' + nice(d) + '</h2>';
    if (P.missed) h += '<p class="tip" style="margin:0 0 10px">You did not finish ' + plural(P.missed, 'task') + ' last time. The plan has been changed so that everything still fits as well as possible.</p>';
    h += N.map((t, i) => taskHTML(t, i, P)).join('');
    if (!undone) h += '<div class="box"><b>' + (N.length ? 'You are finished for today.' : hol && !P.hol ? 'It is a school holiday (' + hol[2] + ').' : 'No tasks today.') + '</b> ' + (nextDay ? 'Your next task is on ' + nice(nextDay.d) + '.' : '') + '<div class="row" style="margin-top:10px">' + (extra ? '<button type="button" class="btn alt sm" id="more">I want to do a task now</button>' : '') + '<a class="btn alt sm" href="../daily-mix/">Do the daily mix</a></div></div>';
    const miss = r.left.filter(t => t.r === 0);
    if (miss.length) h += '<p class="tip warn">There is no time for: ' + esc([...new Set(miss.map(t => t.sec))].join(', ')) + '. Press “Change” and choose more days or more time on a day.</p>';
    const w = weakList(P, S);
    h += '<h2>Your weak skills</h2><div class="box">' + (w.length ? '<ul class="weak">' + w.map(x => '<li><span>' + esc(x.g.s + ' ' + x.t) + '</span><span class="p">' + x.p + '% right</span></li>').join('') + '</ul><p class="tip">These get extra time in your plan. The list changes when you practise.</p>' : 'Nothing found yet. When you practise, your weak skills appear here and get extra time in your plan.') + '</div>';
    // day by day: days with a task or a lesson of these chapters
    const by = {}; const at = x => by[x] = by[x] || { d: x, les: [], tasks: [] };
    r.days.forEach(x => { if (x.tasks.length) at(x.d).tasks = x.tasks; });
    Object.keys(P.scope).forEach(s => D.ch[s].lessons.forEach(l => { if (l.d > d && l.d < P.date && l.s.some(y => P.scope[s].includes(y)) && !at(l.d).les.some(y => y.d === l.d && y.t === l.t)) at(l.d).les.push(l); }));
    const rows = Object.values(by).sort((a, b) => a.d < b.d ? -1 : 1), cut = all || rows.length <= 12 ? rows : rows.slice(0, 10);
    h += '<h2>Day by day</h2><div class="box">' + cut.map(x => '<div class="day"><b>' + nice(x.d) + '</b><div><ul>' + x.tasks.map(short).join('') + '</ul>' + x.les.map(l => '<div class="cl">In class: ' + esc(l.t + (l.sub ? ' (' + l.sub + ')' : '')) + '</div>').join('') + '</div></div>').join('') +
      (cut.length < rows.length ? '<button type="button" class="lk" id="all">Show all ' + rows.length + ' days</button>' : '') + '<div class="day t"><b>' + nice(P.date) + '</b><div>Test: ' + esc(P.name) + '</div></div></div><p class="tip">The plan changes with you: skills that go well come back less often, weak skills come back more often.</p>';
    main.innerHTML = h + note();
  }

  /* ================= theory and practice of one skill, from the knowledge web ================= */
  const dlg = $('#dlg'); let sk = null;
  function openSkill(id, v) {
    if (!D.skill[id]) return; sk = { id, v }; const P = A.plans[A.cur], f = document.createElement('iframe'), c = P ? P.cls : '';
    $('#dt').textContent = D.skill[id]; $('#dsw').textContent = v === 'theory' ? 'Practise this' : 'Theory';
    f.name = [id, v, c].join('|'); f.title = (v === 'theory' ? 'Theory: ' : 'Practice: ') + D.skill[id]; f.src = '../knowledge-web/skill.html#' + [id, v, c].join('.');
    $('#df').replaceChildren(f); if (!dlg.open) dlg.showModal();
  }
  $('#skx').onclick = () => dlg.close(); $('#dsw').onclick = () => openSkill(sk.id, sk.v === 'theory' ? 'practice' : 'theory');
  dlg.addEventListener('close', () => { $('#df').replaceChildren(); if (!F) show(); });
  addEventListener('message', e => { if (e.origin === location.origin && e.data && e.data.kweb === 'go' && dlg.open) openSkill(e.data.id, e.data.view === 'theory' ? 'theory' : 'practice'); });

  main.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const P = A.plans[A.cur];
    if (b.id === 'go') submit();
    else if (b.id === 'back') { F = null; show(); }
    else if (b.id === 'edit') startForm(P);
    else if (b.id === 'new' || b.id === 'new2') startForm();
    else if (b.id === 'del') { if (confirm('Delete this plan? Your practice results stay.')) { delete A.plans[F && F.edit || A.cur]; A.cur = null; F = null; save(); show(); } }
    else if (b.id === 'all') { all = true; show(); }
    else if (b.id === 'more') more(P);
    else if (b.dataset.plan) { A.cur = b.dataset.plan; A.cls = A.plans[A.cur].cls; all = false; save(); show(); }
    else if (b.dataset.done) { const t = P.now.tasks[+b.dataset.done]; t.done = !t.done; delete t.old; if (!t.done) { t.want = (t.got || 0) + (t.want || 0); } save(); show(); const x = main.querySelector('[data-done="' + b.dataset.done + '"]'); if (x) x.focus(); }
    else if (b.dataset.skill) openSkill(b.dataset.skill, b.dataset.v);
  });
  const fresh = () => { if (!F && !dlg.open) show(); };
  addEventListener('pageshow', e => { if (e.persisted) { A = Object.assign(A, read(KEY)); fresh(); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) fresh(); });
  show();
})();
