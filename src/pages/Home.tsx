/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MENU_ITEMS, REVIEWS } from '../data';

export default function Home() {
  const specials = MENU_ITEMS.filter(item => item.isSpecial);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1920" 
            alt="Bistro Interior" 
            className="w-full h-full object-cover ken-burns"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-brand-gold uppercase tracking-[0.3em] font-medium mb-4"
          >
            Established 2024 • Bangalore
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl text-white font-serif leading-tight mb-8"
          >
            More than just a cup—<br /><span className="italic">it’s a craft.</span>
          </motion.h1>
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ duration: 1, delay: 0.5 }}
             className="flex flex-wrap justify-center gap-6"
          >
            <Link to="/menu" className="bg-brand-gold text-white px-10 py-4 rounded-full font-bold hover:bg-brand-gold/90 transition-all flex items-center gap-2">
              Explore Menu <ChevronRight className="w-4 h-4" />
            </Link>
            <Link to="/about" className="bg-transparent border border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-brand-charcoal transition-all">
              Our Story
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-12 bg-white/30" />
          <span className="text-white/50 text-[10px] uppercase tracking-widest">Scroll</span>
        </div>
      </section>

      {/* Daily Specials Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-[1px] bg-brand-gold" />
            <h2 className="text-3xl md:text-4xl font-serif">Daily Specials</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {specials.map((special, idx) => (
              <motion.div 
                key={special.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex flex-col md:flex-row gap-8 items-center bg-brand-warm-white p-8 rounded-[2.5rem] border border-gray-100 group cursor-pointer"
              >
                <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
                  <img 
                    src={special.image} 
                    alt={special.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-brand-gold mb-3">
                    <Star className="w-4 h-4 fill-brand-gold" />
                    <span className="text-[10px] uppercase tracking-widest font-bold">Recommended for Today</span>
                  </div>
                  <h3 className="text-2xl mb-2">{special.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{special.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-serif">₹{special.price}</span>
                    <button className="text-xs uppercase tracking-widest font-bold border-b border-brand-charcoal pb-1 hover:text-brand-gold hover:border-brand-gold transition-all">Order Now</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Sneak Peek */}
      <section className="py-24 bg-brand-gold/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl mb-12">Loved by the community.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                 {REVIEWS.slice(0, 2).map((review) => (
                    <div key={review.id} className="bg-white p-10 rounded-3xl border border-brand-gold/10 text-left">
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-brand-gold text-brand-gold' : 'text-gray-200'}`} />
                            ))}
                        </div>
                        <p className="text-lg font-serif italic mb-6 leading-relaxed">"{review.comment}"</p>
                        <div className="flex justify-between items-center text-sm font-medium">
                            <span className="text-brand-charcoal">— {review.author}</span>
                        </div>
                    </div>
                ))}
            </div>
            <Link to="/experience" className="text-xs font-bold uppercase tracking-widest border-b-2 border-brand-charcoal pb-2 hover:text-brand-gold hover:border-brand-gold transition-all">
                View Gallery & Reviews
            </Link>
        </div>
      </section>
    </div>
  );
}
