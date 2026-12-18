/* Shared UI widgets: charts (SVG), rings, task list */
(function () {
  'use strict';
  const App = window.App;
  const esc = App.esc;
  const PALETTE = ['#4f46e5', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899'];
  App.SKILL_COLOR = { L: '#0ea5e9', R: '#8b5cf6', W: '#f59e0b', S: '#10b981', V: '#ec4899', G: '#64748b', M: '#ef4444', T: '#14b8a6' };

  /** Task-1 style chart: line / bar / table */
  App.renderChart = function (spec, opts) {
    opts = opts || {};
    if (spec.type === 'table') {
      return `<table class="data"><thead><tr>${spec.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${spec.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    const W = opts.w || 640, Hh = opts.h || 320, P = { l: 48, r: 16, t: 16, b: 56 };
    const iw = W - P.l - P.r, ih = Hh - P.t - P.b;
    const max = spec.max || Math.max(...spec.series.flatMap((s) => s.values)) * 1.1;
    const min = spec.min || 0;
    const y = (v) => P.t + ih - ((v - min) / (max - min)) * ih;
    const n = spec.categories.length;
    let g = '';
    const ticks = 5;
    for (let i = 0; i <= ticks; i++) {
      const v = min + ((max - min) * i) / ticks;
      g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" stroke="#eceef5"/><text x="${P.l - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#6b7189">${Math.round(v * 10) / 10}</text>`;
    }
    if (spec.type === 'line') {
      const x = (i) => P.l + (n === 1 ? iw / 2 : (iw * i) / (n - 1));
      spec.categories.forEach((c, i) => (g += `<text x="${x(i)}" y="${Hh - P.b + 18}" text-anchor="middle" font-size="11" fill="#6b7189">${esc(c)}</text>`));
      spec.series.forEach((s, si) => {
        const col = s.color || PALETTE[si % PALETTE.length];
        const pts = s.values.map((v, i) => (v == null ? null : [x(i), y(v)])).filter(Boolean);
        if (pts.length > 1) g += `<polyline fill="none" stroke="${col}" stroke-width="2.5" points="${pts.map((p) => p.join(',')).join(' ')}"/>`;
        pts.forEach((p) => (g += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${col}"/>`));
      });
    } else {
      const gw = iw / n, bw = Math.min(28, (gw * 0.75) / spec.series.length);
      spec.categories.forEach((c, i) => {
        const cx = P.l + gw * i + gw / 2;
        g += `<text x="${cx}" y="${Hh - P.b + 18}" text-anchor="middle" font-size="11" fill="#6b7189">${esc(c)}</text>`;
        spec.series.forEach((s, si) => {
          const v = s.values[i];
          const bx = cx - (bw * spec.series.length) / 2 + si * bw;
          g += `<rect x="${bx}" y="${y(v)}" width="${bw - 2}" height="${Math.max(0, y(min) - y(v))}" rx="3" fill="${s.color || PALETTE[si % PALETTE.length]}"/>`;
        });
      });
    }
    if (spec.unit) g += `<text x="12" y="${P.t + ih / 2}" font-size="11" fill="#6b7189" transform="rotate(-90 12 ${P.t + ih / 2})" text-anchor="middle">${esc(spec.unit)}</text>`;
    // legend
    let lx = P.l;
    spec.series.forEach((s, si) => {
      const col = s.color || PALETTE[si % PALETTE.length];
      g += `<rect x="${lx}" y="${Hh - 22}" width="12" height="12" rx="3" fill="${col}"/><text x="${lx + 17}" y="${Hh - 12}" font-size="12" fill="#1e2235">${esc(s.name)}</text>`;
      lx += 30 + s.name.length * 7;
    });
    return `<svg viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="chart">${g}</svg>`;
  };

  App.ring = function (value, max, label, color) {
    const r = 52, c = 2 * Math.PI * r, f = Math.max(0, Math.min(1, value / max));
    return `<div class="ring"><svg width="120" height="120"><circle cx="60" cy="60" r="${r}" stroke="#edeff6" stroke-width="10" fill="none"/><circle cx="60" cy="60" r="${r}" stroke="${color || '#4f46e5'}" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - f)}"/></svg><div class="c"><b>${label}</b></div></div>`;
  };

  App.renderTasks = function (day, opts) {
    opts = opts || {};
    if (!day || !day.tasks.length) return '<p class="muted">No tasks for this day.</p>';
    return day.tasks.map((t) => `
      <div class="task ${t.done ? 'done' : ''}" data-task="${t.id}">
        <input type="checkbox" ${t.done ? 'checked' : ''} ${opts.readonly ? 'disabled' : ''} data-check="${t.id}" aria-label="Mark done"/>
        <span class="tag" style="background:${App.SKILL_COLOR[t.skill] || '#999'}"></span>
        <div style="flex:1">
          <div class="tt">${App.SKILL_ICONS[t.skill] || ''} ${esc(t.title)}</div>
          ${t.detail ? `<div class="td">${esc(t.detail)}</div>` : ''}
        </div>
        <span class="mins">${t.minutes} min</span>
        ${opts.readonly ? '' : `<a class="btn sm pri" href="${t.link}">Start</a>`}
      </div>`).join('');
  };

  App.bindTaskChecks = function (root, day, onChange) {
    root.addEventListener('change', (e) => {
      const id = e.target.getAttribute && e.target.getAttribute('data-check');
      if (!id) return;
      const t = day.tasks.find((x) => x.id === id);
      if (!t) return;
      t.done = e.target.checked;
      App.save();
      if (onChange) onChange();
    });
  };

  App.bandTile = function (k, est, target) {
    const cls = App.bandClass(est, target);
    const pct = Math.min(100, ((est || 0) / 9) * 100);
    return `<div class="skill-tile">
      <div class="top"><span class="nm pill-${k}">${App.SKILL_ICONS[k]} ${App.SKILL_NAMES[k]}</span><span class="chip ${cls}">target ${App.fmtBand(target)}</span></div>
      <div class="b ${cls}">${App.fmtBand(est)}</div>
      <div class="bar"><i style="width:${pct}%;background:${App.SKILL_COLOR[k]}"></i></div>
    </div>`;
  };

  /** Simple multi-series line chart over dates for progress. */
  App.trendChart = function (series, opts) {
    opts = opts || {};
    const all = series.flatMap((s) => s.points);
    if (!all.length) return '<p class="muted">No data yet — complete some practice to see your trend.</p>';
    const W = 700, Hh = 260, P = { l: 36, r: 14, t: 14, b: 40 };
    const xs = all.map((p) => p.x), minX = Math.min(...xs), maxX = Math.max(...xs) || minX + 1;
    const minY = opts.minY != null ? opts.minY : 3, maxY = opts.maxY != null ? opts.maxY : 9;
    const x = (v) => P.l + (maxX === minX ? (W - P.l - P.r) / 2 : ((v - minX) / (maxX - minX)) * (W - P.l - P.r));
    const y = (v) => P.t + (Hh - P.t - P.b) * (1 - (v - minY) / (maxY - minY));
    let g = '';
    for (let b = minY; b <= maxY; b += 1) g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(b)}" y2="${y(b)}" stroke="#eceef5"/><text x="${P.l - 6}" y="${y(b) + 4}" font-size="11" text-anchor="end" fill="#6b7189">${b}</text>`;
    if (opts.target) g += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(opts.target)}" y2="${y(opts.target)}" stroke="#dc2626" stroke-dasharray="6 4"/><text x="${W - P.r}" y="${y(opts.target) - 5}" font-size="11" text-anchor="end" fill="#dc2626">target ${opts.target}</text>`;
    series.forEach((s) => {
      const pts = s.points.map((p) => [x(p.x), y(p.y)]);
      if (pts.length > 1) g += `<polyline fill="none" stroke="${s.color}" stroke-width="2.5" points="${pts.map((p) => p.join(',')).join(' ')}"/>`;
      pts.forEach((p) => (g += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${s.color}"/>`));
    });
    const d0 = new Date(minX), d1 = new Date(maxX);
    g += `<text x="${P.l}" y="${Hh - 18}" font-size="11" fill="#6b7189">${d0.toLocaleDateString()}</text><text x="${W - P.r}" y="${Hh - 18}" font-size="11" text-anchor="end" fill="#6b7189">${d1.toLocaleDateString()}</text>`;
    let lx = P.l;
    series.forEach((s) => { g += `<rect x="${lx}" y="${Hh - 12}" width="10" height="10" rx="2" fill="${s.color}"/><text x="${lx + 14}" y="${Hh - 3}" font-size="11">${esc(s.name)}</text>`; lx += 24 + s.name.length * 7; });
    return `<svg viewBox="0 0 ${W} ${Hh}" width="100%">${g}</svg>`;
  };

  App.barList = function (rows) {
    // rows: [{label, value(0-1), right}]
    return rows.map((r) => `<div style="margin-bottom:10px"><div class="row between"><span>${esc(r.label)}</span><span class="muted">${esc(r.right || '')}</span></div><div class="bar"><i style="width:${Math.round(r.value * 100)}%;background:${r.color || (r.value >= 0.75 ? '#059669' : r.value >= 0.55 ? '#d97706' : '#dc2626')}"></i></div></div>`).join('');
  };
})();
