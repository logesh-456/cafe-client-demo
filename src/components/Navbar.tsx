import React, { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import logo from './logo.png'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Features', href: '#features' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'glass py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="relative">
            <img 
              src={logo} 
              alt="Love Bites Logo" 
              className="w-10 h-10 object-contain group-hover:scale-110 transition-transform"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className={cn(
            "font-bold text-xl tracking-tight",
            scrolled ? "text-brand-red" : "text-white"
          )}>
            Love <span className="text-brand-orange">Bites</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={cn(
                "font-medium transition-colors hover:text-brand-orange",
                scrolled ? "text-brand-dark" : "text-white"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#menu"
            className="bg-brand-red text-white px-6 py-2 rounded-full font-semibold hover:bg-brand-orange transition-colors shadow-lg"
          >
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-dark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className={scrolled ? "text-brand-dark" : "text-white"} />
          ) : (
            <Menu className={scrolled ? "text-brand-dark" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-white/10 md:hidden flex flex-col p-6 gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-brand-dark font-medium hover:text-brand-orange transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#menu"
              onClick={() => setIsOpen(false)}
              className="bg-brand-red text-white px-6 py-3 rounded-xl font-semibold w-full text-center"
            >
              Order Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
