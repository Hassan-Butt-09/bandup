/* Progress analytics, error log and history */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;

  function overview(box) {
    const s = App.state, p = s.profile;
    const series = App.SKILLS.map((k) => ({ name: App.SKILL_NAMES[k], color: App.SKILL_COLOR[k], points: s.estimateHistory.filter((h) => h.skill === k).map((h) => ({ x: h.ts, y: h.value })) }));
    const days = Array.from({ length: 14 }, (_, i) => App.addDays(App.today(), i - 13));
    const mins = days.map((d) => s.activity[d] || 0);
    const maxM = Math.max(60, ...mins);
    const stats = App.qtypeStats().filter((x) => x.skill === 'R' || x.skill === 'L');
    const totalH = Math.round(App.totalMinutes() / 6) / 10;
    const counts = { L: 0, R: 0, W: 0, S: 0 };
    s.results.forEach((r) => { if (counts[r.skill] != null) counts[r.skill]++; });
    box.innerHTML = `<div class="grid g4">
        <div class="card stat"><div class="v">${totalH} h</div><div class="l">total study time</div></div>
        <div class="card stat"><div class="v">${s.results.length}</div><div class="l">activities completed</div></div>
        <div class="card stat"><div class="v">${s.mockHistory.length}</div><div class="l">mock tests</div></div>
        <div class="card stat"><div class="v">🔥 ${App.streak()}</div><div class="l">day streak</div></div></div>
      <div class="card"><div class="row between"><h2>Band estimate over time</h2><span class="muted">dashed line = overall target</span></div>${App.trendChart(series, { target: p.target.overall })}</div>
      <div class="grid g2">
        <div class="card"><h3>Study minutes — last 14 days</h3><svg viewBox="0 0 420 170" width="100%">${mins.map((m, i) => `<rect x="${i * 30 + 6}" y="${140 - (m / maxM) * 120}" width="20" height="${(m / maxM) * 120}" rx="4" fill="${days[i] === App.today() ? '#4f46e5' : '#a5b4fc'}"><title>${days[i]}: ${Math.round(m)} min</title></rect><text x="${i * 30 + 16}" y="158" font-size="9" text-anchor="middle" fill="#6b7189">${App.parseDate(days[i]).getDate()}</text>`).join('')}<line x1="0" x2="420" y1="${140 - (p.minutesPerDay / maxM) * 120}" y2="${140 - (p.minutesPerDay / maxM) * 120}" stroke="#dc2626" stroke-dasharray="4 4"/></svg><p class="muted" style="font-size:.82rem;margin:0">Red line = your daily goal (${p.minutesPerDay} min)</p></div>
        <div class="card"><h3>Accuracy by question type</h3>${stats.length ? App.barList(stats.sort((a, b) => a.acc - b.acc).map((x) => ({ label: `${App.SKILL_ICONS[x.skill]} ${App.QTYPE_LABEL[x.type] || x.type}`, value: x.acc, right: `${x.c}/${x.t}` }))) : '<p class="muted">No reading/listening attempts yet.</p>'}</div>
      </div>
      <div class="card"><h3>Practice count by skill</h3><div class="grid g4">${App.SKILLS.map((k) => `<div class="stat"><div class="v pill-${k}">${counts[k]}</div><div class="l">${App.SKILL_NAMES[k]}</div></div>`).join('')}</div></div>`;
  }

  function errors(box) {
    const s = App.state;
    let filter = 'all', showReviewed = false;
    const draw = () => {
      const list = s.errors.slice().reverse().filter((e) => (filter === 'all' || e.skill === filter) && (showReviewed || !e.reviewed));
      const byType = {};
      s.errors.filter((e) => !e.reviewed).forEach((e) => { const k = `${e.skill}:${e.qtype}`; byType[k] = (byType[k] || 0) + 1; });
      const top = Object.entries(byType).sort((a, b) => b[1] - a[1]).slice(0, 5);
      box.innerHTML = `<div class="card"><h3>Your recurring mistakes</h3>${top.length ? top.map(([k, n]) => { const [sk, t] = k.split(':'); return `<span class="chip bad" style="margin:3px">${App.SKILL_ICONS[sk] || ''} ${esc(App.QTYPE_LABEL[t] || t)} ×${n}</span>`; }).join('') : '<p class="muted">Nothing yet — mistakes from practice appear here automatically.</p>'}
        <p class="muted" style="margin:8px 0 0;font-size:.88rem">For each error, ask: was it vocabulary, misreading the question, a trap/distractor, spelling, or time pressure? Then mark it reviewed.</p></div>
        <div class="row" style="margin-bottom:12px"><div class="tabs" id="ef" style="margin:0">${[['all', 'All'], ['L', 'Listening'], ['R', 'Reading'], ['G', 'Grammar'], ['V', 'Vocabulary']].map(([k, l]) => `<button data-f="${k}" class="${filter === k ? 'on' : ''}">${l}</button>`).join('')}</div>
        <label class="muted"><input type="checkbox" id="showrev" ${showReviewed ? 'checked' : ''}> show reviewed</label><span class="spacer"></span>${list.length ? '<button class="btn sm" id="markall">Mark all shown as reviewed</button>' : ''}</div>
        ${list.slice(0, 120).map((e) => `<div class="card" style="padding:14px 16px;${e.reviewed ? 'opacity:.6' : ''}"><div class="row between"><span class="chip grey">${App.SKILL_ICONS[e.skill] || ''} ${esc(App.QTYPE_LABEL[e.qtype] || e.qtype)}</span><span class="muted" style="font-size:.8rem">${App.fmtDate(e.date)} ${e.set ? '· ' + esc(e.set) : ''}</span></div>
          <p style="margin:8px 0 4px"><b>${esc(e.question)}</b></p><p style="margin:0">Your answer: <span class="bad">${esc(e.given || '(blank)')}</span> · Correct: <span class="good"><b>${esc(e.correct)}</b></span></p>
          ${e.exp ? `<p class="muted" style="margin:4px 0 0">💡 ${esc(e.exp)}</p>` : ''}${e.reviewed ? '' : `<button class="btn sm" data-rev="${e.id}" style="margin-top:8px">✓ Reviewed</button>`}</div>`).join('') || '<div class="card"><p class="muted">No errors to review. 🎉</p></div>'}`;
      App.$$('#ef button', box).forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; draw(); }));
      App.$('#showrev', box).addEventListener('change', (e) => { showReviewed = e.target.checked; draw(); });
      App.$$('[data-rev]', box).forEach((b) => b.addEventListener('click', () => { const e = s.errors.find((x) => x.id === b.dataset.rev); e.reviewed = true; App.save(); draw(); }));
      const ma = App.$('#markall', box);
      if (ma) ma.addEventListener('click', () => { list.forEach((e) => (e.reviewed = true)); App.completeTaskFor('T'); App.save(); draw(); });
    };
    draw();
  }

  function history(box) {
    const s = App.state;
    const rows = s.results.slice().reverse().slice(0, 200);
    box.innerHTML = `<div class="card">${rows.length ? `<table class="data"><tr><th>Date</th><th>Skill</th><th>Activity</th><th>Score</th><th>Band</th><th>Time</th></tr>${rows.map((r) => `<tr><td>${App.fmtDate(r.date)}</td><td>${App.SKILL_ICONS[r.skill] || ''} ${App.SKILL_NAMES[r.skill] || { V: 'Vocab', G: 'Grammar' }[r.skill] || r.skill}</td><td>${esc(r.title || r.kind)} ${r.diagnostic ? '<span class="chip warn">diag</span>' : ''}${r.mock ? '<span class="chip bad">mock</span>' : ''}${r.aiGraded ? '<span class="chip">AI</span>' : ''}</td><td>${r.total ? `${r.correct}/${r.total}` : '–'}</td><td><b>${App.fmtBand(r.band)}</b></td><td>${r.minutes ? Math.round(r.minutes) + ' min' : '–'}</td></tr>`).join('')}</table>` : '<p class="muted">No activity yet.</p>'}</div>`;
  }

  App.pages.progress = {
    render(main, params) {
      main.innerHTML = `<div class="page-head"><div><h1>📈 Progress</h1><p>Track your band estimates, study time and the mistakes worth fixing.</p></div></div>
        <div class="tabs" id="pt">${[['overview', 'Overview'], ['errors', `Error log (${App.state.errors.filter((e) => !e.reviewed).length})`], ['history', 'History']].map(([k, l]) => `<button data-t="${k}">${l}</button>`).join('')}</div><div id="pbody"></div>`;
      const go = (k) => { App.$$('#pt button', main).forEach((b) => b.classList.toggle('on', b.dataset.t === k)); ({ overview, errors, history })[k](App.$('#pbody', main)); };
      App.$$('#pt button', main).forEach((b) => b.addEventListener('click', () => go(b.dataset.t)));
      go(params.tab || 'overview');
    },
  };
})();
