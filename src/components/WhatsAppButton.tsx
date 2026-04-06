import React from 'react';
import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

import img from './i2.png'

export default function WhatsAppButton() {
  const phoneNumber = "918072385029";
  const message = encodeURIComponent("Hello! I'd like to place an order from Goodies for Foodies.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
    
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <img 
        src={img} 
        alt="WhatsApp" 
        className="w-8 h-8 object-contain" 
      />
      
      
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 font-bold whitespace-nowrap">
        Order on WhatsApp
      </span>
    </motion.a>
  );
}
