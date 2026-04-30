import { useState, useMemo } from 'react';
import { useCountries } from '../hooks/useCountries';
import { useAppContext } from '../context/AppContext';
import CountryCard from '../components/CountryCard';
import CountryModal from '../components/CountryModal';
import type { Country } from '../types';

const REGIONS = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export default function CountriesPage() {
  const { countries, loading, error, filterByRegion, activeRegion } = useCountries();
  const { favorites } = useAppContext();
  const [search, setSearch] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  const filtered = useMemo(() => {
    let result = countries;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(c => c.name.common.toLowerCase().includes(q));
    }

    if (showFavorites) {
      result = result.filter(c => favorites.includes(c.name.common));
    }

    return result;
  }, [countries, search, showFavorites, favorites]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading countries...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-red-500">
          <p className="text-lg font-semibold mb-2">Failed to load countries</p>
          <p className="text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔎</span>
          <input
            type="text"
            placeholder="Search countries..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-shadow"
          />
        </div>

        <select
          value={activeRegion}
          onChange={e => filterByRegion(e.target.value)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary cursor-pointer"
        >
          {REGIONS.map(r => (
            <option key={r} value={r}>{r === 'All' ? '🌎 All Regions' : r}</option>
          ))}
        </select>

        <button
          onClick={() => setShowFavorites(prev => !prev)}
          className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
            showFavorites
              ? 'bg-amber-50 border-amber-300 text-amber-700'
              : 'bg-white border-gray-200 text-gray-600 hover:border-amber-300 hover:text-amber-600'
          }`}
        >
          ⭐ Favorites {showFavorites ? `(${favorites.length})` : ''}
        </button>
      </div>

      <p className="text-xs text-gray-400 mb-4">{filtered.length} countries found</p>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-5xl mb-4 block">🏜️</span>
          <p className="text-gray-500 font-medium">No countries found</p>
          <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(country => (
            <CountryCard
              key={country.name.common}
              country={country}
              onSelect={setSelectedCountry}
            />
          ))}
        </div>
      )}

      {selectedCountry && (
        <CountryModal
          country={selectedCountry}
          onClose={() => setSelectedCountry(null)}
        />
      )}
    </div>
  );
}
