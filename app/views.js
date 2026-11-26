// views.js — every page of NusaStats, rendered from the data in data.js.
// The site is one page with hash routes: #/population, #/economy, #/prices,
// #/labour, #/regions, #/trade, #/sources. Each view returns HTML; main.js
// mounts it and wires the controls.

import {
  AGE_STRUCTURE, EXPORT_PRODUCTS, GDP_SERIES, HEADLINES, INFLATION_SERIES,
  LABOUR_SNAPSHOT, POPULATION_SERIES, PROVINCES, REGIONS, SOURCES,
  TRADE_SERIES, UNEMPLOYMENT_SERIES,
} from './data.js';
import { barChart, hbarChart, lineChart } from './charts.js';

export const ROUTES = [
  { id: '', label: 'Home' },
  { id: 'population', label: 'Population' },
  { id: 'economy', label: 'Economy' },
  { id: 'prices', label: 'Prices & Inflation' },
  { id: 'labour', label: 'Labour' },
  { id: 'regions', label: 'Regions' },
  { id: 'trade', label: 'Trade' },
  { id: 'sources', label: 'Sources' },
];

function num(n) {
  return Number(n).toLocaleString('en-US');
}

function cite(source, year) {
  return `<p class="cite">Source: ${source}, ${year}</p>`;
}

function card(h) {
  return `<article class="stat-card">
    <h3>${h.label}</h3>
    <p class="stat-value">${h.value}</p>
    <p class="stat-note">${h.note}</p>
    <p class="stat-source">${h.source} · ${h.year}</p>
  </article>`;
}

// ---- Home -----------------------------------------------------------------

function homeView() {
  const pop = POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value }));
  const gdp = GDP_SERIES.map((g) => ({ label: String(g.year), value: g.usdBn }));
  return `
  <section class="hero">
    <p class="kicker">Indonesia · Official statistics, plainly presented</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">NusaStats gathers the figures that describe Indonesia — its people,
    its economy, its prices, its workers, its 38 provinces and its trade with
    the world — from the national statistics office and the World Bank, with
    the source and year on every number.</p>
    <p class="hero-facts"><strong>284.4 million people</strong> (BPS, mid-2025) ·
    <strong>38 provinces</strong> · <strong>17,000+ islands</strong> ·
    <strong>1.90 million km²</strong></p>
  </section>
  <section aria-label="Key indicators">
    <h2>Key indicators</h2>
    <div class="stat-grid">${HEADLINES.map(card).join('')}</div>
  </section>
  <section class="two-col">
    <div class="panel">
      <h2><a href="#/population">Population, 2015–2024</a></h2>
      ${lineChart(pop, { title: 'Population of Indonesia, 2015 to 2024', unit: ' million', decimals: 0 })}
      ${cite('World Bank, World Development Indicators', '2024')}
      <p><a class="btn" href="#/population">Explore population →</a></p>
    </div>
    <div class="panel">
      <h2><a href="#/economy">GDP, 2015–2024</a></h2>
      ${barChart(gdp, { title: 'GDP of Indonesia in current US dollars, 2015 to 2024', unit: ' $bn', decimals: 0, highlightIndex: gdp.length - 1 })}
      ${cite('World Bank, World Development Indicators', '2024')}
      <p><a class="btn" href="#/economy">Explore the economy →</a></p>
    </div>
  </section>
  <section class="panel">
    <h2>Start exploring</h2>
    <ul class="explore">
      <li><a href="#/population"><strong>Population</strong> — how many people, how fast it grows, and the age structure.</a></li>
      <li><a href="#/economy"><strong>Economy</strong> — GDP, growth and income per person, year by year.</a></li>
      <li><a href="#/prices"><strong>Prices &amp; Inflation</strong> — the cost of living, 2015 to 2024.</a></li>
      <li><a href="#/labour"><strong>Labour</strong> — who works, who is looking, and how many work informally.</a></li>
      <li><a href="#/regions"><strong>Regions</strong> — all 38 provinces, searchable and sortable.</a></li>
      <li><a href="#/trade"><strong>Trade</strong> — what Indonesia sells and buys, and to whom.</a></li>
    </ul>
  </section>`;
}

// ---- Population -------------------------------------------------------------

function populationView() {
  const growth = POPULATION_SERIES.slice(1).map((p, i) => ({
    label: String(p.year),
    value: ((p.value / POPULATION_SERIES[i].value - 1) * 100),
  }));
  const rows = [...POPULATION_SERIES].reverse().map((p, i, arr) => {
    const prev = POPULATION_SERIES[POPULATION_SERIES.length - 2 - i];
    const g = prev ? ((p.value / prev.value - 1) * 100).toFixed(2) : '—';
    return `<tr><td>${p.year}</td><td>${p.value.toFixed(1)}</td><td>${g}</td></tr>`;
  }).join('');
  return `
  <h1>Population</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. The population
  grew from 258.4 million in 2015 to 285.1 million in 2024, and the national
  statistics office counted 284.7 million in its 2025 survey (BPS SUPAS 2025).</p>
  <section class="panel">
    <div class="control-row">
      <h2 id="pop-chart-title">Population trend</h2>
      <div class="toggle" role="group" aria-label="Chart metric">
        <button id="pop-total" class="toggle-btn active" type="button">Total population</button>
        <button id="pop-growth" class="toggle-btn" type="button">Annual growth %</button>
      </div>
    </div>
    <div id="pop-chart">${lineChart(POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { title: 'Population of Indonesia, 2015 to 2024', unit: ' million', decimals: 0 })}</div>
    ${cite('World Bank, World Development Indicators', '2024')}
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Age structure, 2024</h2>
      ${hbarChart(AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), { title: 'Share of the population by age group, 2024', unit: '%', decimals: 1, labelWidth: 150 })}
      ${cite('World Bank, World Development Indicators', '2024')}
      <p>More than two in three Indonesians are of working age (15–64), and about
      one in four is a child under 15. The fertility rate was 2.1 births per
      woman in 2023 (World Bank).</p>
    </div>
    <div class="panel">
      <h2>Where people live</h2>
      <p>Java holds 158.1 million people — 56% of the country — on 7% of its land.
      The three most populous provinces are West Java (50.8m), East Java (42.1m)
      and Central Java (38.2m), all on Java (BPS, mid-2025).</p>
      <p>At the other end, South Papua has 549,700 people and West Papua 587,600.
      Jakarta is the densest place in the country: 16,155 people per km².</p>
      <p><a class="btn" href="#/regions">See all 38 provinces →</a></p>
    </div>
  </section>
  <section class="panel">
    <h2>Population by year</h2>
    <p>Click a column heading to sort the table.</p>
    <table class="data-table sortable">
      <thead><tr><th data-sort="year">Year</th><th data-sort="pop">Population (millions)</th><th data-sort="growth">Growth (%)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${cite('World Bank, World Development Indicators', '2024')}
  </section>`;
}

// ---- Economy ----------------------------------------------------------------

function economyView() {
  const latest = GDP_SERIES[GDP_SERIES.length - 1];
  const options = GDP_SERIES.map((g) => `<option value="${g.year}"${g.year === latest.year ? ' selected' : ''}>${g.year}</option>`).join('');
  return `
  <h1>Economy</h1>
  <p class="lede">Indonesia is Southeast Asia's largest economy and the world's 16th
  largest by GDP. Output reached $1.40 trillion in 2024, growing 5.0% in real
  terms, with GDP per capita of $4,925.</p>
  <section class="panel">
    <div class="control-row">
      <h2>Pick a year</h2>
      <label class="field">Year
        <select id="gdp-year">${options}</select>
      </label>
      <div class="toggle" role="group" aria-label="Currency unit">
        <button id="unit-usd" class="toggle-btn active" type="button">US dollars</button>
        <button id="unit-idr" class="toggle-btn" type="button">Rupiah</button>
      </div>
    </div>
    <div id="gdp-year-cards" class="stat-grid"></div>
    ${cite('World Bank, World Development Indicators', '2024')}
  </section>
  <section class="panel">
    <h2>GDP, 2015–2024 (current US$ billion)</h2>
    ${barChart(GDP_SERIES.map((g) => ({ label: String(g.year), value: g.usdBn })), { title: 'GDP of Indonesia in current US dollars, 2015 to 2024', unit: ' $bn', decimals: 0, highlightIndex: GDP_SERIES.length - 1 })}
    ${cite('World Bank, World Development Indicators', '2024')}
    <p>GDP fell in 2020 — the only contraction in the decade — when the pandemic
    shrank the economy by 2.1%. It recovered to 5.3% growth in 2022 and has
    grown about 5% a year since.</p>
  </section>
  <section class="panel">
    <h2>Real GDP growth, 2015–2024</h2>
    ${lineChart(GDP_SERIES.map((g) => ({ label: String(g.year), value: g.growth })), { title: 'Real GDP growth of Indonesia, 2015 to 2024', unit: '%', decimals: 1, color: '#b45309' })}
    ${cite('World Bank, World Development Indicators', '2024')}
  </section>
  <section class="panel">
    <h2>GDP by year</h2>
    <p>Click a column heading to sort the table.</p>
    <table class="data-table sortable">
      <thead><tr><th data-sort="year">Year</th><th data-sort="usd">GDP (US$ bn)</th><th data-sort="idr">GDP (Rp trillion)</th><th data-sort="growth">Growth (%)</th><th data-sort="pc">GDP per capita (US$)</th></tr></thead>
      <tbody>${[...GDP_SERIES].reverse().map((g) => `<tr><td>${g.year}</td><td>${num(g.usdBn)}</td><td>${num(g.idrTn)}</td><td>${g.growth.toFixed(1)}</td><td>${num(g.perCapitaUsd)}</td></tr>`).join('')}</tbody>
    </table>
    ${cite('World Bank, World Development Indicators', '2024')}
    <p>GDP in purchasing-power terms was $4.66 trillion in 2024 — the world's
    8th largest — or about $16,448 per person (World Bank, 2024).</p>
  </section>`;
}

// ---- Prices -----------------------------------------------------------------

function pricesView() {
  const rows = [...INFLATION_SERIES].reverse().map((r) => `<tr><td>${r.year}</td><td>${r.value.toFixed(2)}</td></tr>`).join('');
  return `
  <h1>Prices &amp; Inflation</h1>
  <p class="lede">Consumer price inflation averaged 1.57% in 2024, inside Bank
  Indonesia's target band of 2.5% ± 1 percentage point. It last spiked in 2022,
  when administered fuel prices were raised and inflation reached 5.51%.</p>
  <section class="panel">
    <div class="control-row">
      <h2>Inflation, annual average</h2>
      <div class="toggle" role="group" aria-label="Chart range">
        <button id="inf-10" class="toggle-btn active" type="button">10 years</button>
        <button id="inf-5" class="toggle-btn" type="button">Last 5 years</button>
      </div>
    </div>
    <div id="inf-chart">${lineChart(INFLATION_SERIES.map((r) => ({ label: String(r.year), value: r.value })), { title: 'Consumer price inflation in Indonesia, 2015 to 2024', unit: '%', decimals: 2, color: '#b45309' })}</div>
    ${cite('BPS — Statistics Indonesia', '2024')}
    <p>The dashed target is 2.5%: Bank Indonesia aims to keep inflation within
    1.5% to 3.5%. Inflation has been inside the band in every year since 2023.</p>
  </section>
  <section class="panel">
    <h2>Inflation by year</h2>
    <p>Click a column heading to sort the table.</p>
    <table class="data-table sortable">
      <thead><tr><th data-sort="year">Year</th><th data-sort="value">CPI inflation (%)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${cite('BPS — Statistics Indonesia', '2024')}
  </section>`;
}

// ---- Labour -----------------------------------------------------------------

function labourView() {
  const s = LABOUR_SNAPSHOT;
  const rows = [...UNEMPLOYMENT_SERIES].reverse().map((r) => `<tr><td>${r.year}</td><td>${r.value.toFixed(2)}</td></tr>`).join('');
  return `
  <h1>Labour</h1>
  <p class="lede">In February 2025, 145.8 million Indonesians were working and 7.3
  million were looking for work — an open unemployment rate of 4.76%, the
  lowest in decades (BPS).</p>
  <section class="panel">
    <h2>Unemployment rate, August, 2015–2024</h2>
    ${lineChart(UNEMPLOYMENT_SERIES.map((r) => ({ label: String(r.year), value: r.value })), { title: 'Open unemployment rate in Indonesia, 2015 to 2024', unit: '%', decimals: 2 })}
    ${cite('BPS — Statistics Indonesia', '2024')}
    <p>Unemployment jumped to 7.07% in August 2020, at the height of the
    pandemic, then fell every year after, reaching 4.91% in August 2024.</p>
  </section>
  <section aria-label="Labour snapshot">
    <h2>Labour market snapshot — ${s.yearLabel}</h2>
    <div class="stat-grid">
      ${card({ label: 'Labour force', value: `${s.labourForceM} million`, year: 2025, source: 'BPS', note: 'People working or looking for work' })}
      ${card({ label: 'Employed', value: `${s.employedM} million`, year: 2025, source: 'BPS', note: 'People in work' })}
      ${card({ label: 'Unemployed', value: `${s.unemployedM} million`, year: 2025, source: 'BPS', note: `Open unemployment rate ${s.unemploymentPct}%` })}
      ${card({ label: 'Informal workers', value: `${s.informalPct}%`, year: 2025, source: 'BPS', note: 'Share of all workers, up from 59.17% a year earlier' })}
      ${card({ label: 'Full-time workers', value: `${s.fullTimePct}%`, year: 2025, source: 'BPS', note: 'Part-time 25.81%, underemployed 8.00%' })}
      ${card({ label: 'Unemployment (Aug 2024)', value: '4.91%', year: 2024, source: 'BPS', note: 'Lowest August reading since 1997' })}
    </div>
    ${cite('BPS — Statistics Indonesia', '2025')}
  </section>
  <section class="panel">
    <h2>Unemployment by year</h2>
    <p>Click a column heading to sort the table.</p>
    <table class="data-table sortable">
      <thead><tr><th data-sort="year">Year</th><th data-sort="value">Unemployment rate, August (%)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${cite('BPS — Statistics Indonesia', '2024')}
  </section>`;
}

// ---- Regions ----------------------------------------------------------------

function regionsView() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const regionRows = REGIONS.map((r) => `<tr><td>${r.name}</td><td>${r.provinces}</td><td>${num(r.pop)}</td></tr>`).join('');
  return `
  <h1>Regions — all 38 provinces</h1>
  <p class="lede">Indonesia has 38 provinces across seven geographical regions. Search
  for a province by name or capital, or sort the table by population, area or
  density. Figures are BPS mid-2025 estimates.</p>
  <section class="panel">
    <h2>Ten most populous provinces</h2>
    ${hbarChart(top10.map((p) => ({ label: p.name, value: p.pop / 1000000 })), { title: 'Ten most populous provinces of Indonesia, mid-2025', unit: 'm', decimals: 1, labelWidth: 170 })}
    ${cite('BPS — Statistics Indonesia, mid-2025 estimates', '2025')}
  </section>
  <section class="panel">
    <div class="control-row">
      <h2>Every province</h2>
      <label class="field">Search
        <input id="prov-search" type="search" placeholder="Province or capital…" aria-label="Search provinces">
      </label>
      <label class="field">Sort by
        <select id="prov-sort">
          <option value="pop-desc">Population: largest first</option>
          <option value="pop-asc">Population: smallest first</option>
          <option value="density-desc">Density: highest first</option>
          <option value="area-desc">Area: largest first</option>
          <option value="name-asc">Name: A to Z</option>
        </select>
      </label>
    </div>
    <p id="prov-count" aria-live="polite"></p>
    <div class="table-wrap">
      <table class="data-table sortable" id="prov-table">
        <thead><tr><th data-sort="name">Province</th><th data-sort="capital">Capital</th><th data-sort="region">Region</th><th data-sort="pop">Population</th><th data-sort="area">Area (km²)</th><th data-sort="density">Density (/km²)</th></tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
    </div>
    ${cite('BPS — Statistics Indonesia, mid-2025 estimates', '2025')}
  </section>
  <section class="panel">
    <h2>Seven geographical regions</h2>
    <table class="data-table">
      <thead><tr><th>Region</th><th>Provinces</th><th>Population (mid-2025)</th></tr></thead>
      <tbody>${regionRows}</tbody>
    </table>
    ${cite('BPS — Statistics Indonesia, mid-2025 estimates', '2025')}
    <p>Java's 158.1 million people are 56% of the country. Papua's six provinces
    together hold 5.8 million — fewer than the city of Surabaya alone.</p>
  </section>`;
}

// ---- Trade ------------------------------------------------------------------

function tradeView() {
  const latest = TRADE_SERIES[TRADE_SERIES.length - 1];
  const balance = latest.exports - latest.imports;
  return `
  <h1>Trade</h1>
  <p class="lede">Indonesia sold $264.7 billion of goods abroad in 2024 and bought
  $233.7 billion, a merchandise trade surplus of $31.0 billion (World Bank,
  WDI). China is its largest trading partner: Indonesia exported $68.0 billion
  of goods to China in 2024 (CEPII BACI).</p>
  <section class="panel">
    <div class="control-row">
      <h2>Merchandise trade, 2015–2024</h2>
      <div class="toggle" role="group" aria-label="Trade series">
        <button id="trade-both" class="toggle-btn active" type="button">Exports &amp; imports</button>
        <button id="trade-balance" class="toggle-btn" type="button">Trade balance</button>
      </div>
    </div>
    <div id="trade-chart"></div>
    ${cite('World Bank, World Development Indicators (UN Comtrade)', '2024')}
    <p>Exports more than doubled from $145.2 billion in 2016 to $292.0 billion
    in 2022, lifted by coal, palm oil and nickel products, then eased as
    commodity prices fell.</p>
  </section>
  <section aria-label="Trade snapshot">
    <h2>Trade snapshot — 2024</h2>
    <div class="stat-grid">
      ${card({ label: 'Exports', value: `$${latest.exports} bn`, year: 2024, source: 'World Bank WDI', note: 'Goods, current US$' })}
      ${card({ label: 'Imports', value: `$${latest.imports} bn`, year: 2024, source: 'World Bank WDI', note: 'Goods, current US$' })}
      ${card({ label: 'Trade balance', value: `+$${balance.toFixed(1)} bn`, year: 2024, source: 'World Bank WDI', note: 'Merchandise surplus' })}
      ${card({ label: 'Largest export market', value: 'China', year: 2024, source: 'CEPII BACI', note: '$68.0 bn of goods exported to China' })}
    </div>
  </section>
  <section class="panel">
    <h2>What Indonesia sells</h2>
    ${hbarChart(EXPORT_PRODUCTS.map((p) => ({ label: p.product, value: p.share })), { title: 'Largest export product groups by share of exports, 2024', unit: '%', decimals: 1, labelWidth: 220 })}
    ${cite('CEPII BACI', '2024')}
  </section>
  <section class="panel">
    <h2>Exports and imports by year</h2>
    <p>Click a column heading to sort the table.</p>
    <table class="data-table sortable">
      <thead><tr><th data-sort="year">Year</th><th data-sort="exports">Exports (US$ bn)</th><th data-sort="imports">Imports (US$ bn)</th><th data-sort="balance">Balance (US$ bn)</th></tr></thead>
      <tbody>${[...TRADE_SERIES].reverse().map((t) => `<tr><td>${t.year}</td><td>${t.exports.toFixed(1)}</td><td>${t.imports.toFixed(1)}</td><td>${(t.exports - t.imports).toFixed(1)}</td></tr>`).join('')}</tbody>
    </table>
    ${cite('World Bank, World Development Indicators (UN Comtrade)', '2024')}
  </section>`;
}

// ---- Sources ----------------------------------------------------------------

function sourcesView() {
  return `
  <h1>Sources</h1>
  <p class="lede">Every figure on NusaStats comes from one of the sources below. Where
  two sources disagree — for example, the World Bank's population estimate and
  BPS's own survey — the page says which one it uses.</p>
  <section class="panel">
    <ul class="source-list">
      ${SOURCES.map((s) => `<li><strong>${s.name}</strong><br>${s.what}<br><span class="source-url">${s.url}</span></li>`).join('')}
    </ul>
    <h2>How to read the figures</h2>
    <ul>
      <li>Population figures are mid-year estimates unless a page says otherwise.</li>
      <li>GDP is in current US dollars unless the page says rupiah or purchasing-power parity.</li>
      <li>Inflation is the annual average change in the consumer price index (BPS).</li>
      <li>Unemployment is the open unemployment rate (TPT) published by BPS.</li>
      <li>Provincial figures are BPS mid-2025 estimates.</li>
    </ul>
    <h2>About NusaStats</h2>
    <p>NusaStats is an independent presentation of public statistics. It is not
    affiliated with BPS — Statistics Indonesia, the World Bank, the IMF or Bank
    Indonesia. Figures were last checked in November 2026.</p>
  </section>`;
}

export function render(route) {
  switch (route) {
    case 'population': return populationView();
    case 'economy': return economyView();
    case 'prices': return pricesView();
    case 'labour': return labourView();
    case 'regions': return regionsView();
    case 'trade': return tradeView();
    case 'sources': return sourcesView();
    default: return homeView();
  }
}
