import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarOpen, setSidebarOpen, tripCountries } = useAppContext();

  const handlePlanTrip = () => {
    if (location.pathname === '/') {
      navigate('/countries');
    }
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-xl font-bold text-gray-900 hover:text-primary transition-colors cursor-pointer"
        >
          <span className="text-2xl">🌍</span>
          <span>WorldTravel</span>
        </button>

        <nav className="flex items-center gap-4">
          <button
            onClick={() => navigate('/countries')}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
          >
            Explore
          </button>
          <button
            onClick={handlePlanTrip}
            className="relative inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm cursor-pointer"
          >
            <span>✈️</span>
            <span>Plan a Trip</span>
            {tripCountries.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {tripCountries.length}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
