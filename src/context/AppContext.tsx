import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { Country, Trip } from '../types';

interface AppContextType {
  favorites: string[];
  toggleFavorite: (name: string) => void;
  isFavorite: (name: string) => boolean;
  tripCountries: Country[];
  addToTrip: (country: Country) => void;
  removeFromTrip: (name: string) => void;
  clearTrip: () => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  savedTrips: Trip[];
  setSavedTrips: (trips: Trip[]) => void;
  refreshSavedTrips: () => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  });
  const [tripCountries, setTripCountries] = useState<Country[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [savedTrips, setSavedTrips] = useState<Trip[]>([]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = useCallback((name: string) => {
    setFavorites(prev =>
      prev.includes(name) ? prev.filter(c => c !== name) : [...prev, name]
    );
  }, []);

  const isFavorite = useCallback(
    (name: string) => favorites.includes(name),
    [favorites]
  );

  const addToTrip = useCallback((country: Country) => {
    setTripCountries(prev => {
      if (prev.some(c => c.name.common === country.name.common)) return prev;
      return [...prev, country];
    });
  }, []);

  const removeFromTrip = useCallback((name: string) => {
    setTripCountries(prev => prev.filter(c => c.name.common !== name));
  }, []);

  const clearTrip = useCallback(() => {
    setTripCountries([]);
  }, []);

  const refreshSavedTrips = useCallback(async () => {
    try {
      const res = await fetch('/api/trips');
      if (res.ok) {
        const data = await res.json();
        setSavedTrips(data);
      }
    } catch {
      // backend may not be running
    }
  }, []);

  useEffect(() => {
    refreshSavedTrips();
  }, [refreshSavedTrips]);

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        tripCountries,
        addToTrip,
        removeFromTrip,
        clearTrip,
        sidebarOpen,
        setSidebarOpen,
        savedTrips,
        setSavedTrips,
        refreshSavedTrips,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
