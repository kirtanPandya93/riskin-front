// components/custom/corporate-solutions/FloatingCTA.js
"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PiChatCircleDots,
  PiPhone,
  PiWhatsappLogo,
  PiEnvelope,
  PiX,
  PiSparkle
} from 'react-icons/pi';

const FloatingCTA = ({ onScrollToForm }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showPulse, setShowPulse] = useState(true);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200 && !hasScrolled) {
        setHasScrolled(true);
        // Show pulse animation after scrolling
        setTimeout(() => setShowPulse(true), 1000);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasScrolled]);

  // Hide pulse when menu is opened
  useEffect(() => {
    if (isOpen) {
      setShowPulse(false);
    }
  }, [isOpen]);

  const contactOptions = [
    {
      icon: PiWhatsappLogo,
      label: 'WhatsApp',
      action: () => window.open('https://wa.me/918859702673', '_blank'),
      color: 'from-green-500 to-green-600'
    },
    {
      icon: PiPhone,
      label: 'Call Now',
      action: () => window.location.href = 'tel:+918859702673',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: PiEnvelope,
      label: 'Get Quote',
      action: onScrollToForm,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <>
      {/* Mobile Only */}
      <div className="lg:hidden">
        {/* Floating Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: hasScrolled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-20 right-6 z-50"
        >
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`relative p-4 rounded-full shadow-2xl transition-all duration-300 ${
              isOpen 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-gradient-to-br from-[#00906D] to-[#00a87e] hover:from-[#00a87e] hover:to-[#00906D]'
            }`}
            aria-label={isOpen ? 'Close menu' : 'Open contact menu'}
          >
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isOpen ? (
                <PiX className="w-6 h-6 text-white" />
              ) : (
                <PiChatCircleDots className="w-6 h-6 text-[#1E3A5F]" />
              )}
            </motion.div>

            {/* Pulse Animation */}
            {showPulse && !isOpen && (
              <>
                <span className="absolute inset-0 rounded-full bg-[#00906D] animate-ping opacity-30"></span>
                <span className="absolute inset-0 rounded-full bg-[#00906D] animate-ping opacity-20" style={{ animationDelay: '0.5s' }}></span>
              </>
            )}

            {/* Badge */}
            {!isOpen && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              >
                <PiSparkle className="w-3 h-3" />
              </motion.div>
            )}
          </button>
        </motion.div>

        {/* Contact Options Menu */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/30 z-40"
                onClick={() => setIsOpen(false)}
              />

              {/* Options */}
              <div className="fixed bottom-36 right-6 z-50 space-y-3">
                {contactOptions.map((option, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 20, scale: 0.8 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => {
                        option.action();
                        setIsOpen(false);
                      }}
                      className="flex items-center gap-3 bg-white rounded-full pl-4 pr-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300 group"
                    >
                      <div className={`p-2 rounded-full bg-gradient-to-br ${option.color} group-hover:scale-110 transition-transform`}>
                        <option.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-semibold text-gray-800 whitespace-nowrap">
                        {option.label}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default FloatingCTA;