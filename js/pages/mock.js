/* Mock test runner: chains full timed sections and produces an official-style score report */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  const PARTS = { full: ['L', 'R', 'W', 'S'], LR: ['L', 'R'], WS: ['W', 'S'] };
  const INFO = {
    L: ['Listening', '4 sections · ~30 min', 'Audio plays once. Answer while you listen.'],
    R: ['Reading', '3 passages · 60 min', 'Strict 60-minute timer for all three passages.'],
    W: ['Writing', 'Task 1 + Task 2 · 60 min', 'One shared 60-minute timer.'],
    S: ['Speaking', 'Parts 1–3 · ~12 min', 'Examiner voice, recorded and transcribed.'],
  };

  // pick the least-practised sets so each mock uses material you haven't seen (or have seen least)
  const used = (skill, id) => App.state.results.filter((r) => r.skill === skill && r.setIds && r.setIds.includes(id)).length;
  const leastUsed = (list, skill) => App.shuffle(list.slice()).sort((a, b) => used(skill, a.id) - used(skill, b.id));
  const freshest = (list, skill) => leastUsed(list, skill)[0];
  function mockSets(k) {
    const m = App.state.mock;
    m.sets = m.sets || {};
    if (m.sets[k]) return m.sets[k];
    if (k === 'L') m.sets.L = [1, 2, 3, 4].map((sec) => freshest(App.data.listening.filter((s) => s.section === sec), 'L').id);
    else {
      const gt = App.state.profile.testType === 'general';
      const ac = App.data.reading.filter((s) => s.type === 'academic');
      const g = App.data.reading.filter((s) => s.type === 'general');
      const byUse = (list) => leastUsed(list, 'R');
      m.sets.R = gt ? [...byUse(g).slice(0, 2), byUse(ac)[0]].map((s) => s.id) : byUse(ac).slice(0, 3).sort((a, b) => (a.level === 'Harder') - (b.level === 'Harder')).map((s) => s.id);
    }
    App.save();
    return m.sets[k];
  }

  function link(k) {
    return {
      L: `#/listening?ids=${mockSets('L').join(',')}&mock=1`,
      R: `#/reading?ids=${mockSets('R').join(',')}&mock=1`,
      W: '#/writing?full=1&mock=1',
      S: '#/speaking?part=full&mock=1',
    }[k];
  }

  App.mockStepDone = function (skill, r) {
    const m = App.state.mock;
    if (!m || m.finished || !m.steps.includes(skill)) return;
    m.results[skill] = { band: r.band, id: r.id, correct: r.correct, total: r.total };
    if (m.steps.every((k) => m.results[k])) {
      m.finished = Date.now();
      const bands = {};
      m.steps.forEach((k) => (bands[k] = m.results[k].band));
      // a part-B mock completes a pair with a recent part-A mock
      if (m.part === 'WS') {
        const prev = App.state.mockHistory.slice().reverse().find((h) => h.part === 'LR' && Date.now() - h.ts < 5 * 86400000);
        if (prev) Object.assign(bands, { L: prev.bands.L, R: prev.bands.R });
      }
      const complete = App.SKILLS.every((k) => typeof bands[k] === 'number');
      App.state.mockHistory.push({ id: m.id, ts: Date.now(), date: App.today(), part: m.part, bands, overall: complete ? App.overallBand(bands) : null });
      App.completeTaskFor('M', 'mock');
      App.save();
    }
    App.save();
  };

  App.pages.mock = {
    render(main, params) {
      const s = App.state, p = s.profile;
      const m = s.mock;
      const hist = s.mockHistory.slice().reverse();
      if (!m || m.finished) {
        const last = m && m.finished ? s.mockHistory[s.mockHistory.length - 1] : null;
        const sel = params.part && PARTS[params.part] ? params.part : 'full';
        main.innerHTML = `<div class="page-head"><div><h1>🏁 Mock test</h1><p>The closest thing to the real exam: full-length, strictly timed sections in the official order.</p></div></div>
          ${last ? report(last, p) : ''}
          <div class="card"><h2>Start a new mock</h2>
            <div class="opt-grid" id="mparts">${[['full', 'Full test', '≈ 2 h 45 min · all four skills'], ['LR', 'Part A', 'Listening + Reading · ≈ 1 h 30'], ['WS', 'Part B', 'Writing + Speaking · ≈ 1 h 15']].map(([k, a, b]) => `<button class="opt ${k === sel ? 'on' : ''}" data-p="${k}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>
            <div class="callout" style="margin-top:14px"><b>Exam rules:</b> quiet room, no phone, no dictionary, no pausing. Do the sections back-to-back like the real test (Speaking may be done later the same day). Results count more heavily towards your band estimates.</div>
            <button class="btn pri lg" id="mstart" style="margin-top:14px">Begin mock test</button></div>
          <div class="card"><h2>Mock history</h2>${hist.length ? `<table class="data"><tr><th>Date</th><th>Type</th>${App.SKILLS.map((k) => `<th>${App.SKILL_NAMES[k]}</th>`).join('')}<th>Overall</th></tr>${hist.map((h) => `<tr><td>${App.fmtDate(h.date)}</td><td>${h.part === 'full' ? 'Full' : h.part === 'LR' ? 'Part A' : 'Part B'}</td>${App.SKILLS.map((k) => `<td class="${App.bandClass(h.bands[k], p.target[k])}">${App.fmtBand(h.bands[k])}</td>`).join('')}<td><b class="${App.bandClass(h.overall, p.target.overall)}">${App.fmtBand(h.overall)}</b></td></tr>`).join('')}</table>` : '<p class="muted">No mock tests yet. Aim for at least 3 before test day.</p>'}</div>`;
        let part = sel;
        App.$$('#mparts .opt', main).forEach((b) => b.addEventListener('click', () => { part = b.dataset.p; App.$$('#mparts .opt', main).forEach((x) => x.classList.toggle('on', x === b)); }));
        App.$('#mstart', main).addEventListener('click', () => {
          s.mock = { id: App.uid(), part, steps: PARTS[part], results: {}, started: Date.now() };
          App.save();
          App.go(link(PARTS[part][0]));
        });
        return;
      }
      const nextK = m.steps.find((k) => !m.results[k]);
      main.innerHTML = `<div class="page-head"><div><h1>🏁 Mock test in progress</h1><p>Started ${new Date(m.started).toLocaleString()}</p></div><button class="btn danger" id="mabandon">Abandon mock</button></div>
        <div class="grid g4">${m.steps.map((k, i) => { const r = m.results[k]; return `<div class="card" style="${k === nextK ? 'border:2px solid var(--pri)' : ''}"><div class="muted">Section ${i + 1}</div><h3>${App.SKILL_ICONS[k]} ${INFO[k][0]}</h3><p class="muted" style="margin:0">${INFO[k][1]}</p>
          ${r ? `<p style="margin:8px 0 0">✅ Band <b>${App.fmtBand(r.band)}</b>${r.total ? ` (${r.correct}/${r.total})` : ''}</p>` : k === nextK ? `<p style="font-size:.85rem">${INFO[k][2]}</p><a class="btn pri" href="${link(k)}">Start ${INFO[k][0]}</a>` : '<p class="muted">Waiting</p>'}</div>`; }).join('')}</div>`;
      App.$('#mabandon', main).addEventListener('click', () => { if (confirm('Abandon this mock test?')) { s.mock = null; App.save(); App.route(); } });
    },
  };

  function report(h, p) {
    const gap = h.overall != null ? h.overall - p.target.overall : null;
    return `<div class="card" style="border-left:6px solid ${gap != null && gap >= 0 ? 'var(--good)' : 'var(--warn)'}"><h2>Latest result — ${App.fmtDate(h.date)}</h2>
      <div class="grid g4">${App.SKILLS.map((k) => `<div class="stat"><div class="l">${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k]}</div><div class="v ${App.bandClass(h.bands[k], p.target[k])}">${App.fmtBand(h.bands[k])}</div><div class="l">target ${App.fmtBand(p.target[k])}</div></div>`).join('')}</div>
      ${h.overall != null ? `<p style="margin:12px 0 0;font-size:1.1rem">Overall band: <b class="${App.bandClass(h.overall, p.target.overall)}">${App.fmtBand(h.overall)}</b> — ${gap >= 0 ? '🎉 at or above your target!' : `${Math.abs(gap).toFixed(1)} below target. Your plan now gives extra time to the lowest skill.`}</p>` : '<p class="muted" style="margin:12px 0 0">Complete the other part to get an overall band.</p>'}
      <div class="row" style="margin-top:10px"><a class="btn" href="#/progress?tab=errors">Review mistakes</a><a class="btn" href="#/plan">See updated plan</a></div></div>`;
  }
})();
