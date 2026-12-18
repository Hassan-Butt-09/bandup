/* Full plan view: phases, weekly calendar, feasibility, strategy explanation */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;

  App.pages.plan = {
    render(main) {
      const s = App.state, p = s.profile;
      if (!s.plan) App.generatePlan();
      const plan = s.plan;
      const f = App.feasibility(p, s.estimates);
      const w = App.skillWeights(p, s.estimates);
      const wsum = App.SKILLS.reduce((a, k) => a + w[k], 0);
      const today = App.today();
      const phases = {};
      plan.days.filter((d) => !d.rest).forEach((d) => { phases[d.phase] = phases[d.phase] || { from: d.date, to: d.date, n: 0 }; phases[d.phase].to = d.date; phases[d.phase].n++; });
      // weeks
      const weeks = [];
      if (plan.days.length) {
        let start = plan.days[0].date;
        const dow = App.parseDate(start).getDay();
        start = App.addDays(start, -((dow + 6) % 7)); // Monday
        const end = plan.days[plan.days.length - 1].date;
        for (let ws = start; ws <= end; ws = App.addDays(ws, 7)) weeks.push(ws);
      }
      const byDate = {};
      plan.days.forEach((d) => (byDate[d.date] = d));
      const totalTasks = plan.days.flatMap((d) => d.tasks).filter((t) => !plan.days.find((d) => d.rest && d.tasks.includes(t)));
      const pastTasks = plan.days.filter((d) => d.date < today && !d.rest).flatMap((d) => d.tasks);
      const minutesBySkill = {};
      plan.days.filter((d) => d.date >= today && !d.rest).forEach((d) => d.tasks.forEach((t) => (minutesBySkill[t.skill] = (minutesBySkill[t.skill] || 0) + t.minutes)));
      const totalMin = Object.values(minutesBySkill).reduce((a, b) => a + b, 0) || 1;

      main.innerHTML = `
        <div class="page-head"><div><h1>My personal plan</h1><p>${f.studyDays} study days · ${p.minutesPerDay} min/day · test on ${App.fmtDate(p.testDate, { day: 'numeric', month: 'long', year: 'numeric' })}</p></div>
          <div class="row"><button class="btn" id="regen">🔄 Re-balance plan</button><a class="btn" href="#/onboarding">✏️ Change goals / time</a></div></div>
        <div class="grid g3">
          <div class="card"><h3>Phases</h3>${Object.entries(App.PHASES).filter(([k]) => phases[k]).map(([k, ph]) => `
            <div style="border-left:4px solid ${ph.color};padding:4px 0 4px 12px;margin-bottom:10px">
              <b>${ph.name}</b> <span class="muted" style="font-size:.82rem">${App.fmtDate(phases[k].from)} – ${App.fmtDate(phases[k].to)} · ${phases[k].n} days</span>
              <div class="muted" style="font-size:.85rem">${esc(ph.desc)}</div></div>`).join('')}</div>
          <div class="card"><h3>Where your time goes</h3>
            ${App.barList(['L', 'R', 'W', 'S', 'V', 'G', 'M', 'T'].filter((k) => minutesBySkill[k]).map((k) => ({ label: `${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k] || { V: 'Vocabulary', G: 'Grammar', M: 'Mock tests', T: 'Review & strategy' }[k]}`, value: minutesBySkill[k] / totalMin, right: `${Math.round(minutesBySkill[k] / 60)} h · ${Math.round((minutesBySkill[k] / totalMin) * 100)}%`, color: App.SKILL_COLOR[k] })))}
            <p class="muted" style="font-size:.85rem;margin:0">Skills further from target get more time (weights: ${App.SKILLS.map((k) => `${k} ${Math.round((w[k] / wsum) * 100)}%`).join(', ')}).</p></div>
          <div class="card feas ${f.status}"><h3>Feasibility</h3>
            <p style="margin:0 0 6px"><b>${{ ready: 'Already at target', 'on-track': 'On track', tight: 'Tight', 'at-risk': 'At risk' }[f.status]}</b> — ${f.hoursAvail} h available vs ~${f.needed} h needed.</p>
            <table class="data" style="font-size:.85rem"><tr><th>Skill</th><th>Now</th><th>Target</th><th>Projected</th></tr>
            ${App.SKILLS.map((k) => `<tr><td>${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k]}</td><td>${App.fmtBand(s.estimates[k])}</td><td>${App.fmtBand(p.target[k])}${f.eff[k] > p.target[k] ? ` <span class="muted" title="Raised so the four skills average to your overall target">→ ${App.fmtBand(f.eff[k])}</span>` : ''}</td><td class="${App.bandClass(f.proj[k], f.eff[k])}"><b>${App.fmtBand(f.proj[k])}</b></td></tr>`).join('')}
            <tr><td><b>Overall</b></td><td>${App.fmtBand(f.overallNow)}</td><td>${App.fmtBand(p.target.overall)}</td><td class="${App.bandClass(f.projOverall, p.target.overall)}"><b>${App.fmtBand(f.projOverall)}</b></td></tr></table>
            ${f.status === 'tight' || f.status === 'at-risk' ? `<ul style="margin:8px 0 0;padding-left:18px;font-size:.88rem">${App.feasibilitySuggestions(f, p).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          </div>
        </div>
        <div class="card">
          <div class="row between"><h2>Calendar</h2><span class="muted">Completed ${pastTasks.filter((t) => t.done).length}/${pastTasks.length} past tasks · click a day for details</span></div>
          <div class="legend" style="margin-bottom:14px">${['L', 'R', 'W', 'S', 'V', 'G', 'M', 'T'].map((k) => `<span style="--c:${App.SKILL_COLOR[k]}">${App.SKILL_NAMES[k] || { V: 'Vocab', G: 'Grammar', M: 'Mock', T: 'Review' }[k]}</span>`).join('')}</div>
          ${weeks.map((ws, wi) => `<div class="week"><h4>Week ${wi + 1} · ${App.fmtDate(ws, { day: 'numeric', month: 'short' })}</h4><div class="days">
            ${Array.from({ length: 7 }, (_, i) => {
              const date = App.addDays(ws, i);
              const d = byDate[date];
              if (!d) return `<div class="day" style="visibility:${date === p.testDate ? 'visible' : 'hidden'};${date === p.testDate ? 'background:#fff1f2;border-color:#ef4444' : ''}">${date === p.testDate ? `<div class="dd">${App.fmtDate(date)}</div><b>🎯 TEST DAY</b>` : ''}</div>`;
              const ph = App.PHASES[d.phase] || App.PHASES[d.restPhase] || { color: '#ccc' };
              const mins = d.tasks.reduce((a, t) => a + t.minutes, 0);
              return `<div class="day ${date === today ? 'today' : ''} ${date < today ? 'past' : ''} ${d.rest ? 'rest' : ''}" data-date="${date}">
                <div class="dd"><span>${App.fmtDate(date, { weekday: 'short', day: 'numeric' })}</span><span class="muted">${d.rest ? 'rest' : mins + 'm'}</span></div>
                <div class="ph" style="background:${d.rest ? '#e5e7f0' : ph.color}"></div>
                <div class="dots">${d.tasks.map((t) => `<span class="dot ${t.done ? 'done' : ''}" title="${esc(t.title)}" style="background:${App.SKILL_COLOR[t.skill]}"></span>`).join('')}</div>
                ${d.tasks.some((t) => t.skill === 'M') ? '<div style="margin-top:4px;font-weight:700;color:#ef4444">🏁 Mock</div>' : d.tasks.some((t) => /Diagnostic/.test(t.title)) ? '<div style="margin-top:4px;font-weight:700;color:#4f46e5">🔍 Diagnostic</div>' : d.light ? '<div style="margin-top:4px;color:#10b981">Light day</div>' : ''}
              </div>`;
            }).join('')}</div></div>`).join('')}
        </div>
        <div class="card"><h2>Why this plan works</h2>
          <ul>
            <li><b>Diagnose first.</b> Day 1 measures your real level in all four skills, replacing self-estimates.</li>
            <li><b>Gap-weighted time.</b> Each day’s minutes are split by how far each skill is from its target, so your weakest skill gets the most practice.</li>
            <li><b>Weakest question types first.</b> Reading and listening drills rotate through the question types where your accuracy is lowest.</li>
            <li><b>Spaced repetition.</b> Short daily vocabulary reviews are far more effective than occasional long sessions.</li>
            <li><b>Exam simulation.</b> Full mock tests build timing and stamina; each one is followed by an error-log review.</li>
            <li><b>Taper.</b> The final two days are light so you arrive rested and confident.</li>
            <li><b>Adaptive.</b> When your estimated band moves by half a band, or each week, the remaining plan re-balances automatically.</li>
          </ul></div>`;

      App.$('#regen', main).addEventListener('click', () => {
        const today = App.todayPlan();
        App.generatePlan({ keepHistory: true, start: today && today.tasks.some((t) => t.done) ? App.addDays(App.today(), 1) : App.today() });
        App.toast('Plan re-balanced using your latest results.', 'good');
        App.route();
      });
      App.$$('.day[data-date]', main).forEach((el) => el.addEventListener('click', () => {
        const d = byDate[el.dataset.date];
        const m = App.modal(`<h2>${App.fmtDate(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
          <p class="muted">${d.rest ? 'Rest day' : App.PHASES[d.phase].name} · ${d.tasks.reduce((a, t) => a + t.minutes, 0)} min</p>
          <div id="md-tasks">${App.renderTasks(d, { readonly: d.date > App.today() })}</div>`, { wide: true, onClose: () => App.route() });
        if (d.date <= App.today()) App.bindTaskChecks(App.$('#md-tasks', m.el), d);
        App.$$('a', m.el).forEach((a) => a.addEventListener('click', () => m.el.remove()));
      }));
      void totalTasks;
    },
  };
})();
