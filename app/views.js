// NusaData views — one render function per hash route. Each page is built from
// data.js and drawn with charts.js; every figure carries its source and year.
import {
  COUNTRY, HEADLINE, POPULATION_SERIES, AGE_STRUCTURE, GDP_GROWTH, GDP_SECTORS,
  INFLATION_SERIES, INFLATION_GROUPS, UNEMPLOYMENT_SERIES, POVERTY_SERIES,
  PROVINCES, RELEASES, TRADE, SOCIETY,
} from "./data.js";
import { drawLine, drawBars, drawHbars } from "./charts.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function head(kicker, title, lede, updated) {
  return `<div class="page-head"><p class="kicker">${esc(kicker)}</p><h1>${esc(title)}</h1>
    <p class="lede">${esc(lede)}</p><p class="updated">${esc(updated)}</p></div>`;
}

function kpiCards(items) {
  return `<section class="kpis" aria-label="Key figures">` + items.map((k) => `
    <div class="kpi"><div class="label">${esc(k.label)}</div>
    <div class="value">${esc(k.value)} <span class="unit">${esc(k.unit)}</span></div>
    <div class="note">${esc(k.note)}</div>
    <div class="note"><span class="delta ${k.dir}">${esc(k.delta)}</span> · ${esc(k.source)}</div></div>`).join("") + `</section>`;
}

function sourceLine(text) {
  return `<p class="src">Source: ${esc(text)}</p>`;
}

export function renderHome(root) {
  root.innerHTML = head("National statistics · Indonesia", "Indonesia in numbers",
    "The country at a glance — how many people live here, how the economy is doing, what prices and jobs look like, and who is still poor. Every figure names its source and year.",
    "Latest figures: 2024, with 2025–2026 releases noted where published. Updated November 2026.")
    + kpiCards(HEADLINE)
    + `<div class="grid2">
      <section class="card"><h2>Economy keeps growing near 5%</h2>
        <p class="sub">Real GDP growth, % year on year — BPS</p>
        <canvas class="chart" id="ch-gdp" height="260"></canvas>
        <p class="chart-note">Growth stayed above 5% for three straight years after the 2020 contraction of 2.07%.</p></section>
      <section class="card"><h2>A young, working-age country</h2>
        <p class="sub">Share of population by age group, % — World Bank, 2024</p>
        <canvas class="chart" id="ch-age" height="260"></canvas>
        <p class="chart-note">Two in three Indonesians are of working age (15–64); one in four is a child under 15.</p></section>
    </div>
    <section class="card"><h2>Latest releases</h2>
      <ul class="releases">${RELEASES.map((r) => `<li><span class="date">${esc(r.date)}</span>${esc(r.title)} <span class="src">(${esc(r.source)})</span></li>`).join("")}</ul>
      <p><a href="#/about">How we source and cite figures →</a></p></section>
    <section class="card"><h2>Start exploring</h2>
      <p><span class="pill">Population</span> <a href="#/population">283.5 million people, growing 0.8% a year →</a></p>
      <p><span class="pill">Economy</span> <a href="#/economy">A $1.40 trillion economy, the world's 16th largest →</a></p>
      <p><span class="pill">Prices</span> <a href="#/prices">Inflation down to 1.57% in 2024 →</a></p>
      <p><span class="pill">Jobs</span> <a href="#/jobs">Unemployment at 4.76%, the lowest in years →</a></p>
      <p><span class="pill">Poverty</span> <a href="#/poverty">8.57% poor — the lowest rate ever recorded →</a></p>
      <p><span class="pill">Regions</span> <a href="#/regions">West Java alone holds 50.4 million people →</a></p></section>`;
  drawBars(root.querySelector("#ch-gdp"), GDP_GROWTH, { format: (v) => v.toFixed(2) + "%" });
  drawHbars(root.querySelector("#ch-age"), AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), { format: (v) => v.toFixed(1) + "%" });
}

export function renderPopulation(root) {
  root.innerHTML = head("Population", "283.5 million people",
    "Indonesia is the world's fourth most populous country. Growth has slowed to 0.8% a year, the cities keep gaining share, and Java still holds more than half of everyone.",
    "World Bank WDI and UN World Population Prospects 2024.")
    + kpiCards([
      { label: "Population", value: "283.5", unit: "million", note: "Mid-year 2024", delta: "+0.8% a year", dir: "up", source: "World Bank, 2024" },
      { label: "Density", value: "149", unit: "per km²", note: "Land area 1,892,555 km²", delta: "Java: over 1,100 per km²", dir: "up", source: "World Bank, 2024" },
      { label: "Urban share", value: "59.2", unit: "%", note: "Living in urban areas", delta: "rising every year", dir: "up", source: "World Bank, 2024" },
      { label: "Life expectancy", value: "71.3", unit: "years", note: "Women 73.4 · men 69.2", delta: "up from 70.8 in 2020", dir: "up", source: "World Bank, 2024" },
    ])
    + `<section class="card"><h2>Population, 2015–2024</h2>
      <p class="sub">Millions, mid-year — UN World Population Prospects 2024</p>
      <canvas class="chart" id="ch-pop" height="260"></canvas>
      <p class="chart-note">Indonesia added about 25 million people in a decade — roughly one Netherlands every ten years.</p></section>
    <div class="grid2">
      <section class="card"><h2>Age structure, 2024</h2>
        <p class="sub">Share of population — World Bank WDI</p>
        <canvas class="chart" id="ch-age2" height="260"></canvas></section>
      <section class="card"><h2>What it means</h2>
        <ul class="facts">
          <li><span class="fact-value">68.1% working age</span><span>A large workforce — and a demographic dividend while it lasts.</span></li>
          <li><span class="fact-value">24.6% under 15</span><span>About 70 million children in school age.</span></li>
          <li><span class="fact-value">7.3% aged 65+</span><span>Ageing is coming, but slowly: the share was 5.7% in 2015.</span></li>
          <li><span class="fact-value">2.1 fertility</span><span>Right at replacement level (World Bank, 2023).</span></li>
        </ul>
        ${sourceLine("World Bank World Development Indicators; UN World Population Prospects 2024.")}</section>
    </div>
    <section class="card"><h2>Where people live</h2>
      <p>More than half of Indonesians live on Java, an island smaller than the UK. The five largest provinces are all on Java or Sumatra. <a href="#/regions">See the full province table →</a></p></section>`;
  drawLine(root.querySelector("#ch-pop"), POPULATION_SERIES, { format: (v) => v.toFixed(1) + "m" });
  drawHbars(root.querySelector("#ch-age2"), AGE_STRUCTURE.map((a) => ({ label: a.group, value: a.share })), { format: (v) => v.toFixed(1) + "%" });
}

export function renderEconomy(root) {
  root.innerHTML = head("Economy", "A $1.40 trillion economy",
    "Indonesia is the world's 16th largest economy and Southeast Asia's biggest. Growth has held near 5% a year, driven by household spending, manufacturing and mining.",
    "BPS and World Bank WDI, 2024.")
    + kpiCards([
      { label: "GDP", value: "$1.40", unit: "trillion", note: "Current US$, 2024", delta: "16th in the world", dir: "up", source: "World Bank, 2024" },
      { label: "GDP per person", value: "$4,925", unit: "", note: "Upper-middle income", delta: "+1.0% on 2023", dir: "up", source: "World Bank, 2024" },
      { label: "Growth 2024", value: "5.03", unit: "%", note: "Real, year on year", delta: "3rd year above 5%", dir: "up", source: "BPS, 2024" },
      { label: "Nominal GDP", value: "Rp 22,139", unit: "trillion", note: "Current prices, 2024", delta: "household spending is the engine", dir: "up", source: "BPS, 2024" },
    ])
    + `<div class="grid2">
      <section class="card"><h2>Growth, 2020–2024</h2>
        <p class="sub">Real GDP, % year on year — BPS</p>
        <canvas class="chart" id="ch-growth" height="260"></canvas>
        <p class="chart-note">The 2020 pandemic contraction (−2.07%) was followed by a steady recovery.</p></section>
      <section class="card"><h2>What makes up GDP</h2>
        <p class="sub">Share of GDP by industry, % — BPS, 2024</p>
        <canvas class="chart" id="ch-sectors" height="260"></canvas>
        <p class="chart-note">Manufacturing is the single largest industry at 18.7% of GDP.</p></section>
    </div>
    <section class="card"><h2>Trade and investment</h2>
      <ul class="facts">${TRADE.map((t) => `<li><span class="fact-value">${esc(t.value)}</span><span>${esc(t.label)} — ${esc(t.note)}</span></li>`).join("")}</ul>
      <p>Indonesia ran a goods trade surplus of $31.0 billion in 2024, its fifth straight annual surplus, on exports of $264.7 billion. ${sourceLine("BPS; World Bank WDI, 2024.")}</p></section>`;
  drawBars(root.querySelector("#ch-growth"), GDP_GROWTH, { format: (v) => v.toFixed(2) + "%" });
  drawHbars(root.querySelector("#ch-sectors"), GDP_SECTORS.map((s) => ({ label: s.sector, value: s.share })), { format: (v) => v.toFixed(1) + "%" });
}

export function renderPrices(root) {
  root.innerHTML = head("Prices", "Inflation down to 1.57%",
    "After spiking to 5.51% in 2022, consumer-price inflation fell back inside Bank Indonesia's target range and ended 2024 at 1.57% — its lowest in years.",
    "BPS, December year-on-year CPI.")
    + kpiCards([
      { label: "Inflation 2024", value: "1.57", unit: "%", note: "December, year on year", delta: "down from 2.61% in 2023", dir: "down", source: "BPS, 2024" },
      { label: "Peak 2022", value: "5.51", unit: "%", note: "Fuel-price adjustment year", delta: "now well below that peak", dir: "down", source: "BPS, 2022" },
      { label: "Target range", value: "1.5–3.5", unit: "%", note: "Bank Indonesia, 2024–2026", delta: "1.57% sits at the low end", dir: "down", source: "Bank Indonesia" },
      { label: "Food inflation", value: "2.02", unit: "%", note: "Food, beverages & tobacco", delta: "food still outpaces the average", dir: "up", source: "BPS, Dec 2024" },
    ])
    + `<section class="card"><h2>Inflation, 2020–2024</h2>
      <p class="sub">Consumer prices, % December year on year — BPS</p>
      <canvas class="chart" id="ch-cpi" height="260"></canvas>
      <p class="chart-note">The 2022 spike followed a subsidised-fuel price rise; administered prices have been calm since.</p></section>
    <section class="card"><h2>Which prices rose fastest in 2024</h2>
      <p class="sub">CPI groups, % December year on year — BPS</p>
      <canvas class="chart" id="ch-groups" height="260"></canvas>
      <p class="chart-note">Personal care led the groups at 4.48%; transport was nearly flat at 0.62%.</p></section>
    <div class="callout"><p><strong>What 1.57% means for a household:</strong> prices in December 2024 were 1.57% higher than a year earlier — so Rp 100,000 of December 2023 shopping cost about Rp 101,570 a year later.</p></div>`;
  drawBars(root.querySelector("#ch-cpi"), INFLATION_SERIES, { format: (v) => v.toFixed(2) + "%" });
  drawHbars(root.querySelector("#ch-groups"), INFLATION_GROUPS.map((g) => ({ label: g.group, value: g.rate })), { format: (v) => v.toFixed(2) + "%" });
}

export function renderJobs(root) {
  root.innerHTML = head("Jobs", "Unemployment at 4.76%",
    "The open unemployment rate fell every year after the pandemic peak of 7.07% in 2020, reaching 4.76% in August 2024. But most workers are still informal — about six in ten.",
    "BPS, August each year (Sakernas).")
    + kpiCards([
      { label: "Unemployment", value: "4.76", unit: "%", note: "August 2024", delta: "down 0.56 points on 2023", dir: "down", source: "BPS, Aug 2024" },
      { label: "Labour force", value: "≈152", unit: "million", note: "People working or looking", delta: "about 7.4 million unemployed", dir: "up", source: "BPS, Aug 2024" },
      { label: "Informal work", value: "59.2", unit: "%", note: "Of all workers", delta: "informal work still dominates", dir: "up", source: "BPS, Aug 2024" },
      { label: "Peak, 2020", value: "7.07", unit: "%", note: "Pandemic peak, August 2020", delta: "2.31 points higher than today", dir: "down", source: "BPS, Aug 2020" },
    ])
    + `<section class="card"><h2>Unemployment, 2020–2024</h2>
      <p class="sub">Open unemployment rate, % of labour force, August — BPS</p>
      <canvas class="chart" id="ch-unemp" height="260"></canvas>
      <p class="chart-note">Four straight years of improvement since the pandemic peak.</p></section>
    <section class="card"><h2>Who works where</h2>
      <ul class="facts">
        <li><span class="fact-value">≈152 million</span><span>People in the labour force (August 2024, BPS).</span></li>
        <li><span class="fact-value">59.2% informal</span><span>Own-account workers, casual workers and unpaid family workers — most without formal protection.</span></li>
        <li><span class="fact-value">Youth unemployment</span><span>Young people face far higher joblessness than adults; BPS puts youth unemployment near 16–17%.</span></li>
        <li><span class="fact-value">4.75% (Aug 2026)</span><span>Latest published: unemployment eased further to 4.75% by August 2026 (BPS).</span></li>
      </ul>
      ${sourceLine("BPS Sakernas, August 2024 and August 2026 releases.")}</section>`;
  drawBars(root.querySelector("#ch-unemp"), UNEMPLOYMENT_SERIES, { format: (v) => v.toFixed(2) + "%" });
}

export function renderPoverty(root) {
  root.innerHTML = head("Poverty", "8.57% — the lowest ever recorded",
    "In September 2024, 8.57% of Indonesians — 24.06 million people — lived below the national poverty line. It is the lowest rate since BPS began publishing the series in 1960.",
    "BPS, Profil Kemiskinan di Indonesia, September 2024.")
    + kpiCards([
      { label: "Poverty rate", value: "8.57", unit: "%", note: "September 2024", delta: "down 0.46 points on March 2024", dir: "down", source: "BPS, Sep 2024" },
      { label: "People in poverty", value: "24.06", unit: "million", note: "1.16 million fewer than March 2024", delta: "down 1.84 million on 2023", dir: "down", source: "BPS, Sep 2024" },
      { label: "Poverty line", value: "Rp 595,242", unit: "/month", note: "Per person, September 2024", delta: "about Rp 19,800 a day", dir: "up", source: "BPS, Sep 2024" },
      { label: "Rural poverty", value: "11.34", unit: "%", note: "Urban poverty is 6.66%", delta: "the gap is the story", dir: "up", source: "BPS, Sep 2024" },
    ])
    + `<section class="card"><h2>Poverty rate, 2019–2025</h2>
      <p class="sub">% of population, March each year unless noted — BPS</p>
      <canvas class="chart" id="ch-pov" height="260"></canvas>
      <p class="chart-note">Poverty jumped with the pandemic in 2020–2021, then fell for four straight readings to 8.47% in March 2025.</p></section>
    <div class="grid2">
      <section class="card"><h2>Urban vs rural</h2>
        <p class="sub">September 2024 — BPS</p>
        <canvas class="chart" id="ch-ur" height="260"></canvas>
        <p class="chart-note">Rural poverty (11.34%) runs nearly twice the urban rate (6.66%).</p></section>
      <section class="card"><h2>How poverty is measured</h2>
        <p>BPS uses a cost-of-basic-needs line: the money needed for 2,100 kcal of food a day plus basic non-food needs. Rice, cigarettes, housing and fuel contribute most to the line.</p>
        <p>The World Bank's line for upper-middle-income countries (about $8 a day) counts far more people — over 60% — because it measures a different standard, not a different country.</p>
        ${sourceLine("BPS Profil Kemiskinan September 2024; World Bank (2024).")}</section>
    </div>
    <div class="callout"><p><strong>Latest:</strong> poverty fell further to 8.07% in March 2026 — 22.93 million people (BPS, 5 August 2026).</p></div>`;
  drawLine(root.querySelector("#ch-pov"), POVERTY_SERIES, { format: (v) => v.toFixed(2) + "%" });
  drawHbars(root.querySelector("#ch-ur"), [
    { label: "Rural", value: 11.34 },
    { label: "National", value: 8.57 },
    { label: "Urban", value: 6.66 },
  ], { format: (v) => v.toFixed(2) + "%" });
}

let regionSort = { key: "population", dir: -1 };

export function renderRegions(root) {
  root.innerHTML = head("Regions", "38 provinces, one archipelago",
    "Indonesia spans more than 17,000 islands and 38 provinces. Java holds over half the population on 7% of the land; the largest provinces by people are listed below. Click a column heading to sort.",
    "BPS mid-year population estimates, 2024.")
    + kpiCards([
      { label: "Provinces", value: "38", unit: "", note: "Including 4 in Papua", delta: "514 regencies & cities", dir: "up", source: "BPS, 2024" },
      { label: "Largest province", value: "50.4", unit: "million", note: "West Java", delta: "bigger than Spain", dir: "up", source: "BPS, 2024" },
      { label: "Densest province", value: "16,153", unit: "per km²", note: "Jakarta", delta: "one of the densest places on Earth", dir: "up", source: "BPS, 2024" },
      { label: "Sparsest listed", value: "31", unit: "per km²", note: "East Kalimantan", delta: "home of the new capital, Nusantara", dir: "down", source: "BPS, 2024" },
    ])
    + `<section class="card"><h2>Largest provinces by population</h2>
      <p class="sub">Population in millions; density in people per km² — BPS, 2024. Click a heading to sort.</p>
      <div id="prov-table"></div>
      <p><button id="dl-csv" type="button">Download this table as CSV</button></p>
      ${sourceLine("BPS mid-year estimates 2024; densities computed from BPS land areas. Figures rounded to 0.1 million.")}</section>
    <section class="card"><h2>Java vs the rest</h2>
      <p>Java — West Java, East Java, Central Java, Banten, Jakarta and Yogyakarta — holds about 55% of all Indonesians on roughly 7% of the country's land. That is why national averages often describe Java more than the outer islands, and why BPS publishes every indicator by province too.</p></section>`;
  drawProvinceTable(root.querySelector("#prov-table"));
  root.querySelector("#dl-csv").addEventListener("click", () => {
    const rows = [...PROVINCES].sort((a, b) => (a[regionSort.key] - b[regionSort.key]) * regionSort.dir
      || String(a.name).localeCompare(String(b.name)));
    const csv = ["Province,Capital,Population (millions),Density (per km2)"]
      .concat(rows.map((p) => `${p.name},${p.capital},${p.population.toFixed(1)},${p.density}`))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "indonesia-provinces-2024.csv";
    a.click();
    URL.revokeObjectURL(url);
  });
}

function drawProvinceTable(host) {
  const rows = [...PROVINCES].sort((a, b) => (a[regionSort.key] - b[regionSort.key]) * regionSort.dir
    || String(a.name).localeCompare(String(b.name)));
  const th = (key, label, num) => `<th class="${num ? "num" : ""} ${regionSort.key === key ? (regionSort.dir === 1 ? "sorted-asc" : "sorted-desc") : ""}">
    <button data-sort="${key}">${label}</button></th>`;
  host.innerHTML = `<table class="data"><thead><tr>${th("name", "Province")}${th("capital", "Capital")}${th("population", "Population (m)", true)}${th("density", "Density /km²", true)}</tr></thead>
    <tbody>${rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${p.population.toFixed(1)}</td><td class="num">${p.density.toLocaleString("en-US")}</td></tr>`).join("")}</tbody></table>`;
  host.querySelectorAll("button[data-sort]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (regionSort.key === key) regionSort.dir *= -1;
      else regionSort = { key, dir: key === "name" || key === "capital" ? 1 : -1 };
      drawProvinceTable(host);
    });
  });
}

export function renderAbout(root) {
  root.innerHTML = head("Sources & methods", "How we source every figure",
    "A statistics site is only as good as its sources. This page lists where each number comes from, what it measures, and how to cite it.",
    "NusaData, November 2026.")
    + `<section class="card"><h2>Our sources</h2>
      <ul class="facts">
        <li><span class="fact-value">BPS — Statistics Indonesia</span><span>The national statistics office: GDP, inflation, poverty, unemployment and provincial populations. Releases at bps.go.id.</span></li>
        <li><span class="fact-value">World Bank WDI</span><span>Population, GDP in US dollars, life expectancy, urban share and fertility — comparable across countries.</span></li>
        <li><span class="fact-value">UN World Population Prospects 2024</span><span>Mid-year population estimates and the age structure used for the 2015–2024 series.</span></li>
        <li><span class="fact-value">Bank Indonesia</span><span>The inflation target range (1.5–3.5% for 2024–2026).</span></li>
      </ul></section>
    <section class="card"><h2>Methods in one paragraph each</h2>
      <p><strong>GDP growth</strong> is real (constant-price) growth year on year, as BPS publishes it. <strong>Inflation</strong> is the consumer price index in December against the previous December. <strong>Poverty</strong> counts people below BPS's cost-of-basic-needs line (2,100 kcal plus basic non-food). <strong>Unemployment</strong> is the open unemployment rate from the August labour-force survey (Sakernas). <strong>Population</strong> figures are mid-year estimates.</p>
      <p><strong>Rounding:</strong> figures are shown as published, rounded for display; province populations are rounded to 0.1 million. Where a newer release exists after the reference year, it is noted on the page — never silently swapped in.</p></section>
    <section class="card"><h2>How to cite</h2>
      <p>“NusaData — Indonesia in Numbers (November 2026), figures as cited from BPS, World Bank WDI and UN World Population Prospects 2024.”</p>
      <p class="src">NusaData is an original, independent site. It is not affiliated with BPS, the World Bank or the United Nations; figures are quoted with their sources, not republished as our own.</p></section>
    <section class="card"><h2>About this site</h2>
      <p><strong>Country:</strong> ${esc(COUNTRY.name)} · <strong>Capital:</strong> ${esc(COUNTRY.capital)} · <strong>Currency:</strong> ${esc(COUNTRY.currency)} · <strong>Language:</strong> ${esc(COUNTRY.language)} · <strong>Land area:</strong> ${COUNTRY.landAreaKm2.toLocaleString("en-US")} km² · <strong>Provinces:</strong> ${COUNTRY.provinces} · <strong>Regencies &amp; cities:</strong> ${COUNTRY.regenciesCities}</p></section>`;
}

export const ROUTES = {
  "": renderHome,
  population: renderPopulation,
  economy: renderEconomy,
  prices: renderPrices,
  jobs: renderJobs,
  poverty: renderPoverty,
  regions: renderRegions,
  about: renderAbout,
};
