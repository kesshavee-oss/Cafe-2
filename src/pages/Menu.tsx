/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, Plus, Minus, ShoppingCart } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { Category, Dietary } from '../types';
import { useCart } from '../CartContext';

export default function Menu() {
  const { addToCart, cart, updateQuantity } = useCart();
  const [activeTab, setActiveTab] = useState<Category>('Breakfast');
  const [activeDietary, setActiveDietary] = useState<Dietary | 'All'>('All');
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 300);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredItems = MENU_ITEMS.filter(item => 
    item.category === activeTab && 
    (activeDietary === 'All' || item.dietary.includes(activeDietary as Dietary))
  );

  const getItemQuantity = (id: string) => {
    return cart.find(i => i.id === id)?.quantity || 0;
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-warm-white">
      {/* Menu Header */}
      <section className="py-20 text-center px-6">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-brand-gold uppercase tracking-[0.3em] text-xs font-bold mb-4"
        >
          Taste the Craft
        </motion.p>
        <h1 className="text-5xl md:text-7xl font-serif mb-6">Our Full Menu</h1>
        <div className="w-24 h-1 bg-brand-gold mx-auto" />
      </section>

      {/* Sticky Sub-Nav */}
      <div className={`z-40 transition-all duration-300 ${isSticky ? 'fixed top-20 left-0 right-0 bg-white shadow-md py-4' : 'relative py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
           <div className="inline-flex flex-wrap justify-center gap-2 p-1 bg-gray-100 rounded-full" role="tablist">
            {(['Breakfast', 'Lunch', 'Specialty Coffee'] as Category[]).map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 rounded-full transition-all text-xs font-bold uppercase tracking-wider ${activeTab === tab ? 'bg-brand-charcoal text-white shadow-md' : 'text-gray-500 hover:text-brand-charcoal'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="flex justify-center flex-wrap gap-2">
            {['All', 'Veg', 'Vegan', 'GF', 'Non-Veg'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveDietary(filter as any)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${activeDietary === filter ? 'bg-brand-gold border-brand-gold text-white' : 'border-gray-200 text-gray-500 hover:border-brand-gold hover:text-brand-gold'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent flex gap-2">
                      {item.dietary.map(d => (
                        <span key={d} className="bg-white/20 backdrop-blur-md text-white text-[8px] uppercase font-bold px-2 py-0.5 rounded border border-white/20 flex items-center gap-1">
                          {d === 'Vegan' || d === 'Veg' ? <Leaf className="w-2.5 h-2.5" /> : null}
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold">{item.name}</h3>
                      <span className="font-serif text-brand-gold text-lg">₹{item.price}</span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-grow">{item.description}</p>
                    
                    <div className="mt-auto">
                      {getItemQuantity(item.id) > 0 ? (
                        <div className="flex items-center justify-between bg-brand-charcoal text-white rounded-xl p-1">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-bold">{getItemQuantity(item.id)}</span>
                          <button 
                             onClick={() => updateQuantity(item.id, 1)}
                             className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button 
                          onClick={() => addToCart(item)}
                          className="w-full py-3 rounded-xl border border-brand-charcoal text-[10px] font-bold uppercase tracking-widest hover:bg-brand-charcoal hover:text-white transition-all flex items-center justify-center gap-2"
                        >
                          <Plus className="w-3 h-3" /> Add to Order
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredItems.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-400 italic">No items found matching your filter.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
