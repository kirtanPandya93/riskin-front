// components/custom/course-contact/BookYourSlotPopup.js
"use client";

import React, { useState, useEffect } from 'react';
import { PiX, PiCalendarCheck, PiMapPin, PiClock } from 'react-icons/pi';

const BookYourSlotPopup = ({ courseData, delay = 5000 }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    // Check if popup was previously closed in this session
    const popupClosed = sessionStorage.getItem('bookSlotPopupClosed');
    if (popupClosed) return;

    // Show popup after specified delay
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const handleClose = () => {
    setShowPopup(false);
    // Remember that popup was closed for this session
    sessionStorage.setItem('bookSlotPopupClosed', 'true');
  };

  const handleBookSlot = () => {
    // Open booking form or redirect to booking page
    const bookingUrl = courseData?.bookingUrl || 'https://form.jotform.com/bookslot';
    window.open(bookingUrl, '_blank');
    handleClose();
  };

  if (!showPopup) return null;

  return (
    <>
      {/* Minimized State */}
      {isMinimized && (
        <div 
          className="fixed bottom-4 right-4 z-50 bg-[#00906D] text-white rounded-full p-4 shadow-2xl cursor-pointer animate-pulse"
          onClick={() => setIsMinimized(false)}
        >
          <PiCalendarCheck className="text-2xl" />
        </div>
      )}

      {/* Full Popup */}
      {!isMinimized && (
        <div className="fixed bottom-4 right-4 z-50 animate-slideIn">
          <div className="bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden max-w-sm">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#00906D] to-teal-700 text-white px-4 py-3 flex items-center justify-between">
              <h3 className="font-bold text-lg">Book Your Slot</h3>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(true)}
                  className="text-white/80 hover:text-white transition-colors p-1"
                  title="Minimize"
                >
                  <span className="text-xl">−</span>
                </button>
                <button
                  onClick={handleClose}
                  className="text-white/80 hover:text-white transition-colors p-1"
                  title="Close"
                >
                  <PiX className="text-xl" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="text-gray-700 mb-4">
                {courseData?.slotMessage || 'Limited seats available! Book your slot now for personalized career guidance.'}
              </p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <PiCalendarCheck className="text-[#00906D] text-lg flex-shrink-0" />
                  <span>{courseData?.nextBatchInfo || 'Next batch starts June 9th'}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <PiMapPin className="text-[#00906D] text-lg flex-shrink-0" />
                  <span>{courseData?.modeInfo || 'Online + Offline Options'}</span>
                </div>
                {courseData?.duration && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <PiClock className="text-[#00906D] text-lg flex-shrink-0" />
                    <span>{courseData.duration}</span>
                  </div>
                )}
              </div>

              <button 
                onClick={handleBookSlot}
                className="w-full bg-[#00906D] hover:bg-[#00906D]/90 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Book Your Slot Now
              </button>
              
              {courseData?.slotsRemaining && (
                <p className="text-xs text-gray-500 text-center mt-3">
                  Only {courseData.slotsRemaining} slots remaining!
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.5s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default BookYourSlotPopup;