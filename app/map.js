// Province cartogram for the Daerah page: a tile-grid map of Indonesia's 38
// provinces, each tile coloured by its poverty rate, plus the detail panel and
// the sortable province table. Everything is drawn from data.js.

import { PROVINCES, ISLANDS } from './data.js';

export const POVERTY_COLORS = [
  { max: 5, color: '#1e7d46', label: '< 5%' },
  { max: 8, color: '#4c9a5f', label: '5–8%' },
  { max: 11, color: '#c98a1b', label: '8–11%' },
  { max: 15, color: '#c25e1e', label: '11–15%' },
  { max: 20, color: '#b3261e', label: '15–20%' },
  { max: 100, color: '#6e1410', label: '> 20%' },
];

export function povertyColor(rate) {
  for (const band of POVERTY_COLORS) if (rate < band.max) return band.color;
  return POVERTY_COLORS[POVERTY_COLORS.length - 1].color;
}

const TILE = 52, GAP = 6, OX = 8, OY = 34;
const COLS = 14, ROWS = 7;
const MAP_W = OX * 2 + COLS * TILE + (COLS - 1) * GAP;
const MAP_H = OY + ROWS * TILE + (ROWS - 1) * GAP + 8;

export function renderMap(svg, onSelect) {
  const sea = `<rect x="0" y="0" width="${MAP_W}" height="${MAP_H}" fill="#eef5f8" rx="10"/>` +
    `<text x="18" y="22" font-size="12" font-weight="700" fill="#7fa3b3">SAMUDRA HINDIA</text>` +
    `<text x="${MAP_W - 190}" y="22" font-size="12" font-weight="700" fill="#7fa3b3">SAMUDRA PASIFIK</text>` +
    `<text x="${MAP_W / 2 - 40}" y="${MAP_H - 12}" font-size="11" fill="#7fa3b3">Peta skematis — tiap kotak adalah satu provinsi</text>`;
  const tiles = PROVINCES.map((p) => {
    const x = OX + p.col * (TILE + GAP);
    const y = OY + p.row * (TILE + GAP);
    const short = p.code.length > 5 ? p.code.slice(0, 5) : p.code;
    return `<g class="prov-tile" data-code="${p.code}" tabindex="0" role="button" aria-label="${p.name}">` +
      `<rect x="${x}" y="${y}" width="${TILE}" height="${TILE}" rx="6" fill="${povertyColor(p.poverty)}"/>` +
      `<text x="${x + TILE / 2}" y="${y + TILE / 2 - 2}" text-anchor="middle">${short}</text>` +
      `<text x="${x + TILE / 2}" y="${y + TILE / 2 + 13}" text-anchor="middle" font-size="9" font-weight="400">${p.poverty.toFixed(1)}%</text>` +
      `</g>`;
  }).join('');
  svg.setAttribute('viewBox', `0 0 ${MAP_W} ${MAP_H}`);
  svg.innerHTML = sea + tiles;
  svg.querySelectorAll('.prov-tile').forEach((tile) => {
    tile.addEventListener('click', () => onSelect(tile.dataset.code));
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(tile.dataset.code); }
    });
  });
}

export function renderScaleKey(el) {
  el.innerHTML = '<span>Tingkat kemiskinan:</span>' + POVERTY_COLORS.map((b) =>
    `<span><i class="sw" style="background:${b.color}"></i>${b.label}</span>`).join('');
}

export function renderDetail(panel, code) {
  const p = PROVINCES.find((x) => x.code === code) || PROVINCES[0];
  const national = 8.57;
  const diff = p.poverty - national;
  const rankPoor = [...PROVINCES].sort((a, b) => b.poverty - a.poverty).findIndex((x) => x.code === p.code) + 1;
  const rankPop = [...PROVINCES].sort((a, b) => b.pop - a.pop).findIndex((x) => x.code === p.code) + 1;
  const share = ((p.pop / 283.5) * 100).toFixed(1);
  panel.innerHTML = `<h3>${p.name}</h3>
    <p class="lede">${p.island} &middot; Kode ${p.code}</p>
    <dl>
      <dt>Penduduk 2024</dt><dd>${p.pop.toFixed(2)} juta jiwa</dd>
      <dt>Pangsa penduduk</dt><dd>${share}%</dd>
      <dt>Peringkat penduduk</dt><dd>#${rankPop} dari 38</dd>
      <dt>Kemiskinan Sep 2024</dt><dd>${p.poverty.toFixed(1)}%</dd>
      <dt>Peringkat kemiskinan</dt><dd>#${rankPoor} tertinggi</dd>
      <dt>Selisih vs nasional</dt><dd>${diff >= 0 ? '+' : ''}${diff.toFixed(1)} poin</dd>
    </dl>
    <p class="note">Tingkat kemiskinan vs rata-rata nasional ${national}%</p>
    <div class="mini-bar"><i style="width:${Math.min(100, (p.poverty / 35) * 100).toFixed(1)}%"></i></div>
    <p class="src">Sumber: BPS 2024. Angka provinsi dibulatkan.</p>`;
}

export function renderProvinceTable(tbody, { sortKey = 'pop', sortDir = -1, island = 'Semua pulau' } = {}) {
  const rows = PROVINCES.filter((p) => island === 'Semua pulau' || p.island === island);
  const key = sortKey === 'name' ? (a, b) => a.name.localeCompare(b.name, 'id') * sortDir
    : (a, b) => (a[sortKey] - b[sortKey]) * sortDir;
  rows.sort(key);
  tbody.innerHTML = rows.map((p, i) => {
    const poor = p.poverty >= 15 ? 'pill red' : p.poverty <= 5 ? 'pill green' : 'pill';
    return `<tr><td class="num">${i + 1}</td><td><b>${p.name}</b></td><td>${p.island}</td>` +
      `<td class="num">${p.pop.toFixed(2)}</td><td class="num"><span class="${poor}">${p.poverty.toFixed(1)}%</span></td></tr>`;
  }).join('');
  return rows.length;
}

export function islandOptions() {
  return ISLANDS;
}
