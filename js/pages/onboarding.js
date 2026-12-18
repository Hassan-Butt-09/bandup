/* Onboarding wizard: collects goals, time and level, then builds the personal plan */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  const SELF = {
    L: [[4.5, 'I understand slow, clear speech on familiar topics, but miss a lot at normal speed.'], [5.5, 'I follow everyday conversations but struggle with lectures and fast speakers.'], [6, 'I understand most TV and conversations, but miss details like numbers and names.'], [7, 'I understand lectures and podcasts well, with occasional gaps.'], [8, 'I understand almost everything, including different accents and fast speech.']],
    R: [[4.5, 'I can read simple texts but need a dictionary often and read slowly.'], [5.5, 'I understand the main ideas of articles, but detailed questions and time are a problem.'], [6, 'I read newspapers comfortably; tricky True/False/Not Given questions catch me out.'], [7, 'I read academic texts efficiently and usually find answers in time.'], [8, 'I read complex texts quickly and accurately, rarely making mistakes.']],
    W: [[4.5, 'I can write simple sentences, but organising an essay is hard and I make many errors.'], [5.5, 'I can write an essay, but ideas are not well developed and errors are frequent.'], [6, 'My essays are organised and clear, but vocabulary is basic and I make some errors.'], [7, 'I write well-developed essays with a good range of vocabulary and few errors.'], [8, 'I write fluently and precisely with a wide range of structures and almost no errors.']],
    S: [[4.5, 'I can talk about familiar topics with pauses and simple language.'], [5.5, 'I can keep talking, but hesitate a lot and repeat simple words.'], [6, 'I speak at length on most topics, with some hesitation and errors.'], [7, 'I speak fluently on most topics, using some less common vocabulary.'], [8, 'I speak fluently and naturally on almost any topic, with rare errors.']],
  };
  const PRESETS = [
    ['University (typical)', { overall: 6.5, L: 6, R: 6, W: 6, S: 6 }],
    ['Top university / Medicine', { overall: 7, L: 6.5, R: 6.5, W: 6.5, S: 6.5 }],
    ['Nursing / Doctor registration', { overall: 7, L: 7, R: 7, W: 7, S: 7 }],
    ['Canada CLB 9 (Express Entry)', { overall: 7.5, L: 8, R: 7, W: 7, S: 7 }],
    ['Australia PR “Superior”', { overall: 8, L: 8, R: 8, W: 8, S: 8 }],
    ['Work / migration (general)', { overall: 6, L: 6, R: 6, W: 6, S: 6 }],
  ];
  const WEAK = [['L', 'Listening details / numbers'], ['R', 'Reading speed / T-F-NG'], ['W', 'Essay structure & ideas'], ['S', 'Speaking fluency / confidence']];
  const BANDS = [4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9];

  App.pages.onboarding = {
    render(main) {
      const existing = App.state.profile;
      const d = existing ? JSON.parse(JSON.stringify(existing)) : {
        name: '', testType: 'academic', testDate: App.addDays(App.today(), 56), minutesPerDay: 90, studyDays: [1, 2, 3, 4, 5, 6],
        target: { overall: 6.5, L: 6.5, R: 6.5, W: 6.5, S: 6.5 }, perSkill: false, hasScores: false,
        current: { L: 5.5, R: 5.5, W: 5.5, S: 5.5 }, self: {}, weak: [],
      };
      let step = 0;
      const STEPS = 6;

      const draw = () => {
        let body = '';
        if (step === 0) {
          body = `
            <div class="ob-hero"><div class="logo">🎯</div><h1>Let’s build your plan to hit your band score</h1>
            <p class="muted">A personal, day-by-day IELTS plan based on your test date, your available time, your target and your current level — that adapts as you improve.</p></div>
            <label class="f">Your name</label><input class="inp" id="ob-name" value="${esc(d.name)}" placeholder="e.g. Sara" />
            <label class="f">Which test are you taking?</label>
            <div class="opt-grid">
              <button class="opt ${d.testType === 'academic' ? 'on' : ''}" data-tt="academic"><b>🎓 Academic</b><small>University, professional registration</small></button>
              <button class="opt ${d.testType === 'general' ? 'on' : ''}" data-tt="general"><b>🌍 General Training</b><small>Migration, work, secondary education</small></button>
            </div>`;
        } else if (step === 1) {
          const left = App.daysBetween(App.today(), d.testDate);
          body = `<h2>Your time</h2><p class="muted">Be realistic — a plan you can follow beats an ambitious one you abandon.</p>
            <label class="f">Test date</label><input type="date" class="inp" id="ob-date" value="${d.testDate}" min="${App.addDays(App.today(), 2)}" />
            <p class="muted" id="ob-left">${left > 0 ? `${left} days from today` : 'Choose a future date'}</p>
            <label class="f">Study time per study day: <span id="ob-minv">${d.minutesPerDay}</span> minutes</label>
            <input type="range" min="20" max="300" step="10" value="${d.minutesPerDay}" id="ob-min" style="width:100%" />
            <div class="row muted" style="justify-content:space-between;font-size:.8rem"><span>20 min</span><span>1 h</span><span>2 h</span><span>3 h</span><span>5 h</span></div>
            <label class="f">Study days</label>
            <div class="days-pick">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((n, i) => `<button class="${d.studyDays.includes(i) ? 'on' : ''}" data-day="${i}">${n}</button>`).join('')}</div>
            <p class="muted" style="margin-top:8px">Tip: 6 days a week with one rest day gives the best retention.</p>`;
        } else if (step === 2) {
          body = `<h2>Your target score</h2><p class="muted">What band do you need? Choose a preset or set your own.</p>
            <div class="opt-grid">${PRESETS.map(([n, t], i) => `<button class="opt ${d._preset === i ? 'on' : ''}" data-preset="${i}"><b>${esc(n)}</b><small>Overall ${t.overall} · min ${Math.min(t.L, t.R, t.W, t.S)}</small></button>`).join('')}</div>
            <label class="f">Overall band needed</label>
            <select class="inp" id="ob-overall">${BANDS.map((b) => `<option ${d.target.overall === b ? 'selected' : ''}>${b.toFixed(1)}</option>`).join('')}</select>
            <label class="f" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="ob-per" ${d.perSkill ? 'checked' : ''}/> I need a minimum score in each skill</label>
            <div id="ob-perwrap" style="${d.perSkill ? '' : 'display:none'}"><div class="grid g4">${App.SKILLS.map((k) => `<div><label class="f">${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k]}</label><select class="inp" data-tg="${k}">${BANDS.map((b) => `<option ${d.target[k] === b ? 'selected' : ''}>${b.toFixed(1)}</option>`).join('')}</select></div>`).join('')}</div></div>`;
        } else if (step === 3) {
          body = `<h2>Your current level</h2><p class="muted">This is only a starting point: your Day-1 diagnostic will measure your real level and the plan will recalibrate.</p>
            <div class="opt-grid" style="grid-template-columns:1fr 1fr">
              <button class="opt ${d.hasScores ? 'on' : ''}" data-has="1"><b>I have previous IELTS scores</b><small>From the last 2 years</small></button>
              <button class="opt ${!d.hasScores ? 'on' : ''}" data-has="0"><b>Estimate for me</b><small>Answer 4 quick questions</small></button>
            </div>
            ${d.hasScores
              ? `<div class="grid g4" style="margin-top:14px">${App.SKILLS.map((k) => `<div><label class="f">${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k]}</label><select class="inp" data-cur="${k}">${BANDS.map((b) => `<option ${d.current[k] === b ? 'selected' : ''}>${b.toFixed(1)}</option>`).join('')}</select></div>`).join('')}</div>`
              : App.SKILLS.map((k) => `<label class="f">${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k]} — which sounds most like you?</label>
                  <div class="opt-grid" style="grid-template-columns:1fr">${SELF[k].map(([b, t]) => `<button class="opt ${d.self[k] === b ? 'on' : ''}" data-self="${k}" data-b="${b}" style="padding:9px 12px"><small style="color:inherit">${esc(t)}</small></button>`).join('')}</div>`).join('')}`;
        } else if (step === 4) {
          body = `<h2>What do you find hardest?</h2><p class="muted">Pick any that apply — these get extra time in your plan.</p>
            <div class="opt-grid">${WEAK.map(([k, t]) => `<button class="opt ${d.weak.includes(k) ? 'on' : ''}" data-weak="${k}"><b>${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k]}</b><small>${t}</small></button>`).join('')}</div>`;
        } else {
          const est = currentEst();
          const f = App.feasibility(normProfile(), est);
          const label = { ready: 'You are already at target level', 'on-track': 'On track ✅', tight: 'Achievable but tight ⚠️', 'at-risk': 'At risk ❗' }[f.status];
          body = `<h2>Your plan summary</h2>
            <div class="grid g3">
              <div class="card flat stat"><div class="v">${f.totalDays}</div><div class="l">days until test</div></div>
              <div class="card flat stat"><div class="v">${f.hoursAvail} h</div><div class="l">study time available (${f.studyDays} study days)</div></div>
              <div class="card flat stat"><div class="v">~${f.needed} h</div><div class="l">estimated time needed</div></div>
            </div>
            <div class="feas ${f.status}"><b>${label}</b> — starting around <b>${App.fmtBand(f.overallNow)}</b>, target <b>${App.fmtBand(d.target.overall)}</b>, projected <b>${App.fmtBand(f.projOverall)}</b> if you follow the plan.
              ${f.status === 'tight' || f.status === 'at-risk' ? `<ul style="margin:8px 0 0">${App.feasibilitySuggestions(f, normProfile()).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}</div>
            <div class="grid g4" style="margin-top:16px">${App.SKILLS.map((k) => App.bandTile(k, est[k], normProfile().target[k])).join('')}</div>
            <p class="muted" style="margin-top:14px">Your plan starts with a short diagnostic in all four skills. Every practice you do updates your estimated band, and the plan re-balances automatically.</p>`;
        }
        main.innerHTML = `<div class="card" style="margin-top:20px">
          <div class="steps">${Array.from({ length: STEPS }, (_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>
          ${body}
          <div class="row" style="margin-top:22px">
            ${step > 0 ? '<button class="btn" id="ob-back">← Back</button>' : existing ? '<a class="btn" href="#/dashboard">Cancel</a>' : ''}
            <span class="spacer"></span>
            ${step < STEPS - 1 ? '<button class="btn pri lg" id="ob-next">Continue →</button>' : `<button class="btn pri lg" id="ob-finish">${existing ? 'Update my plan' : 'Create my plan 🚀'}</button>`}
          </div></div>`;
        bind();
      };

      const currentEst = () => {
        const e = {};
        App.SKILLS.forEach((k) => (e[k] = d.hasScores ? d.current[k] : d.self[k] != null ? d.self[k] : 5.5));
        return e;
      };
      const normProfile = () => {
        const t = Object.assign({}, d.target);
        if (!d.perSkill) App.SKILLS.forEach((k) => (t[k] = Math.max(t.overall - 0.5, Math.min(9, t.overall))));
        // overall target must be reachable from per-skill targets
        return Object.assign({}, d, { target: t });
      };

      const bind = () => {
        const $ = (s) => App.$(s, main);
        const on = (sel, ev, fn) => App.$$(sel, main).forEach((el) => el.addEventListener(ev, fn));
        on('[data-tt]', 'click', (e) => { d.testType = e.currentTarget.dataset.tt; draw(); });
        on('[data-day]', 'click', (e) => { const i = +e.currentTarget.dataset.day; d.studyDays = d.studyDays.includes(i) ? d.studyDays.filter((x) => x !== i) : d.studyDays.concat(i).sort(); e.currentTarget.classList.toggle('on'); });
        on('[data-preset]', 'click', (e) => { const t = PRESETS[+e.currentTarget.dataset.preset][1]; d.target = Object.assign({}, t); d.perSkill = true; d._preset = +e.currentTarget.dataset.preset; draw(); });
        on('[data-has]', 'click', (e) => { d.hasScores = e.currentTarget.dataset.has === '1'; draw(); });
        on('[data-self]', 'click', (e) => { d.self[e.currentTarget.dataset.self] = +e.currentTarget.dataset.b; draw(); });
        on('[data-weak]', 'click', (e) => { const k = e.currentTarget.dataset.weak; d.weak = d.weak.includes(k) ? d.weak.filter((x) => x !== k) : d.weak.concat(k); e.currentTarget.classList.toggle('on'); });
        on('[data-tg]', 'change', (e) => (d.target[e.target.dataset.tg] = +e.target.value));
        on('[data-cur]', 'change', (e) => (d.current[e.target.dataset.cur] = +e.target.value));
        const nm = $('#ob-name'); if (nm) nm.addEventListener('input', () => (d.name = nm.value.trim()));
        const dt = $('#ob-date'); if (dt) dt.addEventListener('change', () => { d.testDate = dt.value; const l = App.daysBetween(App.today(), d.testDate); $('#ob-left').textContent = l > 0 ? `${l} days from today` : 'Choose a future date'; });
        const mn = $('#ob-min'); if (mn) mn.addEventListener('input', () => { d.minutesPerDay = +mn.value; $('#ob-minv').textContent = mn.value; });
        const ov = $('#ob-overall'); if (ov) ov.addEventListener('change', () => { d.target.overall = +ov.value; if (!d.perSkill) App.SKILLS.forEach((k) => (d.target[k] = d.target.overall)); });
        const per = $('#ob-per'); if (per) per.addEventListener('change', () => { d.perSkill = per.checked; $('#ob-perwrap').style.display = per.checked ? '' : 'none'; });
        const back = $('#ob-back'); if (back) back.addEventListener('click', () => { step--; draw(); });
        const next = $('#ob-next');
        if (next) next.addEventListener('click', () => {
          if (step === 1) {
            if (App.daysBetween(App.today(), d.testDate) < 2) return App.toast('Please choose a test date at least 2 days away.', 'bad');
            if (!d.studyDays.length) return App.toast('Pick at least one study day.', 'bad');
          }
          if (step === 3 && !d.hasScores && App.SKILLS.some((k) => d.self[k] == null)) return App.toast('Choose one description for each skill.', 'bad');
          step++; draw();
        });
        const fin = $('#ob-finish');
        if (fin) fin.addEventListener('click', () => {
          const p = normProfile();
          const s = App.state;
          s.profile = { name: p.name || 'Learner', testType: p.testType, testDate: p.testDate, minutesPerDay: p.minutesPerDay, studyDays: p.studyDays, target: p.target, perSkill: p.perSkill, hasScores: p.hasScores, current: currentEst(), self: p.self, weak: p.weak, createdAt: s.profile ? s.profile.createdAt : Date.now() };
          // keep measured estimates if they exist, otherwise start from the baseline
          const measured = s.results.length > 0 && s.estimates;
          if (!measured) s.estimates = Object.assign({}, currentEst());
          if (!measured) s.estimateHistory = App.SKILLS.map((k) => ({ date: App.today(), ts: Date.now(), skill: k, value: s.estimates[k], baseline: true }));
          App.generatePlan({ keepHistory: !!existing });
          App.toast('Your personal plan is ready!', 'good');
          App.go('#/dashboard');
        });
      };
      draw();
    },
  };

  App.feasibilitySuggestions = function (f, profile) {
    const out = [];
    const minNeeded = f.studyDays ? Math.ceil((f.needed * 60) / f.studyDays / 5) * 5 : 0;
    if (minNeeded && minNeeded > profile.minutesPerDay && minNeeded <= 360) out.push(`Increase study time to about ${minNeeded} minutes per study day.`);
    const perWeekHrs = (profile.minutesPerDay * Math.max(1, profile.studyDays.length)) / 60;
    const extraWeeks = Math.ceil((f.needed - f.hoursAvail) / Math.max(1, perWeekHrs));
    if (extraWeeks > 0) out.push(`Or move your test date about ${extraWeeks} week(s) later at your current pace.`);
    if (profile.studyDays.length < 6) out.push('Add study days — short daily sessions beat long weekly ones.');
    if (f.status === 'at-risk') out.push('Consider a stepping-stone target half a band lower, then re-take (or use One Skill Retake where available).');
    return out;
  };
})();
