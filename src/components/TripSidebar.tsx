import { useState, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import type { Country, Trip } from '../types';

export default function TripSidebar() {
  const {
    sidebarOpen,
    setSidebarOpen,
    tripCountries,
    removeFromTrip,
    clearTrip,
    addToTrip,
    savedTrips,
    refreshSavedTrips,
  } = useAppContext();
  const [tripName, setTripName] = useState('');
  const [saving, setSaving] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      try {
        const data = e.dataTransfer.getData('application/json');
        if (data) {
          const country: Country = JSON.parse(data);
          addToTrip(country);
        }
      } catch {
        // ignore invalid data
      }
    },
    [addToTrip]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleSave = async () => {
    if (tripCountries.length === 0) return;
    setSaving(true);
    try {
      const trip: Omit<Trip, 'id'> = {
        name: tripName.trim() || `Trip ${new Date().toLocaleDateString()}`,
        countries: tripCountries,
        createdAt: new Date().toISOString(),
      };
      const res = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trip),
      });
      if (res.ok) {
        await refreshSavedTrips();
        clearTrip();
        setTripName('');
      }
    } catch {
      alert('Failed to save trip. Make sure the backend server is running.');
    } finally {
      setSaving(false);
    }
  };

  if (!sidebarOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/20 z-40 lg:hidden"
        onClick={() => setSidebarOpen(false)}
      />
      <aside className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col border-l border-gray-200 animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">✈️ Plan a Trip</h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500 cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex border-b border-gray-100">
          <button
            onClick={() => setShowSaved(false)}
            className={`flex-1 py-2.5 text-sm font-medium transition-colors cursor-pointer ${!showSaved ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Current Trip
          </button>
          {savedTrips.length > 0 && (
            <button
              onClick={() => setShowSaved(true)}
              className={`flex-1 py-2.5 text-sm font-medium transition-colors cursor-pointer ${showSaved ? 'text-primary border-b-2 border-primary' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Saved Trips ({savedTrips.length})
            </button>
          )}
        </div>

        {showSaved ? (
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {savedTrips.map((trip) => (
              <div key={trip.id} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                <h4 className="font-semibold text-sm text-gray-900 mb-1">{trip.name}</h4>
                <p className="text-xs text-gray-400 mb-2">
                  {new Date(trip.createdAt).toLocaleDateString()} · {trip.countries.length} countries
                </p>
                <div className="flex flex-wrap gap-1">
                  {trip.countries.map((c) => (
                    <span
                      key={c.name.common}
                      className="inline-flex items-center gap-1 text-xs bg-white border border-gray-200 px-2 py-0.5 rounded-full"
                    >
                      <img src={c.flags.svg} alt="" className="w-3.5 h-2.5 rounded-sm object-cover" />
                      {c.name.common}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`flex-1 overflow-y-auto p-4 transition-colors ${dragOver ? 'bg-primary/5' : ''}`}
            >
              {tripCountries.length === 0 ? (
                <div className={`h-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed rounded-xl transition-colors ${dragOver ? 'border-primary bg-primary/5' : 'border-gray-200'}`}>
                  <span className="text-4xl mb-3">🗺️</span>
                  <p className="text-sm font-medium text-gray-600 mb-1">Drag countries here</p>
                  <p className="text-xs text-gray-400">
                    Or click "Add to Trip" on any country card
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {tripCountries.map((country, idx) => (
                    <div
                      key={country.name.common}
                      className="flex items-center gap-3 bg-gray-50 rounded-lg p-2.5 border border-gray-100 group"
                    >
                      <span className="text-xs font-bold text-gray-300 w-5">{idx + 1}</span>
                      <img
                        src={country.flags.svg}
                        alt=""
                        className="w-8 h-5 rounded object-cover shadow-sm"
                      />
                      <span className="flex-1 text-sm font-medium text-gray-800 truncate">
                        {country.name.common}
                      </span>
                      <button
                        onClick={() => removeFromTrip(country.name.common)}
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all cursor-pointer text-sm"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {tripCountries.length > 0 && (
              <div className="p-4 border-t border-gray-100 space-y-2">
                <input
                  type="text"
                  value={tripName}
                  onChange={e => setTripName(e.target.value)}
                  placeholder="Trip name (optional)"
                  className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="w-full bg-primary hover:bg-primary-dark text-white text-sm font-medium py-2.5 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                >
                  {saving ? 'Saving...' : '💾 Save Trip'}
                </button>
                <button
                  onClick={clearTrip}
                  className="w-full text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer py-1"
                >
                  Clear all
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </>
  );
}
