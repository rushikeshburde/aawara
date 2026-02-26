import { useState } from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, PackagePlus, Users, MessageSquare, TrendingUp, IndianRupee, Sparkles, Bell, Search, ChevronDown, ArrowUpRight, Plus, Filter, MoreVertical, Mail, Phone, Calendar, MapPin, Eye, Edit, Trash2, BarChart3, PieChart, Menu, X } from 'lucide-react';

export default function OperatorDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const stats = [
    { label: 'Total Revenue', value: '₹12,45,000', trend: '+14%', icon: <IndianRupee className="w-6 h-6 text-indigo-600" /> },
    { label: 'Active Tours', value: '24', trend: '+2', icon: <PackagePlus className="w-6 h-6 text-orange-500" /> },
    { label: 'Total Leads', value: '1,240', trend: '+18%', icon: <Users className="w-6 h-6 text-teal-600" /> },
    { label: 'Conversion Rate', value: '8.4%', trend: '+1.2%', icon: <TrendingUp className="w-6 h-6 text-slate-700" /> },
  ];

  const recentLeads = [
    { name: 'Amit Kumar', email: 'amit@example.com', phone: '+91 98765 43210', tour: 'Manali Adventure', date: '2 hours ago', status: 'Hot', aiScore: 92 },
    { name: 'Priya Singh', email: 'priya@example.com', phone: '+91 98765 43211', tour: 'Goa Beach Party', date: '5 hours ago', status: 'Warm', aiScore: 78 },
    { name: 'Rahul Verma', email: 'rahul@example.com', phone: '+91 98765 43212', tour: 'Kerala Backwaters', date: '1 day ago', status: 'Cold', aiScore: 45 },
    { name: 'Sneha Gupta', email: 'sneha@example.com', phone: '+91 98765 43213', tour: 'Rajasthan Heritage', date: '1 day ago', status: 'Hot', aiScore: 88 },
    { name: 'Vikram Singh', email: 'vikram@example.com', phone: '+91 98765 43214', tour: 'Leh Ladakh Bike', date: '2 days ago', status: 'Warm', aiScore: 72 },
  ];

  const myTours = [
    { id: 1, title: 'Magical Manali & Rohtang Pass', location: 'Himachal Pradesh', price: 14999, bookings: 124, revenue: '₹18,59,876', status: 'Active', image: 'https://picsum.photos/seed/manali1/400/300' },
    { id: 2, title: 'Goa Beach & Party Experience', location: 'Goa', price: 9999, bookings: 89, revenue: '₹8,89,911', status: 'Active', image: 'https://picsum.photos/seed/goatour/400/300' },
    { id: 3, title: 'Royal Rajasthan Heritage Tour', location: 'Rajasthan', price: 22500, bookings: 210, revenue: '₹47,25,000', status: 'Active', image: 'https://picsum.photos/seed/rajasthantour/400/300' },
    { id: 4, title: 'Kerala Backwaters & Munnar', location: 'Kerala', price: 18000, bookings: 156, revenue: '₹28,08,000', status: 'Draft', image: 'https://picsum.photos/seed/keralatour/400/300' },
  ];

  const aiCampaigns = [
    { name: 'Manali Summer Follow-up', target: 'Warm Leads', sent: 450, opened: '68%', replied: '24%', converted: '8.5%', status: 'Active' },
    { name: 'Goa Weekend Getaway', target: 'Cold Leads', sent: 1200, opened: '42%', replied: '12%', converted: '3.1%', status: 'Active' },
    { name: 'Rajasthan Luxury Promo', target: 'Hot Leads', sent: 150, opened: '85%', replied: '45%', converted: '18.2%', status: 'Completed' },
  ];

  return (
    <div className="bg-slate-50 flex flex-col md:flex-row min-h-[calc(100vh-64px)] relative">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-indigo-950 text-white p-4 flex items-center justify-between sticky top-16 z-30 shadow-md">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-orange-500" />
          <span className="font-bold text-lg">Operator Panel</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(true)} className="text-indigo-200 hover:text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-indigo-950 text-slate-300 flex flex-col transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:sticky md:top-16 md:h-[calc(100vh-64px)] shrink-0`}>
        <div className="p-6 border-b border-indigo-900 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-orange-500" /> Operator
            </h2>
            <p className="text-xs text-indigo-400 mt-1">Himalayan Adventures</p>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-indigo-200 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {[
            { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
            { id: 'tours', label: 'My Tours', icon: <PackagePlus className="w-5 h-5" /> },
            { id: 'leads', label: 'Leads & CRM', icon: <Users className="w-5 h-5" /> },
            { id: 'ai-followups', label: 'AI Follow-ups', icon: <MessageSquare className="w-5 h-5" /> },
            { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="w-5 h-5" /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                activeTab === item.id 
                  ? 'bg-indigo-900 text-white' 
                  : 'hover:bg-indigo-900/50 hover:text-white'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-indigo-900">
          <div className="bg-indigo-900/50 rounded-xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold shrink-0">
              HA
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">Admin User</p>
              <p className="text-xs text-indigo-300 truncate">Pro Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-y-auto w-full">
        
        {/* Header */}
        <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-slate-500 text-sm mt-1">
              {activeTab === 'overview' && "Welcome back! Here's what's happening today."}
              {activeTab === 'tours' && "Manage your tour listings and packages."}
              {activeTab === 'leads' && "Track and manage your potential customers."}
              {activeTab === 'ai-followups' && "Automated AI campaigns and conversations."}
              {activeTab === 'analytics' && "Detailed insights into your business performance."}
            </p>
          </div>
          
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-64">
              <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <button className="relative p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-indigo-600 shrink-0">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* --- OVERVIEW TAB --- */}
        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                      {stat.icon}
                    </div>
                    <span className="flex items-center gap-1 text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-md">
                      <ArrowUpRight className="w-3 h-3" /> {stat.trend}
                    </span>
                  </div>
                  <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.label}</h3>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Recent Leads */}
              <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <h2 className="text-lg font-bold text-slate-900">Recent Leads</h2>
                  <button onClick={() => setActiveTab('leads')} className="text-sm text-indigo-600 font-medium hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                        <th className="p-4 font-medium">Name</th>
                        <th className="p-4 font-medium">Interested In</th>
                        <th className="p-4 font-medium">Time</th>
                        <th className="p-4 font-medium">Status</th>
                        <th className="p-4 font-medium">AI Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {recentLeads.slice(0, 4).map((lead, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="p-4 font-medium text-slate-900">{lead.name}</td>
                          <td className="p-4 text-slate-600">{lead.tour}</td>
                          <td className="p-4 text-slate-500">{lead.date}</td>
                          <td className="p-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              lead.status === 'Hot' ? 'bg-orange-100 text-orange-800' :
                              lead.status === 'Warm' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-slate-100 text-slate-600'
                            }`}>
                              {lead.status}
                            </span>
                          </td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <div className="w-full bg-slate-200 rounded-full h-2 max-w-[60px]">
                                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${lead.aiScore}%` }}></div>
                              </div>
                              <span className="text-xs font-bold text-slate-700">{lead.aiScore}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AI Suggestions */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Sparkles className="w-5 h-5 text-orange-500" />
                  <h2 className="text-lg font-bold text-slate-900">AI Insights</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                    <h3 className="text-sm font-bold text-indigo-900 mb-1">Optimize Pricing</h3>
                    <p className="text-xs text-indigo-700 mb-3">Demand for Manali tours is up 20%. Consider increasing prices by 5% for next weekend.</p>
                    <button className="text-xs font-bold text-white bg-indigo-600 px-3 py-1.5 rounded-md hover:bg-indigo-700 transition-colors">Apply Suggestion</button>
                  </div>
                  
                  <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
                    <h3 className="text-sm font-bold text-orange-900 mb-1">Follow-up Required</h3>
                    <p className="text-xs text-orange-700 mb-3">You have 12 'Hot' leads from yesterday that haven't been contacted. AI can send automated personalized emails.</p>
                    <button onClick={() => setActiveTab('ai-followups')} className="text-xs font-bold text-white bg-orange-500 px-3 py-1.5 rounded-md hover:bg-orange-600 transition-colors">Start Auto-Followup</button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- TOURS TAB --- */}
        {activeTab === 'tours' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 flex items-center gap-2 hover:bg-slate-50">
                  <Filter className="w-4 h-4" /> Filter
                </button>
              </div>
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-indigo-700 shadow-sm">
                <Plus className="w-4 h-4" /> Add New Tour
              </button>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {myTours.map((tour) => (
                <div key={tour.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden group">
                  <div className="relative h-48">
                    <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-3 right-3">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-sm ${
                        tour.status === 'Active' ? 'bg-teal-500 text-white' : 'bg-slate-500 text-white'
                      }`}>
                        {tour.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-slate-900 text-lg leading-tight">{tour.title}</h3>
                      <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="w-5 h-5" /></button>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-slate-500 mb-4">
                      <MapPin className="w-4 h-4" /> {tour.location}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4 pt-4 border-t border-slate-100">
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Price</p>
                        <p className="font-bold text-slate-900 flex items-center"><IndianRupee className="w-3 h-3" /> {tour.price.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Bookings</p>
                        <p className="font-bold text-slate-900">{tour.bookings}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-xs text-slate-500 mb-1">Total Revenue</p>
                        <p className="font-bold text-teal-600">{tour.revenue}</p>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-slate-100">
                      <button className="flex-1 flex items-center justify-center gap-1 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors">
                        <Edit className="w-4 h-4" /> Edit
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-1 py-2 text-sm font-medium text-slate-600 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                        <Eye className="w-4 h-4" /> View
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* --- LEADS TAB --- */}
        {activeTab === 'leads' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="flex flex-wrap gap-4 justify-between items-center">
              <div className="flex gap-2">
                <select className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>All Statuses</option>
                  <option>Hot</option>
                  <option>Warm</option>
                  <option>Cold</option>
                </select>
                <select className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>All Tours</option>
                  <option>Manali Adventure</option>
                  <option>Goa Beach Party</option>
                </select>
              </div>
              <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-indigo-100">
                <Sparkles className="w-4 h-4 text-orange-500" /> AI Lead Scoring
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                      <th className="p-4 font-medium">Lead Details</th>
                      <th className="p-4 font-medium">Interested Tour</th>
                      <th className="p-4 font-medium">Status & Score</th>
                      <th className="p-4 font-medium">Last Contact</th>
                      <th className="p-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {recentLeads.map((lead, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="p-4">
                          <div className="font-bold text-slate-900 mb-1">{lead.name}</div>
                          <div className="text-xs text-slate-500 flex items-center gap-2">
                            <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {lead.email}</span>
                          </div>
                          <div className="text-xs text-slate-500 flex items-center gap-2 mt-1">
                            <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {lead.phone}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-slate-700 font-medium">{lead.tour}</span>
                          <div className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                            <Calendar className="w-3 h-3" /> Expected: Oct 2026
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col gap-2">
                            <span className={`inline-flex w-fit px-2.5 py-1 rounded-full text-xs font-bold ${
                              lead.status === 'Hot' ? 'bg-orange-100 text-orange-800' :
                              lead.status === 'Warm' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-slate-100 text-slate-600'
                            }`}>
                              {lead.status}
                            </span>
                            <div className="flex items-center gap-2">
                              <Sparkles className="w-3 h-3 text-indigo-500" />
                              <span className="text-xs font-bold text-slate-700">Score: {lead.aiScore}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-slate-500">{lead.date}</td>
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button className="p-2 text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100" title="Send Email">
                              <Mail className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100" title="WhatsApp">
                              <MessageSquare className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-slate-400 hover:text-slate-600">
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* --- AI FOLLOW-UPS TAB --- */}
        {activeTab === 'ai-followups' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-8">
              
              <div className="lg:col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold text-slate-900">Active AI Campaigns</h2>
                  <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-indigo-700 shadow-sm">
                    <Plus className="w-4 h-4" /> New Campaign
                  </button>
                </div>

                {aiCampaigns.map((campaign, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                          {campaign.name}
                          <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                            campaign.status === 'Active' ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {campaign.status}
                          </span>
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">Target: {campaign.target}</p>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600"><MoreVertical className="w-5 h-5" /></button>
                    </div>

                    <div className="grid grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Sent</p>
                        <p className="font-bold text-slate-900">{campaign.sent}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Opened</p>
                        <p className="font-bold text-slate-900">{campaign.opened}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Replied</p>
                        <p className="font-bold text-slate-900">{campaign.replied}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 mb-1">Converted</p>
                        <p className="font-bold text-teal-600">{campaign.converted}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-indigo-900 to-indigo-950 p-6 rounded-2xl shadow-sm text-white relative overflow-hidden">
                  <Sparkles className="absolute top-4 right-4 w-24 h-24 text-white opacity-5" />
                  <h3 className="font-bold text-lg mb-2">AI Assistant Status</h3>
                  <p className="text-indigo-200 text-sm mb-6">Your AI is actively engaging with leads and answering queries 24/7.</p>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                      <span className="text-sm">Conversations Today</span>
                      <span className="font-bold">142</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                      <span className="text-sm">Avg. Response Time</span>
                      <span className="font-bold">1.2s</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                      <span className="text-sm">Meetings Booked</span>
                      <span className="font-bold">18</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-4">Live AI Chat Preview</h3>
                  <div className="space-y-4 text-sm">
                    <div className="bg-slate-100 p-3 rounded-lg rounded-tl-none text-slate-700 w-5/6">
                      Hi, I'm looking for a Manali package for 2 people next month.
                    </div>
                    <div className="bg-indigo-50 border border-indigo-100 p-3 rounded-lg rounded-tr-none text-indigo-900 w-5/6 ml-auto">
                      <div className="flex items-center gap-1 mb-1 text-xs text-indigo-500 font-bold">
                        <Sparkles className="w-3 h-3" /> AI Agent
                      </div>
                      Hello! I'd love to help. We have a "Magical Manali" 5-day tour that's very popular. What is your approximate budget?
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

        {/* --- ANALYTICS TAB --- */}
        {activeTab === 'analytics' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-indigo-600" /> Revenue Overview
                  </h3>
                  <select className="text-sm border-slate-200 rounded-md text-slate-600">
                    <option>Last 30 Days</option>
                    <option>This Year</option>
                  </select>
                </div>
                <div className="h-64 flex items-end justify-between gap-2">
                  {/* Mock Bar Chart */}
                  {[40, 60, 45, 80, 65, 90, 75, 100, 85, 110, 95, 120].map((height, i) => (
                    <div key={i} className="w-full bg-indigo-100 rounded-t-sm relative group">
                      <div 
                        className="absolute bottom-0 w-full bg-indigo-500 rounded-t-sm transition-all group-hover:bg-indigo-600" 
                        style={{ height: `${height}%` }}
                      ></div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-4 text-xs text-slate-500">
                  <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-orange-500" /> Top Performing Tours
                  </h3>
                </div>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">Magical Manali</span>
                      <span className="font-bold text-slate-900">45%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">Royal Rajasthan</span>
                      <span className="font-bold text-slate-900">30%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">Kerala Backwaters</span>
                      <span className="font-bold text-slate-900">15%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-teal-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">Goa Beach Party</span>
                      <span className="font-bold text-slate-900">10%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}

      </main>
    </div>
  );
}
