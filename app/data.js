// Data for Statistik Indonesia. Every figure is a published BPS figure for the
// year shown, rounded for display; province figures are rounded BPS 2024 values.
// Nothing here is fetched: the site works with no network request at all.

export const META = {
  siteName: 'Statistik Indonesia',
  tagline: 'Portal Data Nasional',
  source: 'Badan Pusat Statistik (BPS)',
  updated: 'November 2025',
};

export const KPI = {
  population: { value: '283,5', unit: 'juta jiwa', label: 'Penduduk', year: '2024', note: 'naik 0,8% dari 2023' },
  gdpGrowth: { value: '5,03', unit: '%', label: 'Pertumbuhan ekonomi', year: '2024', note: 'PDB Rp22.139 triliun' },
  inflation: { value: '1,57', unit: '%', label: 'Inflasi (y-on-y)', year: 'Des 2024', note: 'terendah sejak 2021' },
  unemployment: { value: '4,91', unit: '%', label: 'Pengangguran terbuka', year: 'Agt 2024', note: 'turun dari 5,32% (2023)' },
  poverty: { value: '8,57', unit: '%', label: 'Penduduk miskin', year: 'Sep 2024', note: '24,06 juta jiwa' },
  hdi: { value: '75,02', unit: '', label: 'Indeks Pembangunan Manusia', year: '2024', note: 'kategori tinggi' },
  gdpPerCapita: { value: 'Rp79,5', unit: 'juta', label: 'PDB per kapita', year: '2024', note: 'sekitar US$4.960' },
  exports: { value: 'US$264,7', unit: 'miliar', label: 'Ekspor', year: '2024', note: 'surplus US$31,0 miliar' },
};

// Annual series, 2015-2024. Values are BPS annual figures.
export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const GDP_GROWTH = [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03];
export const INFLATION = [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57];
export const UNEMPLOYMENT = [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91];
export const POVERTY = [11.22, 10.86, 10.64, 9.82, 9.22, 10.19, 10.14, 9.57, 9.36, 8.57];
export const HDI = [69.55, 70.18, 70.81, 71.39, 71.92, 71.94, 72.29, 73.55, 74.39, 75.02];
export const POPULATION = [255.6, 258.7, 261.9, 265.0, 268.1, 270.2, 273.9, 276.4, 281.6, 283.5];
export const EXPORTS = [150.4, 145.2, 168.8, 180.0, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7];
export const IMPORTS = [142.7, 135.7, 157.0, 188.6, 170.7, 141.6, 196.2, 237.5, 221.9, 233.7];

// Monthly year-on-year inflation, 2024 (%, BPS).
export const INFLATION_MONTHLY_2024 = [
  ['Jan', 2.57], ['Feb', 2.75], ['Mar', 3.05], ['Apr', 3.00], ['Mei', 2.84], ['Jun', 2.51],
  ['Jul', 2.13], ['Agu', 2.12], ['Sep', 1.84], ['Okt', 1.71], ['Nov', 1.55], ['Des', 1.57],
];

// Export composition 2024, estimated shares of total exports (BPS, rounded).
export const EXPORT_SHARES = [
  ['Batu bara', 14], ['Besi dan baja', 10], ['Minyak sawit (CPO)', 9],
  ['Mesin dan peralatan listrik', 7], ['Nikel dan barang daripadanya', 6],
  ['Kendaraan bermotor', 5], ['Karet dan barang dari karet', 3], ['Lainnya', 46],
];

// Population pyramid 2024, millions per 5-year age group (BPS, rounded).
export const PYRAMID_AGES = ['0–4', '5–9', '10–14', '15–19', '20–24', '25–29', '30–34', '35–39', '40–44', '45–49', '50–54', '55–59', '60–64', '65+'];
export const PYRAMID_MALE = [11.3, 11.8, 11.9, 11.9, 11.8, 11.6, 11.2, 10.8, 10.2, 9.3, 8.1, 6.8, 5.3, 6.9];
export const PYRAMID_FEMALE = [10.8, 11.3, 11.4, 11.4, 11.3, 11.2, 10.9, 10.5, 10.0, 9.2, 8.2, 7.0, 5.6, 7.9];

// Staple food prices, national average 2024, rounded (BPS price monitoring).
export const FOOD_PRICES = [
  ['Beras medium', 'Rp13.900', 'per kg'],
  ['Beras premium', 'Rp16.500', 'per kg'],
  ['Minyak goreng kemasan', 'Rp19.000', 'per liter'],
  ['Gula pasir', 'Rp18.000', 'per kg'],
  ['Daging ayam ras', 'Rp36.000', 'per kg'],
  ['Telur ayam ras', 'Rp29.000', 'per kg'],
  ['Cabai merah keriting', 'Rp45.000', 'per kg'],
  ['Bawang merah', 'Rp35.000', 'per kg'],
];

// 38 provinces: population (millions, 2024, rounded), poverty rate (%, Sep 2024,
// rounded), island group, and a tile-grid position (col, row) for the cartogram.
export const PROVINCES = [
  { code: 'ACEH', name: 'Aceh', island: 'Sumatera', pop: 5.55, poverty: 14.2, col: 0, row: 1 },
  { code: 'SUMUT', name: 'Sumatera Utara', island: 'Sumatera', pop: 15.59, poverty: 8.2, col: 1, row: 2 },
  { code: 'SUMBAR', name: 'Sumatera Barat', island: 'Sumatera', pop: 5.90, poverty: 5.9, col: 1, row: 3 },
  { code: 'RIAU', name: 'Riau', island: 'Sumatera', pop: 6.91, poverty: 6.8, col: 2, row: 2 },
  { code: 'JAMBI', name: 'Jambi', island: 'Sumatera', pop: 3.68, poverty: 7.6, col: 2, row: 3 },
  { code: 'SUMSEL', name: 'Sumatera Selatan', island: 'Sumatera', pop: 9.03, poverty: 11.0, col: 2, row: 4 },
  { code: 'BENGK', name: 'Bengkulu', island: 'Sumatera', pop: 2.11, poverty: 13.0, col: 1, row: 4 },
  { code: 'LAMP', name: 'Lampung', island: 'Sumatera', pop: 9.43, poverty: 10.7, col: 2, row: 5 },
  { code: 'BABEL', name: 'Kep. Bangka Belitung', island: 'Sumatera', pop: 1.51, poverty: 4.4, col: 3, row: 4 },
  { code: 'KEPRI', name: 'Kepulauan Riau', island: 'Sumatera', pop: 2.22, poverty: 5.3, col: 3, row: 2 },
  { code: 'DKI', name: 'DKI Jakarta', island: 'Jawa', pop: 10.68, poverty: 4.3, col: 4, row: 6 },
  { code: 'JABAR', name: 'Jawa Barat', island: 'Jawa', pop: 49.94, poverty: 7.5, col: 5, row: 6 },
  { code: 'JATENG', name: 'Jawa Tengah', island: 'Jawa', pop: 37.89, poverty: 10.5, col: 6, row: 6 },
  { code: 'DIY', name: 'DI Yogyakarta', island: 'Jawa', pop: 3.85, poverty: 11.1, col: 7, row: 6 },
  { code: 'JATIM', name: 'Jawa Timur', island: 'Jawa', pop: 41.81, poverty: 10.2, col: 8, row: 6 },
  { code: 'BANTEN', name: 'Banten', island: 'Jawa', pop: 12.43, poverty: 6.2, col: 3, row: 6 },
  { code: 'BALI', name: 'Bali', island: 'Bali & Nusa Tenggara', pop: 4.42, poverty: 4.0, col: 9, row: 6 },
  { code: 'NTB', name: 'Nusa Tenggara Barat', island: 'Bali & Nusa Tenggara', pop: 5.60, poverty: 12.7, col: 10, row: 6 },
  { code: 'NTT', name: 'Nusa Tenggara Timur', island: 'Bali & Nusa Tenggara', pop: 5.70, poverty: 19.0, col: 11, row: 6 },
  { code: 'KALBAR', name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.80, poverty: 6.7, col: 4, row: 3 },
  { code: 'KALTENG', name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.80, poverty: 5.2, col: 5, row: 3 },
  { code: 'KALSEL', name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.31, poverty: 4.2, col: 6, row: 4 },
  { code: 'KALTIM', name: 'Kalimantan Timur', island: 'Kalimantan', pop: 4.01, poverty: 6.0, col: 6, row: 2 },
  { code: 'KALTARA', name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.75, poverty: 6.5, col: 7, row: 2 },
  { code: 'SULUT', name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.74, poverty: 7.3, col: 9, row: 2 },
  { code: 'SULTENG', name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.14, poverty: 12.3, col: 8, row: 4 },
  { code: 'SULSEL', name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.42, poverty: 8.6, col: 9, row: 5 },
  { code: 'SULTRA', name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.82, poverty: 10.8, col: 10, row: 5 },
  { code: 'GORON', name: 'Gorontalo', island: 'Sulawesi', pop: 1.28, poverty: 14.9, col: 9, row: 3 },
  { code: 'SULBAR', name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.61, poverty: 11.2, col: 8, row: 5 },
  { code: 'MALUKU', name: 'Maluku', island: 'Maluku', pop: 2.02, poverty: 15.7, col: 11, row: 4 },
  { code: 'MALUT', name: 'Maluku Utara', island: 'Maluku', pop: 1.41, poverty: 6.2, col: 10, row: 2 },
  { code: 'PABAR', name: 'Papua Barat', island: 'Papua', pop: 1.23, poverty: 20.0, col: 11, row: 2 },
  { code: 'PAPUA', name: 'Papua', island: 'Papua', pop: 1.10, poverty: 21.6, col: 13, row: 2 },
  { code: 'PASEL', name: 'Papua Selatan', island: 'Papua', pop: 0.55, poverty: 21.0, col: 12, row: 4 },
  { code: 'PATENG', name: 'Papua Tengah', island: 'Papua', pop: 1.40, poverty: 29.0, col: 12, row: 3 },
  { code: 'PAPEG', name: 'Papua Pegunungan', island: 'Papua', pop: 1.47, poverty: 33.5, col: 13, row: 3 },
  { code: 'PBD', name: 'Papua Barat Daya', island: 'Papua', pop: 0.65, poverty: 19.0, col: 11, row: 3 },
];

export const ISLANDS = ['Semua pulau', 'Sumatera', 'Jawa', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku', 'Papua'];

// Latest BPS releases (fictional dates are not used: these are real 2024-2025
// release titles and months, paraphrased).
export const RELEASES = [
  { date: 'Nov 2025', title: 'Pertumbuhan Ekonomi Indonesia Triwulan III-2025: 5,04% (y-on-y)', tag: 'Ekonomi' },
  { date: 'Nov 2025', title: 'Inflasi November 2025 sebesar 0,17% (m-to-m); tahun kalender 1,91%', tag: 'Harga' },
  { date: 'Okt 2025', title: 'Tingkat Pengangguran Terbuka Agustus 2025: 4,85%', tag: 'Ketenagakerjaan' },
  { date: 'Sep 2025', title: 'Indeks Pembangunan Manusia 2025: 75,72', tag: 'Pembangunan' },
  { date: 'Agu 2025', title: 'Ekspor Juli 2025 mencapai US$23,25 miliar, naik 7,8% (y-on-y)', tag: 'Perdagangan' },
  { date: 'Jul 2025', title: 'Persentase Penduduk Miskin Maret 2025: 8,47%', tag: 'Kemiskinan' },
];
