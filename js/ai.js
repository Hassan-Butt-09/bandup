/* Optional AI examiner using Claude (learner's own Anthropic API key, called directly from the browser) */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  let sdk = null;

  async function client() {
    const key = App.state.settings.apiKey;
    if (!key) throw new Error('No API key set (Settings → AI examiner).');
    if (!sdk) sdk = (await import('https://esm.sh/@anthropic-ai/sdk')).default;
    return new sdk({ apiKey: key, dangerouslyAllowBrowser: true });
  }

  async function ask(system, user, maxTokens) {
    const c = await client();
    const model = App.state.settings.aiModel || 'claude-opus-5-5';
    const params = {
      model,
      max_tokens: maxTokens || 16000,
      output_config: { effort: 'medium' },
      system,
      messages: [{ role: 'user', content: user }],
    };
    // Server-side fallback on a policy decline (not offered for Haiku)
    if (!/haiku/.test(model)) { params.betas = ['server-side-fallback-2026-07-01']; params.fallbacks = 'default'; }
    let resp;
    try {
      resp = await c.beta.messages.create(params);
    } catch (e) {
      if (e && e.status === 401) throw new Error('Invalid API key.');
      if (e && e.status === 429) throw new Error('Rate limited — wait a minute and try again.');
      if (e && e.status === 400 && /credit/i.test(e.message || '')) throw new Error('Your Anthropic account has no credits.');
      throw new Error((e && e.message) || 'Request failed');
    }
    if (resp.stop_reason === 'refusal') throw new Error('The model declined to assess this text.');
    const text = resp.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    return text;
  }

  function parseJSON(text) {
    const a = text.indexOf('{'), b = text.lastIndexOf('}');
    if (a < 0 || b < a) throw new Error('Unexpected response format.');
    return JSON.parse(text.slice(a, b + 1));
  }
  const fixBand = (x) => (typeof x === 'number' ? App.clamp(App.roundHalf(x), 0, 9) : null);

  const WRITING_SYS = `You are a senior IELTS Writing examiner. Assess the candidate's response strictly against the public IELTS Writing band descriptors (Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy). Be accurate and calibrated: do not inflate scores; responses under the word limit, off-topic, memorised or with an unclear position must be penalised as an examiner would. Give half-band scores.
Return ONLY a JSON object, no other text, with this shape:
{"criteria":{"TR":{"band":number,"comment":string},"CC":{"band":number,"comment":string},"LR":{"band":number,"comment":string},"GRA":{"band":number,"comment":string}},
"overall":number,"summary":string,"strengths":[string],
"improvements":[{"issue":string,"example":string,"fix":string}],
"corrections":[{"original":string,"corrected":string,"why":string}],
"improved_version":string,"next_steps":[string]}
"improvements": the 3-5 changes that would raise the band most, each quoting the candidate's text. "corrections": up to 8 specific sentence-level errors. "improved_version": a rewrite of the candidate's response at Band 8+ that keeps their ideas and structure so they can compare. Comments must be specific to this text, in clear simple English.`;

  const SPEAKING_SYS = `You are a senior IELTS Speaking examiner. You will receive an automatic speech-to-text transcript of a candidate's answers (punctuation and some words may be missing or misrecognised — do not penalise transcription artefacts, and do not assess pronunciation). Assess Fluency and Coherence, Lexical Resource and Grammatical Range and Accuracy against the public IELTS Speaking band descriptors, using answer length and development, the speaking rate given, and the language used. Be calibrated, do not inflate scores. Give half-band scores.
Return ONLY a JSON object, no other text:
{"criteria":{"FC":{"band":number,"comment":string},"LR":{"band":number,"comment":string},"GRA":{"band":number,"comment":string}},
"summary":string,"strengths":[string],"improvements":[{"issue":string,"example":string,"fix":string}],
"better_answers":[{"question":string,"improved":string}],"useful_vocabulary":[string]}
"better_answers": rewrite 2-3 of the candidate's weakest answers as a natural Band 8 spoken answer that keeps their ideas.`;

  App.ai = {
    async ping() {
      const t = await ask('Reply with the single word OK.', 'ping', 64);
      if (!t) throw new Error('Empty reply');
      return true;
    },
    async gradeWriting({ task, testType, prompt, text }) {
      const wc = (text.match(/[A-Za-z][A-Za-z'’-]*/g) || []).length;
      const user = `IELTS ${testType === 'academic' ? 'Academic' : 'General Training'} Writing Task ${task}.
Minimum words: ${task === 1 ? 150 : 250}. Candidate word count: ${wc}.

QUESTION:
${prompt}

CANDIDATE RESPONSE:
${text}`;
      const r = parseJSON(await ask(WRITING_SYS, user, 16000));
      if (r.criteria) Object.values(r.criteria).forEach((c) => (c.band = fixBand(c.band)));
      if (r.criteria && ['TR', 'CC', 'LR', 'GRA'].every((k) => r.criteria[k] && typeof r.criteria[k].band === 'number')) r.overall = App.roundHalfMean(['TR', 'CC', 'LR', 'GRA'].map((k) => r.criteria[k].band));
      else r.overall = fixBand(r.overall);
      return r;
    },
    async gradeSpeaking({ answers, stats }) {
      const user = `Speaking rate: ${stats.wpm} words/minute. Filler words detected: ${stats.fillers}.

${answers.map((a, i) => `Q${i + 1} (Part ${a.part}, ${Math.round(a.secs)}s): ${a.q}\nA: ${a.transcript || '(no answer)'}`).join('\n\n')}`;
      const r = parseJSON(await ask(SPEAKING_SYS, user, 12000));
      if (r.criteria) Object.values(r.criteria).forEach((c) => (c.band = fixBand(c.band)));
      return r;
    },
    renderWritingFeedback(r) {
      const names = { TR: 'Task Response', CC: 'Coherence & Cohesion', LR: 'Lexical Resource', GRA: 'Grammar' };
      return `<div class="card flat" style="margin-top:12px;background:#fafbff">
        <h3>🤖 AI examiner: band ${App.fmtBand(r.overall)}</h3><p>${esc(r.summary || '')}</p>
        ${r.criteria ? Object.entries(names).map(([k, n]) => r.criteria[k] ? `<div class="crit"><div><b>${n}</b><div class="muted">${esc(r.criteria[k].comment)}</div></div><div class="cb">${App.fmtBand(r.criteria[k].band)}</div></div>` : '').join('') : ''}
        ${(r.strengths || []).length ? `<h4 style="margin-top:12px">Strengths</h4><ul>${r.strengths.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${(r.improvements || []).length ? `<h4>Biggest improvements</h4><ol>${r.improvements.map((x) => `<li><b>${esc(x.issue)}</b>${x.example ? `<div class="muted">“${esc(x.example)}”</div>` : ''}<div>→ ${esc(x.fix)}</div></li>`).join('')}</ol>` : ''}
        ${(r.corrections || []).length ? `<h4>Corrections</h4><table class="data">${r.corrections.map((c) => `<tr><td class="bad">${esc(c.original)}</td><td class="good">${esc(c.corrected)}</td><td class="muted">${esc(c.why)}</td></tr>`).join('')}</table>` : ''}
        ${r.improved_version ? `<details class="acc" style="margin-top:10px"><summary>Improved version (Band 8+)</summary><div class="model">${esc(r.improved_version)}</div></details>` : ''}
        ${(r.next_steps || []).length ? `<h4>Next steps</h4><ul>${r.next_steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      </div>`;
    },
    renderSpeakingFeedback(r) {
      const names = { FC: 'Fluency & Coherence', LR: 'Lexical Resource', GRA: 'Grammar' };
      return `<div class="card flat" style="margin-top:12px;background:#fafbff"><h3>🤖 AI examiner feedback</h3><p>${esc(r.summary || '')}</p>
        ${r.criteria ? Object.entries(names).map(([k, n]) => r.criteria[k] ? `<div class="crit"><div><b>${n}</b><div class="muted">${esc(r.criteria[k].comment)}</div></div><div class="cb">${App.fmtBand(r.criteria[k].band)}</div></div>` : '').join('') : ''}
        ${(r.improvements || []).length ? `<h4 style="margin-top:12px">Improve</h4><ol>${r.improvements.map((x) => `<li><b>${esc(x.issue)}</b>${x.example ? `<div class="muted">“${esc(x.example)}”</div>` : ''}<div>→ ${esc(x.fix)}</div></li>`).join('')}</ol>` : ''}
        ${(r.better_answers || []).length ? `<h4>Band 8 versions of your answers</h4>${r.better_answers.map((b) => `<details class="acc"><summary>${esc(b.question)}</summary><div class="model">${esc(b.improved)}</div></details>`).join('')}` : ''}
        ${(r.useful_vocabulary || []).length ? `<h4>Useful vocabulary</h4><p>${r.useful_vocabulary.map((v) => `<span class="chip" style="margin:2px">${esc(v)}</span>`).join('')}</p>` : ''}
      </div>`;
    },
  };
})();
