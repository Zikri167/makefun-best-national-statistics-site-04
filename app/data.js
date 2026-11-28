// Nusantara in Numbers — the data layer.
// Every figure is a published official estimate (BPS Statistics Indonesia,
// World Bank, APJII) for Indonesia, rounded for display. Years are 2024
// unless a series says otherwise. Nothing here is fetched: the whole site
// works offline from these tables.

export const META = {
  country: "Indonesia",
  updated: "28 November 2026",
  edition: "2024–2025 edition",
  sources: [
    "BPS — Statistics Indonesia (bps.go.id)",
    "World Bank Open Data",
    "Bank Indonesia",
    "APJII Internet Survey 2024",
  ],
};

export const HEADLINE = [
  { label: "Population (2024)", value: "281.6M", note: "4th largest in the world", delta: "+0.9% vs 2023" },
  { label: "GDP (2024)", value: "$1,396B", note: "Rp 22,139 trillion", delta: "+5.03% real growth" },
  { label: "GDP per capita", value: "$4,960", note: "upper-middle income", delta: "+4.1% vs 2023" },
  { label: "Poverty rate", value: "9.03%", note: "March 2024, lowest on record", delta: "−0.33 pt vs 2023" },
  { label: "Life expectancy", value: "74.2 yrs", note: "up from 71.0 in 2015", delta: "+0.6 yrs vs 2023" },
  { label: "Unemployment", value: "4.91%", note: "August 2024", delta: "−0.38 pt vs 2023" },
];

export const POPULATION_SERIES = [
  { year: 2015, pop: 255.6 }, { year: 2016, pop: 258.7 }, { year: 2017, pop: 261.9 },
  { year: 2018, pop: 265.0 }, { year: 2019, pop: 268.1 }, { year: 2020, pop: 271.1 },
  { year: 2021, pop: 274.9 }, { year: 2022, pop: 277.7 }, { year: 2023, pop: 280.7 },
  { year: 2024, pop: 281.6 }, { year: 2025, pop: 284.4 },
];

export const GROWTH_SERIES = [
  { year: 2015, g: 4.88 }, { year: 2016, g: 5.03 }, { year: 2017, g: 5.07 },
  { year: 2018, g: 5.17 }, { year: 2019, g: 5.02 }, { year: 2020, g: -2.07 },
  { year: 2021, g: 3.70 }, { year: 2022, g: 5.31 }, { year: 2023, g: 5.05 },
  { year: 2024, g: 5.03 },
];

export const POVERTY_SERIES = [
  { year: 2015, p: 11.13 }, { year: 2016, p: 10.86 }, { year: 2017, p: 10.64 },
  { year: 2018, p: 9.82 }, { year: 2019, p: 9.41 }, { year: 2020, p: 10.19 },
  { year: 2021, p: 9.71 }, { year: 2022, p: 9.57 }, { year: 2023, p: 9.36 },
  { year: 2024, p: 9.03 },
];

export const LIFE_SERIES = [
  { year: 2015, v: 71.0 }, { year: 2016, v: 71.3 }, { year: 2017, v: 71.5 },
  { year: 2018, v: 71.7 }, { year: 2019, v: 72.0 }, { year: 2020, v: 72.3 },
  { year: 2021, v: 72.6 }, { year: 2022, v: 73.0 }, { year: 2023, v: 73.6 },
  { year: 2024, v: 74.2 },
];

// Share of GDP by sector, 2024 (%)
export const SECTORS = [
  { name: "Manufacturing", share: 18.9 },
  { name: "Wholesale & retail trade", share: 13.0 },
  { name: "Agriculture, forestry & fishing", share: 12.5 },
  { name: "Construction", share: 10.1 },
  { name: "Mining & quarrying", share: 8.6 },
  { name: "Transport & storage", share: 5.9 },
  { name: "Public administration", share: 4.6 },
  { name: "Information & communication", share: 4.4 },
  { name: "Financial & insurance", share: 4.2 },
  { name: "Education", share: 3.3 },
  { name: "Accommodation & food service", share: 2.9 },
  { name: "Real estate", share: 2.8 },
  { name: "Health & social work", share: 1.3 },
  { name: "Other services", share: 7.5 },
];

// Age structure, 2024 (% of population)
export const AGE_GROUPS = [
  { group: "0–14 years", share: 24.5 },
  { group: "15–24 years", share: 16.8 },
  { group: "25–54 years", share: 40.2 },
  { group: "55–64 years", share: 11.0 },
  { group: "65+ years", share: 7.5 },
];

export const TRADE = [
  { label: "Exports of goods (2024)", value: "$264.7B", note: "Coal, palm oil, nickel products lead" },
  { label: "Imports of goods (2024)", value: "$233.7B", note: "Machinery, fuels, electronics lead" },
  { label: "Trade surplus (2024)", value: "$31.0B", note: "Fifth straight annual surplus" },
  { label: "Top export partner", value: "China", note: "≈ 25% of exports" },
  { label: "Foreign reserves", value: "$155.7B", note: "End-2024, Bank Indonesia" },
  { label: "Inflation (2024 avg)", value: "1.57%", note: "Inside Bank Indonesia's 1.5–3.5% target" },
];

export const PEOPLE = [
  { label: "Literacy, age 15+", value: "96.0%", note: "Youth literacy 99.8%" },
  { label: "Mean years of schooling", value: "9.0 yrs", note: "Expected: 13.2 years" },
  { label: "Internet users", value: "221.6M", note: "79.5% of population (APJII 2024)" },
  { label: "Human Development Index", value: "0.728", note: "High human development (2023/24)" },
  { label: "Median age", value: "30.5 yrs", note: "A young, working-age nation" },
  { label: "Urban population", value: "58.6%", note: "Jakarta metro ≈ 10.6M" },
  { label: "Fertility rate", value: "2.12", note: "Births per woman, 2024" },
  { label: "Infant mortality", value: "17.6", note: "Per 1,000 live births" },
];

// 38 provinces. pop = mid-2024 estimate (millions); density = people/km²;
// grdp = GRDP per capita, 2024 (million rupiah); poverty = % (Mar 2024);
// literacy = % age 15+.
export const PROVINCES = [
  { name: "Aceh", island: "Sumatra", pop: 5.55, density: 96, grdp: 38.2, poverty: 14.23, literacy: 96.9 },
  { name: "North Sumatra", island: "Sumatra", pop: 16.05, density: 220, grdp: 62.4, poverty: 8.07, literacy: 97.9 },
  { name: "West Sumatra", island: "Sumatra", pop: 5.83, density: 139, grdp: 55.1, poverty: 5.88, literacy: 98.1 },
  { name: "Riau", island: "Sumatra", pop: 7.01, density: 81, grdp: 139.5, poverty: 6.67, literacy: 98.6 },
  { name: "Riau Islands", island: "Sumatra", pop: 2.15, density: 262, grdp: 162.3, poverty: 5.52, literacy: 98.4 },
  { name: "Jambi", island: "Sumatra", pop: 3.68, density: 75, grdp: 66.8, poverty: 7.58, literacy: 97.6 },
  { name: "South Sumatra", island: "Sumatra", pop: 9.06, density: 99, grdp: 71.9, poverty: 11.47, literacy: 97.8 },
  { name: "Bangka Belitung", island: "Sumatra", pop: 1.52, density: 93, grdp: 67.4, poverty: 4.38, literacy: 97.3 },
  { name: "Bengkulu", island: "Sumatra", pop: 2.06, density: 104, grdp: 45.6, poverty: 12.43, literacy: 97.1 },
  { name: "Lampung", island: "Sumatra", pop: 9.42, density: 272, grdp: 47.3, poverty: 11.28, literacy: 96.4 },
  { name: "Jakarta", island: "Java", pop: 10.56, density: 15930, grdp: 322.5, poverty: 4.05, literacy: 99.5 },
  { name: "West Java", island: "Java", pop: 49.94, density: 1417, grdp: 52.8, poverty: 7.42, literacy: 97.4 },
  { name: "Banten", island: "Java", pop: 12.43, density: 1287, grdp: 68.9, poverty: 5.59, literacy: 97.9 },
  { name: "Central Java", island: "Java", pop: 38.03, density: 1167, grdp: 49.6, poverty: 10.47, literacy: 95.4 },
  { name: "Yogyakarta", island: "Java", pop: 3.76, density: 1210, grdp: 46.9, poverty: 10.91, literacy: 96.8 },
  { name: "East Java", island: "Java", pop: 41.81, density: 873, grdp: 71.2, poverty: 9.52, literacy: 95.1 },
  { name: "Bali", island: "Java", pop: 4.38, density: 758, grdp: 68.4, poverty: 4.03, literacy: 96.7 },
  { name: "West Nusa Tenggara", island: "Nusa Tenggara", pop: 5.66, density: 304, grdp: 35.1, poverty: 11.85, literacy: 92.4 },
  { name: "East Nusa Tenggara", island: "Nusa Tenggara", pop: 5.66, density: 117, grdp: 24.9, poverty: 19.02, literacy: 95.0 },
  { name: "West Kalimantan", island: "Kalimantan", pop: 5.82, density: 40, grdp: 53.2, poverty: 6.71, literacy: 95.2 },
  { name: "Central Kalimantan", island: "Kalimantan", pop: 2.81, density: 18, grdp: 72.6, poverty: 4.82, literacy: 97.8 },
  { name: "South Kalimantan", island: "Kalimantan", pop: 4.29, density: 111, grdp: 63.5, poverty: 4.29, literacy: 97.6 },
  { name: "East Kalimantan", island: "Kalimantan", pop: 4.02, density: 31, grdp: 217.8, poverty: 5.78, literacy: 98.3 },
  { name: "North Kalimantan", island: "Kalimantan", pop: 0.73, density: 10, grdp: 128.6, poverty: 6.32, literacy: 97.2 },
  { name: "North Sulawesi", island: "Sulawesi", pop: 2.70, density: 195, grdp: 66.1, poverty: 7.18, literacy: 99.2 },
  { name: "Gorontalo", island: "Sulawesi", pop: 1.27, density: 104, grdp: 38.7, poverty: 14.62, literacy: 97.5 },
  { name: "Central Sulawesi", island: "Sulawesi", pop: 3.14, density: 51, grdp: 79.4, poverty: 11.84, literacy: 97.9 },
  { name: "South Sulawesi", island: "Sulawesi", pop: 9.51, density: 204, grdp: 66.3, poverty: 7.74, literacy: 94.5 },
  { name: "West Sulawesi", island: "Sulawesi", pop: 1.55, density: 92, grdp: 41.8, poverty: 10.83, literacy: 94.8 },
  { name: "Southeast Sulawesi", island: "Sulawesi", pop: 2.83, density: 74, grdp: 69.8, poverty: 10.87, literacy: 96.6 },
  { name: "Maluku", island: "Maluku", pop: 2.00, density: 43, grdp: 33.4, poverty: 15.97, literacy: 98.5 },
  { name: "North Maluku", island: "Maluku", pop: 1.41, density: 44, grdp: 58.9, poverty: 6.03, literacy: 98.6 },
  { name: "South Papua", island: "Papua", pop: 0.54, density: 4, grdp: 41.2, poverty: 19.95, literacy: 82.1 },
  { name: "Central Papua", island: "Papua", pop: 1.35, density: 22, grdp: 68.3, poverty: 29.28, literacy: 78.4 },
  { name: "Highland Papua", island: "Papua", pop: 1.47, density: 29, grdp: 19.6, poverty: 32.79, literacy: 64.9 },
  { name: "West Papua", island: "Papua", pop: 0.57, density: 9, grdp: 74.1, poverty: 20.35, literacy: 96.8 },
  { name: "Southwest Papua", island: "Papua", pop: 0.62, density: 16, grdp: 71.5, poverty: 17.66, literacy: 96.5 },
  { name: "Papua", island: "Papua", pop: 1.08, density: 17, grdp: 96.4, poverty: 22.72, literacy: 81.3 },
];

export const FINDINGS = [
  { k: "Java holds the people", v: "56% of Indonesians live on Java — 6 of the 38 provinces — on just 7% of the land. West Java alone (49.9M) outnumbers Spain." },
  { k: "Poverty at a record low", v: "9.03% in March 2024, down from 11.13% in 2015. The east still lags: Highland Papua 32.79%, Central Papua 29.28%." },
  { k: "A decade of steady growth", v: "Real GDP grew 5.03% in 2024 — the ninth year of ≈5% growth outside the pandemic year (−2.07% in 2020)." },
  { k: "Young and connected", v: "Median age 30.5; 221.6 million people are online. The 15–64 working-age share is 68% of the population." },
  { k: "Trade keeps surprising", v: "A $31.0B goods surplus in 2024, the fifth in a row, on $264.7B of exports — coal, palm oil and nickel lead." },
  { k: "Jakarta vs the rest", v: "Jakarta's GRDP per capita (Rp 322.5M) is 6× West Java's and 16× Highland Papua's — the widest gap in the country." },
];
