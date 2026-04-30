import { useNavigate } from 'react-router-dom';

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 bg-gradient-to-br from-blue-50 via-white to-amber-50 min-h-[calc(100vh-4rem)]">
      <div className="max-w-2xl text-center">
        <span className="text-7xl mb-6 block animate-bounce">🌍</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Explore the World
        </h1>
        <p className="text-lg text-gray-600 mb-3 leading-relaxed">
          Discover countries from every corner of the globe, save your favorites,
          and plan your dream trip - all in one place.
        </p>

        <div className="bg-white/70 backdrop-blur rounded-2xl p-6 mb-8 border border-gray-100 shadow-sm text-left space-y-3">
          <h2 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-2">
            How it works
          </h2>
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">1</span>
            <p className="text-sm text-gray-600">
              <strong className="text-gray-800">Browse & Search</strong> - Explore 250+ countries, search by name, or filter by continent.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">2</span>
            <p className="text-sm text-gray-600">
              <strong className="text-gray-800">Favorite</strong> - Star the countries you love for quick access later.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="shrink-0 w-7 h-7 bg-primary/10 text-primary rounded-full flex items-center justify-center text-sm font-bold">3</span>
            <p className="text-sm text-gray-600">
              <strong className="text-gray-800">Plan a Trip</strong> - Drag & drop countries into your trip planner and save your route.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/countries')}
          className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-3.5 rounded-xl text-base font-semibold transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 cursor-pointer"
        >
          🧭 Explore Places
        </button>
      </div>
    </div>
  );
}
