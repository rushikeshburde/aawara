import { Link } from 'react-router-dom';
import { Menu, X, User, Compass, MapPin } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-indigo-900 text-white p-1.5 rounded-lg">
                <Compass className="w-6 h-6" />
              </div>
              <span className="font-bold text-2xl text-indigo-950 tracking-tight">Aawara</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/tours" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Explore</Link>
            <Link to="/dashboard" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">My Trips</Link>
            <Link to="/operator" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">For Operators</Link>
            <div className="flex items-center gap-4 ml-4">
              <Link to="/login" className="text-slate-600 hover:text-indigo-600 font-medium">Log in</Link>
              <Link to="/signup" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-medium transition-colors shadow-sm shadow-orange-500/20">
                Sign up
              </Link>
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              <Link to="/tours" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">Explore</Link>
              <Link to="/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">My Trips</Link>
              <Link to="/operator" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-indigo-600 hover:bg-slate-50">For Operators</Link>
              <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-2">
                <Link to="/login" className="w-full text-left px-3 py-2 text-base font-medium text-slate-700">Log in</Link>
                <Link to="/signup" className="w-full text-center bg-orange-500 text-white px-3 py-2 rounded-md text-base font-medium">Sign up</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
