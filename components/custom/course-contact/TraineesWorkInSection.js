// components/custom/course-contact/TraineesWorkInSection.js
"use client";

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { getFirmLogoImage } from '@/utils/firmLogoHelper';
import { PiBriefcase, PiBuildings, PiSparkle } from 'react-icons/pi';

const TraineesWorkInSection = ({ 
  logos = [], 
  headline = "Our Alumni Work At Leading Organizations",
  subheading = "Join thousands of professionals who have transformed their careers"
}) => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Duplicate logos for infinite scroll effect
  const duplicatedLogos = [...logos, ...logos, ...logos];

  // Intersection Observer for fade-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.5; // Adjust speed as needed

    const scroll = () => {
      if (!isPaused && scrollContainer) {
        scrollPosition += scrollSpeed;
        
        // Reset scroll position for infinite loop
        if (scrollPosition >= scrollContainer.scrollWidth / 3) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      }
    };

    const intervalId = setInterval(scroll, 20);

    return () => clearInterval(intervalId);
  }, [isPaused]);

  if (!logos || logos.length === 0) return null;

  return (
    <section 
      ref={sectionRef}
      className={`py-12 md:py-16 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <PiBuildings className="w-5 h-5 text-blue-600" />
            <span className="text-blue-700">Alumni Network</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
            {headline}
          </h2>
          
          {subheading && (
            <p className="text-base md:text-lg text-gray-600">
              {subheading}
            </p>
          )}
        </div>

        {/* Stats Bar */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10 max-w-4xl mx-auto">
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl md:text-3xl font-bold text-[#00906D] mb-1">500+</div>
            <div className="text-sm text-gray-600">Companies</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl md:text-3xl font-bold text-blue-600 mb-1">25+</div>
            <div className="text-sm text-gray-600">Countries</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl md:text-3xl font-bold text-purple-600 mb-1">5000+</div>
            <div className="text-sm text-gray-600">Alumni</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-gray-100">
            <div className="text-2xl md:text-3xl font-bold text-orange-600 mb-1">95%</div>
            <div className="text-sm text-gray-600">Success Rate</div>
          </div>
        </div> */}

        {/* Logos Carousel Container */}
        <div className="relative">
          {/* Gradient Overlays */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>

          {/* Scrolling Container */}
          <div
            ref={scrollRef}
            className="flex items-center gap-8 md:gap-12 overflow-hidden py-8"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {duplicatedLogos.map((logo, index) => (
              <div
                key={`${logo}-${index}`}
                className="flex-shrink-0 group"
              >
                <div className="relative bg-white rounded-xl shadow-md border border-gray-200 p-6 md:p-8 h-24 md:h-28 w-40 md:w-48 flex items-center justify-center transition-all duration-300 hover:shadow-xl hover:scale-105 hover:border-[#00906D]/30">
                  <Image
                    src={getFirmLogoImage(logo)}
                    alt={`${logo.replace('Logo.png', '')} logo`}
                    width={120}
                    height={60}
                    className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                  
                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#00906D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-10">
          <div className="inline-flex items-center gap-2 text-gray-600">
            <PiSparkle className="w-5 h-5 text-yellow-500" />
            <span className="text-sm md:text-base">And many more prestigious organizations worldwide</span>
            <PiSparkle className="w-5 h-5 text-yellow-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TraineesWorkInSection;