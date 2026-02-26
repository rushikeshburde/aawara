import { Link } from 'react-router-dom';
import { Compass, Twitter, Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-indigo-950 text-slate-300 py-12 border-t border-indigo-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <Compass className="w-6 h-6 text-orange-500" />
              <span className="font-bold text-2xl tracking-tight">Aawara</span>
            </Link>
            <p className="text-sm text-indigo-200">
              India's First AI-Powered Tour Marketplace. Discover, plan, and book your next adventure in minutes.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-indigo-300 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-indigo-300 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-indigo-300 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/tours" className="hover:text-orange-400 transition-colors">All Tours</Link></li>
              <li><Link to="/tours?dest=manali" className="hover:text-orange-400 transition-colors">Manali</Link></li>
              <li><Link to="/tours?dest=goa" className="hover:text-orange-400 transition-colors">Goa</Link></li>
              <li><Link to="/tours?dest=kerala" className="hover:text-orange-400 transition-colors">Kerala</Link></li>
              <li><Link to="/tours?dest=rajasthan" className="hover:text-orange-400 transition-colors">Rajasthan</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Trust & Safety</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@aawara.com</li>
              <li>1-800-AAWARA</li>
              <li className="pt-4">
                <p className="mb-2">Subscribe to our newsletter</p>
                <div className="flex">
                  <input type="email" placeholder="Email address" className="bg-indigo-900 border border-indigo-800 rounded-l-md px-3 py-2 w-full focus:outline-none focus:border-orange-500 text-white placeholder-indigo-400 text-sm" />
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-r-md text-sm font-medium transition-colors">
                    Subscribe
                  </button>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-indigo-900 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-indigo-400">
          <p>&copy; {new Date().getFullYear()} Aawara Travel Technologies. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <span>INR (₹)</span>
            <span>English (IN)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
