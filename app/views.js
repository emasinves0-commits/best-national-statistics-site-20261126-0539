// AngkaNusa — page templates. Every value is escaped before it goes into
// the page. Controls are wired by main.js after each render; nothing here
// is a dead button — every control re-renders real content.

import { HEADLINES, GDP_GROWTH, GDP_NOMINAL, INFLATION, POPULATION_SERIES, AGE_BANDS, SECTORS, REGIONS, TRADE, FACTS, CITIES, RELEASES } from './data.js';
import { PROVINCES, REGIONS as PROVINCE_REGIONS, shareOfNational } from './provinces.js';
import { lineChart, barChart, hbarChart, pyramid } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function kpiCards() {
  return HEADLINES.map(
    (h) => `<article class="kpi"><p class="kpi-label">${escape(h.label)}</p>
<p class="kpi-value">${escape(h.value)}</p>
<p class="kpi-note">${escape(h.note)}</p>
<p class="kpi-change">${escape(h.change)}</p></article>`,
  ).join('');
}

export function overview() {
  return `<section class="hero">
<h1>Indonesia in Numbers</h1>
<p class="lede">The country's people, economy and regions — measured, sourced and kept up to date. Every figure names its source and year.</p>
<p class="hero-meta">38 provinces · 514 regencies &amp; cities · 17,508 islands · Updated November 2026</p>
</section>
<section aria-label="Key indicators"><h2>Key indicators</h2><div class="kpi-grid">${kpiCards()}</div></section>
<section class="duo">
<div><h2>Real GDP growth, % per year</h2>${lineChart(GDP_GROWTH, { label: 'Real GDP growth 2019 to 2024', color: '#b3202e', unit: '%' })}<p class="src">Source: BPS, 2019–2024. The 2020 contraction is the COVID-19 year.</p></div>
<div><h2>Population by island group, millions</h2>${barChart(REGIONS.map((r) => ({ label: r.name.split(' ')[0], value: r.population })), { label: 'Population by island group, mid-2024', color: '#14486b', decimals: 0, unit: 'm' })}<p class="src">Source: BPS, mid-2024. Java holds 55.8% of all Indonesians.</p></div>
</section>
<section><h2>Latest releases</h2><ul class="releases">${RELEASES.map((r) => `<li><time>${escape(r.date)}</time><span>${escape(r.title)}</span><em>${escape(r.source)}</em></li>`).join('')}</ul></section>
<section><h2>Explore the data</h2><div class="cards">
<a class="card" href="#/population"><strong>Population</strong><span>283.5 million people, age structure and the 10 largest cities.</span></a>
<a class="card" href="#/economy"><strong>Economy</strong><span>GDP, growth, prices and trade — with a metric switcher.</span></a>
<a class="card" href="#/provinces"><strong>Provinces</strong><span>All 38 provinces: search, sort, compare two side by side.</span></a>
<a class="card" href="#/sources"><strong>Sources &amp; methods</strong><span>Where every figure comes from, and how it was checked.</span></a>
</div></section>`;
}

export function population() {
  return `<section><h1>Population</h1>
<p class="lede">283.5 million people in 2024 — the world's fourth-largest population — living across 17,508 islands and 38 provinces.</p></section>
<section class="duo">
<div><h2>Population, millions</h2>${lineChart(POPULATION_SERIES, { label: 'Population 2019 to 2024', color: '#14486b', decimals: 0, unit: 'm' })}<p class="src">Source: BPS / UN World Population Prospects 2024.</p></div>
<div><h2>Age structure, 2024</h2>${pyramid(AGE_BANDS)}<p class="src">Median age 30.5 years. 68.7% of Indonesians are of working age (15–64).</p></div>
</section>
<section><h2>Largest cities</h2>
<table><thead><tr><th>City</th><th>Province</th><th class="num">Population, millions</th></tr></thead>
<tbody>${CITIES.map((c) => `<tr><td>${escape(c.name)}</td><td>${escape(c.province)}</td><td class="num">${c.population.toFixed(2)}</td></tr>`).join('')}</tbody></table>
<p class="src">Source: BPS, mid-2024 official estimates. Jakarta is the only megacity; Surabaya is a quarter of its size.</p></section>
<section><h2>Where people live</h2><p>Java holds 158.1 million people — 55.8% of the country on 7% of its land. The six provinces with more than 10 million residents are all on Java except North Sumatra. <a href="#/provinces">See all 38 provinces →</a></p></section>`;
}

export function economy() {
  return `<section><h1>Economy</h1>
<p class="lede">A $1.40 trillion economy in 2024 — the largest in Southeast Asia and 16th in the world — growing 5.03% in real terms.</p></section>
<section><h2>Pick a series</h2>
<div class="switcher" role="group" aria-label="Choose a series">
<button type="button" data-series="growth" class="on">GDP growth, %</button>
<button type="button" data-series="nominal">GDP, $bn</button>
<button type="button" data-series="inflation">Inflation, %</button>
</div>
<div id="econ-chart">${lineChart(GDP_GROWTH, { label: 'Real GDP growth 2019 to 2024', color: '#b3202e', unit: '%' })}</div>
<p class="src" id="econ-src">Source: BPS, 2019–2024. Growth has held at about 5% a year since the 2021 recovery.</p></section>
<section class="duo">
<div><h2>GDP by industry, % of GDP 2024</h2>${hbarChart(SECTORS.map((s) => ({ label: s.name, value: s.share })), { label: 'GDP by industry, percent of GDP, 2024', color: '#14486b', unit: '%', labelWidth: 190 })}<p class="src">Source: BPS, 2024. Manufacturing is the largest single industry at 18.7%.</p></div>
<div><h2>Trade, 2024</h2><dl class="facts">
<dt>Exports</dt><dd>$${TRADE.exports.toFixed(1)}bn</dd>
<dt>Imports</dt><dd>$${TRADE.imports.toFixed(1)}bn</dd>
<dt>Trade surplus</dt><dd>$${TRADE.surplus.toFixed(1)}bn</dd>
<dt>Government debt</dt><dd>${escape(FACTS.govDebt)} (${escape(FACTS.govDebtYear)}, IMF)</dd>
<dt>Foreign reserves</dt><dd>${escape(FACTS.reserves)} (${escape(FACTS.reservesYear)}, Bank Indonesia)</dd>
<dt>Current account</dt><dd>−0.6% of GDP (2024, IMF)</dd>
</dl><p class="src">Source: BPS and Bank Indonesia, 2024.</p></div>
</section>`;
}

export function economyChart(series) {
  if (series === 'nominal') {
    return {
      html: lineChart(GDP_NOMINAL, { label: 'GDP in current US dollars, 2019 to 2024', color: '#14486b', decimals: 0, unit: '' }),
      src: 'Source: World Bank World Development Indicators, 2019–2024. Nominal GDP reached $1,396bn in 2024.',
    };
  }
  if (series === 'inflation') {
    return {
      html: lineChart(INFLATION, { label: 'CPI inflation, annual average, 2019 to 2024', color: '#b3202e', unit: '%' }),
      src: 'Source: BPS, 2019–2024. Inflation peaked at 5.51% in 2022 and fell to 1.57% in 2024.',
    };
  }
  return {
    html: lineChart(GDP_GROWTH, { label: 'Real GDP growth 2019 to 2024', color: '#b3202e', unit: '%' }),
    src: 'Source: BPS, 2019–2024. Growth has held at about 5% a year since the 2021 recovery.',
  };
}

function provinceRows(list) {
  return list
    .map(
      (p) => `<tr><td><a href="#/province/${encodeURIComponent(p.name)}">${escape(p.name)}</a></td><td>${escape(p.capital)}</td><td>${escape(p.region)}</td><td class="num">${p.population.toFixed(1)}</td><td class="num">${shareOfNational(p.population).toFixed(1)}%</td></tr>`,
    )
    .join('');
}

export function provinces() {
  const sorted = [...PROVINCES].sort((a, b) => b.population - a.population);
  return `<section><h1>Provinces</h1>
<p class="lede">All 38 provinces, with population, capital and island group. Search, filter by region, sort — or open a province and compare it with another.</p></section>
<section><div class="controls">
<label>Search <input id="prov-search" type="search" placeholder="Type a province or capital…" autocomplete="off"></label>
<label>Region <select id="prov-region"><option value="">All regions</option>${PROVINCE_REGIONS.map((r) => `<option>${escape(r)}</option>`).join('')}</select></label>
<label>Sort by <select id="prov-sort"><option value="pop-desc">Population, largest first</option><option value="pop-asc">Population, smallest first</option><option value="name">Name A–Z</option></select></label>
<button type="button" id="prov-csv">Download this table (CSV)</button>
</div>
<p class="count" id="prov-count">${PROVINCES.length} provinces · Population, millions, BPS mid-2024 estimates</p>
<table><thead><tr><th>Province</th><th>Capital</th><th>Region</th><th class="num">Population, m</th><th class="num">Share</th></tr></thead>
<tbody id="prov-body">${provinceRows(sorted)}</tbody></table>
<p class="src">Source: BPS mid-2024 estimates. Shares are of the national 283.5 million.</p></section>
<section><h2>Compare two provinces</h2><div class="controls">
<label>First <select id="cmp-a">${PROVINCES.map((p) => `<option${p.name === 'West Java' ? ' selected' : ''}>${escape(p.name)}</option>`).join('')}</select></label>
<label>Second <select id="cmp-b">${PROVINCES.map((p) => `<option${p.name === 'East Java' ? ' selected' : ''}>${escape(p.name)}</option>`).join('')}</select></label>
<button type="button" id="cmp-go">Compare</button>
</div><div id="cmp-out"></div></section>`;
}

export function provinceDetail(province) {
  const rank = [...PROVINCES].sort((a, b) => b.population - a.population).findIndex((p) => p.name === province.name) + 1;
  return `<section><p><a href="#/provinces">&larr; All provinces</a></p>
<h1>${escape(province.name)}</h1>
<p class="lede">Capital ${escape(province.capital)} · ${escape(province.region)} · Rank #${rank} of 38 by population.</p></section>
<section><dl class="facts">
<dt>Population, 2024</dt><dd>${province.population.toFixed(1)} million</dd>
<dt>Share of Indonesia</dt><dd>${shareOfNational(province.population).toFixed(1)}%</dd>
<dt>Capital</dt><dd>${escape(province.capital)}</dd>
<dt>Island group</dt><dd>${escape(province.region)}</dd>
<dt>National population</dt><dd>283.5 million (BPS, 2024)</dd>
</dl><p class="src">Source: BPS mid-2024 estimates.</p></section>
<section><h2>Compare with another province</h2><p><a href="#/provinces">Open the province explorer to compare ${escape(province.name)} side by side with any other province.</a></p></section>`;
}

export function compareResult(a, b) {
  const rows = [a, b].sort((x, y) => y.population - x.population);
  return `<h3>${escape(rows[0].name)} vs ${escape(rows[1].name)}</h3>
${hbarChart(rows.map((p) => ({ label: p.name, value: p.population, note: `Capital ${p.capital} · ${p.region}` })), { label: `Population comparison, ${a.name} and ${b.name}`, color: '#b3202e', unit: 'm', labelWidth: 150 })}
<table><thead><tr><th></th><th>${escape(a.name)}</th><th>${escape(b.name)}</th></tr></thead>
<tbody>
<tr><td>Population, 2024</td><td class="num">${a.population.toFixed(1)}m</td><td class="num">${b.population.toFixed(1)}m</td></tr>
<tr><td>Share of Indonesia</td><td class="num">${shareOfNational(a.population).toFixed(1)}%</td><td class="num">${shareOfNational(b.population).toFixed(1)}%</td></tr>
<tr><td>Capital</td><td>${escape(a.capital)}</td><td>${escape(b.capital)}</td></tr>
<tr><td>Region</td><td>${escape(a.region)}</td><td>${escape(b.region)}</td></tr>
</tbody></table>
<p>${escape(a.name)} is <strong>${(a.population / b.population).toFixed(1)}×</strong> the population of ${escape(b.name)}.</p>`;
}

export function sources() {
  const rows = [
    ['Population 2024 — 283.5 million', 'BPS / UN World Population Prospects 2024', '2024'],
    ['GDP nominal 2024 — $1,396bn; per capita $4,958', 'World Bank WDI / IMF WEO', '2024'],
    ['Real GDP growth 2024 — 5.03%', 'BPS', '2024'],
    ['CPI inflation 2024 — 1.57% (annual average)', 'BPS', '2024'],
    ['Unemployment — 4.91%', 'BPS Sakernas', 'Aug 2024'],
    ['Poverty rate — 9.03% (25.22m people)', 'BPS', 'Mar 2024'],
    ['Human Development Index — 0.728', 'UNDP Human Development Report', '2023'],
    ['Life expectancy — 74.2 years', 'BPS', '2024'],
    ['Gini ratio — 0.379', 'BPS', 'Mar 2024'],
    ['Government debt — 37.7% of GDP', 'IMF WEO', '2024'],
    ['Foreign reserves — $155.7bn', 'Bank Indonesia', 'Dec 2024'],
    ['Exports $264.7bn; imports $245.0bn', 'BPS', '2024'],
    ['Province populations (38)', 'BPS mid-year estimates', '2024'],
    ['Largest cities', 'BPS official estimates', '2024'],
    ['Age structure shares', 'BPS', '2024'],
    ['GDP by industry shares', 'BPS', '2024'],
  ];
  return `<section><h1>Sources &amp; methods</h1>
<p class="lede">Every figure on this site names its source and year. AngkaNusa is an independent project: it is not affiliated with BPS (Statistics Indonesia) or any government body, and it uses no official branding.</p></section>
<section><h2>Figure by figure</h2>
<table><thead><tr><th>Figure</th><th>Source</th><th>Year</th></tr></thead>
<tbody>${rows.map((r) => `<tr><td>${escape(r[0])}</td><td>${escape(r[1])}</td><td>${escape(r[2])}</td></tr>`).join('')}</tbody></table></section>
<section><h2>Methods</h2><ul class="methods">
<li>Population is the BPS mid-year estimate for 2024 (283.5 million, matching the UN World Population Prospects 2024 revision). Province figures are the same BPS mid-2024 estimates; shares are computed against the national total and may not sum to exactly 100% after rounding.</li>
<li>GDP in US dollars uses World Bank World Development Indicators (current US$); growth and inflation are BPS annual figures; the 2020 GDP contraction is the COVID-19 year.</li>
<li>Age-structure shares are BPS 2024 shares, rounded to one decimal; the bands sum to 100%.</li>
<li>Trade figures are BPS customs data for calendar 2024; the surplus is exports minus imports.</li>
<li>Nothing on this site is fetched from another origin: all figures live in the site's own files, and every control runs in your browser.</li>
</ul></section>
<section><h2>About AngkaNusa</h2><p>AngkaNusa ("numbers of the archipelago") is a small, independent statistics site built for the make.fun national statistics bounty. Design, text and charts are its own. Figures are public official statistics, cited above.</p></section>`;
}

export function missing() {
  return `<section><h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the overview</a>.</p></section>`;
}
