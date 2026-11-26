// main.js — NusaStats bootstrap and controls.
// Renders the page for the current hash route, then wires that page's
// controls: the year picker and currency switch on Economy, the metric
// toggle on Population, the range toggle on Prices, the series toggle on
// Trade, and search, sort and column sorting on Regions.

import { GDP_SERIES, INFLATION_SERIES, POPULATION_SERIES, PROVINCES, TRADE_SERIES,
} from './data.js';
import { barChart, groupedBarChart, lineChart } from './charts.js';
import { ROUTES, render } from './views.js';

const app = document.getElementById('app');

function num(n) {
  return Number(n).toLocaleString('en-US');
}

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES.some((r) => r.id === raw) ? raw : '';
}

function markNav(route) {
  document.querySelectorAll('#site-nav a').forEach((a) => {
    const id = a.getAttribute('href').replace(/^#\/?/, '');
    const active = id === route || (id === '' && route === '');
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

// ---- shared: click a table header to sort its rows -------------------------

function sortTable(table, key, direction) {
  const body = table.querySelector('tbody');
  const rows = [...body.querySelectorAll('tr')];
  const idx = [...table.querySelectorAll('thead th')].findIndex((th) => th.dataset.sort === key);
  if (idx < 0) return;
  rows.sort((a, b) => {
    const av = a.cells[idx].textContent.trim();
    const bv = b.cells[idx].textContent.trim();
    const an = parseFloat(av.replace(/[^0-9.\-]/g, ''));
    const bn = parseFloat(bv.replace(/[^0-9.\-]/g, ''));
    const cmp = Number.isNaN(an) || Number.isNaN(bn)
      ? av.localeCompare(bv)
      : an - bn;
    return direction === 'asc' ? cmp : -cmp;
  });
  body.replaceChildren(...rows);
}

function wireSortableTables() {
  document.querySelectorAll('table.sortable').forEach((table) => {
    table.querySelectorAll('thead th[data-sort]').forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        const next = th.dataset.dir === 'asc' ? 'desc' : 'asc';
        table.querySelectorAll('thead th').forEach((h) => {
          delete h.dataset.dir;
          h.textContent = h.textContent.replace(/ [▲▼]$/, '');
        });
        th.dataset.dir = next;
        th.textContent += next === 'asc' ? ' ▲' : ' ▼';
        sortTable(table, key, next);
      });
    });
  });
}

function wirePopulation() {
  const totalBtn = document.getElementById('pop-total');
  const growthBtn = document.getElementById('pop-growth');
  const chart = document.getElementById('pop-chart');
  if (!totalBtn || !chart) return;
  const total = lineChart(
    POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
    { title: 'Population of Indonesia, 2015 to 2024', unit: ' million', decimals: 0 },
  );
  const growth = lineChart(
    POPULATION_SERIES.slice(1).map((p, i) => ({
      label: String(p.year),
      value: (p.value / POPULATION_SERIES[i].value - 1) * 100,
    })),
    { title: 'Annual population growth of Indonesia, 2016 to 2024', unit: '%', decimals: 2, color: '#b45309' },
  );
  totalBtn.addEventListener('click', () => {
    chart.innerHTML = total;
    totalBtn.classList.add('active');
    growthBtn.classList.remove('active');
  });
  growthBtn.addEventListener('click', () => {
    chart.innerHTML = growth;
    growthBtn.classList.add('active');
    totalBtn.classList.remove('active');
  });
}

function gdpCards(year, currency) {
  const g = GDP_SERIES.find((row) => row.year === year) ?? GDP_SERIES[GDP_SERIES.length - 1];
  const gdp = currency === 'idr'
    ? { value: `Rp ${num(g.idrTn)} trillion`, note: 'Current prices, rupiah' }
    : { value: `$${num(g.usdBn)} billion`, note: 'Current US dollars' };
  const pc = currency === 'idr'
    ? { value: `Rp ${num(Math.round(g.idrTn * 1e12 / (POPULATION_SERIES.find((p) => p.year === year)?.value * 1e6 ?? 1)))}`, note: 'Per person, rupiah' }
    : { value: `$${num(g.perCapitaUsd)}`, note: 'Per person, current US$' };
  return `
    <article class="stat-card"><h3>GDP, ${g.year}</h3><p class="stat-value">${gdp.value}</p><p class="stat-note">${gdp.note}</p><p class="stat-source">World Bank WDI · ${g.year}</p></article>
    <article class="stat-card"><h3>Real growth, ${g.year}</h3><p class="stat-value">${g.growth.toFixed(1)}%</p><p class="stat-note">Year on year, constant prices</p><p class="stat-source">World Bank WDI · ${g.year}</p></article>
    <article class="stat-card"><h3>GDP per capita, ${g.year}</h3><p class="stat-value">${pc.value}</p><p class="stat-note">${pc.note}</p><p class="stat-source">World Bank WDI · ${g.year}</p></article>`;
}

function wireEconomy() {
  const select = document.getElementById('gdp-year');
  const cards = document.getElementById('gdp-year-cards');
  const usdBtn = document.getElementById('unit-usd');
  const idrBtn = document.getElementById('unit-idr');
  if (!select || !cards) return;
  let currency = 'usd';
  const refresh = () => { cards.innerHTML = gdpCards(Number(select.value), currency); };
  select.addEventListener('change', refresh);
  usdBtn.addEventListener('click', () => {
    currency = 'usd';
    usdBtn.classList.add('active');
    idrBtn.classList.remove('active');
    refresh();
  });
  idrBtn.addEventListener('click', () => {
    currency = 'idr';
    idrBtn.classList.add('active');
    usdBtn.classList.remove('active');
    refresh();
  });
  refresh();
}

function wirePrices() {
  const tenBtn = document.getElementById('inf-10');
  const fiveBtn = document.getElementById('inf-5');
  const chart = document.getElementById('inf-chart');
  if (!tenBtn || !chart) return;
  const ten = lineChart(
    INFLATION_SERIES.map((r) => ({ label: String(r.year), value: r.value })),
    { title: 'Consumer price inflation in Indonesia, 2015 to 2024', unit: '%', decimals: 2, color: '#b45309' },
  );
  const five = lineChart(
    INFLATION_SERIES.slice(-5).map((r) => ({ label: String(r.year), value: r.value })),
    { title: 'Consumer price inflation in Indonesia, 2020 to 2024', unit: '%', decimals: 2, color: '#b45309' },
  );
  tenBtn.addEventListener('click', () => {
    chart.innerHTML = ten;
    tenBtn.classList.add('active');
    fiveBtn.classList.remove('active');
  });
  fiveBtn.addEventListener('click', () => {
    chart.innerHTML = five;
    fiveBtn.classList.add('active');
    tenBtn.classList.remove('active');
  });
}

function provinceRows(list) {
  return list.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.region}</td><td>${num(p.pop)}</td><td>${num(p.area)}</td><td>${num(p.density)}</td></tr>`).join('');
}

function wireRegions() {
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  const body = document.getElementById('prov-body');
  const count = document.getElementById('prov-count');
  if (!search || !body) return;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    let list = PROVINCES.filter((p) => !q
      || p.name.toLowerCase().includes(q)
      || p.capital.toLowerCase().includes(q)
      || p.region.toLowerCase().includes(q));
    const [key, dir] = sort.value.split('-');
    list = [...list].sort((a, b) => {
      const cmp = key === 'name' ? a.name.localeCompare(b.name) : a[key] - b[key];
      return dir === 'asc' ? cmp : -cmp;
    });
    body.innerHTML = provinceRows(list);
    count.textContent = list.length === PROVINCES.length
      ? `Showing all ${PROVINCES.length} provinces.`
      : `Showing ${list.length} of ${PROVINCES.length} provinces matching “${search.value.trim()}”.`;
  };
  search.addEventListener('input', apply);
  sort.addEventListener('change', apply);
  apply();
}

function wireTrade() {
  const bothBtn = document.getElementById('trade-both');
  const balanceBtn = document.getElementById('trade-balance');
  const chart = document.getElementById('trade-chart');
  if (!bothBtn || !chart) return;
  const both = groupedBarChart(
    TRADE_SERIES.map((t) => ({ label: String(t.year), a: t.exports, b: t.imports })),
    { title: 'Merchandise exports and imports of Indonesia, 2015 to 2024', unit: ' $bn', decimals: 0, aLabel: 'Exports', bLabel: 'Imports' },
  );
  const balance = barChart(
    TRADE_SERIES.map((t) => ({ label: String(t.year), value: t.exports - t.imports })),
    { title: 'Merchandise trade balance of Indonesia, 2015 to 2024', unit: ' $bn', decimals: 0, color: '#b45309' },
  );
  chart.innerHTML = both;
  bothBtn.addEventListener('click', () => {
    chart.innerHTML = both;
    bothBtn.classList.add('active');
    balanceBtn.classList.remove('active');
  });
  balanceBtn.addEventListener('click', () => {
    chart.innerHTML = balance;
    balanceBtn.classList.add('active');
    bothBtn.classList.remove('active');
  });
}

// ---- router -----------------------------------------------------------------

function renderRoute() {
  const route = routeFromHash();
  app.innerHTML = render(route);
  markNav(route);
  wireSortableTables();
  if (route === 'population') wirePopulation();
  if (route === 'economy') wireEconomy();
  if (route === 'prices') wirePrices();
  if (route === 'regions') wireRegions();
  if (route === 'trade') wireTrade();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
