import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap } from 'lucide-react';

// ✅ YOUR WHATSAPP NUMBER (with country code, no + or spaces)
const WHATSAPP_NUMBER = '918072385029'; // 🔁 Replace with your actual number

const categories = ['All', 'Milkshakes', 'Snacks', 'Veg', 'Non-Veg'];

const menuItems = [
  {
    id: 1,
    name: 'Classic Chocolate Shake',
    category: 'Milkshakes',
    price: 120,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400',
    description: 'Rich, creamy chocolate blended to perfection.'
  },
  {
    id: 2,
    name: 'Spicy Paneer Tikka',
    category: 'Veg',
    price: 180,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800',
    description: 'Grilled paneer cubes marinated in secret spices.'
  },
  {
    id: 3,
    name: 'Crispy Chicken Wings',
    category: 'Non-Veg',
    price: 220,
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&q=80&w=400',
    description: 'Golden fried wings with a spicy kick.'
  },
  {
    id: 4,
    name: 'Loaded Nachos',
    category: 'Snacks',
    price: 150,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=400',
    description: 'Topped with cheese, salsa, and jalapeños.'
  },
  {
    id: 5,
    name: 'Strawberry Bliss Shake',
    category: 'Milkshakes',
    price: 130,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800',
    description: 'Fresh strawberries blended with premium ice cream.'
  },
  {
    id: 6,
    name: 'Veg Spring Rolls',
    category: 'Veg',
    price: 140,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400',
    description: 'Crispy rolls stuffed with seasoned vegetables.'
  },
  {
    id: 7,
    name: 'Chicken Club Sandwich',
    category: 'Non-Veg',
    price: 190,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400',
    description: 'Triple-layered sandwich with grilled chicken and egg.'
  },
  {
    id: 8,
    name: 'French Fries',
    category: 'Snacks',
    price: 90,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400',
    description: 'Classic salted fries, crispy on the outside.'
  }
];

// ✅ WhatsApp redirect handler
function handleBuyNow(item) {
  const message = `🛒 *New Order!*\n\n*Item:* ${item.name}\n*Category:* ${item.category}\n*Price:* ₹${item.price}\n\n📝 ${item.description}\n\nPlease confirm my order. Thank you!`;
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  window.open(url, '_blank');
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 px-6 bg-brand-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-brand-red font-bold text-lg uppercase tracking-widest mb-4">Our Menu</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">
            Explore Our <span className="text-brand-orange">Deliciousness</span>
          </h3>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-brand-red text-white shadow-lg scale-105'
                    : 'bg-white text-gray-600 hover:bg-brand-orange/10 hover:text-brand-orange'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode='popLayout'>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass group rounded-3xl overflow-hidden flex flex-col h-full"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-brand-red font-bold shadow-sm">
                    ₹{item.price}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-xl text-brand-dark">{item.name}</h4>
                  </div>
                  <p className="text-gray-500 text-sm mb-6 flex-grow">{item.description}</p>

                  {/* ✅ Buy Now → WhatsApp */}
                  <button
                    onClick={() => handleBuyNow(item)}
                    className="w-full bg-brand-dark text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-red transition-colors group/btn"
                  >
                    <Zap className="w-5 h-5 group-hover/btn:scale-110 transition-transform" />
                    Buy Now
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}