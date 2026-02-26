import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Map, Heart, MessageSquare, CreditCard, Settings, LogOut, ChevronRight, Calendar, MapPin, IndianRupee } from 'lucide-react';

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('bookings');

  const tabs = [
    { id: 'bookings', label: 'My Bookings', icon: <Map className="w-5 h-5" /> },
    { id: 'saved', label: 'Saved Trips', icon: <Heart className="w-5 h-5" /> },
    { id: 'chats', label: 'AI Chat History', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard className="w-5 h-5" /> },
    { id: 'settings', label: 'Profile Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  const bookings = [
    {
      id: "AW-10492",
      title: "Magical Manali & Rohtang Pass",
      date: "15 Oct 2026",
      status: "Upcoming",
      image: "https://picsum.photos/seed/manali1/400/300",
      price: 29998,
      travelers: 2
    },
    {
      id: "AW-09211",
      title: "Goa Beach & Party Experience",
      date: "12 Jan 2026",
      status: "Completed",
      image: "https://picsum.photos/seed/goatour/400/300",
      price: 19998,
      travelers: 2
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="md:w-64 shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden md:sticky md:top-24">
              <div className="p-6 text-center border-b border-slate-100 hidden md:block">
                <div className="w-20 h-20 mx-auto bg-indigo-100 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-sm">
                  <User className="w-10 h-10 text-indigo-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Rahul Sharma</h2>
                <p className="text-sm text-slate-500">rahul.s@example.com</p>
              </div>
              
              <nav className="p-2 md:p-4 flex flex-row md:flex-col gap-2 overflow-x-auto hide-scrollbar">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 md:gap-3 px-4 py-2.5 md:py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      activeTab === tab.id 
                        ? 'bg-indigo-50 text-indigo-700' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
                <div className="hidden md:block pt-4 mt-4 border-t border-slate-100">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                    <LogOut className="w-5 h-5" />
                    Log Out
                  </button>
                </div>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 min-h-[600px]">
              
              {activeTab === 'bookings' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">My Bookings</h2>
                  
                  <div className="space-y-6">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="flex flex-col sm:flex-row gap-6 p-4 rounded-2xl border border-slate-200 hover:border-indigo-200 transition-colors group">
                        <div className="sm:w-48 h-32 rounded-xl overflow-hidden shrink-0">
                          <img src={booking.image} alt={booking.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                        </div>
                        
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <h3 className="text-lg font-bold text-slate-900">{booking.title}</h3>
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                booking.status === 'Upcoming' ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-600'
                              }`}>
                                {booking.status}
                              </span>
                            </div>
                            <p className="text-sm text-slate-500 mb-4">Booking ID: {booking.id}</p>
                            
                            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                              <div className="flex items-center gap-1">
                                <Calendar className="w-4 h-4 text-slate-400" /> {booking.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <User className="w-4 h-4 text-slate-400" /> {booking.travelers} Travelers
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-end mt-4 pt-4 border-t border-slate-100">
                            <div className="font-bold text-slate-900 flex items-center">
                              <IndianRupee className="w-4 h-4" /> {booking.price.toLocaleString()}
                            </div>
                            <button className="text-indigo-600 font-semibold text-sm hover:text-indigo-700 flex items-center gap-1">
                              View Details <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab !== 'bookings' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">
                    {tabs.find(t => t.id === activeTab)?.icon}
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">{tabs.find(t => t.id === activeTab)?.label}</h2>
                  <p className="text-slate-500 max-w-md mx-auto">This section is currently under development. Check back soon for updates!</p>
                </motion.div>
              )}

            </div>
          </main>

        </div>
      </div>
    </div>
  );
}
