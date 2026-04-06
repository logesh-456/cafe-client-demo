import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Flame, Heart, Star } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800"
                alt="Cafe Interior"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              animate={{ 
                y: [0, -15, 0],
              }}
              transition={{ 
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                opacity: { delay: 0.5 }
              }}
              className="absolute -bottom-8 -right-8 bg-brand-orange p-8 rounded-3xl shadow-xl hidden lg:block"
            >
              <div className="text-white text-center">
                <span className="block text-4xl font-bold">100%</span>
                <span className="text-sm uppercase tracking-wider font-semibold">Fresh Quality</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-brand-red font-bold text-lg uppercase tracking-widest mb-4 flex items-center gap-2"
            >
              <Star className="w-5 h-5 fill-brand-red" /> Our Story
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold text-brand-dark mb-6 leading-tight"
            >
              A Vibe That Feels Like <span className="text-brand-orange">Home</span> 
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-gray-600 text-lg mb-8 leading-relaxed"
            >
              Goodies for Foodies isn't just a cafe; it's a celebration of Chennai's vibrant food culture. We believe that healthy food should never be boring. Our kitchen is a playground where fresh ingredients meet traditional recipes with a youthful twist.
            </motion.p>

            <div className="grid grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                transition={{ delay: 0.5 }}
                className="p-6 rounded-2xl bg-brand-cream border border-brand-orange/10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Leaf className="text-green-600 w-6 h-6" />
                </div>
                <h4 className="font-bold text-brand-dark mb-2">Veg Delights</h4>
                <p className="text-sm text-gray-500">Fresh, green, and packed with nutrients. 🥗</p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -5 }}
                transition={{ delay: 0.6 }}
                className="p-6 rounded-2xl bg-brand-cream border border-brand-orange/10 shadow-sm hover:shadow-md transition-all"
              >
                <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <Flame className="text-brand-red w-6 h-6" />
                </div>
                <h4 className="font-bold text-brand-dark mb-2">Non-Veg Treats</h4>
                <p className="text-sm text-gray-500">Juicy, spicy, and absolutely irresistible. 🍗</p>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="mt-10 flex items-center gap-4 p-4 bg-brand-orange/5 rounded-2xl border border-brand-orange/20"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="text-brand-red fill-brand-red w-8 h-8 shrink-0" />
              </motion.div>
              <p className="text-brand-dark font-medium italic">
                "We cook with love, serve with a smile, and treat every customer like family."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
