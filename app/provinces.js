// AngkaNusa — the 38 provinces of Indonesia.
// Population: BPS mid-2024 estimates, millions (one decimal).
// Capitals and island groups as officially listed. Shares are computed
// against the 2024 national population of 283.5 million.

export const NATIONAL_POPULATION = 283.5;

export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', population: 5.5 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', population: 15.6 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', population: 5.8 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', population: 6.7 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', population: 2.2 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', population: 3.7 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', population: 8.8 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', region: 'Sumatra', population: 1.5 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', population: 2.1 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', population: 9.4 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', population: 11.1 },
  { name: 'West Java', capital: 'Bandung', region: 'Java', population: 50.3 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', population: 37.9 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', population: 3.8 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', population: 41.8 },
  { name: 'Banten', capital: 'Serang', region: 'Java', population: 11.8 },
  { name: 'Bali', capital: 'Denpasar', region: 'Nusa Tenggara & Bali', population: 4.4 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Nusa Tenggara & Bali', population: 5.6 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Nusa Tenggara & Bali', population: 5.6 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', population: 5.7 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', population: 2.7 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', region: 'Kalimantan', population: 4.2 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', population: 3.9 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', population: 0.7 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', population: 2.7 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', population: 3.1 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', population: 9.5 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', population: 2.8 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', population: 1.2 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', population: 1.6 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku', population: 1.9 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku', population: 1.4 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Papua', population: 0.6 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Papua', population: 0.6 },
  { name: 'Papua', capital: 'Jayapura', region: 'Papua', population: 1.1 },
  { name: 'Central Papua', capital: 'Nabire', region: 'Papua', population: 1.4 },
  { name: 'Highland Papua', capital: 'Wamena', region: 'Papua', population: 1.5 },
  { name: 'South Papua', capital: 'Merauke', region: 'Papua', population: 0.5 },
];

export const REGIONS = [
  'Sumatra',
  'Java',
  'Kalimantan',
  'Sulawesi',
  'Nusa Tenggara & Bali',
  'Maluku',
  'Papua',
];

export function shareOfNational(population) {
  return (population / NATIONAL_POPULATION) * 100;
}

export function findProvince(name) {
  const lower = decodeURIComponent(name).toLowerCase();
  return PROVINCES.find((p) => p.name.toLowerCase() === lower);
}
