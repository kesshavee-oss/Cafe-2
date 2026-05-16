/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Instagram, Star } from 'lucide-react';
import { GALLERY_IMAGES, REVIEWS } from '../data';

export default function Experience() {
  return (
    <div className="pt-24 min-h-screen bg-brand-charcoal text-white">
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-serif mb-6">The Experience</h1>
          <p className="text-brand-gold uppercase tracking-widest text-sm font-bold">Atmosphere, Detail, Connection</p>
        </div>

        {/* Masonry Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {GALLERY_IMAGES.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-2xl group ${idx % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img 
                src={src} 
                alt={`Gallery ${idx}`} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 aspect-square" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <Instagram className="w-6 h-6 text-white" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extended Reviews */}
        <div className="border-t border-white/10 pt-24">
            <h2 className="text-4xl font-serif mb-16 text-center">Community Voices</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {REVIEWS.map((review) => (
                    <div key={review.id} className="bg-white/5 p-8 rounded-2xl border border-white/5">
                        <div className="flex gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-brand-gold text-brand-gold' : 'text-white/10'}`} />
                            ))}
                        </div>
                        <p className="text-md font-serif italic mb-6 leading-relaxed text-gray-300">"{review.comment}"</p>
                        <div className="flex justify-between items-center text-xs font-medium">
                            <span className="text-brand-gold">— {review.author}</span>
                            <span className="text-gray-500">{review.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>
    </div>
  );
}
