// Page renderers for Statistik Indonesia. Each page declares its own static
// skeleton in HTML; this module fills the charts, tables and controls from
// data.js, then sets window.__shotReady so a screenshot script knows the
// page has finished rendering.

import {
  KPI, YEARS, GDP_GROWTH, INFLATION, UNEMPLOYMENT, POVERTY, HDI, POPULATION,
  EXPORTS, IMPORTS, INFLATION_MONTHLY_2024, EXPORT_SHARES, PYRAMID_AGES,
  PYRAMID_MALE, PYRAMID_FEMALE, FOOD_PRICES, PROVINCES, RELEASES,
} from './data.js';
import { lineChart, barChart, hbarChart, pyramidChart, donutChart } from './charts.js';
import { renderMap, renderScaleKey, renderDetail, renderProvinceTable, islandOptions } from './map.js';

const $ = (id) => document.getElementById(id);
const fmt = (n, d = 2) => n.toFixed(d).replace('.', ',');

function kpiCard(k) {
  return `<div class="card kpi">
    <div class="kpi-label">${k.label}</div>
    <div class="kpi-value">${k.value} <small>${k.unit}</small></div>
    <div class="kpi-delta">${k.note}</div>
    <div class="kpi-year">${k.year} &middot; BPS</div>
  </div>`;
}

function renderHome() {
  $('kpis').innerHTML = [KPI.population, KPI.gdpGrowth, KPI.inflation, KPI.unemployment,
    KPI.poverty, KPI.hdi, KPI.gdpPerCapita, KPI.exports].map(kpiCard).join('');
  $('chart-gdp').innerHTML = lineChart({ labels: YEARS, values: GDP_GROWTH, color: '#0e6b6b', unit: '%', decimals: 1, ymin: -2.5, ymax: 7.5 });
  $('chart-inflation').innerHTML = lineChart({ labels: YEARS, values: INFLATION, color: '#b3261e', unit: '%', decimals: 2 });
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 6)
    .map((p) => [p.name, p.pop]);
  $('chart-top-prov').innerHTML = hbarChart({ rows: top, color: '#0b3550', unit: ' jt', decimals: 1 });
  $('releases').innerHTML = RELEASES.map((r) =>
    `<li><div class="n-date">${r.date} &middot; ${r.tag}</div><a href="ekonomi.html">${r.title}</a></li>`).join('');
}

function renderEconomy() {
  $('kpis').innerHTML = [
    { label: 'Pertumbuhan ekonomi', value: '5,03', unit: '%', note: '2024, tertinggi ke-2 di ASEAN-5', year: '2024' },
    { label: 'PDB nominal', value: 'Rp22.139', unit: 'triliun', note: 'naik dari Rp20.892 triliun (2023)', year: '2024' },
    { label: 'Ekspor', value: 'US$264,7', unit: 'miliar', note: 'naik 2,3% dari 2023', year: '2024' },
    { label: 'Neraca perdagangan', value: 'US$31,0', unit: 'miliar', note: 'surplus 57 bulan beruntun', year: '2024' },
  ].map(kpiCard).join('');
  $('chart-gdp').innerHTML = lineChart({ labels: YEARS, values: GDP_GROWTH, color: '#0e6b6b', unit: '%', decimals: 1, ymin: -2.5, ymax: 7.5 });
  $('chart-exports').innerHTML = barChart({ labels: YEARS, values: EXPORTS, color: '#0b3550', unit: '', decimals: 0, highlightLast: true });
  $('chart-imports').innerHTML = barChart({ labels: YEARS, values: IMPORTS, color: '#c98a1b', unit: '', decimals: 0 });
  const colors = ['#0b3550', '#0e6b6b', '#b3261e', '#c98a1b', '#5b7fa6', '#8a99a3', '#6e1410', '#d7dee3'];
  $('chart-donut').innerHTML = donutChart({ rows: EXPORT_SHARES, colors, centre: '100%' });
  $('donut-legend').innerHTML = EXPORT_SHARES.map(([label, v], i) =>
    `<span><i style="background:${colors[i]}"></i>${label} — ${v}%</span>`).join('');
  $('trade-table').innerHTML = YEARS.map((y, i) => {
    const surplus = (EXPORTS[i] - IMPORTS[i]).toFixed(1);
    const cls = i === YEARS.length - 1 ? ' class="hl"' : '';
    return `<tr${cls}><td>${y}</td><td class="num">${EXPORTS[i].toFixed(1)}</td><td class="num">${IMPORTS[i].toFixed(1)}</td>` +
      `<td class="num">${surplus}</td><td class="num">${GDP_GROWTH[i].toFixed(2)}%</td></tr>`;
  }).join('');
}

function renderPopulation() {
  $('kpis').innerHTML = [
    { label: 'Penduduk', value: '283,5', unit: 'juta jiwa', note: 'peringkat 4 dunia', year: '2024' },
    { label: 'Laju tumbuh penduduk', value: '0,84', unit: '% per tahun', note: 'turun dari 1,25% (2010–2020)', year: '2024' },
    { label: 'Usia produktif (15–64)', value: '68,7', unit: '%', note: 'bonus demografi berjalan', year: '2024' },
    { label: 'Rasio ketergantungan', value: '44,6', unit: '', note: '44 penduduk non-produktif per 100 produktif', year: '2024' },
  ].map(kpiCard).join('');
  $('chart-pyramid').innerHTML = pyramidChart({ ages: PYRAMID_AGES, male: PYRAMID_MALE, female: PYRAMID_FEMALE });
  $('chart-pop').innerHTML = lineChart({ labels: YEARS, values: POPULATION, color: '#0b3550', unit: ' jt', decimals: 1 });
  const top = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8)
    .map((p) => [p.name, p.pop]);
  $('chart-top-prov').innerHTML = hbarChart({ rows: top, color: '#0e6b6b', unit: ' jt', decimals: 1 });
  $('age-table').innerHTML = PYRAMID_AGES.map((a, i) => {
    const total = PYRAMID_MALE[i] + PYRAMID_FEMALE[i];
    return `<tr><td>${a} tahun</td><td class="num">${PYRAMID_MALE[i].toFixed(1)}</td>` +
      `<td class="num">${PYRAMID_FEMALE[i].toFixed(1)}</td><td class="num">${total.toFixed(1)}</td></tr>`;
  }).join('');
}

function renderRegions() {
  let selected = 'JABAR';
  const svg = $('map-svg');
  const panel = $('prov-detail');
  const apply = (code) => {
    selected = code;
    svg.querySelectorAll('.prov-tile').forEach((t) =>
      t.classList.toggle('selected', t.dataset.code === code));
    renderDetail(panel, code);
  };
  renderMap(svg, apply);
  renderScaleKey($('scale-key'));
  apply(selected);
  const tableBody = $('prov-table');
  const islandSel = $('island-filter');
  islandSel.innerHTML = islandOptions().map((i) => `<option>${i}</option>`).join('');
  let sortKey = 'pop', sortDir = -1;
  const redraw = () => {
    const n = renderProvinceTable(tableBody, { sortKey, sortDir, island: islandSel.value });
    $('prov-count').textContent = `${n} provinsi ditampilkan dari 38`;
  };
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (sortKey === key) sortDir = -sortDir; else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
      document.querySelectorAll('[data-sort]').forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
      redraw();
    });
  });
  islandSel.addEventListener('change', redraw);
  redraw();
}

function renderPrices() {
  $('kpis').innerHTML = [
    { label: 'Inflasi tahunan', value: '1,57', unit: '%', note: 'Des 2024 (y-on-y)', year: '2024' },
    { label: 'Inflasi inti', value: '2,26', unit: '%', note: 'Des 2024 (y-on-y)', year: '2024' },
    { label: 'Inflasi tertinggi 10 thn', value: '5,51', unit: '%', note: 'terjadi pada 2022', year: '2022' },
    { label: 'Sasaran inflasi BI', value: '2,5 ± 1', unit: '%', note: 'sasaran 2024–2026', year: '2024' },
  ].map(kpiCard).join('');
  $('chart-inflation').innerHTML = lineChart({ labels: YEARS, values: INFLATION, color: '#b3261e', unit: '%', decimals: 2 });
  $('chart-monthly').innerHTML = barChart({
    labels: INFLATION_MONTHLY_2024.map(([m]) => m),
    values: INFLATION_MONTHLY_2024.map(([, v]) => v),
    color: '#0b3550', unit: '%', decimals: 2, highlightLast: true,
  });
  $('food-table').innerHTML = FOOD_PRICES.map(([item, price, unit]) =>
    `<tr><td>${item}</td><td class="num"><b>${price}</b></td><td>${unit}</td></tr>`).join('');
  // Purchasing-power calculator: revalue an amount from a past year to Dec 2024
  // using the annual inflation series.
  const amount = $('calc-amount'), yearSel = $('calc-year'), out = $('calc-out');
  yearSel.innerHTML = YEARS.slice(0, -1).map((y) => `<option value="${y}">${y}</option>`).join('');
  const calc = () => {
    const base = parseFloat(amount.value);
    const from = parseInt(yearSel.value, 10);
    if (!Number.isFinite(base) || base <= 0) { out.textContent = 'Masukkan jumlah rupiah yang valid.'; return; }
    let factor = 1;
    for (let y = from; y < 2024; y++) factor *= 1 + INFLATION[YEARS.indexOf(y)] / 100;
    const value = base * factor;
    out.innerHTML = `Rp${Math.round(value).toLocaleString('id-ID')} <small>` +
      `Rp${Math.round(base).toLocaleString('id-ID')} pada ${from} setara dengan nilai di atas pada Desember 2024 ` +
      `(kumulatif inflasi ${((factor - 1) * 100).toFixed(1).replace('.', ',')}%).</small>`;
  };
  $('calc-btn').addEventListener('click', calc);
  amount.addEventListener('keydown', (e) => { if (e.key === 'Enter') calc(); });
  calc();
}

const PAGES = {
  home: renderHome,
  economy: renderEconomy,
  population: renderPopulation,
  regions: renderRegions,
  prices: renderPrices,
};

window.__shotReady = false;
const page = document.body.dataset.page || 'home';
(PAGES[page] || renderHome)();
window.scrollTo(0, 0);
window.__shotReady = true;
