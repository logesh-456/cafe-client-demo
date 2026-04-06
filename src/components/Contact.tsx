import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-red font-bold text-lg uppercase tracking-widest mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-brand-dark mb-8">Visit Our <span className="text-brand-orange">Cafe</span></h3>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6">
                <div className="bg-brand-orange/10 p-4 rounded-2xl">
                  <MapPin className="text-brand-orange w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-brand-dark mb-1">Address</h4>
                  <p className="text-gray-500 leading-relaxed">
                    88/69, Sanjeevarayanpet, Tondiarpet,<br />
                    Chennai, Tamil Nadu 600081
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-brand-red/10 p-4 rounded-2xl">
                  <Phone className="text-brand-red w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-brand-dark mb-1">Phone</h4>
                  <p className="text-gray-500">+91 8072 385 029</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-green-100 p-4 rounded-2xl">
                  <MessageCircle className="text-green-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-brand-dark mb-1">WhatsApp</h4>
                  <a 
                    href="https://wa.me/918072385029?text=Hello!%20I'd%20like%20to%20place%20an%20order%20from%20Goodies%20for%20Foodies."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-green-600 transition-colors"
                  >
                    +91 8072 385 029
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-blue-100 p-4 rounded-2xl">
                  <Clock className="text-blue-600 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl text-brand-dark mb-1">Opening Hours</h4>
                  <p className="text-gray-500">Mon - Sun: 8:00 AM – 11:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a 
                  key={i}
                  href="#" 
                  className="w-12 h-12 rounded-xl bg-brand-dark flex items-center justify-center text-white hover:bg-brand-orange transition-colors"
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-3xl overflow-hidden shadow-2xl border-8 border-brand-cream"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3885.454378601662!2d80.2882583!3d13.1337444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526f8000000001%3A0x0!2zMTPCsDA4JzAxLjUiTiA4MMKwMTcnMTcuNyJF!5e0!3m2!1sen!2sin!4v1712345678901!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
