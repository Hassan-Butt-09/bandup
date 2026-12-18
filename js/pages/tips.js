/* Strategy library */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  App.pages.tips = {
    render(main, params) {
      const T = App.data.tips;
      const sec = params.sec || 'overview';
      main.innerHTML = `<div class="page-head"><div><h1>💡 Strategies & tips</h1><p>The techniques that consistently move scores — read the section for today’s focus before you practise.</p></div></div>
        <div class="tabs" id="tt">${T.map((t) => `<button data-s="${t.id}" class="${t.id === sec ? 'on' : ''}">${t.icon} ${esc(t.title)}</button>`).join('')}</div><div id="tbody"></div>
        <div class="card"><h3>Question-type cheat sheet</h3><table class="data">${Object.entries(App.TYPE_TIP).map(([k, v]) => `<tr><th style="width:220px">${esc(App.QTYPE_LABEL[k])}</th><td>${esc(v)}</td></tr>`).join('')}</table></div>`;
      const draw = (id) => {
        const t = T.find((x) => x.id === id) || T[0];
        App.$$('#tt button', main).forEach((b) => b.classList.toggle('on', b.dataset.s === t.id));
        App.$('#tbody', main).innerHTML = `<div class="card"><h2>${t.icon} ${esc(t.title)}</h2>${t.items.map(([h, b]) => `<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b>${esc(h)}</b><p style="margin:4px 0 0">${esc(b)}</p></div>`).join('')}</div>`;
      };
      App.$$('#tt button', main).forEach((b) => b.addEventListener('click', () => draw(b.dataset.s)));
      draw(sec);
      if (params.sec === 'testday' && App.state.profile) App.completeTaskFor('T'), App.save();
    },
  };
})();
