import { useEffect, useState } from 'react';
import type { Country, CountryDetail } from '../types';
import { fetchCountryByName } from '../api/countries';

interface CountryModalProps {
  country: Country;
  onClose: () => void;
}

export default function CountryModal({ country, onClose }: CountryModalProps) {
  const [detail, setDetail] = useState<CountryDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    let cancelled = false;
    async function loadDetail() {
      try {
        const data = await fetchCountryByName(country.name.common);
        if (!cancelled) setDetail(data);
      } catch {
        // detail fetch failed — we still show basic info
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadDetail();
    return () => { cancelled = true; };
  }, [country.name.common]);

  const languages = detail?.languages ? Object.values(detail.languages).join(', ') : 'N/A';
  const currencies = detail?.currencies
    ? Object.values(detail.currencies).map(c => `${c.name} (${c.symbol})`).join(', ')
    : 'N/A';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="relative h-52 overflow-hidden rounded-t-2xl">
          <img
            src={country.flags.svg}
            alt={country.flags.alt || `Flag of ${country.name.common}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-700 cursor-pointer transition-colors shadow"
          >
            ✕
          </button>
          <div className="absolute bottom-4 left-5">
            <h2 className="text-2xl font-bold text-white">{country.name.common}</h2>
            {detail && <p className="text-sm text-white/80">{detail.name.official}</p>}
          </div>
        </div>

        <div className="p-6 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-8 h-8 border-3 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
          ) : detail ? (
            <>
              <div className="grid grid-cols-2 gap-4">
                <InfoItem label="Capital" value={detail.capital?.[0] || 'N/A'} />
                <InfoItem label="Region" value={`${detail.region}${detail.subregion ? ` / ${detail.subregion}` : ''}`} />
                <InfoItem label="Population" value={detail.population.toLocaleString()} />
                <InfoItem label="Area" value={`${detail.area.toLocaleString()} km²`} />
                <InfoItem label="Languages" value={languages} />
                <InfoItem label="Currencies" value={currencies} />
                <InfoItem label="Timezones" value={detail.timezones.join(', ')} />
                <InfoItem label="Continents" value={detail.continents.join(', ')} />
              </div>

              {detail.borders && detail.borders.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1.5">Borders</p>
                  <div className="flex flex-wrap gap-1.5">
                    {detail.borders.map(b => (
                      <span key={b} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        {b}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <a
                href={detail.maps.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                📍 View on Google Maps
              </a>
            </>
          ) : (
            <p className="text-sm text-gray-500 text-center py-4">Could not load details.</p>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="text-sm text-gray-900">{value}</p>
    </div>
  );
}
