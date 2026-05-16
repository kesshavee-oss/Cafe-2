/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShieldCheck, Heart, Coffee } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 min-h-screen bg-brand-warm-white">
      <section className="relative h-[60vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920" 
          alt="Coffee Plantation" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
           <div className="text-center text-white px-6">
              <h1 className="text-5xl md:text-7xl font-serif mb-4">Born in the Hills.</h1>
              <p className="text-brand-gold uppercase tracking-widest font-bold">The Story of Chikmagalur Coffee</p>
           </div>
        </div>
      </section>

      <section className="py-24 max-w-4xl mx-auto px-6">
        <div className="prose prose-brand max-w-none">
          <h2 className="text-4xl mb-8 font-serif">A Legacy of Quality</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-8">
            The Artisan Bistro wasn't just built in a kitchen; it was rooted in the high-altitude estates of the Western Ghats. We believe that coffee is more than just a morning routine—it's a connection to the soil, the climate, and the hard-working hands that pick every berry.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 my-16 text-center">
             <div className="space-y-4">
                <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto">
                   <Coffee className="w-8 h-8 text-brand-gold" />
                </div>
                <h4 className="font-bold">Micro-lot Sourcing</h4>
                <p className="text-xs text-gray-500">Directly sourced from small estates for peak freshness.</p>
             </div>
             <div className="space-y-4">
                <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto">
                   <ShieldCheck className="w-8 h-8 text-brand-gold" />
                </div>
                <h4 className="font-bold">100% Traceable</h4>
                <p className="text-xs text-gray-500">Know exactly which hill your coffee came from.</p>
             </div>
             <div className="space-y-4">
                <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto">
                   <Heart className="w-8 h-8 text-brand-gold" />
                </div>
                <h4 className="font-bold">Fair Trade</h4>
                <p className="text-xs text-gray-500">Supporting our farmers with premium wages.</p>
             </div>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our mission is to bring the "Bistro" lifestyle to India's urban hubs, creating a third space where work and leisure blend seamlessly. From our polished concrete floors to our gold-dipped lighting, every detail is crafted to make you feel inspired.
          </p>
        </div>
      </section>
    </div>
  );
}
