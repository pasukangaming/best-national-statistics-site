// charts.js — small hand-drawn SVG charts for NusaStats.
// No chart library: each function takes plain data and returns an SVG string
// with axes, gridlines, labels and a title, so every chart works offline.

function fmt(n, digits = 1) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function niceMax(values) {
  const max = Math.max(...values.map(Math.abs));
  if (max <= 0) return 1;
  const step = 10 ** Math.floor(Math.log10(max));
  return Math.ceil(max / step) * step;
}

// A line chart. points: [{label, value}], options: {height, color, unit,
// decimals, yLabel}. The svg scales to its container width.
export function lineChart(points, options = {}) {
  const width = 640;
  const height = options.height ?? 260;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const color = options.color ?? '#0f766e';
  const decimals = options.decimals ?? 1;
  const values = points.map((p) => p.value);
  const lo = Math.min(0, ...values);
  const hi = niceMax(values);
  const x = (i) => padL + (i * (width - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((hi - v) * (height - padT - padB)) / (hi - lo);
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = lo + (hi - lo) * f;
    return `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(v, decimals)}</text>`;
  }).join('');
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${y(0).toFixed(1)} L${x(0).toFixed(1)},${y(0).toFixed(1)} Z`;
  const dots = points.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="3.5" fill="${color}"><title>${p.label}: ${fmt(p.value, decimals)}${options.unit ?? ''}</title></circle>`).join('');
  const labels = points.map((p, i) => (i % 2 === 0 || i === points.length - 1)
    ? `<text x="${x(i)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="#64748b">${p.label}</text>` : '').join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${options.title ?? 'Line chart'}" class="chart-svg">
    ${grid}
    <path d="${area}" fill="${color}" fill-opacity="0.08"/>
    <path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${labels}
  </svg>`;
}

// A vertical bar chart. items: [{label, value}], options as lineChart plus
// {highlightIndex} to paint one bar in the accent colour.
export function barChart(items, options = {}) {
  const width = 640;
  const height = options.height ?? 260;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const color = options.color ?? '#0f766e';
  const accent = options.accent ?? '#b45309';
  const decimals = options.decimals ?? 0;
  const hi = niceMax(items.map((d) => d.value));
  const slot = (width - padL - padR) / items.length;
  const barW = Math.min(42, slot * 0.62);
  const y = (v) => padT + ((hi - v) * (height - padT - padB)) / hi;
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = hi * f;
    return `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(v, decimals)}</text>`;
  }).join('');
  const bars = items.map((d, i) => {
    const cx = padL + slot * i + slot / 2;
    const fill = i === options.highlightIndex ? accent : color;
    const top = Math.min(y(d.value), y(0));
    const h = Math.abs(y(0) - y(d.value));
    return `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${fill}"><title>${d.label}: ${fmt(d.value, decimals)}${options.unit ?? ''}</title></rect>
    <text x="${cx}" y="${height - 12}" text-anchor="middle" font-size="11" fill="#64748b">${d.label}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${options.title ?? 'Bar chart'}" class="chart-svg">
    ${grid}${bars}
  </svg>`;
}

// Two series side by side per year — exports beside imports.
// series: [{label, a, b}], aLabel and bLabel name the two colours.
export function groupedBarChart(series, options = {}) {
  const width = 640;
  const height = options.height ?? 280;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 54;
  const decimals = options.decimals ?? 0;
  const hi = niceMax(series.flatMap((d) => [d.a, d.b]));
  const slot = (width - padL - padR) / series.length;
  const barW = Math.min(24, slot * 0.32);
  const y = (v) => padT + ((hi - v) * (height - padT - padB)) / hi;
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = hi * f;
    return `<line x1="${padL}" y1="${y(v)}" x2="${width - padR}" y2="${y(v)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#64748b">${fmt(v, decimals)}</text>`;
  }).join('');
  const bars = series.map((d, i) => {
    const cx = padL + slot * i + slot / 2;
    return `<rect x="${(cx - barW - 2).toFixed(1)}" y="${y(d.a).toFixed(1)}" width="${barW}" height="${(y(0) - y(d.a)).toFixed(1)}" rx="2" fill="#0f766e"><title>${d.label} ${options.aLabel}: ${fmt(d.a, decimals)}${options.unit ?? ''}</title></rect>
    <rect x="${(cx + 2).toFixed(1)}" y="${y(d.b).toFixed(1)}" width="${barW}" height="${(y(0) - y(d.b)).toFixed(1)}" rx="2" fill="#b45309"><title>${d.label} ${options.bLabel}: ${fmt(d.b, decimals)}${options.unit ?? ''}</title></rect>
    <text x="${cx}" y="${height - 34}" text-anchor="middle" font-size="11" fill="#64748b">${d.label}</text>`;
  }).join('');
  const legend = `<rect x="${padL}" y="${height - 18}" width="12" height="12" fill="#0f766e"/><text x="${padL + 18}" y="${height - 8}" font-size="12" fill="#334155">${options.aLabel}</text>
  <rect x="${padL + 110}" y="${height - 18}" width="12" height="12" fill="#b45309"/><text x="${padL + 128}" y="${height - 8}" font-size="12" fill="#334155">${options.bLabel}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${options.title ?? 'Grouped bar chart'}" class="chart-svg">
    ${grid}${bars}${legend}
  </svg>`;
}

// Horizontal bars, good for ranked lists such as provinces or products.
export function hbarChart(items, options = {}) {
  const rowH = 30;
  const width = 640;
  const height = rowH * items.length + 16;
  const padL = options.labelWidth ?? 170;
  const padR = 64;
  const color = options.color ?? '#0f766e';
  const decimals = options.decimals ?? 1;
  const hi = niceMax(items.map((d) => d.value));
  const rows = items.map((d, i) => {
    const y = 8 + i * rowH;
    const w = ((width - padL - padR) * d.value) / hi;
    return `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#1e293b">${d.label}</text>
    <rect x="${padL}" y="${y + 3}" width="${Math.max(2, w).toFixed(1)}" height="18" rx="3" fill="${color}"><title>${d.label}: ${fmt(d.value, decimals)}${options.unit ?? ''}</title></rect>
    <text x="${padL + Math.max(2, w) + 8}" y="${y + 17}" font-size="12" fill="#334155">${fmt(d.value, decimals)}${options.unit ?? ''}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${options.title ?? 'Ranked bar chart'}" class="chart-svg">
    ${rows}
  </svg>`;
}
