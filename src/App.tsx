import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import TripSidebar from './components/TripSidebar';
import WelcomePage from './pages/WelcomePage';
import CountriesPage from './pages/CountriesPage';

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="min-h-screen flex flex-col bg-gray-50">
          <Header />
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/countries" element={<CountriesPage />} />
          </Routes>
          <TripSidebar />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
