import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ananya',
    role: 'Local Foodie',
    content: 'The milkshakes here are legendary! I visit almost every weekend. The ambiance is so youthful and energetic.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=arjun'
  },
  {
    name: 'Antony',
    role: 'College Student',
    content: 'Affordable and delicious. Their non-veg snacks are a must-try. Perfect spot for hanging out with friends!',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=priya'
  },
  {
    name: 'Yazhini',
    role: 'Fitness Enthusiast',
    content: 'I love that they have healthy options too. The salads and fresh juices are surprisingly tasty and filling.',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=vikram'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-brand-red relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-white/70 font-bold text-lg uppercase tracking-widest mb-4"></h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our <span className="text-brand-orange">Foodies</span> Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-2xl relative"
            >
              <Quote className="absolute top-6 right-8 w-12 h-12 text-brand-orange/10" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < t.rating ? 'text-brand-orange fill-brand-orange' : 'text-gray-200'}`} 
                  />
                ))}
              </div>
              <p className="text-gray-600 mb-8 italic leading-relaxed">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <img 
                  src={t.avatar} 
                  alt={t.name} 
                  className="w-12 h-12 rounded-full border-2 border-brand-orange/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-brand-dark">{t.name}</h4>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
