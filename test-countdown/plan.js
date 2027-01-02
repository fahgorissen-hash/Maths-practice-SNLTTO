/* Test countdown: the planning rules, without any screen. index.html shows the result, _src/tests/countdown.js tests it.
   One task = about 15 minutes, a practice test = about 30. The plan for today is kept for the whole day; the days after it are
   made again on every visit, from what the student has done and from the learning goals that are still weak.

   Order of a plan:  paragraphs (the first time soon after the lesson, then again with days in between)
                     -> practice test a few days before the test -> repair what went wrong -> a short mix on the last day.
   A paragraph is never planned before the class has had the first lesson about it. */
(function (root) {
  'use strict';
  const DAY = 864e5;
  const num = iso => Date.parse(iso + 'T00:00:00Z') / DAY, iso = n => new Date(n * DAY).toISOString().slice(0, 10);
  const add = (d, n) => iso(num(d) + n), diff = (a, b) => num(b) - num(a), dow = d => (new Date(d + 'T00:00:00Z').getUTCDay() + 6) % 7;   // Monday = 0

  const holiday = (D, d) => (D.holidays || []).find(h => d >= h[0] && d <= h[1]) || null;

  /* ---- what is in the test ---- */
  function firstLesson(ch, sec) { const l = ch.lessons.find(l => !l.rev && l.s.includes(sec)); return l ? l.d : null; }
  /* paragraphs that count without the student choosing: the ones from the study guide test, otherwise the ones with a lesson */
  function defaultSecs(ch, test) {
    if (test && test.secs) return test.secs.filter(s => ch.secs.some(x => x.id === s));
    const dated = ch.lessons.some(l => !l.rev), all = ch.secs.map(s => s.id);
    const undated = !dated || ch.n <= 2;   // chapters 1 and 2: the lesson lists have no dates for the first weeks
    return undated ? all : all.filter(s => firstLesson(ch, s));
  }

  /* ---- what the student can do already (st = the saved state of the chapter page) ---- */
  function goalState(st, g) {
    const r = st && st.res && st.res[g.id] || [], w = r.slice(-6), pct = w.length ? Math.round(100 * w.reduce((a, b) => a + b, 0) / w.length) : null;
    return { n: r.length, pct, weak: r.length >= 3 && pct < 80, bad: r.length >= 3 && pct < 55, good: r.length >= 3 && pct >= 80 };   // same border as "Mastered" on the chapter page
  }
  function secState(ch, st, sec) {
    const gs = ch.goals.filter(g => g.s === sec), main = gs.filter(g => !g.x), use = main.length ? main : gs, S = use.map(g => goalState(st, g));
    const seen = S.filter(s => s.n >= 3).length, weak = gs.filter(g => goalState(st, g).weak).sort((a, b) => goalState(st, a).pct - goalState(st, b).pct);
    const state = S.some(s => s.bad) ? 'weak' : seen * 2 < use.length || !seen ? 'new' : S.every(s => s.good) ? 'good' : 'ok';
    return { state, weak, need: { weak: 3, new: 3, ok: 2, good: 1 }[state] };
  }

  /* ---- how many answers were given since the snapshot (the page keeps the last 30 per goal) ---- */
  function newAnswers(old, now) {
    old = old || []; now = now || [];
    if (now.length < old.length) return now.length;            // "start again" on the chapter page
    if (now.length > old.length && old.length < 30 && now.length < 30) return now.length - old.length;
    for (let k = 0; k <= old.length; k++) { const a = old.slice(k); if (now.length - a.length >= 0 && now.length - a.length <= k + 30 - old.length && a.every((v, i) => now[i] === v)) return now.length - a.length; }
    return now.length;
  }

  /* ---- tasks ---- */
  const secId = t => t.slug + '#' + t.sec;
  const goalsOf = (ch, secs) => ch.goals.filter(g => !g.x && secs.includes(g.s));
  function practice(D, S, slug, sec, again) {
    const ch = D.ch[slug], s = ch.secs.find(x => x.id === sec), q = secState(ch, S[ch.key], sec), t = { k: 'sec', slug, sec, min: 15, want: 8 };
    if (q.weak.length) { const w = q.weak.slice(0, 2); return Object.assign(t, { k: 'fix', goals: w.map(g => g.id), title: 'Repair ' + sec + ' ' + s.t, why: 'Still weak: ' + w.map(g => g.t || 'harder and mixed questions').join('; ') + '.' }); }
    if (q.state === 'good') { const g = goalsOf(ch, [sec]); return Object.assign(t, { goals: g.map(x => x.id), title: 'Keep ' + sec + ' ' + s.t + ' fresh', why: 'You know this already. A few questions keep it that way.' }); }
    return Object.assign(t, { title: (again ? 'Practise ' + sec + ' ' + s.t + ' again' : 'Practise ' + sec + ' ' + s.t), why: again ? 'Coming back to it after a few days helps you remember.' : 'Start at your own level. The questions get harder when you do well.' });
  }
  /* 'chapter 4', '6.1 – 6.2' or '6.1, 6.3' */
  function name(ch, secs) {
    const i = secs.map(s => ch.secs.findIndex(x => x.id === s)), row = i.length > 1 && i.every((v, j) => !j || v === i[j - 1] + 1);
    return secs.length === ch.secs.length ? 'chapter ' + ch.n : row ? secs[0] + ' – ' + secs[secs.length - 1] : secs.join(', ');
  }
  function mix(D, slug, secs, n) {
    const ch = D.ch[slug]; const g = goalsOf(ch, secs);
    return { k: 'mix', slug, secs, goals: g.map(x => x.id), min: n > 10 ? 30 : 15, want: n > 10 ? 20 : 8, title: (n > 10 ? 'Practice test: ' : 'Short mix: ') + name(ch, secs), why: n > 10 ? 'Do about 20 mixed questions without your notes. You will see what still goes wrong.' : 'A few questions about everything. Then stop: you are ready.' };
  }
  function mock(D, slug, secs) {
    const ch = D.ch[slug];   // the page's own test asks about every paragraph, so it only fits when they are all in the test
    if (ch.secs.every(s => s.x || secs.includes(s.id))) return { k: 'mock', slug, min: 30, title: 'Practice test: chapter ' + ch.n, why: '24 mixed questions, no hints. You will see what still goes wrong.' };
    return Object.assign(mix(D, slug, secs, 20), { k: 'mock' });
  }

  /* ---- the plan from day `from` on ----
     P = {date, start, slots: tasks per day, days: [bool x7], hol: also in school holidays, scope: {slug: [sec, ..]}, hist: [{d, k, slug, sec, skill}]}
     S = {key: saved state}, base = skills from earlier years that the entry check found ([{id, t, slug}])
     gives {days: [{d, tasks}], left: [tasks that do not fit], n: number of days to work} */
  function make(D, P, S, from, base) {
    const days = []; for (let d = from; d < P.date; d = add(d, 1)) if (P.days[dow(d)] && (P.hol || !holiday(D, d))) days.push({ d, tasks: [], free: P.slots });
    const n = days.length, left = [], slugs = Object.keys(P.scope).filter(s => P.scope[s].length), out = { days, left, n };
    if (!n || !slugs.length) return out;
    const hist = P.hist || [], idx = d => { const i = days.findIndex(x => x.d >= d); return i < 0 ? n : i; };
    const put = (i, t, size) => { days[i].tasks.push(t); days[i].free -= size || 1; };
    const taught = {}, last = {};
    slugs.forEach(sl => P.scope[sl].forEach(s => { const a = firstLesson(D.ch[sl], s); taught[sl + '#' + s] = a; }));
    slugs.forEach(sl => { last[sl] = D.ch[sl].lessons.filter(l => !l.rev && l.s.some(s => P.scope[sl].includes(s)) && l.d < P.date).map(l => l.d).pop() || from; });

    // 1. practice tests: a few days before the test, but after the last lesson of that chapter
    let end = n - 1, first = n;   // end = last day that can still hold a practice test
    const todo = slugs.filter(sl => !hist.some(h => h.k === 'mock' && h.slug === sl && diff(h.d, P.date) <= 9));
    if (todo.length && !(n === 1 && P.slots < 2)) {
      let at = n >= 5 ? n - 3 : n >= 2 ? n - 2 : 0;
      const fresh = slugs.reduce((a, sl) => a + P.scope[sl].filter(s => !hist.some(h => h.slug === sl && h.sec === s)).length, 0);
      if (n >= 5 && (at - todo.length + 1) * P.slots < fresh) at = n - 2;   // little time: every paragraph once is more important than a day for repairs
      for (const sl of todo.slice().sort((a, b) => last[b] < last[a] ? -1 : last[b] > last[a] ? 1 : D.ch[b].n - D.ch[a].n)) {
        let i = Math.max(at, Math.min(idx(last[sl]), n - 1));
        while (i < end && days[i].free < P.slots) i++;
        if (days[i].free < P.slots) { i = at; while (i > 0 && days[i].free < P.slots) i--; }
        if (days[i].free < P.slots) continue;
        put(i, mock(D, sl, P.scope[sl]), Math.min(2, P.slots)); first = Math.min(first, i); at = Math.max(0, i - 1);
      }
    }
    // 2. the last day: a short mix (not when a practice test had to go there)
    if (days[n - 1].free === P.slots) slugs.slice(-Math.max(1, P.slots)).forEach(sl => put(n - 1, mix(D, sl, P.scope[sl], 8)));
    // 3. skills from before this chapter come first, one a day at most
    (base || []).filter(b => !hist.some(h => h.k === 'skill' && h.skill === b.id)).slice(0, 4).forEach(b => {
      const i = days.findIndex((x, j) => j < Math.max(1, n - 2) && x.free > 0 && !x.tasks.length); if (i < 0) return;
      put(i, { k: 'skill', skill: b.id, slug: b.slug, min: 15, want: 6, title: 'First repair: ' + b.t, why: 'Your entry check showed that you need this for chapter ' + D.ch[b.slug].n + '.' });
    });
    // 4. the paragraphs, in rounds: everything once, the weakest first, then again with days in between
    const rounds = [];
    slugs.forEach(sl => P.scope[sl].forEach(sec => {
      const ch = D.ch[sl], q = secState(ch, S[ch.key], sec), mine = hist.filter(h => h.slug === sl && h.sec === sec), done = mine.length, id = sl + '#' + sec;
      let rest = Math.max(q.need - done, q.state === 'weak' || q.weak.length ? 1 : 0);
      const a = taught[id] && taught[id] > P.start ? taught[id] : P.start, base = done ? mine[done - 1].d : a, stop = P.date;
      const fr = done ? { 1: [.6], 2: [.4, .8], 3: [.3, .55, .8] }[rest] : { 1: [.6], 2: [0, .6], 3: [0, .4, .8] }[rest];
      const span = Math.max(0, diff(base, stop) - 2);
      for (let r = 0; r < rest; r++) rounds.push({ sl, sec, id, r: r + (done ? 1 : 0), first: !r, again: r + done > 0, w: { weak: 0, new: 1, ok: 2, good: 3 }[q.state], ideal: add(base, Math.round(fr[r] * span)), from: a });
    }));
    // everything once, and the first repair of every weak paragraph; the repairs go first when there is room for both
    const firstFix = x => !x.w && x.first, must = rounds.filter(x => !x.r || firstFix(x)).length, room = days.slice(0, -1).reduce((a, x) => a + x.free, 0) >= must;
    const turn = x => firstFix(x) && room ? -1 : x.r - (x.r && !x.w ? .5 : 0);
    rounds.sort((x, y) => turn(x) - turn(y) || (x.ideal < y.ideal ? -1 : x.ideal > y.ideal ? 1 : 0) || x.w - y.w || (x.id < y.id ? -1 : 1));
    for (const s of rounds) {
      const lo = idx(s.from), hi = s.r && n > 1 ? n - 2 : n - 1, want = Math.max(lo, idx(s.ideal)), ok = i => i >= lo && i <= hi && days[i].free > 0 && !days[i].tasks.some(t => secId(t) === s.id);
      const same = days.map((x, i) => x.tasks.some(t => secId(t) === s.id) ? i : -1).filter(i => i >= 0), min = same.length ? Math.max(...same) + (n > 6 ? 2 : 1) : 0;
      let i = -1; for (let j = Math.max(want, min); j <= hi; j++) if (ok(j)) { i = j; break; }
      if (i < 0) for (let j = Math.min(want, hi); j >= Math.max(lo, min); j--) if (ok(j)) { i = j; break; }
      const t = practice(D, S, s.sl, s.sec, s.again); if (i < 0) left.push(Object.assign(t, { r: s.r })); else put(i, t);
    }
    // 5. free places between the practice test and the test: repair
    if (first < n - 1) for (let i = first + 1; i < n - 1; i++) if (!days[i].tasks.length) put(i, { k: 'repair', min: 15, title: 'Repair what went wrong in the practice test', why: 'This becomes exact after your practice test.', slug: slugs[0] });
    return out;
  }

  /* 'repair' has no paragraph yet; on the day itself it becomes the weakest paragraph */
  function settle(D, P, S, t) {
    if (t.k !== 'repair') return t;
    let best = null;
    Object.keys(P.scope).forEach(sl => P.scope[sl].forEach(sec => { const ch = D.ch[sl], q = secState(ch, S[ch.key], sec), p = q.weak.length ? goalState(S[ch.key], q.weak[0]).pct : q.state === 'new' ? 60 : q.state === 'ok' ? 85 : 100; if (!best || p < best.p) best = { p, sl, sec }; }));
    return practice(D, S, best.sl, best.sec, true);
  }

  /* the address of a task on the practice site; the chapter page reads what comes after #plan: */
  function link(t) {
    if (t.k === 'skill') return null;
    return '../' + t.slug + '/#plan:' + (t.k === 'mock' && !t.goals ? 'test' : t.goals && t.goals.length ? 'goals=' + t.goals.join(',') : t.sec);
  }

  /* tick the tasks of today that are finished. snap = {key: {res, tests}} from the moment the task was planned */
  function tick(D, tasks, snap, S, skillCount) {
    const used = {}; let hit = false;
    tasks.filter(t => !t.old).sort((a, b) => (a.goals ? a.goals.length : 99) - (b.goals ? b.goals.length : 99)).forEach(t => {
      if (t.k === 'skill') { if (!t.done && skillCount && skillCount(t.skill) - (t.from || 0) >= t.want) t.done = hit = true; return; }
      const ch = D.ch[t.slug]; if (!ch) return; const now = S[ch.key] || {}, old = snap && snap[ch.key] || {};
      if (t.k === 'mock' && !t.goals) { if (!t.done && JSON.stringify(now.tests || []) !== JSON.stringify(old.tests || []) && (now.tests || []).length) t.done = hit = true; return; }
      const gs = t.goals || ch.goals.filter(g => g.s === t.sec).map(g => g.id); let c = 0;
      gs.forEach(g => { const k = ch.key + g, free = newAnswers((old.res || {})[g], (now.res || {})[g]) - (used[k] || 0), take = Math.min(free, t.want - c); if (take > 0) { used[k] = (used[k] || 0) + take; c += take; } });
      t.got = c; if (!t.done && c >= t.want) t.done = hit = true;
    });
    return hit;
  }
  root.TCP = { holiday, name, add, diff, dow, firstLesson, defaultSecs, goalState, secState, newAnswers, make, settle, link, tick };
})(typeof window === 'undefined' ? module.exports : window);
