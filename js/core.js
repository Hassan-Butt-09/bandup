/* BandUp IELTS Coach — core: state, storage, helpers, band maths, router */
(function () {
  'use strict';
  const App = (window.App = window.App || {});
  App.pages = App.pages || {};
  App.data = App.data || {};
  const KEY = 'bandup_ielts_v1';
  const SKILLS = ['L', 'R', 'W', 'S'];
  const SKILL_NAMES = { L: 'Listening', R: 'Reading', W: 'Writing', S: 'Speaking' };
  App.SKILLS = SKILLS;
  App.SKILL_NAMES = SKILL_NAMES;
  App.SKILL_ICONS = { L: '🎧', R: '📖', W: '✍️', S: '🗣️', V: '🧠', G: '🔧', M: '🏁', T: '💡' };

  /* ---------------- state ---------------- */
  App.defaultState = () => ({
    version: 1,
    profile: null,
    plan: null,
    estimates: null,
    estimateHistory: [],
    results: [],
    errors: [],
    essays: [],
    speaking: [],
    vocab: {},
    grammarStats: {},
    activity: {},
    mock: null,
    mockHistory: [],
    settings: { apiKey: '', aiModel: 'claude-opus-5-5', voiceRate: 0.95 },
  });

  App.load = function () {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return App.defaultState();
      const s = JSON.parse(raw);
      return Object.assign(App.defaultState(), s, { settings: Object.assign(App.defaultState().settings, s.settings || {}) });
    } catch (e) {
      console.error(e);
      return App.defaultState();
    }
  };
  App.save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(App.state)); } catch (e) { App.toast('Could not save: storage full?', 'bad'); }
  };
  App.state = App.load();
  App.resetAll = function () { localStorage.removeItem(KEY); App.state = App.defaultState(); };

  /* ---------------- helpers ---------------- */
  App.$ = (sel, root) => (root || document).querySelector(sel);
  App.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  App.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  App.uid = () => Math.random().toString(36).slice(2, 10);
  App.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  App.pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  App.clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  const pad = (n) => String(n).padStart(2, '0');
  App.dateStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  App.today = () => App.dateStr(new Date());
  App.parseDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  App.addDays = (s, n) => { const d = App.parseDate(s); d.setDate(d.getDate() + n); return App.dateStr(d); };
  App.daysBetween = (a, b) => Math.round((App.parseDate(b) - App.parseDate(a)) / 86400000);
  App.fmtDate = (s, opts) => App.parseDate(s).toLocaleDateString(undefined, opts || { weekday: 'short', day: 'numeric', month: 'short' });
  App.fmtTime = (sec) => { sec = Math.max(0, Math.round(sec)); const m = Math.floor(sec / 60); return `${pad(m)}:${pad(sec % 60)}`; };
  App.daysLeft = () => (App.state.profile ? App.daysBetween(App.today(), App.state.profile.testDate) : 0);

  /* ---------------- band maths (official conversion tables) ---------------- */
  const LISTENING = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 2]];
  const READING_AC = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 2]];
  const READING_GT = [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5], [0, 2]];
  const lookup = (table, raw) => { for (const [min, b] of table) if (raw >= min) return b; return 2; };
  App.scaleTo40 = (correct, total) => (total ? Math.round((correct / total) * 40) : 0);
  App.listeningBand = (correct, total) => lookup(LISTENING, App.scaleTo40(correct, total));
  App.readingBand = (correct, total, type) => lookup(type === 'general' ? READING_GT : READING_AC, App.scaleTo40(correct, total));
  App.roundHalf = (x) => Math.round(x * 2) / 2;
  App.overallBand = (bands) => {
    const v = SKILLS.map((k) => bands[k]).filter((x) => typeof x === 'number');
    if (!v.length) return null;
    const mean = v.reduce((a, b) => a + b, 0) / v.length;
    const f = Math.floor(mean), d = mean - f;
    return d < 0.25 ? f : d < 0.75 ? f + 0.5 : f + 1;
  };
  App.fmtBand = (b) => (typeof b === 'number' ? (Math.round(b * 2) / 2).toFixed(1) : '–');
  App.bandClass = (b, t) => (b == null ? '' : b >= t ? 'good' : b >= t - 0.5 ? 'warn' : 'bad');

  /* ---------------- activity & results ---------------- */
  App.logMinutes = function (min) {
    if (!min || min < 0.2) return;
    const t = App.today();
    App.state.activity[t] = Math.round(((App.state.activity[t] || 0) + min) * 10) / 10;
  };
  App.streak = function () {
    const act = App.state.activity;
    let d = App.today(), n = 0;
    if (!act[d]) d = App.addDays(d, -1);
    while (act[d]) { n++; d = App.addDays(d, -1); }
    return n;
  };
  App.totalMinutes = () => Object.values(App.state.activity).reduce((a, b) => a + b, 0);

  /**
   * Record a scored activity. r = {skill, kind, band, correct, total, qtypes:{type:{c,t}}, minutes, title, detail, mock}
   * Updates rolling skill estimate and ticks off the matching plan task for today.
   */
  App.recordResult = function (r) {
    const s = App.state;
    r = Object.assign({ id: App.uid(), date: App.today(), ts: Date.now() }, r);
    s.results.push(r);
    if (r.minutes) App.logMinutes(r.minutes);
    if (r.skill && SKILLS.includes(r.skill) && typeof r.band === 'number' && !r.noEstimate) {
      if (!s.estimates) s.estimates = {};
      const prevReal = s.results.filter((x) => x.skill === r.skill && x.id !== r.id && typeof x.band === 'number').length;
      const old = s.estimates[r.skill];
      // first real measurement replaces most of the self-estimate; later ones are smoothed
      const alpha = old == null ? 1 : prevReal === 0 ? 0.75 : r.mock ? 0.5 : 0.3;
      s.estimates[r.skill] = App.roundQuarter(old == null ? r.band : old * (1 - alpha) + r.band * alpha);
      s.estimateHistory.push({ date: r.date, ts: r.ts, skill: r.skill, value: s.estimates[r.skill], band: r.band });
    }
    App.completeTaskFor(r.skill, r.kind);
    App.save();
    return r;
  };
  App.roundQuarter = (x) => Math.round(x * 4) / 4;

  App.addError = function (e) {
    App.state.errors.push(Object.assign({ id: App.uid(), date: App.today(), reviewed: false }, e));
    if (App.state.errors.length > 600) App.state.errors.splice(0, App.state.errors.length - 600);
  };

  App.completeTaskFor = function (skill, kind) {
    const plan = App.state.plan;
    if (!plan) return;
    const day = plan.days.find((d) => d.date === App.today());
    if (!day) return;
    const t = day.tasks.find((x) => !x.done && (x.skill === skill || (kind === 'mock' && x.skill === 'M')));
    if (t) { t.done = true; t.doneAt = Date.now(); }
  };

  /* qtype accuracy aggregated from results */
  App.qtypeStats = function (skill) {
    const agg = {};
    App.state.results.filter((r) => !skill || r.skill === skill).forEach((r) => {
      Object.entries(r.qtypes || {}).forEach(([k, v]) => {
        const key = (r.skill || '') + ':' + k;
        agg[key] = agg[key] || { skill: r.skill, type: k, c: 0, t: 0 };
        agg[key].c += v.c; agg[key].t += v.t;
      });
    });
    return Object.values(agg).map((x) => Object.assign(x, { acc: x.t ? x.c / x.t : 0 }));
  };

  /* ---------------- UI helpers ---------------- */
  App.toast = function (msg, kind) {
    let box = App.$('#toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
    const el = document.createElement('div');
    el.className = 'toast ' + (kind || '');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.classList.add('out'), 2800);
    setTimeout(() => el.remove(), 3300);
  };

  App.modal = function (html, opts) {
    opts = opts || {};
    const wrap = document.createElement('div');
    wrap.className = 'modal-back';
    wrap.innerHTML = `<div class="modal ${opts.wide ? 'wide' : ''}"><button class="modal-x" aria-label="Close">×</button>${html}</div>`;
    document.body.appendChild(wrap);
    const close = () => { wrap.remove(); if (opts.onClose) opts.onClose(); };
    wrap.addEventListener('click', (e) => { if (e.target === wrap || e.target.classList.contains('modal-x') || e.target.hasAttribute('data-close')) close(); });
    return { el: wrap, close };
  };

  /** Countdown (seconds>0) or count-up (seconds=0) timer bound to an element. */
  App.timer = function (el, seconds, onEnd) {
    const start = Date.now();
    let stopped = false;
    const tick = () => {
      if (stopped) return;
      const el2 = typeof el === 'string' ? App.$(el) : el;
      const elapsed = (Date.now() - start) / 1000;
      if (seconds > 0) {
        const left = seconds - elapsed;
        if (el2) {
          el2.textContent = App.fmtTime(left);
          el2.classList.toggle('low', left < Math.min(300, seconds * 0.15));
        }
        if (left <= 0) { stopped = true; clearInterval(id); if (onEnd) onEnd(); return; }
      } else if (el2) el2.textContent = App.fmtTime(elapsed);
    };
    const id = setInterval(tick, 250);
    tick();
    const api = { stop() { stopped = true; clearInterval(id); }, elapsed: () => (Date.now() - start) / 1000, get stopped() { return stopped; } };
    App.onCleanup(() => api.stop());
    return api;
  };

  /* cleanup hooks run on route change (stop timers, speech, mic) */
  let cleanups = [];
  App.onCleanup = (fn) => cleanups.push(fn);
  App.runCleanup = () => { cleanups.forEach((f) => { try { f(); } catch (e) {} }); cleanups = []; };

  /* ---------------- speech ---------------- */
  App.voices = [];
  const loadVoices = () => { if ('speechSynthesis' in window) App.voices = speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang)); };
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  App.pickVoices = function () {
    const v = App.voices;
    const pref = (re) => v.filter((x) => re.test(x.lang));
    const ordered = [...pref(/en-GB/i), ...pref(/en-AU/i), ...pref(/en-US/i), ...v];
    const uniq = [];
    ordered.forEach((x) => { if (!uniq.includes(x)) uniq.push(x); });
    return uniq;
  };
  /** Speak text; resolves when finished. Splits into sentences to avoid browser cut-offs. */
  App.speak = function (text, opts) {
    opts = opts || {};
    return new Promise((resolve) => {
      if (!('speechSynthesis' in window)) { resolve({ ok: false }); return; }
      const parts = String(text).match(/[^.!?]+[.!?]*\s*/g) || [text];
      let i = 0, silent = 0;
      const next = () => {
        if (opts.cancelled && opts.cancelled()) { resolve({ ok: true }); return; }
        if (i >= parts.length) { resolve({ ok: silent < parts.length }); return; }
        const started = Date.now();
        const piece = parts[i++].trim();
        const u = new SpeechSynthesisUtterance(piece);
        if (opts.voice) u.voice = opts.voice;
        u.lang = (opts.voice && opts.voice.lang) || 'en-GB';
        u.rate = opts.rate || App.state.settings.voiceRate || 0.95;
        u.pitch = opts.pitch || 1;
        // an utterance that "finishes" instantly produced no audio (engine unavailable)
        const done = () => { if (piece.length > 12 && Date.now() - started < 120) silent++; next(); };
        u.onend = done;
        u.onerror = done;
        speechSynthesis.speak(u);
      };
      next();
    });
  };
  App.stopSpeech = () => { if ('speechSynthesis' in window) speechSynthesis.cancel(); };

  /* ---------------- router ---------------- */
  const NAV = [
    ['dashboard', '🏠', 'Dashboard'], ['plan', '🗓️', 'My Plan'], ['listening', '🎧', 'Listening'], ['reading', '📖', 'Reading'],
    ['writing', '✍️', 'Writing'], ['speaking', '🗣️', 'Speaking'], ['vocab', '🧠', 'Vocabulary'], ['grammar', '🔧', 'Grammar'],
    ['mock', '🏁', 'Mock Test'], ['tips', '💡', 'Strategies'], ['progress', '📈', 'Progress'], ['settings', '⚙️', 'Settings'],
  ];
  App.NAV = NAV;
  App.parseHash = function () {
    const h = location.hash.replace(/^#\/?/, '');
    const [path, qs] = h.split('?');
    const params = {};
    (qs || '').split('&').filter(Boolean).forEach((p) => { const [k, v] = p.split('='); params[decodeURIComponent(k)] = decodeURIComponent(v || ''); });
    return { page: path || 'dashboard', params };
  };
  App.go = (hash) => { if (location.hash === hash) App.route(); else location.hash = hash; };

  App.renderNav = function (active) {
    const nav = App.$('#nav');
    if (!nav) return;
    nav.innerHTML = NAV.map(([id, ic, label]) => `<a href="#/${id}" class="${active === id ? 'active' : ''}"><span class="ic">${ic}</span><span>${label}</span></a>`).join('');
    const p = App.state.profile;
    const side = App.$('#side-foot');
    if (side) {
      side.innerHTML = p
        ? `<div class="sf-name">${App.esc(p.name || 'Learner')}</div><div class="sf-meta">Target ${App.fmtBand(p.target.overall)} · ${Math.max(0, App.daysLeft())} days left</div><div class="sf-meta">🔥 ${App.streak()}-day streak</div>`
        : '';
    }
  };

  App.route = function () {
    App.runCleanup();
    App.stopSpeech();
    App.$$('.modal-back').forEach((m) => m.remove());
    const { page, params } = App.parseHash();
    const main = App.$('#main');
    const needsProfile = !['onboarding', 'tips', 'settings'].includes(page);
    if (needsProfile && !App.state.profile) { location.hash = '#/onboarding'; return; }
    const mod = App.pages[page] || App.pages.dashboard;
    document.body.classList.toggle('no-side', page === 'onboarding');
    App.renderNav(page);
    main.innerHTML = '';
    main.scrollTop = 0;
    window.scrollTo(0, 0);
    try { mod.render(main, params); } catch (e) { console.error(e); main.innerHTML = `<div class="card"><h2>Something went wrong</h2><pre>${App.esc(e.stack || e)}</pre></div>`; }
    document.body.classList.remove('nav-open');
  };

  window.addEventListener('hashchange', App.route);
})();
