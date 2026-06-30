// components/custom/course-contact/StickyContactBar.js
"use client";

import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { PiPhone, PiWhatsappLogo, PiCalendarCheck, PiClock, PiX } from 'react-icons/pi';

const StickyContactBar = ({ contactInfo, upcomingBatches = [] }) => {
  const [showBatches, setShowBatches] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [isVisible, setIsVisible] = useState(false); // Changed to false initially
  const [hasScrolled, setHasScrolled] = useState(false);

  // Default contact info if not provided
  const defaultContactInfo = {
    phoneIndia: '+91-7303381314',
    phoneUS: '+1-415-960-7534',
    whatsappIndia: '917303381314',
    whatsappUS: '14159607534',
    email: 'support@riskinn.com'
  };

  const contact = { ...defaultContactInfo, ...contactInfo };
  const batches = upcomingBatches;

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('stickyContactBarClosed', 'true');
  };

  // Check if bar was previously closed and handle scroll detection
  useEffect(() => {
    const barClosed = sessionStorage.getItem('stickyContactBarClosed');
    if (barClosed) {
      setIsVisible(false);
      return;
    }

    // Function to handle scroll
    const handleScroll = () => {
      if (!hasScrolled && window.scrollY > 100) { // Show after 100px scroll
        setHasScrolled(true);
        setIsVisible(true);
      }
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll);

    // Check initial scroll position (in case page is already scrolled on load)
    if (window.scrollY > 100) {
      setHasScrolled(true);
      setIsVisible(true);
    }

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasScrolled]);

  if (!isVisible) return null;

  return (
    <>
      <div className={`fixed bottom-0 left-0 right-0 z-30 bg-gray-900 border-t border-gray-800 shadow-2xl transform transition-transform duration-500 ease-out ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}>
        <div className="container mx-auto px-4 py-3">
          <div className="relative flex flex-row md:flex-row items-center justify-between gap-3 px-[40px]">
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-2 right-2 text-gray-400 hover:text-white transition-colors p-1"
              aria-label="Close contact bar"
            >
              <PiX className="text-lg" />
            </button>

            {/* Contact Options */}
            <div className="w-[100%] flex items-end gap-2 md:gap-4 justify-end md:justify-start">
              {/* Phone - Show only on desktop */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowPhone(!showPhone);
                    setShowWhatsApp(false)
                    setShowBatches(false);
                  }}
                  className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-3 md:px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  <PiPhone className="text-lg md:text-xl" />
                  <span className="hidden md:inline font-medium">Phone</span>
                </button>

                {/* Phone Options Dropdown */}
                {showPhone && (
                  <>
                    <div
                      className="fixed inset-0 bg-transparent z-40"
                      onClick={() => setShowPhone(false)}
                    />

                    <div className="absolute bottom-full right-0 mb-2 w-48 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden z-50">
                      <div className="bg-gray-800 text-white px-4 py-2">
                        <h3 className="font-semibold text-sm">Choose Region</h3>
                      </div>
                      <div className="p-2">
                        <a
                          href={`tel:${contact.phoneIndia}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-3 hover:bg-gray-50 rounded transition-colors"
                          onClick={() => setShowPhone(false)}
                        >
                          <PiPhone className="text-gray-800" />
                          <span className="text-sm font-medium">India 🇮🇳</span>
                        </a>
                        <a
                          href={`tel:${contact.phoneUS}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-3 hover:bg-gray-50 rounded transition-colors"
                          onClick={() => setShowPhone(false)}
                        >
                          <PiPhone className="text-gray-800" />
                          <span className="text-sm font-medium">USA 🇺🇸</span>
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* WhatsApp Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowWhatsApp(!showWhatsApp);
                    setShowBatches(false);
                    setShowPhone(false);
                  }}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-3 md:px-4 py-2 rounded-lg transition-colors text-sm"
                >
                  <PiWhatsappLogo className="text-lg md:text-xl" />
                  <span className="hidden md:inline font-medium">WhatsApp</span>
                </button>

                {/* WhatsApp Options Dropdown */}
                {showWhatsApp && (
                  <>
                    <div
                      className="fixed inset-0 bg-transparent z-40"
                      onClick={() => setShowWhatsApp(false)}
                    />

                    <div className="absolute bottom-full right-0 mb-2 w-48 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden z-50">
                      <div className="bg-green-600 text-white px-4 py-2">
                        <h3 className="font-semibold text-sm">Choose Region</h3>
                      </div>
                      <div className="p-2">
                        <a
                          href={`https://wa.me/${contact.whatsappIndia}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-3 hover:bg-gray-50 rounded transition-colors"
                          onClick={() => setShowWhatsApp(false)}
                        >
                          <PiWhatsappLogo className="text-green-600" />
                          <span className="text-sm font-medium">India 🇮🇳</span>
                        </a>
                        <a
                          href={`https://wa.me/${contact.whatsappUS}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 p-3 hover:bg-gray-50 rounded transition-colors"
                          onClick={() => setShowWhatsApp(false)}
                        >
                          <PiWhatsappLogo className="text-green-600" />
                          <span className="text-sm font-medium">USA 🇺🇸</span>
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Upcoming Batches Button */}
            {upcomingBatches.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => {
                    setShowBatches(!showBatches);
                    setShowWhatsApp(false);
                    setShowPhone(false);
                  }}
                  className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-3 md:px-4 py-2 rounded-lg transition-colors font-medium text-sm"
                >
                  <PiCalendarCheck className="text-lg md:text-xl" />
                  <span className="hidden md:inline">Upcoming Cohorts</span>
                </button>

                {/* Batches Dropdown */}
                {showBatches && (
                  <>
                    {/* Backdrop */}
                    <div
                      className="fixed inset-0 bg-transparent z-40"
                      onClick={() => setShowBatches(false)}
                    />

                    <div className="absolute bottom-full right-0 mb-2 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden z-50">
                      <div className="bg-[#00906D] text-white px-4 py-3">
                        <h3 className="font-semibold">Upcoming Cohorts</h3>
                      </div>
                      <div className="max-h-64 overflow-y-auto px-[5px]">
                        {batches.map((batch) => (
                          <Link href={batch?.link || '#'} key={batch.id} className="border-b border-gray-100 last:border-b-0 p-4 hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-start">
                              <div className="pr-2">
                                <h4 className="font-medium text-gray-900 text-sm">{batch.name}</h4>
                                {batch?.date && batch?.date !== "" && (
                                  <p className="text-xs text-gray-600 mt-1">
                                    <PiClock className="inline mr-1" />
                                    {batch.date}
                                  </p>
                                )}
                              </div>
                              {batch.slots && (
                                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full whitespace-nowrap">
                                  {batch.slots} slots
                                </span>
                              )}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Spacer to prevent content overlap */}
      {isVisible && <div className="h-20 md:h-16"></div>}
    </>
  );
};

export default StickyContactBar;