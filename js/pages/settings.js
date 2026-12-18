/* Settings: profile, voice, AI examiner key, backup/restore */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  App.pages.settings = {
    render(main) {
      const s = App.state, p = s.profile, st = s.settings;
      main.innerHTML = `<div class="page-head"><div><h1>⚙️ Settings</h1><p>Everything is stored only in this browser.</p></div></div>
        <div class="grid g2">
          <div class="card"><h2>Profile & goals</h2>
            ${p ? `<p>${esc(p.name)} · ${p.testType === 'academic' ? 'Academic' : 'General Training'} · target ${App.fmtBand(p.target.overall)} · ${p.minutesPerDay} min/day</p>
              <label class="f">Test date</label><input type="date" class="inp" id="sdate" value="${p.testDate}" min="${App.addDays(App.today(), 1)}">
              <label class="f">Minutes per study day</label><input type="number" class="inp" id="smin" value="${p.minutesPerDay}" min="15" max="400" step="5">
              <div class="row" style="margin-top:12px"><button class="btn pri" id="ssave">Save & re-plan</button><a class="btn" href="#/onboarding">Full setup wizard</a></div>` : '<a class="btn pri" href="#/onboarding">Set up your plan</a>'}
          </div>
          <div class="card"><h2>Listening voice</h2>
            <p class="muted">${App.voices.length ? `${App.voices.length} English voice(s) found. More voices = more realistic conversations (Edge has many natural voices).` : 'No English voices found yet — try Chrome or Edge.'}</p>
            <label class="f">Speech rate: <span id="ratev">${st.voiceRate}</span></label><input type="range" min="0.7" max="1.2" step="0.05" value="${st.voiceRate}" id="rate" style="width:100%">
            <button class="btn" id="vtest" style="margin-top:8px">🔊 Test voices</button>
          </div>
          <div class="card"><h2>🤖 AI examiner (optional)</h2>
            <p>Get examiner-style band scores, corrections and an improved version of your essays and speaking answers from Claude. Requests go directly from your browser to Anthropic using your own API key, which is stored only in this browser. Usage is billed to your Anthropic account.</p>
            <label class="f">Anthropic API key</label><input type="password" class="inp" id="key" value="${esc(st.apiKey)}" placeholder="sk-ant-…" autocomplete="off">
            <label class="f">Model</label><select class="inp" id="model">${[['claude-opus-5-5', 'Claude Opus 5.5 (best feedback)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 (faster, cheaper)'], ['claude-haiku-5-5', 'Claude Haiku 5.5 (cheapest)']].map(([v, l]) => `<option value="${v}" ${st.aiModel === v ? 'selected' : ''}>${l}</option>`).join('')}</select>
            <div class="row" style="margin-top:12px"><button class="btn pri" id="ksave">Save</button><button class="btn" id="ktest">Test connection</button><span id="kres" class="muted"></span></div>
            <p class="muted" style="font-size:.82rem;margin-top:10px">Create a key at console.anthropic.com → API keys. Don’t use this on a shared computer.</p>
          </div>
          <div class="card"><h2>Backup & data</h2>
            <p class="muted">Export your progress to a file to move it to another browser or keep a backup (your API key is not included).</p>
            <div class="row"><button class="btn" id="exp">⬇️ Export data</button><label class="btn">⬆️ Import data<input type="file" id="imp" accept=".json" hidden></label></div>
            <hr style="border:0;border-top:1px solid var(--line);margin:16px 0">
            <button class="btn danger" id="reset">Delete all data & start over</button>
          </div>
        </div>`;
      const $ = (x) => App.$(x, main);
      if (p) $('#ssave').addEventListener('click', () => {
        const d = $('#sdate').value, m = +$('#smin').value;
        if (App.daysBetween(App.today(), d) < 1) return App.toast('Pick a future date.', 'bad');
        p.testDate = d; p.minutesPerDay = App.clamp(m || 60, 15, 400);
        App.generatePlan({ keepHistory: true });
        App.toast('Saved — plan rebuilt.', 'good');
        App.route();
      });
      $('#rate').addEventListener('input', (e) => { st.voiceRate = +e.target.value; $('#ratev').textContent = st.voiceRate; App.save(); });
      $('#vtest').addEventListener('click', async () => {
        const vs = App.pickVoices().slice(0, 3);
        if (!vs.length) return App.toast('No voices available.', 'bad');
        for (const [i, v] of vs.entries()) await App.speak(`Hello, this is voice ${i + 1}, ${v.name.split(' ')[0]}. The postcode is T N 2 4, 8 Q T.`, { voice: v });
      });
      $('#ksave').addEventListener('click', () => { st.apiKey = $('#key').value.trim(); st.aiModel = $('#model').value; App.save(); App.toast('Saved.', 'good'); });
      $('#ktest').addEventListener('click', async () => {
        st.apiKey = $('#key').value.trim(); st.aiModel = $('#model').value; App.save();
        $('#kres').textContent = 'Testing…';
        try { await App.ai.ping(); $('#kres').innerHTML = '<span class="good">✅ Connected</span>'; } catch (e) { $('#kres').innerHTML = `<span class="bad">${esc(e.message || e)}</span>`; }
      });
      $('#exp').addEventListener('click', () => {
        const data = JSON.parse(JSON.stringify(App.state));
        data.settings.apiKey = '';
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
        a.download = `bandup-backup-${App.today()}.json`;
        a.click();
      });
      $('#imp').addEventListener('change', (e) => {
        const f = e.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const data = JSON.parse(r.result);
            if (!data || typeof data !== 'object' || !('results' in data)) throw new Error('Not a BandUp backup file');
            const key = App.state.settings.apiKey;
            App.state = Object.assign(App.defaultState(), data);
            App.state.settings.apiKey = key;
            App.save();
            App.toast('Data imported.', 'good');
            App.go('#/dashboard');
          } catch (err) { App.toast('Import failed: ' + err.message, 'bad'); }
        };
        r.readAsText(f);
      });
      $('#reset').addEventListener('click', () => {
        if (!confirm('Delete ALL progress, essays and your plan? This cannot be undone.')) return;
        App.resetAll();
        App.go('#/onboarding');
      });
    },
  };
})();
