// components/custom/course-contact/CourseCountdownHeader.js
"use client";

import React, { useState, useEffect } from 'react';
import { PiClock, PiX } from 'react-icons/pi';

const CourseCountdownHeader = ({ courseData, isVisible, setIsVisible }) => {
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [headerTopClass, setHeaderTopClass] = useState('top-16'); // State for dynamic top class

  useEffect(() => {
    // Check if header was previously closed
    const headerClosed = sessionStorage.getItem('countdownHeaderClosed');
    if (headerClosed) {
      setIsVisible(false);
      // If not visible, no need to proceed with timer or scroll logic for this component instance
      return;
    }

    // Countdown timer logic
    const targetDate = courseData?.nextBatchDate ? new Date(courseData.nextBatchDate) : new Date('2025-06-01T10:00:00');
    
    const timerInterval = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeRemaining({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        clearInterval(timerInterval);
        // Optionally set remaining time to zero or handle countdown ended state
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    // Scroll handling logic
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setHeaderTopClass('top-0'); // When scrolled down, move to top-0
      } else {
        setHeaderTopClass('top-16'); // At the very top, position below navbar
      }
    };

    // Add event listener only if the component is visible
    if (isVisible) {
      window.addEventListener('scroll', handleScroll);
      handleScroll(); // Call handler once to set initial position based on current scroll
    }

    return () => {
      clearInterval(timerInterval);
      if (isVisible) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [courseData?.nextBatchDate, isVisible]); // Rerun effect if isVisible changes

  const formatNumber = (num) => String(num).padStart(2, '0');

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('countdownHeaderClosed', 'true');
  };

  // Don't render if not visible or no batch info and countdown is not explicitly shown
  if (!isVisible || !courseData?.showCountdown) return null;

  return (
    <div className={`fixed ${headerTopClass} left-0 right-0 z-40 w-full bg-gradient-to-r from-[#00906D] via-teal-700 to-[#00906D] shadow-lg transition-all duration-300 ease-in-out`}> {/* Added transition */}
      <div className="container mx-auto px-4 py-3">
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-3 md:px-[50px]">
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-0 right-2 md:right-4 text-white/80 hover:text-white transition-colors p-1"
            aria-label="Close countdown header"
          >
            <PiX className="text-xl" />
          </button>

          {/* Course Info */}
          <div className="text-center md:text-left pr-8 md:pr-0 w-[100%] md:w-[50%]">
            <p className="text-white text-sm md:text-base">
              Next <span className="font-bold text-yellow-300">
                {courseData?.batchType || 'Live Online Batch'}
              </span> of our {' '}
              <span className="font-bold">{courseData?.courseTitle || 'Program'}</span> starts on{' '}
              <span className="font-bold text-yellow-300">
                {courseData?.batchStartDate || '1st June'}
              </span>
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
              <div className="text-2xl md:text-3xl font-bold text-white text-center">
                {formatNumber(timeRemaining.days)}
              </div>
              <div className="text-xs text-white/80 text-center">Days</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
              <div className="text-2xl md:text-3xl font-bold text-white text-center">
                {formatNumber(timeRemaining.hours)}
              </div>
              <div className="text-xs text-white/80 text-center">Hours</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
              <div className="text-2xl md:text-3xl font-bold text-white text-center">
                {formatNumber(timeRemaining.minutes)}
              </div>
              <div className="text-xs text-white/80 text-center">Min</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
              <div className="text-2xl md:text-3xl font-bold text-yellow-300 text-center">
                {formatNumber(timeRemaining.seconds)}
              </div>
              <div className="text-xs text-white/80 text-center">Sec</div>
            </div>
          </div>

          {/* CTA Button */}
          {/* <a
            href={courseData?.interviewBookingLink || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-2 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            Talk to our Counsellor
          </a> */}
        </div>
      </div>
    </div>
  );
};

export default CourseCountdownHeader;