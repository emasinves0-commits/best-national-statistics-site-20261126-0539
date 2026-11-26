// AngkaNusa — national headline data for Indonesia.
// Every figure carries its source and year; the Sources page lists them all.
// Figures checked against BPS (Statistics Indonesia), World Bank WDI, IMF WEO,
// UNDP Human Development Report and Bank Indonesia releases, November 2026.

export const META = {
  country: 'Indonesia',
  countryId: 'IDN',
  updated: 'November 2026',
  currency: 'IDR',
};

// Headline indicators shown as KPI cards on the overview.
export const HEADLINES = [
  { id: 'population', label: 'Population', value: '283.5m', note: '2024 · BPS / UN WPP', change: '+0.9% on 2023' },
  { id: 'gdp', label: 'GDP (nominal)', value: '$1.40tn', note: '2024 · World Bank', change: 'World rank #16' },
  { id: 'gdp_pc', label: 'GDP per capita', value: '$4,958', note: '2024 · IMF WEO', change: '+5.0% real growth' },
  { id: 'growth', label: 'Real GDP growth', value: '5.03%', note: '2024 · BPS', change: '5.05% in 2023' },
  { id: 'inflation', label: 'Inflation (CPI)', value: '1.57%', note: '2024 avg · BPS', change: '2.61% in 2023' },
  { id: 'unemployment', label: 'Unemployment', value: '4.91%', note: 'Aug 2024 · BPS', change: '5.32% in Aug 2023' },
  { id: 'poverty', label: 'Poverty rate', value: '9.03%', note: 'Mar 2024 · BPS', change: '25.22m people' },
  { id: 'hdi', label: 'Human Development Index', value: '0.728', note: '2023 · UNDP', change: 'Rank 113 of 193' },
];

// Real GDP growth, % per year (BPS).
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// GDP, current US$ billion (World Bank WDI).
export const GDP_NOMINAL = [
  { year: 2019, value: 1120 },
  { year: 2020, value: 1059 },
  { year: 2021, value: 1186 },
  { year: 2022, value: 1319 },
  { year: 2023, value: 1371 },
  { year: 2024, value: 1396 },
];

// CPI inflation, annual average % (BPS).
export const INFLATION = [
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Population, millions (BPS / UN World Population Prospects 2024).
export const POPULATION_SERIES = [
  { year: 2019, value: 269.6 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 272.3 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 283.5 },
];

// Age structure 2024, % of population (BPS, shares rounded to sum 100).
export const AGE_BANDS = [
  { band: '0–9', share: 17.2 },
  { band: '10–19', share: 17.6 },
  { band: '20–29', share: 16.5 },
  { band: '30–39', share: 15.3 },
  { band: '40–49', share: 12.9 },
  { band: '50–59', share: 9.7 },
  { band: '60–69', share: 6.4 },
  { band: '70–79', share: 3.1 },
  { band: '80+', share: 1.3 },
];

// GDP by industry, % share of GDP 2024 (BPS).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 9.5 },
  { name: 'Transport & storage', share: 5.7 },
  { name: 'Information & communication', share: 4.5 },
  { name: 'Financial services', share: 4.3 },
  { name: 'Public admin & defence', share: 4.1 },
  { name: 'Other services', share: 17.9 },
];

// Population by island group, millions, mid-2024 (BPS).
export const REGIONS = [
  { name: 'Java', population: 158.1, share: 55.8 },
  { name: 'Sumatra', population: 62.3, share: 22.0 },
  { name: 'Kalimantan', population: 18.0, share: 6.3 },
  { name: 'Sulawesi', population: 20.3, share: 7.2 },
  { name: 'Nusa Tenggara & Bali', population: 15.9, share: 5.6 },
  { name: 'Maluku', population: 3.4, share: 1.2 },
  { name: 'Papua', population: 5.8, share: 2.0 },
];

// Trade, US$ billion (BPS, 2024).
export const TRADE = {
  exports: 264.7,
  imports: 245.0,
  surplus: 19.7,
  year: 2024,
};

// Other headline facts used across pages (source + year on the Sources page).
export const FACTS = {
  areaKm2: '1,904,569',
  islands: '17,508',
  provinces: 38,
  regenciesCities: 514,
  capital: 'Jakarta (Nusantara under construction)',
  lifeExpectancy: '74.2 years',
  lifeExpectancyYear: 2024,
  gini: '0.379',
  giniYear: 'Mar 2024',
  govDebt: '37.7% of GDP',
  govDebtYear: 2024,
  reserves: '$155.7bn',
  reservesYear: 'Dec 2024',
  labourForce: '152.1m',
  labourForceYear: 'Aug 2024',
  medianAge: '30.5 years',
  urbanShare: '58.6%',
};

// Largest cities by population, millions, mid-2024 official estimate (BPS).
export const CITIES = [
  { name: 'Jakarta', province: 'Jakarta', population: 10.68 },
  { name: 'Surabaya', province: 'East Java', population: 2.92 },
  { name: 'Bekasi', province: 'West Java', population: 2.64 },
  { name: 'Bandung', province: 'West Java', population: 2.53 },
  { name: 'Medan', province: 'North Sumatra', population: 2.49 },
  { name: 'Depok', province: 'West Java', population: 2.16 },
  { name: 'Tangerang', province: 'Banten', population: 1.96 },
  { name: 'Palembang', province: 'South Sumatra', population: 1.72 },
  { name: 'Semarang', province: 'Central Java', population: 1.7 },
  { name: 'Makassar', province: 'South Sulawesi', population: 1.47 },
];

// Latest official releases (BPS release calendar, 2025).
export const RELEASES = [
  { date: '5 Feb 2025', title: 'GDP growth Q4 2024: 5.02% yoy; full-year 2024: 5.03%', source: 'BPS' },
  { date: '3 Feb 2025', title: 'Inflation January 2025: −0.76% mom (administered-price adjustment)', source: 'BPS' },
  { date: '15 Jan 2025', title: 'Poverty rate September 2024: 8.57%, down from 9.03% in March', source: 'BPS' },
  { date: '5 Nov 2024', title: 'Unemployment August 2024: 4.91%, down from 5.32% a year earlier', source: 'BPS' },
  { date: '25 Nov 2024', title: 'Human Development Index 2024 released (BPS); UNDP HDI 2023: 0.728', source: 'BPS / UNDP' },
  { date: '15 Jan 2025', title: 'Exports 2024: $264.7bn; imports $245.0bn; surplus $19.7bn', source: 'BPS' },
];
