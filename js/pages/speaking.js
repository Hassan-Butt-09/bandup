/* Speaking studio: examiner voice, timers, recording, live transcript and fluency/lexis analysis */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  const SD = () => App.data.speaking;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const LIMIT = { 1: 40, 2: 120, 3: 75 };

  function buildQueue(part) {
    const P1 = SD().part1, P2 = SD().part2;
    const t = App.shuffle(P1);
    const card = App.pick(P2);
    const q = [];
    const p1 = (topics, n) => topics.forEach((tp, i) => tp.qs.slice(0, n[i]).forEach((x, j) => q.push({ part: 1, text: (j === 0 ? `Let’s talk about ${tp.topic.toLowerCase()}. ` : '') + x, topic: tp.topic })));
    if (part === '1') p1([t[0], t[1]], [4, 3]);
    if (part === '2') q.push({ part: 2, card });
    if (part === '3') { q.push({ part: 3, intro: true, card }); card.part3.forEach((x) => q.push({ part: 3, text: x })); }
    if (part === 'full') {
      q.push({ part: 1, text: 'Good afternoon. My name is Alex, and I will be your examiner today. In this first part, I’d like to ask you some questions about yourself.', intro: true });
      p1([t[0], t[1]], [3, 3]);
      q.push({ part: 2, card });
      q.push({ part: 3, intro: true, card });
      card.part3.forEach((x) => q.push({ part: 3, text: x }));
    }
    return q.filter((x) => !(x.part === 3 && x.intro && part !== '3' && part !== 'full'));
  }

  /* ---------------- analysis ---------------- */
  App.analyzeSpeaking = function (answers) {
    const all = answers.map((a) => a.transcript).join(' ').toLowerCase();
    const ws = all.match(/[a-z']+/g) || [];
    const n = ws.length;
    const secs = answers.reduce((a, x) => a + (x.secs || 0), 0);
    const wpm = secs > 5 ? Math.round(n / (secs / 60)) : 0;
    const fillerList = ['um', 'uh', 'er', 'erm', 'hmm', 'you know', 'i mean', 'basically', 'sort of', 'kind of'];
    const fillers = fillerList.reduce((a, f) => a + ((' ' + all + ' ').match(new RegExp(`\\s${f}\\s`, 'g')) || []).length, 0);
    const stop = App.data.stopwords;
    const content = ws.filter((w) => !stop.has(w) && w.length > 2);
    const sample = content.slice(0, 150);
    const div = sample.length ? new Set(sample).size / sample.length : 0;
    const linkers = App.data.linkers.filter((l) => (' ' + all + ' ').includes(' ' + l + ' '));
    const complex = ['although', 'whereas', 'which', 'who', 'if', 'unless', 'because', 'since', 'while', 'would', 'could have', 'had been', 'used to', 'not only', 'even though', 'whether'].reduce((a, m) => a + ((' ' + all + ' ').match(new RegExp(`\\s${m}\\s`, 'g')) || []).length, 0);
    const acad = new Set(content.filter((w) => App.data.academicWords.some((a) => a.length > 4 && w.startsWith(a.slice(0, a.length - 1)))));
    const vocabHits = new Set(App.data.vocab.filter((v) => all.includes(v.w.toLowerCase())).map((v) => v.w));
    const byPart = {};
    answers.forEach((a) => { const k = a.part; byPart[k] = byPart[k] || { n: 0, words: 0 }; byPart[k].n++; byPart[k].words += (a.transcript.match(/[a-z']+/gi) || []).length; });
    const confs = answers.flatMap((a) => a.conf || []);
    const conf = confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : null;
    const fb = { good: [], fix: [] };
    let FC = 4.5;
    if (wpm >= 110 && wpm <= 175) { FC += 1; fb.good.push(`Natural speaking speed (${wpm} words/min).`); } else if (wpm >= 85) { FC += 0.5; if (wpm < 110) fb.fix.push(`Speaking rate is slow (${wpm} wpm). Aim for 120–160 — practise speaking without stopping to search for perfect words.`); } else if (wpm) fb.fix.push(`Very slow rate (${wpm} wpm) suggests long pauses. Use phrases like “Let me think…” instead of silence.`);
    const p1 = byPart[1], p2 = byPart[2], p3 = byPart[3];
    let lenScore = 0, lenParts = 0;
    if (p1) { lenParts++; const avg = p1.words / p1.n; if (avg >= 30) lenScore++; else fb.fix.push(`Part 1 answers average ${Math.round(avg)} words — extend with a reason and an example (aim 30–50).`); }
    if (p2) { lenParts++; if (p2.words >= 200) { lenScore++; fb.good.push('You spoke at length in Part 2.'); } else fb.fix.push(`Part 2: ${p2.words} words — aim to speak for the full 2 minutes (≈220–300 words). Use the 4 bullet points as a road map.`); }
    if (p3) { lenParts++; const avg = p3.words / p3.n; if (avg >= 50) lenScore++; else fb.fix.push(`Part 3 answers average ${Math.round(avg)} words — develop: opinion → reason → example → contrast.`); }
    FC += lenParts ? (lenScore / lenParts) * 1 : 0;
    if (linkers.length >= 5) { FC += 1; fb.good.push(`Good range of connectives (${linkers.slice(0, 5).join(', ')}).`); } else if (linkers.length >= 3) FC += 0.5; else fb.fix.push('Use more discourse markers: “on the other hand”, “for instance”, “that’s why”, “having said that”.');
    const fRate = n ? (fillers / n) * 100 : 0;
    if (fRate > 4) { FC -= 0.5; fb.fix.push(`Lots of fillers (${fillers}) — replace “um/you know” with short pauses or natural hedges.`); }
    let LR = 4.5;
    if (div >= 0.7) LR += 1.5; else if (div >= 0.6) LR += 1; else if (div >= 0.5) LR += 0.5; else fb.fix.push('Vocabulary is repetitive — practise paraphrasing the question in your answer.');
    if (acad.size + vocabHits.size >= 8) { LR += 1; fb.good.push('Good use of less common, topic-specific vocabulary.'); } else if (acad.size + vocabHits.size >= 4) LR += 0.5; else fb.fix.push('Add topic vocabulary and collocations (e.g. “a sedentary lifestyle”, “raise awareness of”).');
    let GRA = 4.5;
    const cPer = n ? (complex / n) * 100 : 0;
    if (cPer >= 5) GRA += 1.5; else if (cPer >= 3) GRA += 1; else if (cPer >= 1.5) GRA += 0.5; else fb.fix.push('Use more complex structures: “If I had…, I would…”, relative clauses (“which…”), “Although…”.');
    if (/\b(was|were|had|went|did|used to)\b/.test(all) && /\b(will|would|going to)\b/.test(all)) { GRA += 0.5; fb.good.push('You use a range of tenses.'); }
    let P = conf == null ? null : conf >= 0.9 ? 7 : conf >= 0.82 ? 6.5 : conf >= 0.72 ? 6 : 5.5;
    const cl = (x) => App.clamp(App.roundHalf(x), 3, 8.5);
    FC = cl(FC); LR = cl(LR); GRA = cl(GRA);
    if (P == null) P = App.roundHalf((FC + LR + GRA) / 3);
    if (n < 25) { FC = LR = GRA = Math.min(FC, 4); }
    return { words: n, secs: Math.round(secs), wpm, fillers, div: Math.round(div * 100), linkers, conf, scores: { FC, LR, GRA, P }, band: App.roundHalfMean([FC, LR, GRA, P]), fb };
  };

  /* ---------------- landing ---------------- */
  function landing(main) {
    const hist = App.state.speaking.slice().reverse().slice(0, 8);
    main.innerHTML = `<div class="page-head"><div><h1>🗣️ Speaking</h1><p>An examiner voice asks the questions; you answer out loud. Your answers are recorded and transcribed so you can review fluency, vocabulary and grammar.</p></div></div>
      ${!SR ? '<div class="card feas tight">Live transcription needs Chrome or Edge. You can still practise with the timer, recording and self-assessment.</div>' : ''}
      <div class="grid g4">
        ${[['1', 'Part 1', 'Introduction & interview', '4–5 min · familiar topics'], ['2', 'Part 2', 'Long turn (cue card)', '1 min prep · 2 min talk'], ['3', 'Part 3', 'Discussion', '4–5 min · abstract questions'], ['full', 'Full test', 'Parts 1 → 2 → 3', '11–14 min · like the real thing']].map(([k, a, b, c]) => `
          <div class="card"><h3>${a}</h3><p style="margin:0">${b}</p><p class="muted">${c}</p><a class="btn pri" href="#/speaking?part=${k}">Start</a></div>`).join('')}
      </div>
      <div class="grid g2">
        <div class="card"><h3>Useful language</h3>${Object.entries(SD().phrases).map(([k, v]) => `<details class="acc"><summary>${esc(k)}</summary><ul>${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>`).join('')}</div>
        <div class="card"><h3>Recent sessions</h3>${hist.length ? `<ul class="list-clean">${hist.map((h) => `<li class="row between"><span>${App.fmtDate(h.date)} · ${h.part === 'full' ? 'Full test' : 'Part ' + h.part}</span><span class="muted">${h.words} words · ${h.wpm} wpm</span><span class="chip ${App.bandClass(h.band, App.state.profile.target.S)}">${App.fmtBand(h.band)}</span></li>`).join('')}</ul>` : '<p class="muted">No sessions yet.</p>'}
        <h3 style="margin-top:14px">Band descriptors (simplified)</h3>${Object.values(SD().descriptors).map((c) => `<details class="acc"><summary>${esc(c.name)}</summary><table class="data">${[5, 6, 7, 8].map((b) => `<tr><th>Band ${b}</th><td>${esc(c[b])}</td></tr>`).join('')}</table></details>`).join('')}</div>
      </div>`;
  }

  /* ---------------- session ---------------- */
  function session(main, part, opts) {
    const queue = buildQueue(part);
    const answers = [];
    let qi = -1, stopped = false;
    let rec = null, recActive = false, current = null, mediaRec = null, chunks = [], stream = null, audioUrl = null;
    const examinerVoice = () => { const v = App.pickVoices(); return v[0] || null; };

    main.innerHTML = `<div class="sticky-bar"><div class="row between">
        <div class="row"><button class="btn sm" id="sback">← ${opts.mock ? 'Mock overview' : 'Speaking'}</button><b>🗣️ ${part === 'full' ? 'Full speaking test' : 'Part ' + part}</b>${opts.diag ? '<span class="chip warn">Diagnostic</span>' : ''}</div>
        <div class="row"><span class="muted" id="sprog"></span><span class="timerbox" id="stmr">00:00</span></div></div></div>
      <div class="card" id="stage" style="text-align:center"></div>
      <div class="card"><h3 style="margin-bottom:6px">Live transcript</h3><div class="live" id="live"><i>${SR ? 'Your words will appear here as you speak.' : 'Transcription not available in this browser.'}</i></div></div>
      <div id="sres"></div>`;
    const stage = App.$('#stage', main);
    let tmr = null;
    const setTimer = (sec, onEnd) => { if (tmr) tmr.stop(); tmr = App.timer(App.$('#stmr', main), sec, onEnd); };

    const cleanup = () => {
      stopped = true;
      App.stopSpeech();
      stopRec();
      if (mediaRec && mediaRec.state !== 'inactive') try { mediaRec.stop(); } catch (e) {}
      if (stream) stream.getTracks().forEach((t) => t.stop());
    };
    App.onCleanup(cleanup);
    App.$('#sback', main).addEventListener('click', () => { if (answers.length && !confirm('End the session? Answers so far will not be scored.')) return; cleanup(); App.go(opts.mock ? '#/mock' : '#/speaking'); });

    /* speech recognition */
    function startRec() {
      if (!SR) return;
      try {
        rec = new SR();
        rec.lang = 'en-GB';
        rec.continuous = true;
        rec.interimResults = true;
        recActive = true;
        rec.onresult = (e) => {
          let interim = '';
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const r = e.results[i];
            if (r.isFinal) { current.transcript += (current.transcript ? ' ' : '') + r[0].transcript.trim(); if (r[0].confidence) current.conf.push(r[0].confidence); }
            else interim += r[0].transcript;
          }
          App.$('#live', main).innerHTML = `${esc(current.transcript)} <i>${esc(interim)}</i>`;
        };
        rec.onend = () => { if (recActive && !stopped) try { rec.start(); } catch (e) {} };
        rec.onerror = (e) => { if (e.error === 'not-allowed') { recActive = false; App.toast('Microphone permission denied — transcription off.', 'bad'); } };
        rec.start();
      } catch (e) { console.warn(e); }
    }
    function stopRec() { recActive = false; if (rec) try { rec.stop(); } catch (e) {} }

    async function startMedia() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRec = new MediaRecorder(stream);
        mediaRec.ondataavailable = (e) => chunks.push(e.data);
        mediaRec.onstop = () => { audioUrl = URL.createObjectURL(new Blob(chunks, { type: mediaRec.mimeType || 'audio/webm' })); const a = App.$('#playback', main); if (a) a.src = audioUrl; };
        mediaRec.start();
      } catch (e) { App.toast('No microphone access — recording disabled.', 'bad'); }
    }

    function askAndAnswer(q, intro) {
      current = { part: q.part, q: q.text || (q.card && q.card.card) || '', transcript: '', conf: [], secs: 0 };
      App.$('#live', main).innerHTML = '<i>Listen to the examiner…</i>';
      return App.speak(intro || q.text, { voice: examinerVoice(), cancelled: () => stopped });
    }

    function answerPhase(limit, label) {
      return new Promise((resolve) => {
        const start = Date.now();
        let finished = false;
        const end = () => { if (finished) return; finished = true; stopRec(); current.secs = (Date.now() - start) / 1000; answers.push(current); resolve(); };
        stage.querySelector('#ans').innerHTML = `<button class="mic rec" id="micbtn" title="Stop">■</button><p class="muted">${label} — click when you have finished (auto-stops at ${App.fmtTime(limit)})</p>`;
        App.$('#micbtn', main).addEventListener('click', end);
        App.$('#live', main).innerHTML = '<i>Speak now…</i>';
        startRec();
        setTimer(limit, end);
      });
    }

    async function next() {
      if (stopped) return;
      qi++;
      App.$('#sprog', main).textContent = `Question ${Math.min(qi + 1, queue.length)} of ${queue.length}`;
      if (qi >= queue.length) return finish();
      const q = queue[qi];
      if (q.part === 2) {
        stage.innerHTML = `<h3>Part 2 — Long turn</h3><p class="muted">I’m going to give you a topic, and I’d like you to talk about it for one to two minutes. You have one minute to think and make notes.</p>
          <div class="cue" style="text-align:left;max-width:560px;margin:0 auto"><b>${esc(q.card.card)}</b><p style="margin:6px 0 0">You should say:</p><ul>${q.card.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
          <textarea class="inp" id="notes" style="max-width:560px;margin:12px auto 0;display:block;height:90px" placeholder="Your notes (key words only)…"></textarea>
          <div id="ans" style="margin-top:12px"><button class="btn" id="skipprep">I’m ready — start talking</button></div>`;
        await App.speak('Here is your topic. You have one minute to prepare.', { voice: examinerVoice(), cancelled: () => stopped });
        if (stopped) return;
        await new Promise((res) => { setTimer(60, res); App.$('#skipprep', main).addEventListener('click', res); });
        if (stopped) return;
        await askAndAnswer(q, 'All right. Remember you have one to two minutes for this. Please start speaking now.');
        if (stopped) return;
        await answerPhase(LIMIT[2], 'Talk about the topic');
        await App.speak('Thank you.', { voice: examinerVoice(), cancelled: () => stopped });
        return next();
      }
      if (q.intro) {
        stage.innerHTML = `<h3>${q.part === 3 ? 'Part 3 — Discussion' : 'Part 1 — Introduction'}</h3><p class="muted">${q.part === 3 ? 'We’ve been talking about a topic, and now I’d like to discuss some more general questions related to it.' : esc(q.text)}</p>`;
        await App.speak(q.part === 3 ? 'We have been talking about ' + q.card.card.replace(/^Describe /, '').replace(/\.$/, '') + '. Now I would like to discuss with you some more general questions related to this.' : q.text, { voice: examinerVoice(), cancelled: () => stopped });
        return next();
      }
      stage.innerHTML = `<span class="chip">Part ${q.part}</span><h2 style="margin-top:10px">${esc(q.text)}</h2><div id="ans"><p class="muted">🔊 Examiner speaking…</p></div>`;
      await askAndAnswer(q);
      if (stopped) return;
      await answerPhase(LIMIT[q.part], q.part === 1 ? 'Answer + reason + example' : 'Give your opinion, explain and give an example');
      return next();
    }

    function finish() {
      stopped = true;
      if (tmr) tmr.stop();
      stopRec();
      if (mediaRec && mediaRec.state !== 'inactive') mediaRec.stop();
      if (stream) stream.getTracks().forEach((t) => t.stop());
      const an = App.analyzeSpeaking(answers);
      const hasT = an.words >= 25;
      const p = App.state.profile;
      stage.innerHTML = '<h2>Test finished — well done! 👏</h2><p class="muted">Review your results below.</p>';
      const ds = SD().descriptors;
      const res = App.$('#sres', main);
      const draw = () => {
        res.innerHTML = `<div class="card" style="border-left:6px solid ${an.band >= p.target.S ? 'var(--good)' : 'var(--warn)'}">
          <div class="row between"><h2 style="margin:0">Estimated Speaking band: <span class="${App.bandClass(an.band, p.target.S)}">${App.fmtBand(an.band)}</span></h2>
          ${opts.mock ? '<a class="btn pri" href="#/mock">Continue mock test →</a>' : '<a class="btn pri" href="#/speaking">Practise again</a>'}</div>
          ${!hasT ? '<p class="warn">Not enough transcribed speech for an automatic estimate. Rate yourself below honestly using the descriptors — this sets your band.</p>' : '<p class="muted">Automatic estimate from your transcript. Pronunciation is estimated from recognition confidence — adjust it below after listening to your recording.</p>'}
          <div class="grid g4">${['FC', 'LR', 'GRA', 'P'].map((k) => `<div class="card flat stat"><div class="l">${esc(ds[k].name)}</div><div class="v">${App.fmtBand(an.scores[k])}</div>
            <select class="inp" data-self="${k}" style="margin-top:6px"><option value="">Adjust…</option>${[4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9].map((b) => `<option ${an.scores[k] === b ? 'selected' : ''}>${b}</option>`).join('')}</select></div>`).join('')}</div>
          <div class="grid g3" style="margin-top:12px"><div class="stat"><div class="v" style="font-size:1.4rem">${an.words}</div><div class="l">words spoken</div></div><div class="stat"><div class="v" style="font-size:1.4rem">${an.wpm || '–'}</div><div class="l">words / minute</div></div><div class="stat"><div class="v" style="font-size:1.4rem">${an.div}%</div><div class="l">vocabulary variety</div></div></div>
          <div class="grid g2" style="margin-top:10px"><div>${an.fb.good.length ? `<h3>✅ Strengths</h3><ul>${an.fb.good.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div><div><h3>🔧 Work on</h3><ul>${an.fb.fix.slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join('') || '<li>Keep practising with longer, more developed answers.</li>'}</ul></div></div>
          <h3>🎧 Your recording</h3><audio id="playback" controls style="width:100%" ${audioUrl ? `src="${audioUrl}"` : ''}></audio>
          <p class="muted" style="font-size:.85rem">Listen for: long pauses, unclear word endings (-ed, -s), flat intonation, and words you repeat.</p>
          <div class="row"><button class="btn pri" id="aispk">🤖 AI examiner feedback</button><button class="btn good" id="savespk">Save result</button></div><div id="aispkbox"></div>
        </div>
        <div class="card"><h3>Transcript by question</h3>${answers.map((a) => `<div style="padding:8px 0;border-bottom:1px solid var(--line)"><b>Part ${a.part}:</b> ${esc(a.q)}<div class="muted">${esc(a.transcript) || '<i>(no transcript)</i>'} <span class="chip grey">${Math.round(a.secs)}s · ${(a.transcript.match(/\S+/g) || []).length} words</span></div></div>`).join('')}</div>`;
        App.$$('[data-self]', res).forEach((s) => s.addEventListener('change', () => { if (s.value) { an.scores[s.dataset.self] = +s.value; an.band = App.roundHalfMean(Object.values(an.scores)); draw(); } }));
        App.$('#savespk', res).addEventListener('click', save);
        App.$('#aispk', res).addEventListener('click', ai);
      };
      let saved = null;
      function save() {
        if (saved) { App.updateResultBand(saved.id, an.band); App.toast('Result updated.', 'good'); return; }
        saved = App.recordResult({ skill: 'S', kind: 'speaking', title: part === 'full' ? 'Full speaking test' : 'Part ' + part, band: an.band, minutes: answers.reduce((a, x) => a + x.secs, 0) / 60 + answers.length * 0.3, diagnostic: !!opts.diag, mock: !!opts.mock, detail: an.scores });
        App.state.speaking.push({ id: saved.id, date: App.today(), part, band: an.band, words: an.words, wpm: an.wpm, scores: an.scores, answers: answers.map((a) => ({ part: a.part, q: a.q, t: a.transcript })) });
        if (App.state.speaking.length > 60) App.state.speaking.splice(0, App.state.speaking.length - 60);
        App.save();
        if (opts.mock && App.mockStepDone) App.mockStepDone('S', saved);
        App.toast(`Saved — Speaking band ${App.fmtBand(an.band)}.`, 'good');
      }
      async function ai() {
        const box = App.$('#aispkbox', res);
        if (!App.state.settings.apiKey) { box.innerHTML = '<div class="callout" style="margin-top:10px">Add your Anthropic API key in <a href="#/settings">Settings</a> for examiner-style feedback on your transcript.</div>'; return; }
        if (!hasT) { box.innerHTML = '<p class="warn">No transcript to assess.</p>'; return; }
        box.innerHTML = '<p class="muted">⏳ Assessing your answers…</p>';
        try {
          const r = await App.ai.gradeSpeaking({ answers, stats: { wpm: an.wpm, fillers: an.fillers } });
          box.innerHTML = App.ai.renderSpeakingFeedback(r);
          if (r.criteria) { ['FC', 'LR', 'GRA'].forEach((k) => r.criteria[k] && (an.scores[k] = r.criteria[k].band)); an.band = App.roundHalfMean(Object.values(an.scores)); App.toast(`AI estimate applied: ${App.fmtBand(an.band)}. Click Save result.`, 'good'); }
          const keep = box.innerHTML; draw(); App.$('#aispkbox', res).innerHTML = keep;
        } catch (e) { box.innerHTML = `<p class="bad">AI feedback failed: ${esc(e.message || e)}</p>`; }
      }
      draw();
      save();
    }

    stage.innerHTML = `<h2>Ready?</h2><p class="muted">${part === 'full' ? 'This full test takes about 12 minutes.' : 'Find a quiet place.'} Allow microphone access so your answers can be recorded and transcribed.</p>
      <button class="btn pri lg" id="sgo">🎙️ Start</button>`;
    App.$('#sgo', main).addEventListener('click', async () => { await startMedia(); next(); });
  }

  App.pages.speaking = {
    render(main, params) {
      if (params.part) return session(main, params.part, { diag: params.diag === '1', mock: params.mock === '1' });
      landing(main);
    },
  };
})();
