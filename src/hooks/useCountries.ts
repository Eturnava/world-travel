import { useState, useEffect, useCallback } from 'react';
import type { Country } from '../types';
import { fetchAllCountries, fetchCountriesByRegion } from '../api/countries';

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [allCountries, setAllCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeRegion, setActiveRegion] = useState('All');

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const data = await fetchAllCountries();
        if (!cancelled) {
          setAllCountries(data);
          setCountries(data);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unknown error');
          setLoading(false);
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filterByRegion = useCallback(async (region: string) => {
    setActiveRegion(region);
    if (region === 'All') {
      setCountries(allCountries);
      return;
    }
    try {
      setLoading(true);
      const data = await fetchCountriesByRegion(region);
      setCountries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [allCountries]);

  return { countries, allCountries, loading, error, filterByRegion, activeRegion };
}
