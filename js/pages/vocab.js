/* Vocabulary: spaced-repetition flashcards (SM-2), quiz, topic lists, collocations */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  const NEW_PER_SESSION = 10;

  App.vocabDueCount = function () {
    const t = App.today();
    return Object.values(App.state.vocab).filter((c) => c.due <= t).length;
  };

  function schedule(card, grade) {
    // grade: 0 again, 1 hard, 2 good, 3 easy (SM-2 variant)
    const q = [1, 3, 4, 5][grade];
    card.ef = card.ef || 2.5;
    if (q < 3) { card.reps = 0; card.int = 0; }
    else {
      card.reps = (card.reps || 0) + 1;
      if (card.reps === 1) card.int = grade === 3 ? 3 : 1;
      else if (card.reps === 2) card.int = grade === 3 ? 6 : grade === 1 ? 2 : 3;
      else card.int = Math.round((card.int || 1) * (grade === 1 ? 1.2 : card.ef * (grade === 3 ? 1.3 : 1)));
      card.ef = Math.max(1.3, card.ef + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
    }
    card.due = App.addDays(App.today(), card.int);
    card.seen = (card.seen || 0) + 1;
    return card;
  }

  function review(main) {
    const t = App.today();
    const V = App.data.vocab;
    const due = V.filter((w) => App.state.vocab[w.id] && App.state.vocab[w.id].due <= t);
    const fresh = V.filter((w) => !App.state.vocab[w.id]).slice(0, NEW_PER_SESSION);
    let queue = App.shuffle(due).concat(fresh);
    const start = Date.now();
    let reviewed = 0, flipped = false;
    const box = App.$('#vbody', main);
    const draw = () => {
      if (!queue.length) {
        const mins = (Date.now() - start) / 60000;
        if (reviewed) App.recordResult({ skill: 'V', kind: 'vocab', title: 'Flashcard review', minutes: mins, correct: reviewed, total: reviewed });
        box.innerHTML = `<div class="card" style="text-align:center"><h2>🎉 Session complete</h2><p>${reviewed ? `You reviewed ${reviewed} cards.` : 'No cards due right now.'} Next reviews are scheduled automatically.</p><button class="btn pri" id="vq">Take a 10-question quiz</button></div>`;
        App.$('#vq', box).addEventListener('click', () => quiz(main));
        return;
      }
      const w = queue[0];
      const isNew = !App.state.vocab[w.id];
      box.innerHTML = `<div class="row between"><span class="muted">${queue.length} left in this session</span>${isNew ? '<span class="chip warn">new word</span>' : '<span class="chip">review</span>'}</div>
        <div class="card flash" id="card"><div class="w">${esc(w.w)}</div><div class="muted">${esc(w.pos)} · ${esc(w.topic)}</div>
          <div id="back" style="${flipped ? '' : 'display:none'};margin-top:16px;max-width:560px"><p style="font-size:1.1rem">${esc(w.def)}</p><p class="muted"><i>“${esc(w.ex)}”</i></p></div>
          ${flipped ? '' : '<p class="muted" style="margin-top:16px">Say a sentence using this word, then click to reveal.</p>'}</div>
        <div class="srs-btns" style="${flipped ? '' : 'visibility:hidden'}">
          <button class="btn danger" data-g="0">Again<br><small>forgot</small></button><button class="btn" data-g="1">Hard</button><button class="btn" data-g="2">Good</button><button class="btn good" data-g="3">Easy</button></div>`;
      App.$('#card', box).addEventListener('click', () => { flipped = true; draw(); });
      App.$$('[data-g]', box).forEach((b) => b.addEventListener('click', () => {
        const g = +b.dataset.g;
        const card = schedule(App.state.vocab[w.id] || {}, g);
        App.state.vocab[w.id] = card;
        queue.shift();
        if (g === 0) queue.splice(Math.min(3, queue.length), 0, w); // see it again soon
        else reviewed++;
        flipped = false;
        App.save();
        draw();
      }));
    };
    draw();
  }

  function quiz(main) {
    const V = App.data.vocab;
    const learned = V.filter((w) => App.state.vocab[w.id]);
    const pool = learned.length >= 10 ? learned : V;
    const qs = App.shuffle(pool).slice(0, 10).map((w) => ({ w, opts: App.shuffle([w].concat(App.shuffle(V.filter((x) => x.id !== w.id)).slice(0, 3))) }));
    let i = 0, score = 0;
    const start = Date.now();
    const box = App.$('#vbody', main);
    const draw = () => {
      if (i >= qs.length) {
        App.recordResult({ skill: 'V', kind: 'vocab-quiz', title: 'Vocabulary quiz', correct: score, total: qs.length, minutes: (Date.now() - start) / 60000 });
        box.innerHTML = `<div class="card" style="text-align:center"><h2>${score}/${qs.length}</h2><p>${score >= 8 ? 'Excellent!' : score >= 6 ? 'Good — review the ones you missed.' : 'Keep reviewing your flashcards daily.'}</p><button class="btn pri" id="again">Another quiz</button></div>`;
        App.$('#again', box).addEventListener('click', () => quiz(main));
        return;
      }
      const q = qs[i];
      box.innerHTML = `<div class="card"><div class="muted">Question ${i + 1} of ${qs.length}</div><h3 style="margin-top:8px">Which word means: “${esc(q.w.def)}”?</h3>
        <div class="grid g2">${q.opts.map((o) => `<button class="opt" data-id="${o.id}"><b>${esc(o.w)}</b></button>`).join('')}</div><div id="qfb" style="margin-top:10px"></div></div>`;
      App.$$('[data-id]', box).forEach((b) => b.addEventListener('click', () => {
        const ok = b.dataset.id === q.w.id;
        if (ok) score++;
        else App.addError({ skill: 'V', qtype: 'vocab', question: q.w.def, given: q.opts.find((o) => o.id === b.dataset.id).w, correct: q.w.w, exp: q.w.ex });
        App.$$('[data-id]', box).forEach((x) => { x.disabled = true; if (x.dataset.id === q.w.id) x.classList.add('on'); });
        App.$('#qfb', box).innerHTML = `${ok ? '✅ Correct!' : `❌ It’s <b>${esc(q.w.w)}</b>.`} <i class="muted">“${esc(q.w.ex)}”</i> <button class="btn sm pri" id="nx">Next →</button>`;
        App.$('#nx', box).addEventListener('click', () => { i++; draw(); });
      }));
    };
    draw();
  }

  function list(main) {
    const box = App.$('#vbody', main);
    const topics = [...new Set(App.data.vocab.map((w) => w.topic))];
    box.innerHTML = topics.map((t) => `<details class="acc"><summary>${esc(t)} <span class="muted">(${App.data.vocab.filter((w) => w.topic === t).length})</span></summary>
      <table class="data">${App.data.vocab.filter((w) => w.topic === t).map((w) => { const c = App.state.vocab[w.id]; return `<tr><td style="width:180px"><b>${esc(w.w)}</b> <small class="muted">${esc(w.pos)}</small></td><td>${esc(w.def)}<div class="muted"><i>${esc(w.ex)}</i></div></td><td style="width:110px">${c ? `<span class="chip ${c.int >= 7 ? 'good' : 'grey'}">${c.int >= 7 ? 'known' : 'learning'}</span>` : '<span class="chip grey">new</span>'}</td></tr>`; }).join('')}</table></details>`).join('');
  }

  function colloc(main) {
    const box = App.$('#vbody', main);
    box.innerHTML = `<div class="grid g2">${Object.entries(App.data.collocations).map(([k, v]) => `<div class="card"><h3>${esc(k)}</h3><ul>${v.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
      <div class="card"><h3>Paraphrase bank — upgrade common words</h3><table class="data">${App.data.paraphrase.map(([a, b]) => `<tr><th style="width:160px">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table></div>`;
  }

  App.pages.vocab = {
    render(main, params) {
      const known = Object.values(App.state.vocab).filter((c) => c.int >= 7).length;
      const learning = Object.keys(App.state.vocab).length - known;
      main.innerHTML = `<div class="page-head"><div><h1>🧠 Vocabulary</h1><p>Spaced repetition shows each word right before you would forget it — 10 minutes a day is enough.</p></div>
        <div class="row"><span class="chip warn">${App.vocabDueCount()} due</span><span class="chip">${learning} learning</span><span class="chip good">${known} known</span><span class="chip grey">${App.data.vocab.length - learning - known} new</span></div></div>
        <div class="tabs" id="vt">${[['review', 'Flashcards'], ['quiz', 'Quiz'], ['list', 'Word lists'], ['colloc', 'Collocations & paraphrasing']].map(([k, l]) => `<button data-t="${k}">${l}</button>`).join('')}</div><div id="vbody"></div>`;
      const go = (k) => { App.$$('#vt button', main).forEach((b) => b.classList.toggle('on', b.dataset.t === k)); ({ review, quiz, list, colloc })[k](main); };
      App.$$('#vt button', main).forEach((b) => b.addEventListener('click', () => go(b.dataset.t)));
      go(params.tab || 'review');
    },
  };
})();
