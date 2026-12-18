/* Reading & Listening: library, exam/practice runner, scoring with official band tables */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  const TYPE_TIP = {
    tfng: 'TRUE = same meaning · FALSE = opposite · NOT GIVEN = no information. Never use outside knowledge; watch words like all / some / only / always.',
    ynng: 'Same as T/F/NG but about the writer’s opinion. Look for opinion language: I believe, arguably, it is clear that.',
    heading: 'Match the MAIN idea of the whole paragraph, not one detail. Read the first and last sentences first. Beware headings that repeat a word from the text.',
    mcq: 'Find the part of the text first, then eliminate options. The right answer is usually a paraphrase; options with words copied from the text are often traps.',
    completion: 'Predict the word type (noun? number? plural?) before reading/listening. Answers usually follow the order of the text. Check the word limit and spelling.',
    match: 'Matching questions are not in order. Scan for synonyms of key words. In listening, options are often all mentioned — listen for the final decision.',
    short: 'Use words from the text and respect the word limit. Questions follow the order of the text.',
  };
  App.TYPE_TIP = TYPE_TIP;

  const norm = (s) => String(s || '').toLowerCase().replace(/[‘’'"“”]/g, '').replace(/\s+/g, ' ').replace(/[.,;!?]+$/, '').trim();
  const isRight = (ans, given) => {
    if (Array.isArray(ans)) {
      const g = norm(given);
      return !!g && ans.some((a) => norm(a) === g || norm(a).replace(/[\s-]/g, '') === g.replace(/[\s-]/g, ''));
    }
    return String(given || '').toUpperCase() === String(ans).toUpperCase();
  };
  const ansText = (a) => (Array.isArray(a) ? a[0] : a);

  function attemptsFor(skill, id) {
    return App.state.results.filter((r) => r.skill === skill && r.setIds && r.setIds.includes(id));
  }

  /* ---------------- library ---------------- */
  function library(main, skill, params) {
    const isR = skill === 'R';
    const p = App.state.profile;
    let sets = isR ? App.data.reading : App.data.listening;
    if (isR) sets = sets.slice().sort((a, b) => (a.type === (p.testType) ? -1 : 1) - (b.type === p.testType ? -1 : 1));
    const focus = params.focus;
    const types = (st) => [...new Set(st.groups.map((g) => g.type))];
    const stats = App.qtypeStats(skill);
    main.innerHTML = `
      <div class="page-head"><div><h1>${isR ? '📖 Reading' : '🎧 Listening'}</h1><p>${isR ? 'Practice passages with every IELTS question type. Exam mode = strict 20-minute timer.' : 'Audio is read aloud by your browser’s voices. Exam mode plays once, like the real test.'}</p></div>
        <div class="tabs" id="modes"><button data-m="practice" class="${params.mode !== 'exam' ? 'on' : ''}">Practice mode</button><button data-m="exam" class="${params.mode === 'exam' ? 'on' : ''}">Exam mode</button></div></div>
      ${focus ? `<div class="card" style="border-left:5px solid var(--pri)"><h3>🎯 Today’s focus: ${esc(App.QTYPE_LABEL[focus] || focus)}</h3><p style="margin:0">${esc(TYPE_TIP[focus] || '')}</p></div>` : ''}
      ${!isR && !('speechSynthesis' in window) ? '<div class="card feas at-risk">Your browser does not support speech synthesis. Use Chrome, Edge or Safari for listening practice.</div>' : ''}
      <div class="grid g2">${sets.map((st) => {
        const att = attemptsFor(skill, st.id);
        const best = att.length ? Math.max(...att.map((r) => r.band)) : null;
        const n = st.groups.reduce((a, g) => a + g.questions.length, 0);
        const hl = focus && types(st).includes(focus);
        return `<div class="card" style="${hl ? 'border:2px solid var(--pri)' : ''}">
          <div class="row between"><span class="chip ${isR ? (st.type === 'academic' ? '' : 'good') : 'grey'}">${isR ? (st.type === 'academic' ? 'Academic' : 'General Training') + ' · ' + st.level : 'Section ' + st.section}</span>${hl ? '<span class="chip warn">matches focus</span>' : ''}</div>
          <h3 style="margin-top:8px">${esc(st.title)}</h3>
          <p class="muted" style="margin:0 0 8px">${n} questions · ${types(st).map((t) => esc(App.QTYPE_LABEL[t] || t)).join(' · ')}</p>
          <div class="row"><button class="btn pri" data-start="${st.id}">Start</button>
          <span class="muted">${att.length ? `${att.length} attempt${att.length > 1 ? 's' : ''} · best band ${App.fmtBand(best)}` : 'Not attempted'}</span></div></div>`;
      }).join('')}</div>
      <div class="card"><h3>Your accuracy by question type</h3>${stats.length ? App.barList(stats.sort((a, b) => a.acc - b.acc).map((x) => ({ label: App.QTYPE_LABEL[x.type] || x.type, value: x.acc, right: `${x.c}/${x.t} (${Math.round(x.acc * 100)}%)` }))) : '<p class="muted">No attempts yet.</p>'}</div>`;
    let mode = params.mode === 'exam' ? 'exam' : 'practice';
    App.$$('#modes button', main).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; App.$$('#modes button', main).forEach((x) => x.classList.toggle('on', x === b)); }));
    App.$$('[data-start]', main).forEach((b) => b.addEventListener('click', () => {
      const st = sets.find((x) => x.id === b.dataset.start);
      run(main, skill, [st], { mode, focus });
    }));
  }

  /* pick least-attempted set suited to the learner */
  App.pickSet = function (skill) {
    const p = App.state.profile;
    let sets = skill === 'R' ? App.data.reading.filter((s) => s.type === p.testType) : App.data.listening;
    if (!sets.length) sets = App.data.reading;
    return sets.slice().sort((a, b) => attemptsFor(skill, a.id).length - attemptsFor(skill, b.id).length)[0];
  };

  /* ---------------- runner ---------------- */
  function run(main, skill, sets, opts) {
    App.runCleanup();
    App.stopSpeech();
    const isR = skill === 'R';
    const exam = opts.mode === 'exam';
    const minutes = isR ? sets.reduce((a, s) => a + (s.time || 20), 0) : 0;
    // number questions continuously
    let n = 0;
    const qs = [];
    sets.forEach((st, si) => st.groups.forEach((g, gi) => g.questions.forEach((q, qi) => qs.push({ n: ++n, si, gi, qi, g, q, key: `${si}-${gi}-${qi}` }))));
    const answers = {};
    let submitted = false;

    const qHtml = (x) => {
      const { g, q } = x;
      let input = '';
      if (g.type === 'tfng' || g.type === 'ynng') {
        const opts2 = g.type === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN'];
        input = `<div class="opts">${opts2.map((o) => `<label><input type="radio" name="q${x.key}" value="${o}">${o}</label>`).join('')}</div>`;
      } else if (g.type === 'mcq') {
        input = `<div class="opts col">${q.options.map((o) => `<label><input type="radio" name="q${x.key}" value="${o.v}"><b>${o.v}</b> ${esc(o.t)}</label>`).join('')}</div>`;
      } else if (g.type === 'heading' || g.type === 'match') {
        input = `<select name="q${x.key}"><option value="">— choose —</option>${g.options.map((o) => `<option value="${o.v}">${o.v}${g.type === 'heading' ? ' — ' + esc(o.t) : ''}</option>`).join('')}</select>`;
      } else {
        input = `<input class="gap" name="q${x.key}" autocomplete="off" spellcheck="false" placeholder="answer">`;
      }
      return `<div class="q" id="q-${x.key}"><span class="qn">${x.n}</span>${esc(q.q)}${input}<div class="fb"></div></div>`;
    };
    const groupsHtml = () => sets.map((st, si) => `${sets.length > 1 ? `<h3 style="margin-top:10px">${isR ? 'Passage' : 'Section'} ${si + 1}: ${esc(st.title)}</h3>` : ''}` + st.groups.map((g, gi) => `
      <div class="qgroup"><div class="ins">${esc(g.instructions)}</div>
      ${(g.type === 'match' && g.options) ? `<div class="optlist">${g.options.map((o) => `<div><b>${o.v}</b> ${esc(o.t)}</div>`).join('')}</div>` : ''}
      ${g.type === 'heading' ? `<div class="optlist">${g.options.map((o) => `<div><b>${o.v}</b> ${esc(o.t)}</div>`).join('')}</div>` : ''}
      ${qs.filter((x) => x.si === si && x.gi === gi).map(qHtml).join('')}</div>`).join('')).join('');

    const passageHtml = (st) => `<h2>${esc(st.title)}</h2>${st.paragraphs.map(([l, t]) => `<p>${l ? `<span class="pl">${esc(l)}</span>` : ''}${esc(t)}</p>`).join('')}`;

    main.innerHTML = `
      <div class="sticky-bar"><div class="row between">
        <div class="row"><button class="btn sm" id="quit">← ${opts.mock ? 'Mock overview' : 'Library'}</button><b>${isR ? '📖' : '🎧'} ${sets.length > 1 ? `${isR ? 'Reading' : 'Listening'} test (${sets.length} ${isR ? 'passages' : 'sections'})` : esc(sets[0].title)}</b>
        <span class="chip ${exam ? 'bad' : 'good'}">${exam ? 'Exam mode' : 'Practice mode'}</span>${opts.diag ? '<span class="chip warn">Diagnostic</span>' : ''}</div>
        <div class="row"><span class="muted" id="answered">0/${qs.length} answered</span><span class="timerbox" id="tmr">00:00</span><button class="btn pri" id="submit">Submit answers</button></div>
      </div></div>
      <div id="result"></div>
      ${isR ? `<div class="split">
          <div class="card passage" id="passage">${sets.length > 1 ? `<div class="tabs" id="ptabs">${sets.map((s, i) => `<button data-p="${i}" class="${i === 0 ? 'on' : ''}">Passage ${i + 1}</button>`).join('')}</div>` : ''}<div id="ptext">${passageHtml(sets[0])}</div></div>
          <div class="card" id="qs">${groupsHtml()}</div></div>`
        : `<div class="card" id="playercard"></div><div class="card" id="qs">${groupsHtml()}</div><div class="card" id="transcript" style="display:none"></div>`}`;

    const timer = App.timer(App.$('#tmr', main), exam && isR ? minutes * 60 : 0, () => { App.toast('Time is up! Your answers have been submitted.', 'bad'); submit(); });
    if (isR && sets.length > 1) App.$$('#ptabs button', main).forEach((b) => b.addEventListener('click', () => {
      App.$$('#ptabs button', main).forEach((x) => x.classList.toggle('on', x === b));
      App.$('#ptext', main).innerHTML = passageHtml(sets[+b.dataset.p]);
      App.$('#passage', main).scrollTop = 0;
    }));
    const qsEl = App.$('#qs', main);
    const onInput = (e) => {
      const name = e.target.name;
      if (!name || submitted) return;
      answers[name.slice(1)] = e.target.value;
      App.$('#answered', main).textContent = `${Object.values(answers).filter((v) => String(v).trim()).length}/${qs.length} answered`;
    };
    qsEl.addEventListener('change', onInput);
    qsEl.addEventListener('input', onInput);
    App.$('#quit', main).addEventListener('click', () => {
      if (!submitted && Object.keys(answers).length && !confirm('Leave without submitting? Your answers will be lost.')) return;
      App.go(opts.mock ? '#/mock' : isR ? '#/reading' : '#/listening');
    });
    App.$('#submit', main).addEventListener('click', () => {
      const missing = qs.length - Object.values(answers).filter((v) => String(v).trim()).length;
      if (!submitted && missing && !confirm(`${missing} question(s) unanswered. There’s no penalty for guessing — submit anyway?`)) return;
      submit();
    });

    if (!isR) setupPlayer(App.$('#playercard', main), sets, exam);

    function submit() {
      if (submitted) return;
      submitted = true;
      timer.stop();
      App.stopSpeech();
      if (App._playerStop) App._playerStop();
      let correct = 0;
      const qtypes = {};
      qs.forEach((x) => {
        const given = answers[x.key] || '';
        const ok = isRight(x.q.a, given);
        if (ok) correct++;
        const t = x.g.type;
        qtypes[t] = qtypes[t] || { c: 0, t: 0 };
        qtypes[t].t++; if (ok) qtypes[t].c++;
        const el = App.$(`#q-${x.key}`, main);
        el.classList.add(ok ? 'right' : 'wrong');
        App.$$('input,select', el).forEach((i) => (i.disabled = true));
        App.$('.fb', el).innerHTML = `${ok ? '✅ Correct' : `❌ Your answer: <b>${esc(given || '(blank)')}</b> · Correct: <b>${esc(ansText(x.q.a))}</b>`}${x.q.exp ? `<div class="muted">💡 ${esc(x.q.exp)}</div>` : ''}`;
        if (!ok) App.addError({ skill, qtype: t, set: sets[x.si].title, question: x.q.q, given, correct: ansText(x.q.a), exp: x.q.exp || '' });
      });
      const total = qs.length;
      const band = isR ? App.readingBand(correct, total, sets[0].type) : App.listeningBand(correct, total);
      const mins = timer.elapsed() / 60;
      const r = App.recordResult({ skill, kind: isR ? 'reading' : 'listening', title: sets.map((s) => s.title).join(' + '), setIds: sets.map((s) => s.id), correct, total, band, qtypes, minutes: mins, mode: opts.mode, diagnostic: !!opts.diag, mock: !!opts.mock });
      if (opts.mock && App.mockStepDone) App.mockStepDone(skill, r);
      const breakdown = Object.entries(qtypes).map(([t, v]) => ({ label: App.QTYPE_LABEL[t] || t, value: v.c / v.t, right: `${v.c}/${v.t}` }));
      const weakest = Object.entries(qtypes).sort((a, b) => a[1].c / a[1].t - b[1].c / b[1].t)[0];
      App.$('#result', main).innerHTML = `<div class="card" style="border-left:6px solid ${band >= App.state.profile.target[skill] ? 'var(--good)' : 'var(--warn)'}">
        <div class="grid g3">
          <div class="stat"><div class="l">Score</div><div class="v">${correct}/${total}</div><div class="l">≈ ${App.scaleTo40(correct, total)}/40</div></div>
          <div class="stat"><div class="l">Band (official conversion)</div><div class="band-big ${App.bandClass(band, App.state.profile.target[skill])}">${App.fmtBand(band)}</div><div class="l">your target: ${App.fmtBand(App.state.profile.target[skill])}</div></div>
          <div>${App.barList(breakdown)}</div>
        </div>
        <p style="margin:10px 0 0">⏱️ ${App.fmtTime(timer.elapsed())} ${isR ? `(target ≤ ${minutes}:00)` : ''} · New ${App.SKILL_NAMES[skill]} estimate: <b>${App.fmtBand(App.state.estimates[skill])}</b>.
        ${weakest && weakest[1].c < weakest[1].t ? ` Weakest type: <b>${esc(App.QTYPE_LABEL[weakest[0]])}</b> — ${esc(TYPE_TIP[weakest[0]] || '')}` : ''}</p>
        <div class="row" style="margin-top:12px">
          ${opts.mock ? '<a class="btn pri" href="#/mock">Continue mock test →</a>' : `<button class="btn pri" id="again">Try another</button><a class="btn" href="#/dashboard">Dashboard</a>`}
          <a class="btn" href="#/progress?tab=errors">Error log</a></div></div>`;
      const again = App.$('#again', main);
      if (again) again.addEventListener('click', () => App.go(isR ? '#/reading' : '#/listening'));
      if (!isR) {
        const tr = App.$('#transcript', main);
        tr.style.display = '';
        tr.innerHTML = `<h3>Transcript</h3><div class="transcript">${sets.map((st) => `<h4>${esc(st.title)}</h4>` + st.script.map(([sp, t]) => `<p><b>${esc(st.speakers[sp].name)}:</b> ${esc(t)}</p>`).join('')).join('')}</div>`;
      }
      App.$('#submit', main).disabled = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      App.toast(`Band ${App.fmtBand(band)} — saved to your progress.`, 'good');
    }
  }

  /* ---------------- listening player ---------------- */
  function setupPlayer(el, sets, exam) {
    const hasTTS = 'speechSynthesis' in window;
    const lines = [];
    sets.forEach((st, i) => {
      lines.push({ narr: true, text: (sets.length > 1 ? `Section ${i + 1}. ` : '') + st.intro, wait: exam ? 20 : 8 });
      st.script.forEach(([sp, t]) => lines.push({ sp: st.speakers[sp], text: t }));
      lines.push({ narr: true, text: sets.length > 1 && i < sets.length - 1 ? 'That is the end of this section.' : 'That is the end of the recording. You now have time to check your answers.' });
    });
    let idx = 0, state = 'idle', token = 0;
    el.innerHTML = `<div class="player">
        <button class="btn pri lg" id="play">▶ Play</button>
        ${exam ? '' : '<button class="btn" id="pause" disabled>⏸ Pause</button><button class="btn" id="back">⏪ Back 1 line</button>'}
        <div class="prog"><div class="bar"><i id="pbar" style="width:0%"></i></div><div class="muted" id="pstat" style="font-size:.85rem;margin-top:4px">${exam ? 'Exam mode: the recording plays ONCE and cannot be paused.' : 'Practice mode: pause and rewind as needed.'}</div></div>
        <label class="muted" style="font-size:.85rem">Speed <select id="rate"><option value="0.8">0.8×</option><option value="0.95" selected>Normal</option><option value="1.1">1.1×</option></select></label>
      </div>
      ${hasTTS ? '' : '<p class="bad">Speech is not supported in this browser — use Chrome or Edge.</p>'}
      <p class="muted" style="font-size:.82rem;margin:8px 0 0">Tip: read the questions during the pause before each section and predict the kind of answer you need.</p>`;
    const $ = (s) => App.$(s, el);
    const voices = () => App.pickVoices();
    const rate = () => +$('#rate').value;
    const update = (txt) => { $('#pbar').style.width = `${Math.round((idx / lines.length) * 100)}%`; if (txt) $('#pstat').textContent = txt; };
    const wait = (sec, my) => new Promise((res) => {
      let left = sec;
      const t = setInterval(() => { if (my !== token) { clearInterval(t); res(); return; } update(`Reading time: ${left}s — look at the questions`); if (--left < 0) { clearInterval(t); res(); } }, 1000);
    });
    async function loop() {
      const my = ++token;
      state = 'playing';
      while (idx < lines.length && my === token) {
        const ln = lines[idx];
        const vs = voices();
        const v = ln.narr ? vs[0] : vs.length ? vs[(ln.sp.voice || 0) % vs.length] : null;
        update(ln.narr ? 'Instructions' : `${ln.sp.name} speaking…`);
        const res = await App.speak(ln.text, { voice: v, pitch: ln.narr ? 1 : ln.sp.pitch, rate: rate(), cancelled: () => my !== token });
        if (my !== token) return;
        if (res && res.ok === false) {
          token++;
          state = 'idle';
          $('#play').disabled = false;
          $('#play').textContent = '▶ Try again';
          update('⚠️ No audio: your browser’s speech engine is not producing sound.');
          if (!App.$('#showtr', el)) el.insertAdjacentHTML('beforeend', `<div class="feas at-risk" style="margin-top:10px">Speech isn’t playing in this window. Open the app in <b>Chrome or Edge</b> (a normal browser window), check your volume, then press Play again. As a fallback you can read the transcript below — but practise with audio for real listening skills.
            <button class="btn sm" id="showtr" style="margin-left:6px">Show transcript</button></div>`);
          const b = App.$('#showtr', el);
          if (b) b.addEventListener('click', () => { const tr = App.$('#transcript'); tr.style.display = ''; tr.innerHTML = `<h3>Transcript</h3><div class="transcript">${sets.map((st) => st.script.map(([sp, t]) => `<p><b>${esc(st.speakers[sp].name)}:</b> ${esc(t)}</p>`).join('')).join('')}</div>`; b.disabled = true; });
          return;
        }
        if (ln.wait) await wait(ln.wait, my);
        if (my !== token) return;
        idx++;
      }
      if (my === token) { state = 'done'; update('Recording finished. Check your answers, then submit.'); $('#play').disabled = true; }
    }
    $('#play').addEventListener('click', () => {
      if (!hasTTS) return;
      if (exam) $('#play').disabled = true;
      if (state === 'done') { idx = 0; }
      const p = $('#pause'); if (p) p.disabled = false;
      $('#play').textContent = '▶ Playing…';
      loop();
    });
    const pause = $('#pause');
    if (pause) pause.addEventListener('click', () => { token++; App.stopSpeech(); state = 'paused'; $('#play').textContent = '▶ Resume'; update('Paused'); });
    const back = $('#back');
    if (back) back.addEventListener('click', () => { idx = Math.max(0, idx - 1); if (state === 'playing') { token++; App.stopSpeech(); setTimeout(loop, 150); } else update(`Will resume from line ${idx + 1}`); });
    App._playerStop = () => { token++; App.stopSpeech(); };
    App.onCleanup(() => { token++; App.stopSpeech(); });
  }

  function page(skill) {
    return {
      render(main, params) {
        if (params.ids) {
          const all = skill === 'R' ? App.data.reading : App.data.listening;
          const sets = params.ids.split(',').map((id) => all.find((s) => s.id === id)).filter(Boolean);
          return run(main, skill, sets, { mode: 'exam', mock: params.mock === '1' });
        }
        if (params.set) {
          const st = (skill === 'R' ? App.data.reading : App.data.listening).find((s) => s.id === params.set);
          if (st) return run(main, skill, [st], { mode: params.mode || 'practice', diag: params.diag === '1' });
        }
        if (params.diag === '1' || (params.mode === 'exam' && !params.focus)) {
          return run(main, skill, [App.pickSet(skill)], { mode: 'exam', diag: params.diag === '1' });
        }
        library(main, skill, params);
      },
    };
  }
  App.pages.reading = page('R');
  App.pages.listening = page('L');
})();
