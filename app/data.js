// NusaStats data — Indonesia in numbers.
// Every figure below carries its source and reference year in the site's
// Sources page and beside the figure itself. Values were gathered from
// Statistics Indonesia (BPS), the World Bank's World Development Indicators
// and the IMF in November 2026. All figures are stored as plain data so the
// pages, tables and charts all read from the same numbers.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The archipelago in numbers',
  capital: 'Jakarta (Nusantara under construction)',
  landAreaKm2: 1904569,
  islands: '17,000+',
  provinces: 38,
};

// Population, mid-year, millions — World Bank World Development Indicators.
export const POPULATION_SERIES = [
  { year: 2015, value: 258.4 },
  { year: 2016, value: 261.6 },
  { year: 2017, value: 264.7 },
  { year: 2018, value: 267.7 },
  { year: 2019, value: 270.6 },
  { year: 2020, value: 273.5 },
  { year: 2021, value: 276.4 },
  { year: 2022, value: 279.1 },
  { year: 2023, value: 282.1 },
  { year: 2024, value: 285.1 },
];

// Age structure, 2024 — World Bank World Development Indicators.
export const AGE_STRUCTURE = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–64 years', share: 68.1 },
  { group: '65 years and over', share: 7.3 },
];

// GDP, current US$ billions, growth and GDP per capita — World Bank WDI.
// GDP in rupiah, trillions — World Bank WDI (current LCU).
export const GDP_SERIES = [
  { year: 2015, usdBn: 860.9, growth: 4.9, perCapitaUsd: 3332, idrTn: 11161.7 },
  { year: 2016, usdBn: 931.9, growth: 5.0, perCapitaUsd: 3563, idrTn: 11526.3 },
  { year: 2017, usdBn: 1015.6, growth: 5.1, perCapitaUsd: 3838, idrTn: 12401.7 },
  { year: 2018, usdBn: 1042.3, growth: 5.2, perCapitaUsd: 3894, idrTn: 13589.8 },
  { year: 2019, usdBn: 1119.1, growth: 5.0, perCapitaUsd: 4135, idrTn: 14838.8 },
  { year: 2020, usdBn: 1059.1, growth: -2.1, perCapitaUsd: 3872, idrTn: 15443.4 },
  { year: 2021, usdBn: 1186.5, growth: 3.7, perCapitaUsd: 4293, idrTn: 16976.8 },
  { year: 2022, usdBn: 1319.1, growth: 5.3, perCapitaUsd: 4726, idrTn: 19588.1 },
  { year: 2023, usdBn: 1371.2, growth: 5.0, perCapitaUsd: 4860, idrTn: 20892.4 },
  { year: 2024, usdBn: 1396.3, growth: 5.0, perCapitaUsd: 4925, idrTn: 22501.1 },
];

// Consumer price inflation, annual average, percent — BPS (Statistics Indonesia).
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, August, percent of labour force — BPS.
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 },
  { year: 2016, value: 5.61 },
  { year: 2017, value: 5.5 },
  { year: 2018, value: 5.34 },
  { year: 2019, value: 5.28 },
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Labour snapshot, February 2025 — BPS (Statistics Indonesia).
export const LABOUR_SNAPSHOT = {
  yearLabel: 'February 2025',
  labourForceM: 153.05,
  employedM: 145.77,
  unemployedM: 7.28,
  unemploymentPct: 4.76,
  informalPct: 59.4,
  fullTimePct: 66.19,
};

// Merchandise trade, current US$ billions — World Bank WDI (UN Comtrade).
export const TRADE_SERIES = [
  { year: 2015, exports: 150.4, imports: 142.7 },
  { year: 2016, exports: 145.2, imports: 135.7 },
  { year: 2017, exports: 168.8, imports: 157.0 },
  { year: 2018, exports: 180.2, imports: 188.7 },
  { year: 2019, exports: 167.7, imports: 171.3 },
  { year: 2020, exports: 163.2, imports: 141.6 },
  { year: 2021, exports: 231.6, imports: 196.2 },
  { year: 2022, exports: 292.0, imports: 237.5 },
  { year: 2023, exports: 258.8, imports: 221.9 },
  { year: 2024, exports: 264.7, imports: 233.7 },
];

// Largest export product groups, share of exports, 2024 — CEPII BACI.
export const EXPORT_PRODUCTS = [
  { product: 'Mineral fuels and oils', share: 20.8 },
  { product: 'Animal and vegetable fats and oils', share: 11.7 },
  { product: 'Iron and steel', share: 8.6 },
  { product: 'Ores, slag and ash', share: 5.4 },
  { product: 'Machinery and mechanical appliances', share: 4.9 },
  { product: 'All other goods', share: 48.6 },
];

// Provinces: population, land area and density, mid-2025 — BPS (Statistics
// Indonesia) provincial estimates, as tabulated by Wikipedia's
// "Provinces of Indonesia". Capitals are the provincial seats.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', pop: 5626000, area: 56835, density: 99 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', pop: 15785800, area: 72438, density: 218 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', pop: 5914300, area: 42108, density: 140 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', pop: 6811200, area: 89901, density: 76 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', pop: 3768500, area: 49023, density: 77 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', pop: 8928500, area: 86772, density: 103 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', pop: 2138000, area: 20122, density: 106 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', pop: 9522900, area: 33571, density: 284 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', region: 'Sumatra', pop: 1550800, area: 16690, density: 93 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', pop: 2213500, area: 8170, density: 268 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', pop: 10678000, area: 662, density: 16155 },
  { name: 'West Java', capital: 'Bandung', region: 'Java', pop: 50759000, area: 37053, density: 1370 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', pop: 38233900, area: 34347, density: 1113 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', pop: 3781500, area: 3170, density: 1193 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', pop: 42089300, area: 48056, density: 876 },
  { name: 'Banten', capital: 'Serang', region: 'Java', pop: 12537400, area: 9356, density: 1341 },
  { name: 'Bali', capital: 'Denpasar', region: 'Lesser Sunda Islands', pop: 4461300, area: 5583, density: 798 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Lesser Sunda Islands', pop: 5731100, area: 19632, density: 291 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Lesser Sunda Islands', pop: 5742600, area: 46378, density: 124 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', pop: 5766000, area: 147018, density: 39 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', pop: 2845000, area: 153430, density: 19 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', region: 'Kalimantan', pop: 4323300, area: 37125, density: 116 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', pop: 4267600, area: 126952, density: 34 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', pop: 749400, area: 69901, density: 11 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', pop: 2721400, area: 14488, density: 188 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', pop: 3156100, area: 61497, density: 51 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', pop: 9563100, area: 45324, density: 211 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', pop: 2836700, area: 36139, density: 78 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', pop: 1242200, area: 12025, density: 103 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', pop: 1525300, area: 16591, density: 92 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku Islands', pop: 1970600, area: 46134, density: 43 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku Islands', pop: 1373800, area: 31466, density: 42 },
  { name: 'Papua', capital: 'Jayapura', region: 'Papua', pop: 1073600, area: 81383, density: 13 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Papua', pop: 587600, area: 60309, density: 10 },
  { name: 'South Papua', capital: 'Merauke', region: 'Papua', pop: 549700, area: 117859, density: 5 },
  { name: 'Central Papua', capital: 'Nabire', region: 'Papua', pop: 1492300, area: 61080, density: 24 },
  { name: 'Highland Papua', capital: 'Jayawijaya', region: 'Papua', pop: 1484900, area: 52509, density: 29 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Papua', pop: 636400, area: 39103, density: 16 },
];

// Seven geographical units, population mid-2025 — BPS via Wikipedia.
export const REGIONS = [
  { name: 'Java', provinces: 6, pop: 158079100 },
  { name: 'Sumatra', provinces: 10, pop: 62259500 },
  { name: 'Sulawesi', provinces: 6, pop: 21044800 },
  { name: 'Kalimantan', provinces: 5, pop: 17951300 },
  { name: 'Lesser Sunda Islands', provinces: 3, pop: 15935000 },
  { name: 'Papua', provinces: 6, pop: 5824500 },
  { name: 'Maluku Islands', provinces: 2, pop: 3344200 },
];

// Headline indicators shown on the home dashboard.
export const HEADLINES = [
  { label: 'Population', value: '285.1 million', year: 2024, source: 'World Bank WDI', note: '4th largest in the world' },
  { label: 'GDP', value: '$1.40 trillion', year: 2024, source: 'World Bank WDI', note: '16th largest economy' },
  { label: 'GDP per capita', value: '$4,925', year: 2024, source: 'World Bank WDI', note: 'Upper-middle income' },
  { label: 'GDP growth', value: '5.0%', year: 2024, source: 'BPS / World Bank', note: 'Real, year on year' },
  { label: 'Inflation (CPI)', value: '1.57%', year: 2024, source: 'BPS', note: 'Annual average' },
  { label: 'Unemployment', value: '4.91%', year: 2024, source: 'BPS', note: 'August, open rate' },
  { label: 'Life expectancy', value: '71.3 years', year: 2024, source: 'World Bank WDI', note: 'At birth' },
  { label: 'Poverty rate', value: '8.57%', year: 2024, source: 'BPS', note: 'September 2024' },
];

// Every source the site cites, with the address where it was published.
export const SOURCES = [
  { name: 'BPS — Statistics Indonesia', what: 'Population, GDP growth, CPI inflation, unemployment, poverty and provincial estimates', url: 'https://www.bps.go.id' },
  { name: 'World Bank — World Development Indicators', what: 'Population, GDP, GDP per capita, life expectancy, age structure, merchandise trade', url: 'https://data.worldbank.org/country/indonesia' },
  { name: 'CEPII BACI', what: 'Export product shares and trading partners, 2024', url: 'https://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=37' },
  { name: 'Bank Indonesia', what: 'Inflation target band 2.5% ± 1 percentage point', url: 'https://www.bi.go.id' },
  { name: 'Wikipedia — Provinces of Indonesia', what: 'Provincial population, area and density table (BPS mid-2025 estimates)', url: 'https://en.wikipedia.org/wiki/Provinces_of_Indonesia' },
  { name: 'IMF — World Economic Outlook', what: 'Cross-checks for GDP and growth figures', url: 'https://www.imf.org/en/Publications/WEO' },
];
