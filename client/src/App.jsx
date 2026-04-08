import { Routes, Route } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Chatbot from './components/ai/Chatbot';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import SearchResults from './pages/SearchResults';
import FlightDetail from './pages/FlightDetail';
import HotelDetail from './pages/HotelDetail';
import BusDetail from './pages/BusDetail';
import Checkout from './pages/Checkout';
import BookingConfirmation from './pages/BookingConfirmation';
import Dashboard from './pages/Dashboard';
import TripPlanner from './pages/TripPlanner';

// Pages that should NOT show the standard Navbar/Footer
const NO_LAYOUT_PAGES = ['/login', '/register'];

const App = () => {
  const path = window.location.pathname;
  const showLayout = !NO_LAYOUT_PAGES.includes(path);

  return (
    <div className="flex flex-col min-h-screen">
      {showLayout && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/flights/:id" element={<FlightDetail />} />
          <Route path="/hotels/:id" element={<HotelDetail />} />
          <Route path="/buses/:id" element={<BusDetail />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trip-planner" element={<TripPlanner />} />
          <Route path="*" element={
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
              <div className="text-8xl mb-6">✈️</div>
              <h1 className="text-4xl font-black text-white mb-3">404 - Page Not Found</h1>
              <p className="text-slate-400 mb-8">The page you're looking for doesn't exist.</p>
              <a href="/" className="btn-primary">Back to Home</a>
            </div>
          } />
        </Routes>
      </main>
      {showLayout && <Footer />}
      <Chatbot />
    </div>
  );
};

export default App;
