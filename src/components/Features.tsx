import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Wallet, Zap, Clock } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'We source only the freshest, locally grown produce for every dish.',
    color: 'bg-green-100 text-green-600'
  },
  {
    icon: Wallet,
    title: 'Affordable Price',
    description: 'Premium taste that doesn\'t break the bank. Quality for everyone.',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    icon: Zap,
    title: 'Fast Service',
    description: 'Hungry? We get your food to the table in record time.',
    color: 'bg-yellow-100 text-yellow-600'
  },
  {
    icon: Clock,
    title: 'Open Late',
    description: 'Cravings at night? We are open till 11 PM every single day.',
    color: 'bg-purple-100 text-purple-600'
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold text-lg uppercase tracking-widest mb-4">Why Us?</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">What Makes Us <span className="text-brand-orange">Special</span></h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-brand-cream border border-brand-orange/5 hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${feature.color} group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-brand-dark mb-4">{feature.title}</h4>
              <p className="text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
