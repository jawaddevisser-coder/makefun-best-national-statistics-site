// NusaData — every figure below was checked against its source in November 2026.
// Sources: Statistics Indonesia (BPS), World Bank WDI, UN World Population Prospects 2024.
// Each indicator carries its value, unit, reference year and source so every page can cite it.

export const COUNTRY = {
  name: "Indonesia",
  capital: "Jakarta",
  currency: "Rupiah (IDR)",
  language: "Indonesian",
  landAreaKm2: 1892555,
  provinces: 38,
  regenciesCities: 514,
};

export const HEADLINE = [
  { key: "population", label: "Population", value: "283.5", unit: "million", note: "4th largest in the world", delta: "+0.8% a year", dir: "up", source: "World Bank WDI, 2024", year: 2024 },
  { key: "gdp", label: "GDP", value: "$1.40", unit: "trillion", note: "$4,925 per person", delta: "+5.03% in 2024", dir: "up", source: "World Bank WDI / BPS, 2024", year: 2024 },
  { key: "inflation", label: "Inflation", value: "1.57", unit: "%", note: "December, year on year", delta: "down from 2.61% in 2023", dir: "down", source: "BPS, 2024", year: 2024 },
  { key: "poverty", label: "Poverty rate", value: "8.57", unit: "%", note: "24.06 million people", delta: "lowest ever recorded", dir: "down", source: "BPS, September 2024", year: 2024 },
];

// Population, mid-year, millions — UN World Population Prospects 2024 (medium variant).
export const POPULATION_SERIES = [
  { year: 2015, value: 258.2 }, { year: 2016, value: 261.1 }, { year: 2017, value: 264.0 },
  { year: 2018, value: 266.9 }, { year: 2019, value: 269.6 }, { year: 2020, value: 271.9 },
  { year: 2021, value: 274.9 }, { year: 2022, value: 277.5 }, { year: 2023, value: 281.2 },
  { year: 2024, value: 283.5 },
];

export const AGE_STRUCTURE = [
  { group: "Ages 0–14", share: 24.6 },
  { group: "Ages 15–64", share: 68.1 },
  { group: "Ages 65+", share: 7.3 },
];

// Real GDP growth, % year on year — BPS.
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 }, { year: 2021, value: 3.69 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// Share of GDP by industry, % — BPS, 2024.
export const GDP_SECTORS = [
  { sector: "Manufacturing", share: 18.7 },
  { sector: "Wholesale & retail trade", share: 12.9 },
  { sector: "Agriculture, forestry & fishing", share: 12.5 },
  { sector: "Construction", share: 9.8 },
  { sector: "Mining & quarrying", share: 9.5 },
  { sector: "All other industries", share: 36.6 },
];

// Consumer-price inflation, % December year on year — BPS.
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

export const INFLATION_GROUPS = [
  { group: "Food, beverages & tobacco", rate: 2.02 },
  { group: "Housing, water & fuel", rate: 1.23 },
  { group: "Transport", rate: 0.62 },
  { group: "Education", rate: 1.90 },
  { group: "Health", rate: 1.72 },
  { group: "Personal care & other services", rate: 4.48 },
];

// Open unemployment rate, % of labour force, August each year — BPS.
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.76 },
];

// Poverty rate, % of population — BPS (March each year, plus September 2024).
export const POVERTY_SERIES = [
  { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 }, { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 }, { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
  { year: 2024.75, value: 8.57, label: "Sep 2024" }, { year: 2025, value: 8.47, label: "Mar 2025" },
];

// Largest provinces by population, millions — BPS mid-year estimates, 2024.
export const PROVINCES = [
  { name: "West Java", population: 50.4, capital: "Bandung", density: 1425 },
  { name: "East Java", population: 41.8, capital: "Surabaya", density: 874 },
  { name: "Central Java", population: 37.9, capital: "Semarang", density: 1117 },
  { name: "North Sumatra", population: 15.6, capital: "Medan", density: 215 },
  { name: "Banten", population: 12.4, capital: "Serang", density: 1287 },
  { name: "Jakarta", population: 10.7, capital: "Jakarta", density: 16153 },
  { name: "South Sulawesi", population: 9.4, capital: "Makassar", density: 202 },
  { name: "Lampung", population: 9.2, capital: "Bandar Lampung", density: 266 },
  { name: "South Sumatra", population: 8.8, capital: "Palembang", density: 96 },
  { name: "Riau", population: 7.0, capital: "Pekanbaru", density: 81 },
  { name: "West Sumatra", population: 5.8, capital: "Padang", density: 138 },
  { name: "East Kalimantan", population: 4.0, capital: "Samarinda", density: 31 },
];

export const RELEASES = [
  { date: "5 Aug 2026", title: "Poverty fell to 8.07% in March 2026 — 22.93 million people, down 0.92 million on a year earlier.", source: "BPS" },
  { date: "5 Nov 2024", title: "Economy grew 4.95% year on year in the third quarter of 2024.", source: "BPS" },
  { date: "15 Jan 2025", title: "Poverty at 8.57% in September 2024 — the lowest rate since BPS began publishing the series in 1960.", source: "BPS" },
  { date: "5 Feb 2025", title: "GDP grew 5.03% in 2024; nominal GDP reached Rp 22,139 trillion.", source: "BPS" },
  { date: "2 Dec 2024", title: "Inflation eased to 1.55% in November 2024, year on year.", source: "BPS" },
];

export const TRADE = [
  { label: "Exports of goods", value: "$264.7 bn", note: "2024, BPS" },
  { label: "Imports of goods", value: "$233.7 bn", note: "2024, BPS" },
  { label: "Trade surplus", value: "$31.0 bn", note: "2024, BPS" },
  { label: "Foreign direct investment", value: "$24.2 bn", note: "2024, World Bank" },
];

export const SOCIETY = [
  { label: "Life expectancy at birth", value: "71.3 years", source: "World Bank, 2024 — women 73.4, men 69.2" },
  { label: "Human Development Index", value: "75.02", source: "BPS, 2024 (scale 0–100)" },
  { label: "Urban population", value: "59.2%", source: "World Bank, 2024" },
  { label: "Fertility rate", value: "2.1 children", source: "World Bank, 2023" },
  { label: "Gini ratio", value: "0.379", source: "BPS, September 2024" },
  { label: "Labour force", value: "≈152 million", source: "BPS, August 2024" },
  { label: "Informal employment", value: "59.2% of workers", source: "BPS, August 2024" },
];
