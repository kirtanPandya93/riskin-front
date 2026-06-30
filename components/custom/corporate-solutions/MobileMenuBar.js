// components/custom/corporate-solutions/MobileMenuBar.js
"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  PiHouse,
  PiGraduationCap,
  PiGear,
  PiEnvelope,
  PiInfo
} from 'react-icons/pi';

const MobileMenuBar = ({ navigationItems, onScrollToSection }) => {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Hide/show based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const menuIcons = {
    'About': PiInfo,
    'Programs': PiGraduationCap,
    'Solutions': PiGear,
    'Contact': PiEnvelope
  };

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: isVisible ? 0 : 100 }}
      transition={{ duration: 0.3 }}
      className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-2xl z-40"
    >
      <div className="flex items-center justify-around py-2">
        {navigationItems.map((item, index) => {
          const Icon = menuIcons[item.label] || PiHouse;
          return (
            <button
              key={index}
              onClick={() => {
                setActiveSection(index);
                onScrollToSection(item.ref);
              }}
              className="flex flex-col items-center justify-center py-2 px-3 group"
            >
              <div className={`p-2 rounded-lg transition-all duration-300 ${
                activeSection === index 
                  ? 'bg-[#1E3A5F] shadow-lg' 
                  : 'group-hover:bg-gray-100'
              }`}>
                <Icon className={`w-5 h-5 transition-colors ${
                  activeSection === index 
                    ? 'text-white' 
                    : 'text-gray-600 group-hover:text-[#1E3A5F]'
                }`} />
              </div>
              <span className={`text-xs mt-1 transition-colors ${
                activeSection === index 
                  ? 'text-[#1E3A5F] font-semibold' 
                  : 'text-gray-600'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default MobileMenuBar;