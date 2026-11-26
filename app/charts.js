// AngkaNusa — hand-rolled SVG charts. No library, no network: every chart
// is drawn from the data files by these functions, so the first load stays
// small and the site works offline.

const NS = 'http://www.w3.org/2000/svg';

function svgOpen(width, height, label) {
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${label}" xmlns="${NS}">`;
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const stepNice = nice * mag;
  const start = Math.floor(min / stepNice) * stepNice;
  const ticks = [];
  for (let v = start; v <= max + stepNice * 0.5; v += stepNice) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

// Line chart with dots, value labels and a zero baseline.
// series: [{year, value}], opts: {width, height, color, unit, decimals}
export function lineChart(series, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 260;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const color = opts.color ?? '#b3202e';
  const values = series.map((d) => d.value);
  let min = Math.min(...values, 0);
  let max = Math.max(...values, 0);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.08;
  min -= pad;
  max += pad;
  const x = (i) => padL + ((w - padL - padR) * i) / (series.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / (max - min);
  const ticks = niceTicks(min, max, 4).filter((t) => t >= min && t <= max);
  const dec = opts.decimals ?? 1;
  const unit = opts.unit ?? '';
  let s = svgOpen(w, h, opts.label ?? 'Line chart');
  s += `<rect x="0" y="0" width="${w}" height="${h}" fill="none"/>`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3ddd2" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b6558">${fmtTick(t)}${unit}</text>`;
  }
  const zeroY = y(0);
  if (zeroY > padT && zeroY < h - padB) {
    s += `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="#9a938a" stroke-width="1"/>`;
  }
  const points = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(' ');
  s += `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  series.forEach((d, i) => {
    s += `<circle cx="${x(i)}" cy="${y(d.value)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>`;
    // A label near the top of the plot would crowd the top axis tick, so it
    // goes below its dot instead of above it. End labels anchor inward so
    // they are never clipped by the edge of the chart.
    const nearTop = y(d.value) < padT + (h - padT - padB) * 0.18;
    const ly = nearTop ? y(d.value) + 20 : y(d.value) - 10;
    const anchor = i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle';
    const lx = i === 0 ? x(i) + 8 : i === series.length - 1 ? x(i) - 8 : x(i);
    s += `<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="700" fill="#1d2a3a">${d.value.toFixed(dec)}${unit}</text>`;
    s += `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#6b6558">${d.year}</text>`;
  });
  s += '</svg>';
  return s;
}

// Vertical bar chart. series: [{label, value}], opts: {width, height, color, unit, decimals}
export function barChart(series, opts = {}) {
  const w = opts.width ?? 640;
  const h = opts.height ?? 260;
  const padL = 52;
  const padR = 12;
  const padT = 22;
  const padB = 34;
  const color = opts.color ?? '#14486b';
  const values = series.map((d) => d.value);
  const max = Math.max(...values, 0) * 1.12;
  const min = Math.min(0, ...values);
  const bw = (w - padL - padR) / series.length;
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / (max - min);
  const ticks = niceTicks(min, max, 4).filter((t) => t >= min && t <= max);
  const dec = opts.decimals ?? 1;
  const unit = opts.unit ?? '';
  let s = svgOpen(w, h, opts.label ?? 'Bar chart');
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" stroke="#e3ddd2" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#6b6558">${fmtTick(t)}${unit}</text>`;
  }
  series.forEach((d, i) => {
    const bx = padL + i * bw + bw * 0.18;
    const bwid = bw * 0.64;
    const top = y(Math.max(d.value, 0));
    const base = y(0);
    s += `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bwid.toFixed(1)}" height="${(base - top).toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(bx + bwid / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1d2a3a">${d.value.toFixed(dec)}${unit}</text>`;
    s += `<text x="${(bx + bwid / 2).toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#6b6558">${d.label}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bars for ranked lists. rows: [{label, value, note}]
export function hbarChart(rows, opts = {}) {
  const w = opts.width ?? 640;
  const rowH = opts.rowHeight ?? 34;
  const h = rows.length * rowH + 16;
  const padL = opts.labelWidth ?? 170;
  const padR = 64;
  const color = opts.color ?? '#14486b';
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const dec = opts.decimals ?? 1;
  const unit = opts.unit ?? '';
  let s = svgOpen(w, h, opts.label ?? 'Ranked bars');
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = ((w - padL - padR) * r.value) / max;
    s += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#1d2a3a">${r.label}</text>`;
    s += `<rect x="${padL}" y="${y + 4}" width="${Math.max(bw, 2).toFixed(1)}" height="18" rx="3" fill="${color}"/>`;
    s += `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + 18}" font-size="12" font-weight="700" fill="#1d2a3a">${r.value.toFixed(dec)}${unit}</text>`;
    if (r.note) s += `<text x="${padL}" y="${y + 31}" font-size="10" fill="#6b6558">${r.note}</text>`;
  });
  s += '</svg>';
  return s;
}

// Population pyramid: bands with % share each side (single series, mirrored).
// bands: [{band, share}]
export function pyramid(bands) {
  const w = 640;
  const rowH = 30;
  const h = bands.length * rowH + 40;
  const mid = w / 2;
  // A clear gutter in the middle holds the age-band labels in dark ink;
  // the bars never run under them.
  const gutter = 30;
  const maxShare = Math.max(...bands.map((b) => b.share));
  const scale = (mid - 70 - gutter) / maxShare;
  let s = svgOpen(w, h, 'Population by age group, percent of population, 2024');
  s += `<text x="${mid - gutter - 6}" y="20" text-anchor="end" font-size="11" font-weight="700" fill="#6b6558">Share of population</text>`;
  s += `<text x="${mid + gutter + 6}" y="20" font-size="11" font-weight="700" fill="#6b6558">Share of population</text>`;
  bands.forEach((b, i) => {
    const y = 28 + i * rowH;
    const bw = b.share * scale;
    s += `<rect x="${(mid - gutter - bw).toFixed(1)}" y="${y}" width="${bw.toFixed(1)}" height="20" fill="#14486b"/>`;
    s += `<rect x="${mid + gutter}" y="${y}" width="${bw.toFixed(1)}" height="20" fill="#b3202e"/>`;
    s += `<text x="${mid}" y="${y + 14}" text-anchor="middle" font-size="11" font-weight="700" fill="#1d2a3a">${b.band}</text>`;
    s += `<text x="${(mid - gutter - bw - 6).toFixed(1)}" y="${y + 14}" text-anchor="end" font-size="11" fill="#6b6558">${b.share.toFixed(1)}%</text>`;
    s += `<text x="${(mid + gutter + bw + 6).toFixed(1)}" y="${y + 14}" font-size="11" fill="#6b6558">${b.share.toFixed(1)}%</text>`;
  });
  s += `<text x="${mid}" y="${h - 6}" text-anchor="middle" font-size="11" fill="#6b6558">Age bands are shown mirrored; each side is the same share. Source: BPS 2024.</text>`;
  s += '</svg>';
  return s;
}
