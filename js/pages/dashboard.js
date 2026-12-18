/* Dashboard: countdown, today's tasks, band prediction, readiness */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;

  App.readiness = function () {
    const s = App.state, p = s.profile, est = s.estimates;
    // 50%: how close measured bands are to target (from a Band-4 floor); 30%: preparation volume done vs needed;
    // 20%: mock tests taken under exam conditions (3 = full credit)
    const eff = App.effectiveTargets(p, est);
    const measured = (k) => s.results.some((r) => r.skill === k && typeof r.band === 'number');
    const closeness = App.SKILLS.reduce((a, k) => a + (measured(k) ? 1 : 0.6) * App.clamp((est[k] - 4) / Math.max(0.5, eff[k] - 4), 0, 1), 0) / 4;
    const f = s.plan && s.plan.feas;
    const volume = f && f.needed ? App.clamp(App.totalMinutes() / 60 / f.needed, 0, 1) : App.clamp(App.totalMinutes() / 6000, 0, 1);
    const mocks = Math.min(1, (s.mockHistory || []).length / 3);
    return Math.round((closeness * 0.5 + volume * 0.3 + mocks * 0.2) * 100);
  };

  App.pages.dashboard = {
    render(main) {
      const s = App.state, p = s.profile;
      if (!s.plan) App.generatePlan();
      const adapted = App.maybeAdaptPlan();
      const est = s.estimates;
      const overall = App.overallBand(est);
      const left = App.daysLeft();
      const day = App.todayPlan();
      const f = App.feasibility(p, est);
      const ready = App.readiness();
      const doneMin = Math.round(s.activity[App.today()] || 0);
      const next = s.plan.days.find((d) => d.date > App.today() && !d.rest);
      const weak = App.qtypeStats().filter((x) => x.t >= 3).sort((a, b) => a.acc - b.acc).slice(0, 3);
      const dueVocab = App.vocabDueCount ? App.vocabDueCount() : 0;
      const hello = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening';
      const testOver = left < 0;

      main.innerHTML = `
        <div class="page-head"><div><h1>${hello}, ${esc(p.name)} 👋</h1><p>${testOver ? 'Your test date has passed — update it in Settings to plan your next attempt.' : left === 0 ? 'Test day! You’ve prepared for this. Good luck! 🍀' : `${left} day${left === 1 ? '' : 's'} until your ${p.testType === 'academic' ? 'Academic' : 'General Training'} test · ${App.fmtDate(p.testDate, { day: 'numeric', month: 'long', year: 'numeric' })}`}</p></div>
          <div class="row"><a class="btn" href="#/plan">🗓️ Full plan</a><a class="btn pri" href="#/mock">🏁 Mock test</a></div></div>
        ${adapted ? '<div class="callout" style="margin-bottom:16px">🔄 Your plan was re-balanced based on your latest results.</div>' : ''}
        <div class="grid g4">
          <div class="card stat"><div class="l">Predicted overall now</div><div class="v ${App.bandClass(overall, p.target.overall)}">${App.fmtBand(overall)}</div><div class="l">target ${App.fmtBand(p.target.overall)}</div></div>
          <div class="card stat"><div class="l">Projected on test day</div><div class="v ${App.bandClass(f.projOverall, p.target.overall)}">${App.fmtBand(f.projOverall)}</div><div class="l">if you follow the plan</div></div>
          <div class="card stat"><div class="l">Readiness</div><div class="v">${ready}%</div><div class="bar" style="margin-top:6px"><i style="width:${ready}%"></i></div></div>
          <div class="card stat"><div class="l">Streak</div><div class="v">🔥 ${App.streak()}</div><div class="l">${doneMin} min studied today</div></div>
        </div>
        <div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)">
          <div>
            <div class="card">
              <div class="row between"><h2>Today’s plan ${day ? `<span class="chip" style="background:${(App.PHASES[day.phase] || {}).color || '#999'}22;color:${(App.PHASES[day.phase] || {}).color || '#666'}">${day.rest ? 'Rest day' : App.PHASES[day.phase].name}</span>` : ''}</h2>
              ${day ? `<span class="muted">${day.tasks.filter((t) => t.done).length}/${day.tasks.length} done · ${day.tasks.reduce((a, t) => a + t.minutes, 0)} min</span>` : ''}</div>
              <div id="today">${day ? App.renderTasks(day) : `<p class="muted">${testOver || left === 0 ? 'No tasks scheduled.' : 'No tasks today.'}</p>`}</div>
              ${day && day.tasks.length && day.tasks.every((t) => t.done) ? '<div class="callout">🎉 All done for today! Extra time? Review your <a href="#/progress?tab=errors">error log</a> or do a <a href="#/vocab">vocab</a> session.</div>' : ''}
              ${next ? `<p class="muted" style="margin:10px 0 0">Next: <b>${App.fmtDate(next.date)}</b> — ${next.tasks.map((t) => App.SKILL_ICONS[t.skill]).join(' ')} ${next.tasks.reduce((a, t) => a + t.minutes, 0)} min</p>` : ''}
            </div>
            <div class="card"><h2>Band estimate by skill</h2>
              <div class="grid g4">${App.SKILLS.map((k) => App.bandTile(k, est[k], p.target[k])).join('')}</div>
              <p class="muted" style="margin:12px 0 0;font-size:.85rem">Estimates update after every scored practice (recent results weigh more). Mock tests under exam conditions count most.</p>
            </div>
          </div>
          <div>
            <div class="card feas ${f.status}"><h3>Plan health</h3>
              <p style="margin:0">${{ ready: 'You are already at your target level — keep sharp with mocks.', 'on-track': 'You have enough study time to reach your target.', tight: 'Achievable, but you need to follow the plan closely.', 'at-risk': 'Your target is ambitious for the time available.' }[f.status]}</p>
              <p class="muted" style="margin:6px 0 0">${f.hoursAvail} h available · ~${f.needed} h estimated need</p>
              ${f.status === 'tight' || f.status === 'at-risk' ? `<ul style="margin:8px 0 0;padding-left:18px">${App.feasibilitySuggestions(f, p).slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
            </div>
            <div class="card"><h3>Focus areas</h3>
              ${weak.length ? App.barList(weak.map((w) => ({ label: `${App.SKILL_ICONS[w.skill]} ${App.QTYPE_LABEL[w.type] || w.type}`, value: w.acc, right: `${Math.round(w.acc * 100)}%` }))) : '<p class="muted">Complete some reading and listening practice to see your weakest question types.</p>'}
              <div class="row" style="margin-top:6px">
                <a class="btn sm" href="#/vocab">🧠 ${dueVocab} cards due</a>
                <a class="btn sm" href="#/progress?tab=errors">📕 ${s.errors.filter((e) => !e.reviewed).length} errors to review</a>
              </div>
            </div>
            <div class="card"><h3>Coach tip</h3><p style="margin:0">${esc(App.coachTip())}</p></div>
          </div>
        </div>`;
      if (day) App.bindTaskChecks(App.$('#today', main), day, () => App.route());
    },
  };

  App.coachTip = function () {
    const s = App.state, p = s.profile, est = s.estimates;
    const gaps = App.SKILLS.map((k) => [k, p.target[k] - est[k]]).sort((a, b) => b[1] - a[1]);
    const [k, g] = gaps[0];
    if (!s.results.some((r) => r.diagnostic)) return 'Start with the diagnostic tasks — knowing your real level lets the plan put your time where it matters most.';
    if (g <= 0) return 'All skills are at target. Keep doing timed mocks every few days so you stay consistent under pressure.';
    const tips = {
      L: 'Listening is your biggest gap. Before each section, predict the type of answer (number, name, noun) for every gap — this alone often adds several correct answers.',
      R: 'Reading is your biggest gap. Stick to 20 minutes per passage and always guess unanswered questions — there’s no penalty.',
      W: 'Writing is your biggest gap. Always spend 5 minutes planning Task 2, and make sure every Task 1 has a clear overview.',
      S: 'Speaking is your biggest gap. Record one Part 2 answer daily and listen back — aim for the full 2 minutes without long pauses.',
    };
    return tips[k];
  };
})();
