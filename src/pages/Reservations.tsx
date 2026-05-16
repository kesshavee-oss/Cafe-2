/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Clock, Mail, Phone, User, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';

export default function Reservations() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '09:00 AM',
    guests: '2 Guests',
    name: '',
    email: '',
    phone: '',
    type: 'Table Booking'
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-warm-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-serif mb-4">Book your experience.</h1>
          <p className="text-gray-500">Secure your spot at the bistro in just three simple steps.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-between items-center mb-16 relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${step >= s ? 'bg-brand-gold text-white shadow-lg shadow-brand-gold/30' : 'bg-white text-gray-400'}`}
            >
              {step > s ? <CheckCircle className="w-5 h-5" /> : s}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-brand-gold/5 border border-gray-100">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-3 flex items-center gap-2">
                       <Calendar className="w-3 h-3" /> Preferred Date
                    </label>
                    <input 
                      type="date" 
                      className="w-full bg-gray-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-3 flex items-center gap-2">
                       <Clock className="w-3 h-3" /> Preferred Time
                    </label>
                    <select 
                      className="w-full bg-gray-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold"
                      value={formData.time}
                      onChange={e => setFormData({...formData, time: e.target.value})}
                    >
                      <option>09:00 AM</option>
                      <option>11:00 AM</option>
                      <option>01:00 PM</option>
                      <option>04:00 PM</option>
                      <option>07:00 PM</option>
                      <option>09:00 PM</option>
                    </select>
                  </div>
                </div>
                <div>
                   <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-3 flex items-center gap-2">
                       <Users className="w-3 h-3" /> Party Size
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {['1 Guest', '2 Guests', '4 Guests', 'Large Group'].map(g => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setFormData({...formData, guests: g})}
                          className={`py-3 rounded-xl border text-xs font-bold transition-all ${formData.guests === g ? 'bg-brand-gold border-brand-gold text-white' : 'border-gray-200 hover:border-brand-gold text-gray-500'}`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                </div>
                <button 
                  onClick={nextStep}
                  disabled={!formData.date}
                  className="w-full bg-brand-charcoal text-white py-5 rounded-2xl font-bold hover:bg-brand-gold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl group"
                >
                  Continue to Details <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                 <div className="space-y-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 flex items-center gap-2">
                        <User className="w-3 h-3" /> Full Name
                      </label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-gray-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 flex items-center gap-2">
                          <Mail className="w-3 h-3" /> Email Address
                        </label>
                        <input 
                          type="email" 
                          placeholder="john@example.com"
                          className="w-full bg-gray-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold"
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 flex items-center gap-2">
                          <Phone className="w-3 h-3" /> Phone Number
                        </label>
                        <input 
                          type="tel" 
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-gray-50 border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                        />
                      </div>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <button onClick={prevStep} className="flex-1 border-2 border-brand-charcoal text-brand-charcoal py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50">
                      <ChevronLeft className="w-4 h-4" /> Back
                    </button>
                    <button 
                      onClick={nextStep}
                      disabled={!formData.name || !formData.email || !formData.phone}
                      className="flex-[2] bg-brand-charcoal text-white py-5 rounded-2xl font-bold hover:bg-brand-gold transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-xl"
                    >
                      Confirm Booking <ChevronRight className="w-4 h-4" />
                    </button>
                 </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                   <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-serif mb-4">Table Confirmed!</h2>
                <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                  Thank you, {formData.name}. We've sent a confirmation email to {formData.email}.
                </p>
                <div className="bg-gray-50 p-6 rounded-2xl text-left mb-8 border border-gray-100">
                   <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-4">
                      <span className="text-[10px] uppercase font-bold text-gray-400">Details</span>
                      <span className="text-[10px] uppercase font-bold text-brand-gold">Booking ID: ART-8392</span>
                   </div>
                   <div className="grid grid-cols-2 gap-4 text-sm font-medium">
                      <div>
                         <p className="text-gray-400 text-[10px] uppercase mb-1">Date & Time</p>
                         <p>{formData.date} at {formData.time}</p>
                      </div>
                      <div>
                         <p className="text-gray-400 text-[10px] uppercase mb-1">Guests</p>
                         <p>{formData.guests}</p>
                      </div>
                   </div>
                </div>
                <button className="w-full bg-brand-gold text-white py-4 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2" aria-label="Add this reservation to your calendar">
                   Add to Calendar
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
