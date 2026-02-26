import { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Star, MapPin, Clock, IndianRupee, Sparkles, ShieldCheck, ChevronDown, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TourListing() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(50000);

  const tours = [
    {
      id: 1,
      title: "Magical Manali & Rohtang Pass",
      operator: "Himalayan Adventures",
      image: "https://picsum.photos/seed/manalitour/800/600",
      price: 14999,
      duration: "5 Days / 4 Nights",
      rating: 4.8,
      reviews: 124,
      highlights: ["Snow Activities", "Solang Valley", "Rohtang Pass"],
      aiRecommended: true,
      verified: true
    },
    {
      id: 2,
      title: "Goa Beach & Party Experience",
      operator: "Coastal Tours",
      image: "https://picsum.photos/seed/goatour/800/600",
      price: 9999,
      duration: "4 Days / 3 Nights",
      rating: 4.6,
      reviews: 89,
      highlights: ["Water Sports", "Nightlife", "South Goa Tour"],
      aiRecommended: false,
      verified: true
    },
    {
      id: 3,
      title: "Royal Rajasthan Heritage Tour",
      operator: "Desert Safaris",
      image: "https://picsum.photos/seed/rajasthantour/800/600",
      price: 22500,
      duration: "7 Days / 6 Nights",
      rating: 4.9,
      reviews: 210,
      highlights: ["Jaipur Forts", "Udaipur Lakes", "Jaisalmer Desert"],
      aiRecommended: true,
      verified: true
    },
    {
      id: 4,
      title: "Kerala Backwaters & Munnar",
      operator: "Gods Own Travels",
      image: "https://picsum.photos/seed/keralatour/800/600",
      price: 18000,
      duration: "6 Days / 5 Nights",
      rating: 4.7,
      reviews: 156,
      highlights: ["Houseboat Stay", "Tea Gardens", "Ayurvedic Spa"],
      aiRecommended: false,
      verified: true
    },
    {
      id: 5,
      title: "Leh Ladakh Bike Expedition",
      operator: "Moto Himalaya",
      image: "https://picsum.photos/seed/ladakhtour/800/600",
      price: 35000,
      duration: "10 Days / 9 Nights",
      rating: 4.9,
      reviews: 342,
      highlights: ["Pangong Lake", "Nubra Valley", "Khardung La"],
      aiRecommended: true,
      verified: true
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Mobile Filter Toggle */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Explore Tours</h1>
            <p className="text-slate-600 mt-1">Find and book the best experiences across India.</p>
          </div>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="lg:hidden flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg font-medium text-slate-700 shadow-sm"
          >
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <motion.aside 
            initial={false}
            animate={{ height: isFilterOpen ? 'auto' : 0, opacity: isFilterOpen ? 1 : 0 }}
            className={`lg:w-1/4 lg:block lg:h-auto lg:opacity-100 overflow-hidden lg:overflow-visible ${isFilterOpen ? 'block' : 'hidden'}`}
          >
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Filter className="w-5 h-5 text-indigo-600" /> Filters
                </h2>
                <button className="text-sm text-indigo-600 font-medium hover:underline">Clear All</button>
              </div>

              {/* Budget Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-slate-800 mb-4">Max Budget: ₹{priceRange.toLocaleString()}</h3>
                <input 
                  type="range" 
                  min="5000" 
                  max="100000" 
                  step="1000"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>₹5k</span>
                  <span>₹100k+</span>
                </div>
              </div>

              {/* Duration Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-slate-800 mb-3">Duration</h3>
                <div className="space-y-2">
                  {['1-3 Days', '4-6 Days', '1 Week', '2 Weeks+'].map((duration) => (
                    <label key={duration} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                        <Check className="w-3 h-3 text-white opacity-0 group-hover:opacity-100" />
                      </div>
                      <span className="text-slate-600 text-sm">{duration}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Travel Style Filter */}
              <div className="mb-8">
                <h3 className="font-semibold text-slate-800 mb-3">Travel Style</h3>
                <div className="space-y-2">
                  {['Adventure', 'Luxury', 'Backpacking', 'Family', 'Honeymoon'].map((style) => (
                    <label key={style} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-5 h-5 rounded border border-slate-300 flex items-center justify-center group-hover:border-indigo-500 transition-colors">
                        <Check className="w-3 h-3 text-white opacity-0 group-hover:opacity-100" />
                      </div>
                      <span className="text-slate-600 text-sm">{style}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Verified Only Toggle */}
              <div className="flex items-center justify-between p-4 bg-teal-50 rounded-xl border border-teal-100">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-teal-600" />
                  <span className="text-sm font-semibold text-teal-900">Verified Only</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                </label>
              </div>
            </div>
          </motion.aside>

          {/* Tour List */}
          <main className="lg:w-3/4 space-y-6">
            
            {/* Sort Bar */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
              <p className="text-sm text-slate-600 font-medium">Showing {tours.length} tours</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500">Sort by:</span>
                <button className="flex items-center gap-1 text-sm font-semibold text-slate-800 hover:text-indigo-600">
                  Recommended <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Tour Cards */}
            {tours.map((tour) => (
              <motion.div 
                key={tour.id}
                whileHover={{ y: -2 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-200 overflow-hidden transition-all flex flex-col md:flex-row"
              >
                {/* Image Section */}
                <div className="md:w-1/3 relative h-64 md:h-auto">
                  <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {tour.aiRecommended && (
                    <div className="absolute top-4 left-4 bg-indigo-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3 text-orange-400" /> AI Recommended
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6 md:w-2/3 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-slate-900 leading-tight">
                        <Link to={`/tours/${tour.id}`} className="hover:text-indigo-600 transition-colors">{tour.title}</Link>
                      </h3>
                      <div className="flex items-center gap-1 bg-orange-50 px-2 py-1 rounded-md">
                        <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                        <span className="font-bold text-orange-700 text-sm">{tour.rating}</span>
                        <span className="text-orange-600/70 text-xs">({tour.reviews})</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-slate-600 mb-4">
                      <span className="font-medium text-slate-800">{tour.operator}</span>
                      {tour.verified && <ShieldCheck className="w-4 h-4 text-teal-500" />}
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-slate-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-slate-400" /> {tour.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-slate-400" /> Multiple Locations
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {tour.highlights.map((highlight, i) => (
                        <span key={i} className="bg-slate-100 text-slate-600 text-xs px-2.5 py-1 rounded-md font-medium">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div>
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">Starting from</p>
                      <p className="text-2xl font-bold text-slate-900 flex items-center">
                        <IndianRupee className="w-5 h-5" /> {tour.price.toLocaleString()}
                      </p>
                    </div>
                    <Link 
                      to={`/tours/${tour.id}`}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-sm"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}

          </main>
        </div>
      </div>
    </div>
  );
}
