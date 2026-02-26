import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, CreditCard, Calendar, Users, IndianRupee, ChevronRight, CheckCircle } from 'lucide-react';

export default function Checkout() {
  const { id } = useParams();
  const [step, setStep] = useState(1);

  const tour = {
    title: "Magical Manali & Rohtang Pass",
    operator: "Himalayan Adventures",
    price: 14999,
    date: "15 Oct 2026",
    travelers: 2,
    image: "https://picsum.photos/seed/manali1/400/300"
  };

  const subtotal = tour.price * tour.travelers;
  const taxes = subtotal * 0.18; // 18% GST
  const total = subtotal + taxes;

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Secure Checkout</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">
            <span className={step >= 1 ? "text-indigo-600 font-semibold" : ""}>Details</span>
            <ChevronRight className="w-4 h-4" />
            <span className={step >= 2 ? "text-indigo-600 font-semibold" : ""}>Payment</span>
            <ChevronRight className="w-4 h-4" />
            <span className={step >= 3 ? "text-indigo-600 font-semibold" : ""}>Confirmation</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Main Form Area */}
          <div className="lg:w-2/3 space-y-6">
            
            {step === 1 && (
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Traveler Details</h2>
                
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">First Name</label>
                      <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="John" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Last Name</label>
                      <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Doe" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                      <input type="tel" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="+91 98765 43210" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Special Requests (Optional)</label>
                    <textarea className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" rows={3} placeholder="Dietary requirements, accessibility needs, etc."></textarea>
                  </div>

                  <button 
                    onClick={() => setStep(2)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold text-lg transition-colors"
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Payment Method</h2>
                
                <div className="space-y-4 mb-8">
                  <label className="flex items-center justify-between p-4 border-2 border-indigo-600 bg-indigo-50 rounded-xl cursor-pointer">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" className="w-4 h-4 text-indigo-600" defaultChecked />
                      <span className="font-semibold text-indigo-900">Credit / Debit Card</span>
                    </div>
                    <CreditCard className="w-6 h-6 text-indigo-600" />
                  </label>
                  
                  <label className="flex items-center justify-between p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-indigo-200 transition-colors">
                    <div className="flex items-center gap-3">
                      <input type="radio" name="payment" className="w-4 h-4 text-indigo-600" />
                      <span className="font-medium text-slate-700">UPI / Net Banking</span>
                    </div>
                    <div className="flex gap-1">
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold text-slate-600">UPI</span>
                    </div>
                  </label>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="0000 0000 0000 0000" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Date</label>
                      <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">CVV</label>
                      <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="123" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Name on Card</label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="John Doe" />
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => setStep(1)}
                      className="px-6 py-4 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                      Back
                    </button>
                    <button 
                      onClick={() => setStep(3)}
                      className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg shadow-orange-500/30"
                    >
                      Pay ₹{total.toLocaleString()}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-slate-200 text-center">
                <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-teal-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Booking Confirmed!</h2>
                <p className="text-slate-600 mb-8 max-w-md mx-auto">
                  Your trip to {tour.title} is confirmed. We've sent the booking details and tickets to your email.
                </p>
                
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 mb-8 max-w-sm mx-auto text-left">
                  <p className="text-sm text-slate-500 mb-1">Booking ID</p>
                  <p className="font-bold text-slate-900 mb-4">AW-10492</p>
                  <p className="text-sm text-slate-500 mb-1">Date</p>
                  <p className="font-bold text-slate-900">{tour.date}</p>
                </div>

                <Link 
                  to="/dashboard"
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold transition-colors"
                >
                  View My Bookings
                </Link>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Order Summary</h3>
              
              <div className="flex gap-4 mb-6 pb-6 border-b border-slate-100">
                <img src={tour.image} alt={tour.title} className="w-20 h-20 object-cover rounded-lg" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{tour.title}</h4>
                  <p className="text-xs text-slate-500 mt-1">{tour.operator}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-2"><Calendar className="w-4 h-4" /> Date</span>
                  <span className="font-medium text-slate-900">{tour.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 flex items-center gap-2"><Users className="w-4 h-4" /> Travelers</span>
                  <span className="font-medium text-slate-900">{tour.travelers} Adults</span>
                </div>
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-slate-100 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">₹{tour.price.toLocaleString()} x {tour.travelers}</span>
                  <span className="font-medium text-slate-900">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Taxes & Fees (18% GST)</span>
                  <span className="font-medium text-slate-900">₹{taxes.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-slate-900">Total</span>
                <span className="text-2xl font-extrabold text-slate-900 flex items-center">
                  <IndianRupee className="w-5 h-5" /> {total.toLocaleString()}
                </span>
              </div>

              <div className="bg-teal-50 p-4 rounded-xl flex items-start gap-3 border border-teal-100">
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <p className="text-xs text-teal-800 leading-relaxed">
                  <strong>Secure Checkout.</strong> Your payment information is encrypted and securely processed.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
