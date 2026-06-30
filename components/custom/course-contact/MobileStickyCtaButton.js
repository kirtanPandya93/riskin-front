// components/custom/course-contact/MobileStickyCtaButton.js
"use client";

import React, { useState, useEffect } from 'react';
import { PiChatCircleDots } from 'react-icons/pi';

const MobileStickyCtaButton = ({ onScrollToForm }) => {
  const [showText, setShowText] = useState(true);

  useEffect(() => {
    // Create blinking effect - show for 3 seconds, hide for 2 seconds
    const interval = setInterval(() => {
      setShowText(prev => !prev);
    }, showText ? 3000 : 2000);

    return () => clearInterval(interval);
  }, [showText]);

  return (
    <div className="lg:hidden fixed bottom-[40%] right-6 z-40">
      {/* Blinking Text */}
      <div
        className={`absolute bottom-full right-0 mb-3 transition-all duration-500 ${
          showText ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        <div className="bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg border border-gray-200 whitespace-nowrap relative">
          <span className="text-sm font-medium">Need Help? Talk to us!</span>
          {/* Small triangle pointer */}
          <div className="absolute bottom-0 right-6 transform translate-y-full">
            <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-white"></div>
          </div>
        </div>
      </div>

      {/* Main Button */}
      <button
        onClick={onScrollToForm}
        className="bg-[#00906D] hover:bg-[#007A5B] text-white rounded-full p-4 shadow-lg transform transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#00906D]/30"
        aria-label="Connect with a Counsellor"
      >
        <PiChatCircleDots className="text-2xl" />
        
        {/* Pulse Ring Animation */}
        <span className="absolute inset-0 rounded-full animate-ping bg-[#00906D] opacity-20"></span>
      </button>
    </div>
  );
};

export default MobileStickyCtaButton;