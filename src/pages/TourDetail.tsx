import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MapPin, Clock, IndianRupee, ShieldCheck, CheckCircle, XCircle, ChevronDown, ChevronUp, Users, Calendar, Sparkles } from 'lucide-react';

export default function TourDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('itinerary');
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const tour = {
    title: "Magical Manali & Rohtang Pass",
    operator: "Himalayan Adventures",
    price: 14999,
    duration: "5 Days / 4 Nights",
    rating: 4.8,
    reviews: 124,
    images: [
      "https://picsum.photos/seed/manali1/1200/600",
      "https://picsum.photos/seed/manali2/600/400",
      "https://picsum.photos/seed/manali3/600/400"
    ],
    description: "Experience the breathtaking beauty of Manali with our carefully curated 5-day tour. From the snow-capped peaks of Rohtang Pass to the serene valleys of Solang, this trip offers the perfect blend of adventure and relaxation.",
    inclusions: ["3 Star Hotel Accommodation", "Daily Breakfast & Dinner", "AC Transport", "Sightseeing", "Tour Guide"],
    exclusions: ["Flights/Train tickets", "Lunch", "Personal Expenses", "Entry Fees"],
    itinerary: [
      { day: 1, title: "Arrival in Manali & Local Sightseeing", desc: "Arrive in Manali, check-in to your hotel. Later visit Hadimba Temple, Vashisht Village, and Mall Road." },
      { day: 2, title: "Rohtang Pass Excursion", desc: "Full day excursion to Rohtang Pass. Enjoy snow activities and breathtaking views of the Himalayas." },
      { day: 3, title: "Solang Valley Adventure", desc: "Visit Solang Valley for adventure sports like paragliding, zorbing, and skiing (subject to weather)." },
      { day: 4, title: "Kullu & Manikaran", desc: "Day trip to Kullu Valley and Manikaran Sahib Gurudwara. Enjoy river rafting in Beas river." },
      { day: 5, title: "Departure", desc: "After breakfast, check-out from the hotel and proceed for your onward journey with beautiful memories." }
    ]
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[400px] bg-slate-900">
        <img src={tour.images[0]} alt={tour.title} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-orange-400" /> AI Recommended
              </span>
              <span className="bg-white/20 backdrop-blur-md text-white text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1 border border-white/30">
                <MapPin className="w-3 h-3" /> Himachal Pradesh
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">{tour.title}</h1>
            
            <div className="flex flex-wrap items-center gap-6 text-slate-200">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-orange-400 fill-orange-400" />
                <span className="font-bold text-white text-lg">{tour.rating}</span>
                <span className="text-sm">({tour.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{tour.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-400" />
                <span>Verified Operator: <strong className="text-white">{tour.operator}</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Image Gallery (Small) */}
            <div className="grid grid-cols-2 gap-4">
              <img src={tour.images[1]} alt="Gallery 1" className="w-full h-48 object-cover rounded-2xl shadow-sm" referrerPolicy="no-referrer" />
              <img src={tour.images[2]} alt="Gallery 2" className="w-full h-48 object-cover rounded-2xl shadow-sm" referrerPolicy="no-referrer" />
            </div>

            {/* Description */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">About this tour</h2>
              <p className="text-slate-600 leading-relaxed">{tour.description}</p>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="flex border-b border-slate-200">
                {['itinerary', 'inclusions', 'reviews'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 text-sm font-semibold capitalize transition-colors ${
                      activeTab === tab 
                        ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="p-8">
                {activeTab === 'itinerary' && (
                  <div className="space-y-4">
                    {tour.itinerary.map((day) => (
                      <div key={day.day} className="border border-slate-200 rounded-xl overflow-hidden">
                        <button 
                          onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                          className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <span className="bg-indigo-100 text-indigo-800 font-bold px-3 py-1 rounded-lg text-sm">Day {day.day}</span>
                            <h3 className="font-semibold text-slate-900 text-left">{day.title}</h3>
                          </div>
                          {expandedDay === day.day ? <ChevronUp className="w-5 h-5 text-slate-500" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                        </button>
                        <AnimatePresence>
                          {expandedDay === day.day && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-4 bg-white text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                                {day.desc}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'inclusions' && (
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-teal-500" /> What's Included
                      </h3>
                      <ul className="space-y-3">
                        {tour.inclusions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                            <CheckCircle className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <XCircle className="w-5 h-5 text-red-500" /> What's Excluded
                      </h3>
                      <ul className="space-y-3">
                        {tour.exclusions.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-slate-600 text-sm">
                            <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="text-center py-12">
                    <Star className="w-12 h-12 text-orange-300 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Excellent 4.8/5</h3>
                    <p className="text-slate-500">Based on {tour.reviews} verified reviews.</p>
                    <button className="mt-6 text-indigo-600 font-semibold hover:underline">Read all reviews</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 sticky top-24">
              <div className="mb-6">
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Price per person</p>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-extrabold text-slate-900 flex items-center">
                    <IndianRupee className="w-6 h-6" /> {tour.price.toLocaleString()}
                  </span>
                  <span className="text-slate-500 text-sm mb-1 line-through">₹{(tour.price * 1.2).toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-indigo-600" />
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Select Date</p>
                      <p className="text-sm font-semibold text-slate-900">15 Oct 2026</p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
                
                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-indigo-600" />
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Travelers</p>
                      <p className="text-sm font-semibold text-slate-900">2 Adults</p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </div>
              </div>

              <Link 
                to={`/checkout/${id || '1'}`}
                className="w-full block text-center bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-orange-500/30 mb-4"
              >
                Book Now
              </Link>
              
              <button className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500" /> Ask AI about this tour
              </button>

              <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-sm text-slate-500">
                <ShieldCheck className="w-4 h-4 text-teal-500" /> Secure payment guaranteed
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
