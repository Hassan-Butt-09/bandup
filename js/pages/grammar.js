/* Grammar drills with instant explanations */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;

  function drill(main, topic) {
    const all = App.data.grammar;
    const pool = topic ? all.filter((g) => g.topic === topic) : all;
    const qs = App.shuffle(pool).slice(0, topic ? pool.length : 10);
    let i = 0, score = 0;
    const start = Date.now();
    const box = App.$('#gbody', main);
    const draw = () => {
      if (i >= qs.length) {
        App.recordResult({ skill: 'G', kind: 'grammar', title: topic || 'Mixed grammar', correct: score, total: qs.length, minutes: (Date.now() - start) / 60000 });
        const st = App.state.grammarStats;
        App.save();
        box.innerHTML = `<div class="card" style="text-align:center"><h2>${score}/${qs.length}</h2><p>${score / qs.length >= 0.8 ? 'Strong control — keep it up in your writing.' : 'Review the explanations, then look for these errors in your own essays.'}</p><button class="btn pri" id="ga">Practise again</button></div>`;
        App.$('#ga', box).addEventListener('click', () => drill(main, topic));
        void st;
        return;
      }
      const q = qs[i];
      box.innerHTML = `<div class="card"><div class="row between"><span class="muted">Question ${i + 1} of ${qs.length}</span><span class="chip grey">${esc(q.topic)}</span></div>
        <h3 style="margin-top:10px">${esc(q.q)}</h3><div class="grid" style="gap:8px">${q.options.map((o, oi) => `<button class="opt" data-o="${oi}">${esc(o)}</button>`).join('')}</div><div id="gfb" style="margin-top:12px"></div></div>`;
      App.$$('[data-o]', box).forEach((b) => b.addEventListener('click', () => {
        const ok = +b.dataset.o === q.a;
        const gs = App.state.grammarStats;
        gs[q.topic] = gs[q.topic] || { c: 0, t: 0 };
        gs[q.topic].t++; if (ok) { gs[q.topic].c++; score++; }
        if (!ok) App.addError({ skill: 'G', qtype: q.topic, question: q.q, given: q.options[+b.dataset.o], correct: q.options[q.a], exp: q.exp });
        App.$$('[data-o]', box).forEach((x) => { x.disabled = true; if (+x.dataset.o === q.a) x.classList.add('on'); });
        App.$('#gfb', box).innerHTML = `<div class="${ok ? 'feas on-track' : 'feas at-risk'}">${ok ? '✅ Correct.' : `❌ Correct answer: <b>${esc(q.options[q.a])}</b>.`} ${esc(q.exp)}</div><button class="btn pri" id="gn" style="margin-top:10px">Next →</button>`;
        App.$('#gn', box).addEventListener('click', () => { i++; draw(); });
      }));
    };
    draw();
  }

  App.pages.grammar = {
    render(main) {
      const topics = [...new Set(App.data.grammar.map((g) => g.topic))];
      const gs = App.state.grammarStats;
      main.innerHTML = `<div class="page-head"><div><h1>🔧 Grammar</h1><p>Targeted drills on the grammar errors that most often keep candidates below Band 7 in Writing and Speaking.</p></div><button class="btn pri" id="mixed">Mixed drill (10)</button></div>
        <div class="grid" style="grid-template-columns:minmax(0,1.4fr) minmax(0,1fr)"><div id="gbody"><div class="card"><p class="muted">Choose a topic on the right or start a mixed drill.</p></div></div>
        <div class="card"><h3>Topics</h3>${topics.map((t) => { const s = gs[t]; return `<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)"><span>${esc(t)}</span><span class="row">${s ? `<span class="chip ${s.c / s.t >= 0.8 ? 'good' : s.c / s.t >= 0.6 ? 'warn' : 'bad'}">${Math.round((s.c / s.t) * 100)}%</span>` : ''}<button class="btn sm" data-topic="${esc(t)}">Drill</button></span></div>`; }).join('')}</div></div>`;
      App.$('#mixed', main).addEventListener('click', () => drill(main));
      App.$$('[data-topic]', main).forEach((b) => b.addEventListener('click', () => drill(main, b.dataset.topic)));
    },
  };
})();
