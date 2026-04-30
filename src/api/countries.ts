import type { Country, CountryDetail } from '../types';

const BASE_URL = 'https://restcountries.com/v3.1';

export async function fetchAllCountries(): Promise<Country[]> {
  const res = await fetch(`${BASE_URL}/all?fields=name,flags`);
  if (!res.ok) throw new Error('Failed to fetch countries');
  const data: Country[] = await res.json();
  return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
}

export async function fetchCountryByName(name: string): Promise<CountryDetail> {
  const res = await fetch(`${BASE_URL}/name/${encodeURIComponent(name)}?fullText=true`);
  if (!res.ok) throw new Error('Country not found');
  const data: CountryDetail[] = await res.json();
  return data[0];
}

export async function fetchCountriesByRegion(region: string): Promise<Country[]> {
  const res = await fetch(`${BASE_URL}/region/${encodeURIComponent(region)}?fields=name,flags`);
  if (!res.ok) throw new Error('Failed to fetch countries by region');
  const data: Country[] = await res.json();
  return data.sort((a, b) => a.name.common.localeCompare(b.name.common));
}
