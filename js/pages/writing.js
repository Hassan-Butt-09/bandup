/* Writing studio: prompts, timed editor, automatic analysis on the 4 official criteria, model answers */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  const D = () => App.data.writing;
  const BASIC = ['good', 'bad', 'big', 'nice', 'get', 'got', 'things', 'thing', 'stuff', 'a lot of', 'lots of', 'very'];
  const INFORMAL = ['gonna', 'wanna', 'gotta', 'kids', 'okay', 'ok', 'awesome', 'cool', 'guys', 'super', 'pretty much', 'etc', 'and so on', 'stuff'];

  const words = (t) => (t.match(/[A-Za-z][A-Za-z'’-]*/g) || []);
  const countPhrase = (lower, ph) => { const re = new RegExp(`(^|[^a-z])${ph.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[^a-z]|$)`, 'g'); return (lower.match(re) || []).length; };

  /** Heuristic examiner. Returns per-criterion bands, overall, and concrete feedback. */
  App.analyzeWriting = function (text, ctx) {
    const raw = text.trim();
    const lower = ' ' + raw.toLowerCase().replace(/[’]/g, "'") + ' ';
    const ws = words(raw);
    const wc = ws.length;
    const minW = ctx.task === 1 ? 150 : 250;
    const paras = raw.split(/\n\s*\n|\n/).map((p) => p.trim()).filter((p) => words(p).length >= 3);
    const sents = raw.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => words(s).length > 0);
    const sl = sents.map((s) => words(s).length);
    const avgSL = sl.length ? sl.reduce((a, b) => a + b, 0) / sl.length : 0;
    const sdSL = sl.length ? Math.sqrt(sl.reduce((a, b) => a + (b - avgSL) ** 2, 0) / sl.length) : 0;
    const stop = App.data.stopwords;
    const content = ws.map((w) => w.toLowerCase().replace(/[’']s$/, '')).filter((w) => !stop.has(w) && w.length > 2);
    const sample = content.slice(0, 160);
    const diversity = sample.length ? new Set(sample).size / sample.length : 0;
    const avgLen = content.length ? content.reduce((a, w) => a + w.length, 0) / content.length : 0;
    const linkersFound = App.data.linkers.filter((l) => countPhrase(lower, l) > 0);
    const linkerUses = App.data.linkers.reduce((a, l) => a + countPhrase(lower, l), 0);
    const acadSet = new Set();
    content.forEach((w) => { App.data.academicWords.forEach((a) => { if (a.length > 3 && w.startsWith(a.slice(0, Math.max(5, a.length - 2)))) acadSet.add(w); }); });
    const informal = INFORMAL.filter((x) => countPhrase(lower, x) > 0);
    const basic = BASIC.filter((x) => countPhrase(lower, x) > 0);
    const contractions = raw.match(/\b\w+['’](t|re|ve|ll|d|m)\b/gi) || [];
    const freq = {};
    content.forEach((w) => (freq[w] = (freq[w] || 0) + 1));
    const promptWords = new Set(words(ctx.prompt || '').map((w) => w.toLowerCase()).filter((w) => !stop.has(w) && w.length > 3));
    const repeated = Object.entries(freq).filter(([w, c]) => c >= 5 && !promptWords.has(w)).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const complexMarkers = ['although', 'though', 'whereas', 'while', 'which', 'who', 'whom', 'whose', 'if', 'unless', 'because', 'since', 'despite', 'in spite of', 'not only', 'provided that', 'as long as', 'even if', 'so that', 'in order to', 'having', 'were to', 'would have'];
    const participle = (raw.match(/,\s+(\w+ing|reaching|rising|falling|followed by|compared (with|to))\b/gi) || []).length;
    const complexCount = complexMarkers.reduce((a, m) => a + countPhrase(lower, m), 0) + participle + (ctx.task === 1 ? ['compared with', 'compared to', 'followed by', 'after this', 'by contrast'].reduce((a, m) => a + countPhrase(lower, m), 0) : 0);
    const passive = (raw.match(/\b(is|are|was|were|been|be|being)\s+(\w+ly\s+)?\w+(ed|en)\b/gi) || []).length;
    const mech = [];
    if (/\si\s/.test(' ' + raw + ' ')) mech.push('Lower-case “i” — always write “I”.');
    if (/[.!?]\s+[a-z]/.test(raw)) mech.push('A sentence starts with a lower-case letter.');
    if (/\b(\w+)\s+\1\b/i.test(raw)) mech.push('A word is repeated twice in a row (e.g. “the the”).');
    if (/\s[,.]/.test(raw)) mech.push('Space before a comma or full stop.');
    if (/,\s*however,/i.test(raw)) mech.push('“…, however, …” joining two sentences is a comma splice — use a semicolon or full stop before “However”.');
    const longSents = sl.filter((x) => x > 42).length;
    const fragments = sents.filter((s) => /^(because|which|although|while|whereas)\b/i.test(s) && !/,/.test(s)).length;
    if (longSents) mech.push(`${longSents} very long sentence(s) (40+ words) — risk of run-on errors.`);
    if (fragments) mech.push(`${fragments} possible sentence fragment(s) starting with because/which/although.`);
    const examples = ['for example', 'for instance', 'such as', 'a case in point', 'to illustrate'].some((x) => countPhrase(lower, x));
    const conclusion = ['in conclusion', 'to conclude', 'to sum up', 'in summary', 'overall,', 'all in all'].some((x) => lower.includes(x));
    const position = ['i believe', 'i think', 'in my opinion', 'in my view', 'i agree', 'i disagree', 'i would argue', 'i am convinced', 'this essay will argue', 'i firmly', 'i largely', 'i strongly', 'outweigh'].some((x) => lower.includes(x));
    const overview = ['overall', 'in general', 'it is clear that', 'it can be seen that', 'the most noticeable', 'the most striking', 'generally', 'in summary'].some((x) => lower.includes(x));
    const numbers = (raw.match(/\d+(\.\d+)?\s?(%|per cent|percent)?/g) || []).length;
    const firstPerson = (raw.match(/\b(I|my|me)\b/g) || []).length;
    const pWords = [...promptWords];
    const coverage = pWords.length ? pWords.filter((w) => lower.includes(w.slice(0, Math.max(4, w.length - 2)))).length / pWords.length : 1;

    const fb = { good: [], fix: [] };
    let TR, CC, LR, GRA;
    /* ----- Task response / achievement ----- */
    if (ctx.task === 2) {
      TR = 5;
      if (wc >= minW) TR += 1; else if (wc >= 200) TR += 0.5; else TR -= 1;
      if (position) { TR += 0.5; fb.good.push('Your position is stated clearly.'); } else fb.fix.push('State your position clearly in the introduction and the conclusion (e.g. “I firmly believe that…”). An unclear position limits Task Response to Band 5–6.');
      if (conclusion) TR += 0.5; else fb.fix.push('Add a clear conclusion that restates your answer (start with “In conclusion,”).');
      if (examples) { TR += 0.5; fb.good.push('You support ideas with examples.'); } else fb.fix.push('Support each main idea with a specific example (“For instance, in Japan…”).');
      if (coverage >= 0.6) TR += 0.5; else fb.fix.push('Some key words of the question are not addressed — make sure you answer every part of the prompt, not just the general topic.');
      if (paras.length >= 4) TR += 0.5;
    } else if (ctx.academic) {
      TR = 5;
      if (wc >= minW) TR += 0.5; else TR -= 1;
      if (overview) { TR += 1; fb.good.push('You included an overview.'); } else fb.fix.push('Add an OVERVIEW sentence summarising the main trends/differences (start with “Overall, …”). Without it Task Achievement is capped at Band 5.');
      if (numbers >= 6) { TR += 1; fb.good.push('Key features are supported with data.'); } else if (numbers >= 3) TR += 0.5; else fb.fix.push('Support your description with specific figures from the chart.');
      if (firstPerson > 0) { TR -= 0.5; fb.fix.push('Don’t give personal opinions in Academic Task 1 — report the data objectively.'); } else TR += 0.5;
      if (wc > 230) fb.fix.push('Your report is quite long — select the key features rather than describing every number.');
    } else {
      TR = 5;
      if (wc >= minW) TR += 0.5; else TR -= 1;
      const greet = /^\s*dear\b/i.test(raw);
      const signoff = /(yours (sincerely|faithfully)|best (wishes|regards)|kind regards|regards|take care|love|cheers)[,]?\s*\n?.{0,40}$/i.test(raw.slice(-80));
      if (greet && signoff) { TR += 0.5; fb.good.push('Correct letter opening and closing.'); } else fb.fix.push('Begin with “Dear …,” and end with a suitable sign-off (Yours faithfully / Yours sincerely / Best wishes) and your name.');
      const covered = (ctx.bullets || []).filter((group) => group.some((kw) => lower.includes(kw))).length;
      const nb = (ctx.bullets || []).length || 3;
      if (covered >= nb) { TR += 1; fb.good.push('All three bullet points appear to be covered.'); } else { TR += covered * 0.25; fb.fix.push(`Only about ${covered} of ${nb} bullet points seem covered — address each bullet in its own paragraph.`); }
      const formal = ctx.kind === 'formal' || ctx.kind === 'semi-formal';
      if (formal && (contractions.length || informal.length)) { TR -= 0.5; fb.fix.push('Tone: avoid contractions and informal words in a formal letter.'); } else TR += 0.5;
    }
    /* ----- Coherence & cohesion ----- */
    CC = 4.5;
    const needParas = ctx.task === 2 ? 4 : 3;
    if (paras.length >= needParas) { CC += 1; fb.good.push(`Clear paragraphing (${paras.length} paragraphs).`); } else if (paras.length >= needParas - 1) { CC += 0.5; fb.fix.push(`Use ${needParas}–5 paragraphs with one main idea each (separate them with a blank line).`); } else fb.fix.push('Your text needs paragraphs. Use an introduction, body paragraphs and a conclusion.');
    const lk = ctx.task === 1 ? [6, 4, 2] : [8, 5, 3];
    if (linkersFound.length >= lk[0]) CC += 1.5; else if (linkersFound.length >= lk[1]) CC += 1; else if (linkersFound.length >= lk[2]) CC += 0.5; else fb.fix.push('Use a wider range of linking words (however, as a result, for instance, whereas, consequently).');
    if (linkersFound.length >= lk[1]) fb.good.push(`Good range of linking devices (${linkersFound.length} different).`);
    if (wc && linkerUses / wc > 1 / 11) { CC -= 0.5; fb.fix.push('Linking words are over-used — this sounds mechanical. Use referencing (this, these, such, which) instead of starting every sentence with a linker.'); }
    if (/\b(this|these|such|which|it|they)\b/i.test(raw) && countPhrase(lower, 'this') + countPhrase(lower, 'these') + countPhrase(lower, 'such') >= 2) CC += 0.5;
    /* ----- Lexical resource ----- */
    LR = 4.5;
    if (diversity >= 0.68) LR += 1.5; else if (diversity >= 0.58) LR += 1; else if (diversity >= 0.48) LR += 0.5; else fb.fix.push('Vocabulary is repetitive — paraphrase instead of repeating the same words.');
    if (acadSet.size >= 10) LR += 1; else if (acadSet.size >= 5) LR += 0.5; else fb.fix.push('Use more precise, topic-specific vocabulary (see the Vocabulary section).');
    if (avgLen >= 5.6) LR += 0.5;
    if (informal.length) { LR -= 0.5; fb.fix.push(`Informal words: ${informal.join(', ')} — replace with academic alternatives.`); }
    if (basic.length >= 3) { LR -= 0.5; fb.fix.push(`Basic words used: ${basic.slice(0, 5).join(', ')}. Try: beneficial/detrimental, significant, obtain, numerous.`); }
    if (contractions.length) fb.fix.push(`Avoid contractions in formal writing (${contractions.slice(0, 3).join(', ')}).`);
    if (repeated.length) fb.fix.push(`Repeated words: ${repeated.map(([w, c]) => `“${w}” ×${c}`).join(', ')} — use synonyms or pronouns.`);
    if (acadSet.size >= 8 && diversity >= 0.58) fb.good.push('Good range of less common vocabulary.');
    /* ----- Grammar ----- */
    GRA = 4.5;
    const cPer = sents.length ? complexCount / sents.length : 0;
    const ct = ctx.task === 1 ? [0.6, 0.4, 0.2] : [0.9, 0.6, 0.35];
    if (cPer >= ct[0]) GRA += 1.5; else if (cPer >= ct[1]) GRA += 1; else if (cPer >= ct[2]) GRA += 0.5; else fb.fix.push('Use more complex sentences: relative clauses (which/who), concession (although/whereas), conditionals.');
    if (sdSL >= 6) GRA += 0.5;
    if (passive) GRA += 0.5;
    if (avgSL >= 13 && avgSL <= 28) GRA += 0.5; else if (avgSL < 11) fb.fix.push('Sentences are short and simple — combine some ideas into longer, complex sentences.');
    GRA -= Math.min(1.5, mech.length * 0.5);
    mech.forEach((m) => fb.fix.push('Accuracy: ' + m));
    if (cPer >= 0.6 && !mech.length) fb.good.push('Good mix of sentence structures.');
    if (wc < minW) fb.fix.unshift(`Under the word limit: ${wc}/${minW} words. This is penalised — always write at least ${minW + 10} words.`);

    const cl = (x) => App.clamp(App.roundHalf(x), 3, 8.5);
    TR = cl(TR); CC = cl(CC); LR = cl(LR); GRA = cl(GRA);
    // Under-length answers can't show range or develop ideas: cap like an examiner would
    const ratio = wc / minW;
    const cap = (c) => { TR = Math.min(TR, c.TR); CC = Math.min(CC, c.o); LR = Math.min(LR, c.o); GRA = Math.min(GRA, c.o); };
    if (ratio < 0.5) cap({ TR: 4, o: 4.5 });
    else if (ratio < 0.7) cap({ TR: 4.5, o: 5.5 });
    else if (ratio < 0.9) cap({ TR: 5.5, o: 7 });
    if (wc < 50) { TR = CC = LR = GRA = 3; }
    const band = App.roundHalfMean([TR, CC, LR, GRA]);
    return { wc, minW, paras: paras.length, sents: sents.length, avgSL: Math.round(avgSL * 10) / 10, diversity: Math.round(diversity * 100), linkers: linkersFound, academic: [...acadSet], scores: { TR, CC, LR, GRA }, band, fb };
  };
  App.roundHalfMean = (arr) => { const m = arr.reduce((a, b) => a + b, 0) / arr.length; const f = Math.floor(m), d = m - f; return d < 0.25 ? f : d < 0.75 ? f + 0.5 : f + 1; };

  /** Highlight linkers / academic words / mechanical issues in the essay text. */
  function highlight(text, an) {
    let h = esc(text);
    const mark = (list, cls) => list.slice().sort((a, b) => b.length - a.length).forEach((w) => { h = h.replace(new RegExp(`\\b(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'gi'), `<mark class="${cls}">$1</mark>`); });
    mark(an.linkers, 'link');
    mark(an.academic.slice(0, 40), 'acad');
    h = h.replace(/\b(\w+)\s+\1\b/gi, '<mark class="issue">$&</mark>').replace(/(\s)i(\s)/g, '$1<mark class="issue">i</mark>$2');
    return h.replace(/\n/g, '<br>');
  }

  App.updateResultBand = function (id, band) {
    const s = App.state;
    const r = s.results.find((x) => x.id === id);
    if (!r || typeof band !== 'number') return;
    const old = r.band;
    r.band = band;
    r.aiGraded = true;
    if (r.skill && s.estimates) {
      s.estimates[r.skill] = App.roundQuarter(App.clamp(s.estimates[r.skill] + 0.5 * (band - old), 2, 9));
      s.estimateHistory.push({ date: App.today(), ts: Date.now(), skill: r.skill, value: s.estimates[r.skill], band });
    }
    App.save();
  };

  function findPrompt(task, id) {
    const all = [...D().task1Academic, ...D().task1General, ...D().task2];
    return all.find((x) => x.id === id);
  }
  function pickPrompt(task, type) {
    const p = App.state.profile;
    const done = new Set(App.state.essays.map((e) => e.promptId));
    let list = task === 1 ? (p.testType === 'academic' ? D().task1Academic : D().task1General) : D().task2.filter((t) => !type || t.type === type);
    const fresh = list.filter((x) => !done.has(x.id));
    return (fresh.length ? fresh : list)[Math.floor(Math.random() * (fresh.length ? fresh.length : list.length))];
  }
  const taskOf = (pr) => (D().task2.includes(pr) ? 2 : 1);
  const isAcademicPrompt = (pr) => (taskOf(pr) === 2 ? App.state.profile.testType === 'academic' : D().task1Academic.includes(pr));

  function promptHtml(pr) {
    const t = taskOf(pr);
    return `<div class="prompt-box"><b>${t === 1 ? 'Writing Task 1' : 'Writing Task 2'}</b> · <span class="muted">${t === 1 ? 'Spend about 20 minutes · at least 150 words' : 'Spend about 40 minutes · at least 250 words'}</span>
      ${t === 2 ? `<span class="chip" style="margin-left:6px">${esc(App.ESSAY_LABEL[pr.type])}</span>` : ''}
      <div style="margin-top:8px">${esc(pr.prompt)}</div>
      ${t === 2 ? '<div class="muted" style="margin-top:8px">Give reasons for your answer and include any relevant examples from your own knowledge or experience.</div>' : ''}</div>
      ${pr.chart ? `<div class="chart-wrap" style="margin-top:10px">${App.renderChart(pr.chart)}</div>` : ''}`;
  }

  /* ---------------- library ---------------- */
  function library(main, params) {
    const p = App.state.profile;
    const tab = params.tab || (params.task === '1' ? '1' : '2');
    const t1 = p.testType === 'academic' ? D().task1Academic : D().task1General;
    const essays = App.state.essays.slice().reverse();
    main.innerHTML = `<div class="page-head"><div><h1>✍️ Writing</h1><p>Write under timed conditions, get an instant criterion-by-criterion analysis, then improve with model answers.</p></div>
      <div class="row"><a class="btn pri" href="#/writing?full=1">⏱️ Full paper (60 min)</a></div></div>
      <div class="tabs" id="wt">${[['2', 'Task 2 essays'], ['1', `Task 1 (${p.testType === 'academic' ? 'charts' : 'letters'})`], ['guide', 'Band descriptors & tips'], ['history', `My essays (${essays.length})`]].map(([k, l]) => `<button data-t="${k}" class="${tab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div id="wbody"></div>`;
    const body = App.$('#wbody', main);
    const draw = (k) => {
      App.$$('#wt button', main).forEach((b) => b.classList.toggle('on', b.dataset.t === k));
      if (k === '2') {
        const types = Object.keys(App.ESSAY_LABEL);
        body.innerHTML = types.map((ty) => `<div class="card"><div class="row between"><h3>${esc(App.ESSAY_LABEL[ty])}</h3><button class="btn sm" data-struct="${ty}">Structure</button></div>
          ${D().task2.filter((x) => x.type === ty).map((x) => `<div class="row between" style="padding:8px 0;border-top:1px solid var(--line)"><span style="flex:1">${esc(x.prompt)}</span>
          ${x.model ? '<span class="chip good">model answer</span>' : ''}<a class="btn sm" href="#/writing?id=${x.id}">Practice</a><a class="btn sm pri" href="#/writing?id=${x.id}&timed=1">Timed</a></div>`).join('')}</div>`).join('');
        App.$$('[data-struct]', body).forEach((b) => b.addEventListener('click', () => App.modal(`<h2>${esc(App.ESSAY_LABEL[b.dataset.struct])}</h2><ol>${D().structures[b.dataset.struct].map((s) => `<li style="margin-bottom:8px">${esc(s)}</li>`).join('')}</ol><p class="muted">Aim for 260–300 words: intro ~40 · bodies ~90–100 each · conclusion ~35.</p>`)));
      } else if (k === '1') {
        const tips = D().task1Tips[p.testType === 'academic' ? 'academic' : 'general'];
        body.innerHTML = `<div class="card"><h3>How to score well</h3><ul>${tips.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` +
          t1.map((x) => `<div class="card"><div class="row between"><h3>${esc(x.title)} <span class="chip grey">${esc(x.kind)}</span></h3><div class="row">${x.model ? '<span class="chip good">model answer</span>' : ''}<a class="btn sm" href="#/writing?id=${x.id}">Practice</a><a class="btn sm pri" href="#/writing?id=${x.id}&timed=1">Timed (20 min)</a></div></div><p class="muted" style="margin:0;white-space:pre-line">${esc(x.prompt.split('\n')[0])}</p></div>`).join('');
      } else if (k === 'guide') {
        const ds = D().descriptors;
        body.innerHTML = `<div class="card"><p>Examiners give a band for each criterion (each 25%). Here is what separates the bands — in plain words:</p>
          ${Object.values(ds).map((c) => `<details class="acc"><summary>${esc(c.name)}</summary><table class="data">${[5, 6, 7, 8].map((b) => `<tr><th style="width:70px">Band ${b}</th><td>${esc(c[b])}</td></tr>`).join('')}</table></details>`).join('')}</div>
          <div class="card"><h3>Paraphrase bank</h3><table class="data">${App.data.paraphrase.map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table></div>`;
      } else {
        body.innerHTML = essays.length ? essays.map((e) => `<div class="card"><div class="row between"><b>Task ${e.task} · ${App.fmtDate(e.date)}</b><span class="chip ${App.bandClass(e.band, p.target.W)}">Band ${App.fmtBand(e.band)}${e.ai ? ' (AI)' : ''}</span></div><p class="muted" style="margin:4px 0">${esc(e.prompt.slice(0, 140))}…</p><p style="margin:0">${e.wc} words · TR ${e.scores.TR} · CC ${e.scores.CC} · LR ${e.scores.LR} · GRA ${e.scores.GRA}</p><button class="btn sm" data-view="${e.id}" style="margin-top:8px">View</button></div>`).join('') : '<div class="card"><p class="muted">No essays yet.</p></div>';
        App.$$('[data-view]', body).forEach((b) => b.addEventListener('click', () => {
          const e = App.state.essays.find((x) => x.id === b.dataset.view);
          App.modal(`<h2>Task ${e.task} essay</h2><div class="prompt-box">${esc(e.prompt)}</div><div style="margin-top:12px;font-family:Georgia,serif">${esc(e.text).replace(/\n/g, '<br>')}</div>${e.aiFeedback ? `<h3 style="margin-top:14px">AI examiner feedback</h3><div>${e.aiFeedback}</div>` : ''}`, { wide: true });
        }));
      }
    };
    App.$$('#wt button', main).forEach((b) => b.addEventListener('click', () => draw(b.dataset.t)));
    draw(tab);
  }

  /* ---------------- editor ---------------- */
  function editor(main, prompts, opts) {
    const p = App.state.profile;
    const full = prompts.length > 1;
    const seconds = full ? 3600 : opts.timed ? (taskOf(prompts[0]) === 1 ? 1200 : 2400) : 0;
    const texts = prompts.map(() => '');
    const draftKey = 'draft_' + prompts.map((x) => x.id).join('_');
    const saved = sessionStorage.getItem(draftKey);
    if (saved) try { JSON.parse(saved).forEach((t, i) => (texts[i] = t)); } catch (e) {}
    let cur = full ? 1 : 0; // full paper: start with Task 2 (worth double)
    let done = false;

    main.innerHTML = `<div class="sticky-bar"><div class="row between">
        <div class="row"><button class="btn sm" id="wback">← ${opts.mock ? 'Mock overview' : 'Writing'}</button>
        ${full ? `<div class="tabs" id="ttabs" style="margin:0">${prompts.map((x, i) => `<button data-i="${i}" class="${i === cur ? 'on' : ''}">Task ${taskOf(x)}</button>`).join('')}</div>` : `<b>Task ${taskOf(prompts[0])}</b>`}
        ${opts.diag ? '<span class="chip warn">Diagnostic</span>' : ''}</div>
        <div class="row"><span class="wc" id="wc">0 words</span><span class="timerbox" id="wtmr">00:00</span><button class="btn" id="wtips">💡 Tips</button><button class="btn pri" id="wsubmit">Finish & analyse</button></div>
      </div></div>
      <div id="wres"></div>
      <div class="split" id="wsplit"><div class="card" id="wprompt"></div><div class="card editor"><textarea id="wtext" spellcheck="false" placeholder="Start writing here… Separate paragraphs with a blank line. (Spell-check is off, as in the real test.)"></textarea></div></div>`;
    const ta = App.$('#wtext', main);
    const showTask = () => {
      App.$('#wprompt', main).innerHTML = promptHtml(prompts[cur]);
      ta.value = texts[cur];
      count();
      App.$$('#ttabs button', main).forEach((b) => b.classList.toggle('on', +b.dataset.i === cur));
    };
    const count = () => {
      const n = words(ta.value).length;
      const min = taskOf(prompts[cur]) === 1 ? 150 : 250;
      const el = App.$('#wc', main);
      el.textContent = `${n} words`;
      el.className = 'wc ' + (n >= min ? 'good' : n >= min * 0.8 ? 'warn' : '');
    };
    ta.addEventListener('input', () => { texts[cur] = ta.value; count(); sessionStorage.setItem(draftKey, JSON.stringify(texts)); });
    App.$$('#ttabs button', main).forEach((b) => b.addEventListener('click', () => { texts[cur] = ta.value; cur = +b.dataset.i; showTask(); }));
    const timer = App.timer(App.$('#wtmr', main), seconds, () => { App.toast('Time is up — analysing what you wrote.', 'bad'); finish(); });
    App.$('#wback', main).addEventListener('click', () => { if (!done && texts.some((t) => t.trim()) && !confirm('Leave? Your draft stays saved for this browser session.')) return; App.go(opts.mock ? '#/mock' : '#/writing'); });
    App.$('#wtips', main).addEventListener('click', () => {
      const pr = prompts[cur];
      const t = taskOf(pr);
      const items = t === 2 ? D().structures[pr.type] : D().task1Tips[p.testType === 'academic' ? 'academic' : 'general'];
      App.modal(`<h2>${t === 2 ? 'Structure: ' + esc(App.ESSAY_LABEL[pr.type]) : 'Task 1 checklist'}</h2><ol>${items.map((s) => `<li style="margin-bottom:6px">${esc(s)}</li>`).join('')}</ol>
        <h3>Useful linking</h3><p class="muted">${App.data.linkers.slice(0, 30).join(' · ')}</p>`);
    });
    App.$('#wsubmit', main).addEventListener('click', () => {
      texts[cur] = ta.value;
      const short = prompts.some((x, i) => words(texts[i]).length < (taskOf(x) === 1 ? 150 : 250));
      if (short && !confirm('At least one task is under the word limit. Finish anyway?')) return;
      finish();
    });
    showTask();

    function finish() {
      if (done) return;
      done = true;
      texts[cur] = ta.value;
      timer.stop();
      sessionStorage.removeItem(draftKey);
      const analyses = prompts.map((pr, i) => App.analyzeWriting(texts[i], { task: taskOf(pr), academic: isAcademicPrompt(pr), prompt: pr.prompt, bullets: pr.bullets, kind: pr.kind }));
      const band = full ? App.roundHalf((analyses[0].band + analyses[1].band * 2) / 3) : analyses[0].band;
      const mins = timer.elapsed() / 60;
      const r = App.recordResult({ skill: 'W', kind: 'writing', title: full ? 'Full writing paper' : `Task ${taskOf(prompts[0])}`, band, minutes: mins, diagnostic: !!opts.diag, mock: !!opts.mock, detail: analyses.map((a) => a.scores) });
      const essayIds = prompts.map((pr, i) => {
        const e = { id: App.uid(), date: App.today(), task: taskOf(pr), promptId: pr.id, prompt: pr.prompt, text: texts[i], wc: analyses[i].wc, scores: analyses[i].scores, band: analyses[i].band, resultId: r.id };
        App.state.essays.push(e);
        return e.id;
      });
      if (App.state.essays.length > 80) App.state.essays.splice(0, App.state.essays.length - 80);
      App.save();
      if (opts.mock && App.mockStepDone) App.mockStepDone('W', r);
      App.$('#wsplit', main).style.display = 'none';
      App.$('#wsubmit', main).disabled = true;
      const res = App.$('#wres', main);
      res.innerHTML = `<div class="card" style="border-left:6px solid ${band >= p.target.W ? 'var(--good)' : 'var(--warn)'}"><div class="row between"><div><h2 style="margin:0">Estimated Writing band: <span class="${App.bandClass(band, p.target.W)}">${App.fmtBand(band)}</span></h2>
        <p class="muted" style="margin:4px 0 0">${full ? 'Task 2 counts double. ' : ''}Automatic estimate from measurable features — use it as a guide, and use the AI examiner (Settings) for a human-like assessment.</p></div>
        <div class="row">${opts.mock ? '<a class="btn pri" href="#/mock">Continue mock test →</a>' : '<a class="btn" href="#/writing">More prompts</a>'}</div></div></div>
        ${prompts.map((pr, i) => reportHtml(pr, texts[i], analyses[i], i)).join('')}`;
      prompts.forEach((pr, i) => bindReport(res, pr, texts[i], analyses[i], i, essayIds[i], r.id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function reportHtml(pr, text, an, i) {
    const t = taskOf(pr);
    const ds = D().descriptors;
    const model = (D().models && D().models[pr.id]) || pr.model;
    return `<div class="card"><h2>Task ${t} — band ${App.fmtBand(an.band)}</h2>
      <div class="grid g2">
        <div>${['TR', 'CC', 'LR', 'GRA'].map((k) => `<div class="crit"><div><b>${esc(ds[k].name)}</b><div class="muted" style="font-size:.83rem">${esc(ds[k][Math.min(8, Math.max(5, Math.floor(an.scores[k])))])}</div></div><div class="cb">${App.fmtBand(an.scores[k])}</div></div>`).join('')}</div>
        <div>
          <div class="grid g3" style="gap:8px">
            <div class="card flat stat" style="padding:10px"><div class="v" style="font-size:1.4rem">${an.wc}</div><div class="l">words (min ${an.minW})</div></div>
            <div class="card flat stat" style="padding:10px"><div class="v" style="font-size:1.4rem">${an.paras}</div><div class="l">paragraphs</div></div>
            <div class="card flat stat" style="padding:10px"><div class="v" style="font-size:1.4rem">${an.diversity}%</div><div class="l">word variety</div></div>
          </div>
          ${an.fb.good.length ? `<h3 style="margin-top:10px">✅ Strengths</h3><ul class="fb-list">${an.fb.good.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          <h3>🔧 Fix these next</h3><ul class="fb-list">${an.fb.fix.length ? an.fb.fix.slice(0, 8).map((x) => `<li>${esc(x)}</li>`).join('') : '<li>No major issues detected — get AI or teacher feedback to push higher.</li>'}</ul>
        </div>
      </div>
      <details class="acc"><summary>Your text (highlighted: <mark class="link">linkers</mark> <mark class="acad">academic words</mark> <mark class="issue">issues</mark>)</summary><div style="font-family:Georgia,serif;line-height:1.8">${highlight(text, an)}</div></details>
      <details class="acc"><summary>Self-assessment against the band descriptors</summary><div id="self-${i}">${['TR', 'CC', 'LR', 'GRA'].map((k) => `<div style="margin-bottom:10px"><b>${esc(ds[k].name)}</b><div class="opts" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">${[5, 6, 7, 8].map((b) => `<label class="btn sm" title="${esc(ds[k][b])}"><input type="radio" name="s${i}${k}" value="${b}"> ${b}: ${esc(ds[k][b].slice(0, 60))}…</label>`).join('')}</div></div>`).join('')}<p class="muted">Honest self-rating builds the examiner’s eye — compare it with the automatic estimate.</p></div></details>
      <div class="row" style="margin-top:10px"><button class="btn pri" data-ai="${i}">🤖 AI examiner feedback</button>${model ? `<button class="btn" data-model="${i}">📄 Band 9 model answer</button>` : ''}<button class="btn" data-rewrite="${i}">✏️ Rewrite this task</button></div>
      <div id="ai-${i}"></div></div>`;
  }

  function bindReport(root, pr, text, an, i, essayId, resultId) {
    const model = (D().models && D().models[pr.id]) || pr.model;
    const mb = App.$(`[data-model="${i}"]`, root);
    if (mb) mb.addEventListener('click', () => App.modal(`<h2>Model answer</h2><div class="prompt-box">${esc(pr.prompt)}</div><div class="model" style="margin-top:12px">${esc(model)}</div><p class="muted">Notice: clear position, one idea per paragraph, specific examples, varied linking, precise vocabulary.</p>`, { wide: true }));
    App.$(`[data-rewrite="${i}"]`, root).addEventListener('click', () => App.go(`#/writing?id=${pr.id}&r=${Date.now()}`));
    App.$(`[data-ai="${i}"]`, root).addEventListener('click', async (e) => {
      const box = App.$(`#ai-${i}`, root);
      if (!App.state.settings.apiKey) { box.innerHTML = `<div class="callout" style="margin-top:10px">Add your Anthropic API key in <a href="#/settings">Settings</a> to get detailed examiner-style feedback, corrections and an improved version of your essay.</div>`; return; }
      e.target.disabled = true;
      box.innerHTML = '<p class="muted" style="margin-top:10px">⏳ The AI examiner is reading your essay…</p>';
      try {
        const res = await App.ai.gradeWriting({ task: taskOf(pr), testType: isAcademicPrompt(pr) ? 'academic' : 'general', prompt: pr.prompt, text });
        box.innerHTML = App.ai.renderWritingFeedback(res);
        const essay = App.state.essays.find((x) => x.id === essayId);
        if (essay && typeof res.overall === 'number') {
          essay.band = res.overall; essay.ai = true; essay.aiFeedback = box.innerHTML;
          if (res.criteria) essay.scores = { TR: res.criteria.TR.band, CC: res.criteria.CC.band, LR: res.criteria.LR.band, GRA: res.criteria.GRA.band };
          App.updateResultBand(resultId, res.overall);
          App.toast(`AI examiner band: ${App.fmtBand(res.overall)}`, 'good');
        }
      } catch (err) {
        box.innerHTML = `<p class="bad" style="margin-top:10px">AI feedback failed: ${esc(err.message || err)}</p>`;
        e.target.disabled = false;
      }
    });
  }

  App.pages.writing = {
    render(main, params) {
      const p = App.state.profile;
      const opts = { timed: params.timed === '1', diag: params.diag === '1', mock: params.mock === '1' };
      if (params.full === '1') {
        const t1 = pickPrompt(1), t2 = pickPrompt(2);
        return editor(main, [t1, t2], Object.assign(opts, { timed: true }));
      }
      if (params.id) { const pr = findPrompt(null, params.id); if (pr) return editor(main, [pr], opts); }
      if (params.timed === '1' || params.diag === '1') return editor(main, [pickPrompt(params.task === '1' ? 1 : 2, params.type)], opts);
      if (params.type && params.task === '2') {
        // study session for an essay type: structure + model + a prompt to plan
        library(main, { tab: '2' });
        const ty = params.type;
        const model = D().task2.find((x) => x.type === ty && x.model);
        const practice = D().task2.find((x) => x.type === ty && !x.model) || D().task2.find((x) => x.type === ty);
        App.modal(`<h2>Study: ${esc(App.ESSAY_LABEL[ty] || ty)}</h2><h3>Structure</h3><ol>${(D().structures[ty] || []).map((s) => `<li style="margin-bottom:6px">${esc(s)}</li>`).join('')}</ol>
          ${model ? `<details class="acc"><summary>Model answer (similar structure)</summary><div class="prompt-box">${esc(model.prompt)}</div><div class="model" style="margin-top:8px">${esc(D().models[model.id])}</div></details>` : ''}
          <h3>Your task</h3><p>Plan this essay in 5 minutes (position, 2 main ideas, 1 example each), then write the introduction and one body paragraph.</p><div class="prompt-box">${esc(practice.prompt)}</div>
          <div class="row" style="margin-top:12px"><a class="btn pri" href="#/writing?id=${practice.id}">Write it now</a><button class="btn" data-close>Close</button></div>`, { wide: true });
        return;
      }
      void p;
      library(main, params);
    },
  };
})();
