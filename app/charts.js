// Hand-rolled SVG charts for Statistik Indonesia. No libraries, no network:
// every chart is drawn from the data in data.js with plain string building.

const NAVY = '#0b3550';
const TEAL = '#0e6b6b';
const RED = '#b3261e';
const GOLD = '#c98a1b';
const GREY = '#8a99a3';
const GRID = '#e2e8eb';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(values) {
  const m = Math.max(...values.map(Math.abs));
  if (m <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(m)));
  const n = m / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function axisLabels(min, max, count) {
  const out = [];
  for (let i = 0; i <= count; i++) out.push(min + ((max - min) * i) / count);
  return out;
}

// Line chart with points, value labels and a zero line when values cross it.
export function lineChart({ labels, values, color = TEAL, unit = '', width = 640, height = 260, ymin = null, ymax = null, decimals = 2 }) {
  const padL = 46, padR = 14, padT = 18, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const lo = ymin !== null ? ymin : Math.min(0, ...values);
  const hi = ymax !== null ? ymax : niceMax(values);
  const x = (i) => padL + (w * i) / (labels.length - 1);
  const y = (v) => padT + h - ((v - lo) / (hi - lo)) * h;
  const grid = axisLabels(lo, hi, 4).map((v) => {
    const yy = y(v).toFixed(1);
    return `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${(+yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${GREY}">${v.toFixed(decimals)}</text>`;
  }).join('');
  const zero = lo < 0 ? `<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${width - padR}" y2="${y(0).toFixed(1)}" stroke="${GREY}" stroke-width="1"/>` : '';
  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${path} L${x(values.length - 1).toFixed(1)},${y(lo).toFixed(1)} L${x(0).toFixed(1)},${y(lo).toFixed(1)} Z`;
  const dots = values.map((v, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.5" fill="#fff" stroke="${color}" stroke-width="2"/>`).join('');
  const xlabels = labels.map((t, i) =>
    `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${GREY}">${esc(t)}</text>`).join('');
  const last = values[values.length - 1];
  const lastTag = `<text x="${x(values.length - 1).toFixed(1)}" y="${(y(last) - 10).toFixed(1)}" text-anchor="end" font-size="12" font-weight="800" fill="${color}">${last.toFixed(decimals)}${unit}</text>`;
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik garis">${grid}${zero}` +
    `<path d="${area}" fill="${color}" opacity="0.08"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `${dots}${xlabels}${lastTag}</svg>`;
}

// Vertical bar chart, with a value label on every bar.
export function barChart({ labels, values, color = NAVY, unit = '', width = 640, height = 260, decimals = 1, highlightLast = false }) {
  const padL = 46, padR = 10, padT = 22, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const lo = Math.min(0, ...values);
  const hi = niceMax(values);
  const y = (v) => padT + h - ((v - lo) / (hi - lo)) * h;
  const slot = w / values.length;
  const bw = Math.min(38, slot * 0.62);
  const grid = axisLabels(lo, hi, 4).map((v) => {
    const yy = y(v).toFixed(1);
    return `<line x1="${padL}" y1="${yy}" x2="${width - padR}" y2="${yy}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${(+yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${GREY}">${v.toFixed(decimals)}</text>`;
  }).join('');
  const bars = values.map((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const fill = highlightLast && i === values.length - 1 ? RED : color;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(padT + h - y(v)).toFixed(1)}" rx="2" fill="${fill}"/>` +
      `<text x="${cx.toFixed(1)}" y="${(y(v) - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${NAVY}">${v.toFixed(decimals)}</text>` +
      `<text x="${cx.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${GREY}">${esc(labels[i])}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang">${grid}${bars}</svg>`;
}

// Horizontal bar chart for ranked lists (province bars, export shares).
export function hbarChart({ rows, color = TEAL, unit = '', width = 640, barH = 24, decimals = 1 }) {
  const max = niceMax(rows.map((r) => r[1]));
  const labelW = 150, padR = 56, gap = 8;
  const height = rows.length * (barH + gap) + 8;
  const bars = rows.map(([label, value], i) => {
    const yy = 4 + i * (barH + gap);
    const bw = ((width - labelW - padR) * value) / max;
    return `<text x="0" y="${yy + barH / 2 + 4}" font-size="12.5" fill="${NAVY}">${esc(label)}</text>` +
      `<rect x="${labelW}" y="${yy}" width="${Math.max(2, bw).toFixed(1)}" height="${barH}" rx="3" fill="${color}"/>` +
      `<text x="${(labelW + bw + 6).toFixed(1)}" y="${yy + barH / 2 + 4}" font-size="12.5" font-weight="700" fill="${NAVY}">${value.toFixed(decimals)}${unit}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grafik batang horizontal">${bars}</svg>`;
}

// Population pyramid: men left, women right, one row per age group.
export function pyramidChart({ ages, male, female, width = 640, height = 340 }) {
  const padT = 26, padB = 26, mid = width / 2;
  const rowH = (height - padT - padB) / ages.length;
  const max = niceMax([...male, ...female]);
  const half = mid - 52;
  const head = `<text x="${mid - half}" y="16" font-size="12" font-weight="800" fill="${NAVY}">Laki-laki</text>` +
    `<text x="${mid + half}" y="16" text-anchor="end" font-size="12" font-weight="800" fill="${NAVY}">Perempuan</text>`;
  const rows = ages.map((age, i) => {
    const yy = padT + i * rowH;
    const mw = (male[i] / max) * half;
    const fw = (female[i] / max) * half;
    return `<rect x="${(mid - mw).toFixed(1)}" y="${(yy + 2).toFixed(1)}" width="${mw.toFixed(1)}" height="${(rowH - 4).toFixed(1)}" fill="${NAVY}"/>` +
      `<rect x="${mid}" y="${(yy + 2).toFixed(1)}" width="${fw.toFixed(1)}" height="${(rowH - 4).toFixed(1)}" fill="${TEAL}"/>` +
      `<text x="${mid}" y="${(yy + rowH / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="${NAVY}">${esc(age)}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Piramida penduduk">${head}${rows}</svg>`;
}

// Donut chart with a centre total and a legend-ready slice list.
export function donutChart({ rows, colors, width = 300, height = 300, centre = '' }) {
  const cx = width / 2, cy = height / 2, r = 105, ir = 62;
  const total = rows.reduce((a, [, v]) => a + v, 0);
  let angle = -Math.PI / 2;
  const slices = rows.map(([label, value], i) => {
    const frac = value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
    return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${esc(label)}: ${value}%</title></path>`;
  }).join('');
  const mid = `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="${NAVY}">${esc(centre)}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11.5" fill="${GREY}">pangsa ekspor</text>`;
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Diagram lingkaran">${slices}${mid}</svg>`;
}
