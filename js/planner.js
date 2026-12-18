/* BandUp IELTS Coach — personalised, adaptive study-plan engine */
(function () {
  'use strict';
  const App = window.App;
  const SK = App.SKILLS;

  const QTYPE_LABEL = {
    tfng: 'True / False / Not Given', ynng: 'Yes / No / Not Given', heading: 'Matching Headings', mcq: 'Multiple Choice',
    completion: 'Sentence / Summary / Note Completion', match: 'Matching Information', short: 'Short Answer',
  };
  App.QTYPE_LABEL = QTYPE_LABEL;
  const READING_TYPES = ['tfng', 'heading', 'mcq', 'completion', 'match', 'ynng'];
  const LISTENING_TYPES = ['completion', 'mcq', 'match'];
  const ESSAY_TYPES = ['opinion', 'discussion', 'problem', 'advdis', 'twopart'];
  const ESSAY_LABEL = { opinion: 'Opinion (agree/disagree)', discussion: 'Discuss both views', problem: 'Problem & solution', advdis: 'Advantages & disadvantages', twopart: 'Two-part question' };
  App.ESSAY_LABEL = ESSAY_LABEL;
  const GRAMMAR_TOPICS = ['Articles & countability', 'Subject–verb agreement', 'Tenses for data & trends', 'Complex sentences & relative clauses', 'Conditionals', 'Comparatives & superlatives', 'Prepositions & collocations', 'Punctuation & run-on sentences', 'Passive voice', 'Linking & cohesion'];
  const VOCAB_TOPICS = ['Education', 'Environment', 'Technology', 'Health', 'Work & economy', 'Society & culture', 'Cities & transport', 'Government & law', 'Media & advertising', 'Science & research', 'Describing data'];

  /** Hours needed to gain half a band, by starting level (research and teacher consensus: higher bands take longer). */
  const hoursPerHalfBand = (b) => (b < 5 ? 50 : b < 6 ? 60 : b < 7 ? 75 : 100);
  // focused hours on ONE skill to lift that skill by half a band (overall moves when all four move)
  const SKILL_SHARE = 0.3;

  /**
   * Per-skill targets that together reach the overall target. If the minimum per-skill
   * scores average below the overall target, raise the skills that are cheapest to lift
   * (smallest remaining gap; Listening/Reading first on ties, as they respond fastest to practice).
   */
  App.effectiveTargets = function (profile, est) {
    const eff = {};
    SK.forEach((k) => (eff[k] = profile.target[k]));
    const order = { L: 0, R: 1, S: 2, W: 3 };
    let guard = 0;
    while (App.overallBand(eff) < profile.target.overall && guard++ < 20) {
      const k = SK.filter((x) => eff[x] < 9).sort((a, b) => (eff[a] - est[a]) - (eff[b] - est[b]) || order[a] - order[b])[0];
      eff[k] += 0.5;
    }
    return eff;
  };

  App.feasibility = function (profile, est) {
    profile = Object.assign({}, profile, { target: Object.assign({}, profile.target, App.effectiveTargets(profile, est)) });
    const today = App.today();
    const totalDays = Math.max(0, App.daysBetween(today, profile.testDate));
    let studyDays = 0;
    for (let i = 0; i < totalDays; i++) if (profile.studyDays.includes(App.parseDate(App.addDays(today, i)).getDay())) studyDays++;
    const hoursAvail = (studyDays * profile.minutesPerDay) / 60;
    let needed = 0;
    const gaps = {};
    SK.forEach((k) => {
      const g = Math.max(0, profile.target[k] - est[k]);
      gaps[k] = g;
      // skills improve in parallel but each needs its own focused hours; take 45% of each skill's raw requirement
      needed += (g / 0.5) * hoursPerHalfBand(est[k]) * SKILL_SHARE;
    });
    const overallNow = App.overallBand(est);
    const overallGap = Math.max(0, profile.target.overall - overallNow);
    needed = Math.max(needed, (overallGap / 0.5) * hoursPerHalfBand(overallNow));
    needed = Math.round(needed);
    const ratio = needed === 0 ? 9 : hoursAvail / needed;
    const status = needed === 0 ? 'ready' : ratio >= 1.05 ? 'on-track' : ratio >= 0.7 ? 'tight' : 'at-risk';
    // projected band per skill: progress proportional to share of hours
    const proj = {};
    const weights = App.skillWeights(profile, est);
    const wsum = SK.reduce((a, k) => a + weights[k], 0);
    SK.forEach((k) => {
      const hrs = hoursAvail * 0.85 * (weights[k] / wsum);
      const gain = (hrs / (hoursPerHalfBand(est[k]) * SKILL_SHARE)) * 0.5;
      proj[k] = Math.min(9, App.roundHalf(est[k] + Math.min(gain, Math.max(gaps[k] + 0.5, 0.5))));
    });
    const suggestions = [];
    if (status === 'tight' || status === 'at-risk') {
      const minNeeded = studyDays ? Math.ceil((needed * 60) / studyDays / 5) * 5 : null;
      if (minNeeded && minNeeded <= 360) suggestions.push(`Increase study time to about ${minNeeded} minutes per study day.`);
      const extraDays = Math.ceil(((needed - hoursAvail) * 60) / Math.max(30, profile.minutesPerDay) * (7 / Math.max(1, profile.studyDays.length)));
      if (extraDays > 0) suggestions.push(`Or move your test about ${Math.ceil(extraDays / 7)} week(s) later.`);
      suggestions.push('Add extra study days per week — consistency beats long weekend sessions.');
      if (status === 'at-risk') suggestions.push('Consider a stepping-stone target (half a band lower) and re-take after.');
    }
    return { totalDays, studyDays, hoursAvail: Math.round(hoursAvail), needed, status, gaps, proj, projOverall: App.overallBand(proj), overallNow, eff: profile.target };
  };

  /** Relative weight of each skill in the daily allocation. */
  App.skillWeights = function (profile, est) {
    const w = {};
    const eff = App.effectiveTargets(profile, est);
    SK.forEach((k) => {
      const gap = Math.max(0, eff[k] - est[k]);
      let x = 1 + gap * 2.2;
      if (profile.weak && profile.weak.includes(k)) x += 0.5;
      if (k === 'W') x += 0.25; // writing is the hardest skill to move for most candidates
      w[k] = x;
    });
    return w;
  };

  function weakestTypes(skill, list) {
    const stats = App.qtypeStats(skill);
    return list
      .map((t) => { const s = stats.find((x) => x.type === t); return { t, acc: s && s.t >= 3 ? s.acc : 0.55, n: s ? s.t : 0 }; })
      .sort((a, b) => a.acc - b.acc || a.n - b.n)
      .map((x) => x.t);
  }

  function phaseOf(i, n) {
    const f = n <= 1 ? 0 : i / (n - 1);
    if (n >= 8 && i >= n - 2) return 'review';
    if (f < 0.25) return 'foundation';
    if (f < 0.65) return 'building';
    if (f < 0.9) return 'simulation';
    return 'review';
  }
  App.PHASES = {
    foundation: { name: 'Diagnose & Foundation', color: '#6366f1', desc: 'Learn the format and a reliable strategy for every question type, fix core grammar, build topic vocabulary.' },
    building: { name: 'Skill Building', color: '#0ea5e9', desc: 'Targeted drills on your weakest question types and essay types, with feedback after every attempt.' },
    simulation: { name: 'Exam Simulation', color: '#f59e0b', desc: 'Timed sections under real conditions and regular full mock tests to build stamina and timing.' },
    review: { name: 'Final Review & Taper', color: '#10b981', desc: 'Error-log review, weak spots, test-day routine. Lighter load so you arrive fresh.' },
  };

  function task(skill, title, minutes, link, detail) {
    return { id: App.uid(), skill, title, minutes: Math.round(minutes), link, detail: detail || '', done: false };
  }

  function skillTask(k, phase, min, ctx) {
    const rot = ctx.rot;
    if (k === 'R') {
      const types = ctx.rTypes;
      const t = types[rot.R++ % Math.min(3, types.length)];
      if (phase === 'foundation') return task('R', `Reading strategy + practice: ${QTYPE_LABEL[t]}`, min, `#/reading?focus=${t}`, 'Read the strategy card first, then do the passage untimed and study every explanation.');
      if (phase === 'building') return task('R', `Reading drill: ${QTYPE_LABEL[t]} (aim for 20 min per passage)`, min, `#/reading?focus=${t}`, 'Time yourself loosely; log every mistake and why you made it.');
      return task('R', 'Timed reading passage — exam conditions', min, '#/reading?mode=exam', '20 minutes, no dictionary, transfer answers carefully.');
    }
    if (k === 'L') {
      const t = ctx.lTypes[rot.L++ % ctx.lTypes.length];
      if (phase === 'foundation') return task('L', `Listening practice: ${QTYPE_LABEL[t]} (replay allowed)`, min, `#/listening?focus=${t}`, 'Predict the answer type before listening; then check the transcript for anything you missed.');
      if (phase === 'building') return task('L', `Listening drill: ${QTYPE_LABEL[t]} — one play, then review transcript`, min, `#/listening?focus=${t}&mode=exam`, '');
      return task('L', 'Listening section — exam mode (audio plays once)', min, '#/listening?mode=exam', '');
    }
    if (k === 'W') {
      const n = rot.W++;
      const et = ctx.essayTypes[n % ctx.essayTypes.length];
      if (phase === 'foundation') {
        return n % 2 === 0
          ? task('W', `Study Task 2 structure: ${ESSAY_LABEL[et]} → write an outline + intro`, min, `#/writing?task=2&type=${et}`, 'Read the structure & model answer, then plan an essay in 5 minutes and write the introduction.')
          : task('W', ctx.academic ? 'Study Task 1: describing charts → write an overview + 1 body paragraph' : 'Study Task 1: letter tone & structure → write a full letter', min, '#/writing?task=1', '');
      }
      if (phase === 'building' || min < 55) {
        return n % 3 === 2 && min >= 20
          ? task('W', ctx.academic ? 'Write Task 1 report (20 min, 150+ words)' : 'Write Task 1 letter (20 min, 150+ words)', min, '#/writing?task=1&timed=1', 'Get the automatic analysis and fix the top 2 issues in a rewrite.')
          : task('W', `Write Task 2 essay — ${ESSAY_LABEL[et]} (40 min, 250+ words)`, min, `#/writing?task=2&type=${et}&timed=1`, 'Plan 5 min · write 30 min · check 5 min. Then review the feedback.');
      }
      return task('W', 'Full writing paper: Task 1 + Task 2 (60 min)', min, '#/writing?full=1', 'Start with Task 2 if you tend to run out of time.');
    }
    if (k === 'S') {
      const n = rot.S++;
      if (phase === 'simulation' || phase === 'review') return task('S', 'Full speaking test (Parts 1-3, recorded)', min, '#/speaking?part=full', 'Listen back and note 3 things to improve.');
      const part = ['1', '2', '3'][n % 3];
      const label = { 1: 'Part 1 — everyday topics, extend every answer', 2: 'Part 2 — cue card: 1 min prep, 2 min talk', 3: 'Part 3 — abstract discussion, justify & compare' }[part];
      return task('S', `Speaking ${label}`, min, `#/speaking?part=${part}`, 'Record yourself; aim for no long pauses and use 2-3 topic words.');
    }
    if (k === 'V') {
      const topic = VOCAB_TOPICS[rot.V++ % VOCAB_TOPICS.length];
      return task('V', `Vocabulary: spaced-repetition review + new words (${topic})`, min, '#/vocab', 'Say each word in a sentence of your own.');
    }
    if (k === 'G') {
      const topic = GRAMMAR_TOPICS[rot.G++ % GRAMMAR_TOPICS.length];
      return task('G', `Grammar drill: ${topic}`, min, '#/grammar', '');
    }
    return task(k, 'Practice', min, '#/dashboard');
  }

  /**
   * Build the plan from `start` (default today) to the day before the test.
   * Completed days before `start` are kept when regenerating.
   */
  App.generatePlan = function (opts) {
    opts = opts || {};
    const s = App.state;
    const p = s.profile;
    const est = Object.assign({}, s.estimates);
    const start = opts.start || App.today();
    const academic = p.testType === 'academic';
    const kept = s.plan && opts.keepHistory ? s.plan.days.filter((d) => d.date < start) : [];
    const dates = [];
    const span = Math.max(0, App.daysBetween(start, p.testDate));
    for (let i = 0; i < span; i++) {
      const d = App.addDays(start, i);
      dates.push({ date: d, study: p.studyDays.includes(App.parseDate(d).getDay()) });
    }
    // ensure at least one study day
    if (dates.length && !dates.some((d) => d.study)) dates.forEach((d) => (d.study = true));
    const studyDates = dates.filter((d) => d.study);
    const n = studyDates.length;
    const weights = App.skillWeights(p, est);
    const ctx = {
      academic,
      rot: { R: 0, L: 0, W: 0, S: 0, V: 0, G: 0 },
      rTypes: weakestTypes('R', READING_TYPES.filter((t) => academic || t !== 'ynng')),
      lTypes: weakestTypes('L', LISTENING_TYPES),
      essayTypes: ESSAY_TYPES,
    };
    const bank = { L: 0, R: 0, W: 0, S: 0 };
    const minutes = p.minutesPerDay;
    const hasDiagnostic = s.results.some((r) => r.diagnostic) || opts.skipDiagnostic;
    let lastMock = -99;
    const days = [];
    let diagQueue = hasDiagnostic ? [] : [
      task('L', 'Diagnostic: Listening section (exam mode)', 15, '#/listening?mode=exam&diag=1', 'Your real starting level replaces the estimate.'),
      task('R', 'Diagnostic: Reading passage (20 min, timed)', 20, '#/reading?mode=exam&diag=1', ''),
      task('W', 'Diagnostic: Writing Task 2 essay (40 min)', 40, '#/writing?task=2&timed=1&diag=1', ''),
      task('S', 'Diagnostic: Speaking test (Parts 1-3)', 15, '#/speaking?part=full&diag=1', ''),
    ];

    studyDates.forEach((d, i) => {
      const phase = phaseOf(i, n);
      const tasks = [];
      let left = minutes;
      // 1) diagnostic first
      while (diagQueue.length && (left >= diagQueue[0].minutes || tasks.length === 0)) {
        const t = diagQueue.shift();
        tasks.push(t);
        left -= t.minutes;
      }
      const isLast2 = i >= n - 2 && n >= 4;
      // 2) mock tests
      const mockGap = phase === 'simulation' ? (n > 40 ? 6 : 5) : phase === 'building' ? 14 : 99;
      const canMock = !tasks.length && n >= 6 && !isLast2 && !(i > 0 && studyDates[i - 1]._mockB);
      const wantMock = canMock && (((phase === 'simulation' || phase === 'building') && i - lastMock >= mockGap) || (phase === 'review' && i - lastMock >= 4));
      if (wantMock) {
        lastMock = i;
        if (minutes >= 150) tasks.push(task('M', 'Full mock test: Listening → Reading → Writing (+ Speaking)', Math.min(minutes, 175), '#/mock', 'Simulate the real test: one sitting, no breaks, no phone.'));
        else {
          tasks.push(task('M', 'Mock test part A: Listening + Reading (timed)', Math.min(minutes, 90), '#/mock?part=LR', ''));
          d._mockB = true;
        }
        left -= tasks[tasks.length - 1].minutes;
        if (left >= 20) tasks.push(task('T', 'Review the mock: log every error and its reason', Math.min(left, 25), '#/progress?tab=errors'));
        days.push({ date: d.date, phase, tasks });
        return;
      }
      if (i > 0 && studyDates[i - 1]._mockB) {
        tasks.push(task('M', 'Mock test part B: Writing (60 min) + Speaking', Math.min(minutes, 75), '#/mock?part=WS', ''));
        left -= tasks[tasks.length - 1].minutes;
      }
      // 3) taper days
      if (isLast2) {
        const last = i === n - 1;
        tasks.push(task('T', last ? 'Test-day checklist & strategy refresh' : 'Review your error log — top 3 recurring mistakes', last ? 15 : 25, last ? '#/tips?sec=testday' : '#/progress?tab=errors'));
        tasks.push(task('V', 'Light vocabulary review (due cards only)', 15, '#/vocab'));
        tasks.push(task('S', last ? 'Speaking warm-up: Part 1 (keep it light)' : 'One cue card + one Part 3 discussion', last ? 10 : 20, last ? '#/speaking?part=1' : '#/speaking?part=2'));
        if (!last && minutes >= 75) tasks.push(task('W', 'Plan (don’t write) 3 Task 2 essays in 5 min each', 20, '#/writing?task=2'));
        days.push({ date: d.date, phase, tasks, light: true });
        return;
      }
      // 4) regular allocation: vocab + grammar + weighted skills
      if (left >= 25) {
        const v = Math.max(10, Math.round((minutes * 0.12) / 5) * 5);
        tasks.push(skillTask('V', phase, Math.min(v, 25), ctx));
        left -= tasks[tasks.length - 1].minutes;
      }
      const grammarDay = phase === 'foundation' ? i % 2 === 0 : i % 4 === 1;
      if (grammarDay && left >= 30) {
        tasks.push(skillTask('G', phase, 10 + (minutes >= 120 ? 5 : 0), ctx));
        left -= tasks[tasks.length - 1].minutes;
      }
      const wsum = SK.reduce((a, k) => a + weights[k], 0);
      SK.forEach((k) => (bank[k] += (left * weights[k]) / wsum));
      const MIN_BLOCK = { L: 20, R: 20, W: 25, S: 15 };
      let guard = 0;
      while (left >= 15 && guard++ < 8) {
        const k = SK.filter((x) => MIN_BLOCK[x] <= left).sort((a, b) => bank[b] - bank[a])[0];
        if (!k) break;
        let m = Math.max(MIN_BLOCK[k], Math.round(bank[k] / 5) * 5);
        if (k === 'W' && m >= 35 && m < 45 && left >= 45) m = 45;
        m = Math.min(m, left, k === 'W' ? 65 : 45);
        if (m < 15) break;
        tasks.push(skillTask(k, phase, m, ctx));
        bank[k] -= m;
        left -= m;
      }
      // give small leftovers to the last skill block instead of wasting them
      const lastSkill = tasks.slice().reverse().find((t) => SK.includes(t.skill));
      if (left >= 5 && lastSkill) lastSkill.minutes += left;
      days.push({ date: d.date, phase, tasks });
    });

    // rest days get a tiny optional task so the habit survives
    dates.filter((d) => !d.study).forEach((d) => {
      days.push({ date: d.date, phase: 'rest', rest: true, tasks: [task('V', 'Optional: 10-minute vocabulary review', 10, '#/vocab')] });
    });
    days.sort((a, b) => (a.date < b.date ? -1 : 1));
    // fill rest-day phase from neighbours
    days.forEach((d, i) => { if (d.phase === 'rest') { const nb = days.slice(i).find((x) => x.phase !== 'rest') || days[i - 1]; d.restPhase = nb ? nb.phase : 'review'; } });

    s.plan = { generatedAt: Date.now(), basedOn: Object.assign({}, est), days: kept.concat(days) };
    s.plan.feas = App.feasibility(p, est);
    App.save();
    return s.plan;
  };

  App.todayPlan = function () {
    const plan = App.state.plan;
    return plan ? plan.days.find((d) => d.date === App.today()) : null;
  };

  /** Regenerate automatically if estimates moved a lot or the plan is a week old. */
  App.maybeAdaptPlan = function () {
    const s = App.state;
    if (!s.plan || !s.profile) return false;
    const based = s.plan.basedOn || {};
    const moved = SK.some((k) => Math.abs((s.estimates[k] || 0) - (based[k] || 0)) >= 0.5);
    const old = Date.now() - s.plan.generatedAt > 7 * 86400000;
    if (moved || old) {
      // keep today's ticked tasks
      const today = App.todayPlan();
      App.generatePlan({ keepHistory: true, start: today && today.tasks.some((t) => t.done) ? App.addDays(App.today(), 1) : App.today() });
      if (today && today.tasks.some((t) => t.done) && !s.plan.days.find((d) => d.date === today.date)) { s.plan.days.push(today); s.plan.days.sort((a, b) => (a.date < b.date ? -1 : 1)); App.save(); }
      return true;
    }
    return false;
  };
})();
