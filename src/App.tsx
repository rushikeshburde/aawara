import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingAI from './components/FloatingAI';
import Home from './pages/Home';
import TourListing from './pages/TourListing';
import TourDetail from './pages/TourDetail';
import UserDashboard from './pages/UserDashboard';
import OperatorDashboard from './pages/OperatorDashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tours" element={<TourListing />} />
            <Route path="/tours/:id" element={<TourDetail />} />
            <Route path="/checkout/:id" element={<Checkout />} />
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/operator" element={<OperatorDashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
        <FloatingAI />
      </div>
    </Router>
  );
}
