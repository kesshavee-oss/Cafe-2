/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShoppingBag, Truck, Phone, MessageCircle, MapPin, Clock, CheckCircle2, ChevronRight, Package, Loader2, Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../CartContext';
import { useState } from 'react';
import { OrderStatus } from '../types';

export default function Delivery() {
  const { cart, total, placeOrder, orders, updateQuantity } = useCart();
  const [orderType, setOrderType] = useState<'Delivery' | 'Dine-in'>('Delivery');
  const [deliveryWindow, setDeliveryWindow] = useState('30-45 mins (ASAP)');

  const platforms = [
    { name: 'Zomato', description: 'Available for Indiranagar & Koramangala', color: 'bg-[#E23744]', link: '#', estimate: '35-45 mins' },
    { name: 'Swiggy', description: 'Fastest delivery within 5km radius', color: 'bg-[#FC8019]', link: '#', estimate: '25-35 mins' },
  ];

  const deliveryZones = [
    { name: 'Zone A', radius: '0-3 km', fee: 'Free', color: 'bg-green-500' },
    { name: 'Zone B', radius: '3-6 km', fee: '₹40', color: 'bg-yellow-500' },
    { name: 'Zone C', radius: '6+ km', fee: '₹80', color: 'bg-red-500' },
  ];

  const windows = ['30-45 mins (ASAP)', '12:00 PM - 01:00 PM', '01:00 PM - 02:00 PM', '07:00 PM - 08:00 PM'];

  const getStatusIndex = (status: OrderStatus) => {
    const sequence: OrderStatus[] = ['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'];
    return sequence.indexOf(status);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-brand-warm-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Header */}
            <div className="text-left">
              <h1 className="text-5xl font-serif mb-4">Your Bistro Experience.</h1>
              <p className="text-gray-500 max-w-lg">Choose between a cozy dine-in or our swift artisan delivery.</p>
            </div>

            {/* Order Tracking Section (If orders exist) */}
            {orders.length > 0 && (
              <section className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-[1px] bg-brand-gold" />
                  <h2 className="text-2xl font-serif">Recent Orders</h2>
                </div>
                <div className="space-y-4">
                   {orders.slice(0, 3).map((order) => (
                      <motion.div 
                        key={order.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm"
                      >
                         <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
                            <div>
                               <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Order ID</p>
                               <h3 className="font-bold">{order.id}</h3>
                            </div>
                            <div>
                               <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Order Type</p>
                               <span className="px-3 py-1 bg-brand-gold/10 text-brand-gold text-[10px] font-bold rounded-full uppercase">{order.orderType}</span>
                            </div>
                            <div className="text-right">
                               <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Total</p>
                               <p className="font-serif text-lg">₹{order.total}</p>
                            </div>
                         </div>

                         {/* Status Tracker */}
                         <div className="relative">
                            <div className="absolute top-4 left-0 right-0 h-0.5 bg-gray-100 -z-10" />
                            <div className="flex justify-between">
                               {['Order Received', 'Preparing', 'Out for Delivery', 'Delivered'].map((step, idx) => {
                                  const isActive = getStatusIndex(order.status) >= idx;
                                  const isCurrent = getStatusIndex(order.status) === idx;
                                  return (
                                    <div key={step} className="flex flex-col items-center gap-2">
                                       <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-brand-gold shadow-lg shadow-brand-gold/30' : 'bg-gray-100'}`}>
                                          {isActive ? (
                                            isCurrent && order.status !== 'Delivered' ? <Loader2 className="w-4 h-4 text-white animate-spin" /> : <CheckCircle2 className="w-4 h-4 text-white" />
                                          ) : <Package className="w-4 h-4 text-gray-300" />}
                                       </div>
                                       <span className={`text-[8px] uppercase tracking-widest font-bold text-center w-12 ${isActive ? 'text-brand-charcoal' : 'text-gray-300'}`}>{step}</span>
                                    </div>
                                  )
                               })}
                            </div>
                         </div>
                      </motion.div>
                   ))}
                </div>
              </section>
            )}

            {/* Delivery Platforms Section */}
            <section className="space-y-8">
              <div className="flex items-center gap-4 text-left">
                <div className="w-10 h-[1px] bg-brand-gold" />
                <h2 className="text-2xl font-serif">Delivery Platforms</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {platforms.map((p) => (
                  <a
                    key={p.name}
                    href={p.link}
                    className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-xl transition-all"
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-12 h-12 ${p.color} rounded-2xl flex items-center justify-center shadow-lg shadow-black/5`}>
                        <ShoppingBag className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{p.name}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-gray-400 uppercase font-bold">
                           <Clock className="w-3 h-3" /> Estimate: {p.estimate}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-300 group-hover:text-brand-gold translate-x-0 group-hover:translate-x-2 transition-all" />
                  </a>
                ))}
              </div>
            </section>

            {/* Delivery Zones Visual */}
            <section className="space-y-8">
              <div className="flex items-center gap-4 text-left">
                <div className="w-10 h-[1px] bg-brand-gold" />
                <h2 className="text-2xl font-serif">Our Service Zones</h2>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden relative">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                       <p className="text-gray-500 text-sm leading-relaxed">
                          We deliver directly within a 10km radius from our Indiranagar kitchen. Check your zone for delivery fees.
                       </p>
                       <div className="space-y-4">
                          {deliveryZones.map(zone => (
                             <div key={zone.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                <div className="flex items-center gap-3">
                                   <div className={`w-3 h-3 rounded-full ${zone.color}`} />
                                   <span className="font-bold text-xs">{zone.name} ({zone.radius})</span>
                                </div>
                                <span className="text-[10px] uppercase font-bold text-brand-gold">{zone.fee} delivery</span>
                             </div>
                          ))}
                       </div>
                    </div>
                    {/* Visual Zone Map Cues */}
                    <div className="relative h-64 bg-gray-100 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
                       {/* Abstract Map Circles */}
                       <div className="absolute w-48 h-48 border-2 border-red-200 rounded-full animate-pulse opacity-20" />
                       <div className="absolute w-32 h-32 border-2 border-yellow-200 rounded-full opacity-40" />
                       <div className="absolute w-16 h-16 border-2 border-green-200 rounded-full opacity-60" />
                       <div className="relative z-10 w-12 h-12 bg-brand-charcoal rounded-3xl flex items-center justify-center shadow-2xl">
                          <MapPin className="w-6 h-6 text-brand-gold" />
                       </div>
                       <div className="absolute bottom-4 left-4 right-4 bg-white/80 backdrop-blur-md p-3 rounded-lg text-center">
                          <p className="text-[10px] font-bold uppercase text-brand-charcoal">📍 Indiranagar Hub</p>
                       </div>
                    </div>
                 </div>
              </div>
            </section>
          </div>

          {/* Sidebar / Cart Area */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-2xl shadow-brand-gold/5 flex flex-col h-full max-h-[80vh]">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-2xl font-serif">Your Order</h3>
                 <span className="bg-brand-gold/10 text-brand-gold px-3 py-1 rounded-full text-xs font-bold">{cart.length} items</span>
              </div>

              {/* Order Type Toggle */}
              <div className="flex p-1 bg-gray-50 rounded-2xl mb-8">
                 <button 
                  onClick={() => setOrderType('Delivery')}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${orderType === 'Delivery' ? 'bg-white shadow-md text-brand-charcoal' : 'text-gray-400 hover:text-brand-charcoal'}`}
                 >
                    Delivery
                 </button>
                 <button 
                  onClick={() => setOrderType('Dine-in')}
                  className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all ${orderType === 'Dine-in' ? 'bg-white shadow-md text-brand-charcoal' : 'text-gray-400 hover:text-brand-charcoal'}`}
                 >
                    Dine-in
                 </button>
              </div>

              {/* Items List */}
              <div className="flex-grow overflow-y-auto mb-8 pr-2 space-y-4">
                 <AnimatePresence mode="popLayout">
                    {cart.map(item => (
                      <motion.div 
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="flex items-center gap-4 group"
                      >
                         <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                         </div>
                         <div className="flex-grow min-w-0">
                            <h4 className="text-sm font-bold truncate">{item.name}</h4>
                            <p className="text-xs text-brand-gold">₹{item.price}</p>
                         </div>
                         <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded transition-colors shadow-sm"><Minus className="w-2.5 h-2.5 text-gray-500" /></button>
                            <span className="text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded transition-colors shadow-sm"><Plus className="w-2.5 h-2.5 text-gray-500" /></button>
                         </div>
                      </motion.div>
                    ))}
                 </AnimatePresence>
                 {cart.length === 0 && (
                   <div className="text-center py-12">
                      <ShoppingBag className="w-12 h-12 text-gray-100 mx-auto mb-4" />
                      <p className="text-gray-400 text-sm">Your cart is empty.</p>
                   </div>
                 )}
              </div>

              {/* Window Selection (Only for Direct Delivery) */}
              {orderType === 'Delivery' && cart.length > 0 && (
                <div className="mb-8">
                   <label className="block text-[10px] uppercase font-bold text-gray-400 mb-3 flex items-center gap-2">
                      <Clock className="w-3 h-3" /> Preferred Window
                   </label>
                   <select 
                    value={deliveryWindow}
                    onChange={(e) => setDeliveryWindow(e.target.value)}
                    className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-xs font-medium focus:ring-2 focus:ring-brand-gold"
                   >
                      {windows.map(w => <option key={w}>{w}</option>)}
                   </select>
                </div>
              )}

              {/* Total & Place Order */}
              <div className="space-y-4 pt-6 border-t border-gray-100">
                 <div className="flex justify-between items-center text-sm font-bold">
                    <span>Total</span>
                    <span className="text-xl font-serif">₹{total}</span>
                 </div>
                 <button 
                  onClick={() => placeOrder(orderType)}
                  disabled={cart.length === 0}
                  className="w-full bg-brand-charcoal text-white py-4 rounded-2xl font-bold hover:bg-brand-gold transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-[10px]"
                 >
                    Place {orderType} Order
                 </button>
                 <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400 uppercase font-bold">
                    <MessageCircle className="w-3 h-3 text-green-500" /> WhatsApp Direct Support Available
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
