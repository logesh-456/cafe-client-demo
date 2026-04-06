import React from 'react';
import { UtensilsCrossed, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/4264/4264693.png" 
                alt="Love Bites Logo" 
                className="w-10 h-10 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="font-bold text-2xl tracking-tight">
                Love<span className="text-brand-orange">Bites</span>
              </span>
            </a>
            <p className="text-gray-400 max-w-md mb-8">
              Chennai's favorite spot for healthy and delicious treats. We're committed to serving you the best flavors with the freshest ingredients.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              {['Home', 'About', 'Menu', 'Features', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-brand-orange transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-4 text-sm">Subscribe to get special offers and menu updates.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 w-full focus:outline-none focus:border-brand-orange"
              />
              <button className="bg-brand-red px-4 py-2 rounded-xl hover:bg-brand-orange transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© 2026 Love bites. All rights reserved.</p>
          <div className="flex items-center gap-2">
            Made with <Heart className="w-4 h-4 text-brand-red fill-brand-red" /> in Chennai
          </div>
        </div>
      </div>
    </footer>
  );
}
