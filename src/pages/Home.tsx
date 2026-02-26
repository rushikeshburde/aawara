import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, MapPin, Calendar, IndianRupee, Sparkles, ShieldCheck, Clock, CheckCircle, CreditCard, ChevronRight, Star, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [isBuildingTrip, setIsBuildingTrip] = useState(false);

  const destinations = [
    { name: 'Manali', image: 'https://picsum.photos/seed/manali/600/800', price: '12,999', rating: 4.8 },
    { name: 'Goa', image: 'https://picsum.photos/seed/goa/600/800', price: '8,499', rating: 4.7 },
    { name: 'Ladakh', image: 'https://picsum.photos/seed/ladakh/600/800', price: '24,999', rating: 4.9 },
    { name: 'Kerala', image: 'https://picsum.photos/seed/kerala/600/800', price: '15,500', rating: 4.8 },
    { name: 'Rajasthan', image: 'https://picsum.photos/seed/rajasthan/600/800', price: '18,200', rating: 4.6 },
  ];

  const features = [
    { icon: <ShieldCheck className="w-6 h-6 text-teal-600" />, title: 'Verified Operators', desc: 'Every operator is vetted for quality.' },
    { icon: <Sparkles className="w-6 h-6 text-orange-500" />, title: 'AI Support 24/7', desc: 'Instant help whenever you need it.' },
    { icon: <CheckCircle className="w-6 h-6 text-indigo-600" />, title: 'Instant Confirmation', desc: 'Book and get confirmed instantly.' },
    { icon: <CreditCard className="w-6 h-6 text-slate-700" />, title: 'Secure Payments', desc: 'Bank-grade security for your money.' },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-white -z-10" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-indigo-950/5 rounded-l-full blur-3xl -z-10 transform translate-x-1/3" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Travel</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                India's First <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-orange-500">AI-Powered</span> Tour Marketplace
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Compare tours. Chat with AI. Book safely in minutes. Experience the future of travel planning.
              </p>

              {/* Search Bar */}
              <div className="bg-white p-2 rounded-2xl shadow-xl shadow-indigo-900/5 border border-slate-100 flex flex-col sm:flex-row gap-2">
                <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl border border-transparent focus-within:border-indigo-200 focus-within:bg-white transition-colors">
                  <MapPin className="w-5 h-5 text-slate-400 mr-3" />
                  <input type="text" placeholder="Where to?" className="bg-transparent w-full focus:outline-none text-slate-700 font-medium" />
                </div>
                <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl border border-transparent focus-within:border-indigo-200 focus-within:bg-white transition-colors">
                  <Calendar className="w-5 h-5 text-slate-400 mr-3" />
                  <input type="text" placeholder="Duration" className="bg-transparent w-full focus:outline-none text-slate-700 font-medium" />
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors shadow-md shadow-indigo-600/20">
                  <Search className="w-5 h-5" />
                  <span>Search</span>
                </button>
              </div>

              <div className="mt-8 flex items-center gap-6">
                <Link to="/tours" className="text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-1">
                  Explore all tours <ChevronRight className="w-4 h-4" />
                </Link>
                <button 
                  onClick={() => document.getElementById('ai-builder')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-orange-500" /> Try AI Trip Builder
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img src="https://picsum.photos/seed/travelhero/1200/900" alt="Travel" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 via-transparent to-transparent" />
                
                {/* Floating UI Element */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/20 flex items-center gap-4"
                >
                  <div className="bg-indigo-100 p-3 rounded-full">
                    <Sparkles className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">AI Suggestion</p>
                    <p className="text-xs text-slate-500">Based on your budget, try a 5-day trip to Manali.</p>
                  </div>
                  <button className="ml-auto bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full">
                    View
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI Trip Builder Section */}
      <section id="ai-builder" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Build Your Trip with AI</h2>
            <p className="text-lg text-slate-600">Tell us what you want, and our AI will craft the perfect itinerary and find the best operators for you.</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Sparkles className="w-64 h-64 text-indigo-900" />
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="text" placeholder="e.g. Kerala" className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Budget (INR)</label>
                <div className="relative">
                  <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="number" placeholder="e.g. 15000" className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Duration</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <select className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none">
                    <option>3-5 Days</option>
                    <option>1 Week</option>
                    <option>2 Weeks+</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Travel Style</label>
                <div className="relative">
                  <Compass className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <select className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all appearance-none">
                    <option>Adventure</option>
                    <option>Luxury</option>
                    <option>Budget Backpacking</option>
                    <option>Family</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-center relative z-10">
              <button 
                onClick={() => {
                  setIsBuildingTrip(true);
                  setTimeout(() => setIsBuildingTrip(false), 3000);
                }}
                disabled={isBuildingTrip}
                className="bg-indigo-950 hover:bg-indigo-900 text-white px-8 py-4 rounded-xl font-semibold flex items-center gap-2 transition-all shadow-lg disabled:opacity-80"
              >
                {isBuildingTrip ? (
                  <>
                    <Sparkles className="w-5 h-5 animate-spin" />
                    <span>AI is thinking...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-orange-400" />
                    <span>Generate My Trip</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Popular Destinations</h2>
              <p className="text-slate-600">Explore top-rated tours across India.</p>
            </div>
            <Link to="/tours" className="hidden sm:flex items-center gap-1 text-indigo-600 font-medium hover:text-indigo-700">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {destinations.map((dest, i) => (
              <motion.div 
                key={dest.name}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer bg-white"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-slate-800">
                  <Star className="w-3 h-3 text-orange-500 fill-orange-500" />
                  {dest.rating}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="flex items-center gap-1 mb-1">
                    <ShieldCheck className="w-4 h-4 text-teal-400" />
                    <span className="text-teal-400 text-xs font-medium">Verified Tours</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{dest.name}</h3>
                  <p className="text-slate-300 text-sm">From ₹{dest.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
             <Link to="/tours" className="inline-flex items-center gap-1 text-indigo-600 font-medium hover:text-indigo-700">
              View All Destinations <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How It Works</h2>
            <p className="text-slate-600">Plan your perfect trip in three simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-slate-100 -z-10" />

            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-indigo-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-indigo-100">
                <Search className="w-10 h-10 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">1. Search</h3>
              <p className="text-slate-600">Tell us where you want to go, your budget, and travel style.</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-orange-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-orange-100">
                <Sparkles className="w-10 h-10 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">2. AI Recommends</h3>
              <p className="text-slate-600">Our AI matches you with the best verified operators and itineraries.</p>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 mx-auto bg-teal-50 rounded-full flex items-center justify-center mb-6 shadow-sm border border-teal-100">
                <CheckCircle className="w-10 h-10 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">3. Book Instantly</h3>
              <p className="text-slate-600">Compare options, read reviews, and book securely in minutes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-indigo-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose Aawara?</h2>
            <p className="text-indigo-200">We bring transparency and trust to the travel industry.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="bg-indigo-900/50 border border-indigo-800 rounded-2xl p-6 hover:bg-indigo-900 transition-colors">
                <div className="bg-indigo-950 w-12 h-12 rounded-xl flex items-center justify-center mb-4 border border-indigo-800">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-indigo-200 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
