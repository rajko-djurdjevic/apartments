import React from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { WHATSAPP_PHONE, EMAIL_ADDRESS, generateWhatsAppLink, generateEmailLink } from '../data';

export default function FloatingActions() {
  const whatsappUrl = generateWhatsAppLink('Hello! I am interested in booking an apartment at Tamanda Apartments. Please share more details.');
  const emailUrl = generateEmailLink('Inquiry - Fully Furnished Apartment Reservation', 'Hello Tamanda Apartments,\n\nI am interested in renting one of your apartments. Please provide details regarding booking procedures.\n\nThank you.');

  return (
    <div id="floating-actions-desktop" className="fixed bottom-6 right-6 flex flex-col gap-3 z-50 pointer-events-none">
      {/* Email Floating Button */}
      <motion.a
        id="floating-email-btn"
        href={emailUrl}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        whileHover={{ scale: 1.1, rotate: -3 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto flex items-center justify-center w-12 h-12 rounded-full bg-slate-900 text-amber-400 hover:text-white shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all duration-300 border border-slate-700/50"
        title="Email Us"
      >
        <Mail className="w-5 h-5" />
      </motion.a>

      {/* WhatsApp Floating Button */}
      <motion.a
        id="floating-whatsapp-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        whileHover={{ scale: 1.1, rotate: 3 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto flex items-center justify-center w-13 h-13 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl hover:shadow-2xl animate-whatsapp-pulse cursor-pointer border border-emerald-400/35"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </motion.a>
    </div>
  );
}
