import type { Country } from '../types';
import { useAppContext } from '../context/AppContext';

interface CountryCardProps {
  country: Country;
  onSelect: (country: Country) => void;
}

export default function CountryCard({ country, onSelect }: CountryCardProps) {
  const { isFavorite, toggleFavorite, addToTrip, sidebarOpen } = useAppContext();
  const fav = isFavorite(country.name.common);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('application/json', JSON.stringify(country));
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-grab active:cursor-grabbing"
    >
      <div
        className="relative h-40 overflow-hidden cursor-pointer"
        onClick={() => onSelect(country)}
      >
        <img
          src={country.flags.svg}
          alt={country.flags.alt || `Flag of ${country.name.common}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            className="font-semibold text-gray-900 text-sm leading-tight cursor-pointer hover:text-primary transition-colors"
            onClick={() => onSelect(country)}
          >
            {country.name.common}
          </h3>
          <button
            onClick={(e) => { e.stopPropagation(); toggleFavorite(country.name.common); }}
            className="shrink-0 text-lg cursor-pointer hover:scale-125 transition-transform"
            title={fav ? 'Remove from favorites' : 'Add to favorites'}
          >
            {fav ? '⭐' : '☆'}
          </button>
        </div>

        {sidebarOpen && (
          <button
            onClick={(e) => { e.stopPropagation(); addToTrip(country); }}
            className="mt-3 w-full text-xs font-medium bg-primary/10 text-primary hover:bg-primary hover:text-white py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            + Add to Trip
          </button>
        )}
      </div>
    </div>
  );
}
