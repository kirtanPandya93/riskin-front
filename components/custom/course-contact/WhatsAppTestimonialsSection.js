// components/custom/course-contact/WhatsAppTestimonialsSection.js
"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { PiArrowLeft, PiArrowRight, PiWhatsappLogo, PiStar, PiStarFill } from 'react-icons/pi';

const WhatsAppTestimonialCard = ({ testimonial }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 h-full">
      {/* WhatsApp Header */}
      <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PiWhatsappLogo className="w-5 h-5" />
          <span className="text-sm font-medium">WhatsApp Chat</span>
        </div>
        <span className="text-xs opacity-80">{testimonial.date || 'Recently'}</span>
      </div>

      {/* Screenshot Container */}
      <div className="relative bg-[#E5DDD5] p-2">
        <div className="relative w-full h-[400px] md:h-[500px]">
          <Image
            src={testimonial.screenshotUrl}
            alt={`Testimonial from ${testimonial.studentName}`}
            layout="fill"
            objectFit="contain"
            className="rounded-lg"
          />
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-gray-800 text-sm">{testimonial.studentName}</p>
            {testimonial.achievement && (
              <p className="text-xs text-gray-600 mt-0.5">{testimonial.achievement}</p>
            )}
          </div>
          {testimonial.rating && (
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <PiStarFill
                  key={i}
                  className={`w-4 h-4 ${
                    i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const WhatsAppTestimonialsSection = ({ testimonialData }) => {
    const testimonials=testimonialData.list || [];
  const scrollContainerRef = useRef(null);

  // Default testimonials data structure example
  const defaultTestimonials = [
    {
      id: 1,
      screenshotUrl: '/testimonials/whatsapp-1.jpg',
      studentName: 'Tripti Gupta',
      achievement: 'Cleared FRM Part I - August Attempt',
      date: '12:16 AM',
      rating: 5
    },
    {
      id: 2,
      screenshotUrl: '/testimonials/whatsapp-2.jpg',
      studentName: 'Divya',
      achievement: 'FRM Part 1 - November 2024',
      date: '12:17 AM',
      rating: 5
    },
    {
      id: 3,
      screenshotUrl: '/testimonials/whatsapp-3.jpg',
      studentName: 'Rahul Behal',
      achievement: 'FRM 2 Aug/Nov 2024 Weekend Batch',
      date: '7:04 AM',
      rating: 5
    },
    // Add more testimonials as needed
  ];

  const testimonialsToShow = testimonials.length > 0 ? testimonials : defaultTestimonials;

  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = container.querySelector('.testimonial-card')?.offsetWidth || 300;
      const gap = parseInt(window.getComputedStyle(container).gap || '20', 10);
      const scrollAmount = cardWidth + gap;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-12 md:py-16 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <span className="inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
            <PiWhatsappLogo className="w-4 h-4" />
            From Our Students
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            {testimonialData?.heading}
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From the Past Candidates
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Read on to know what our students have to say
          </p>
        </div>

        {/* Scrollable Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => handleScroll('left')}
            className="absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2.5 rounded-full bg-white/80 border border-gray-300/50 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -ml-2 lg:-ml-4"
            aria-label="Scroll left"
          >
            <PiArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2.5 rounded-full bg-white/80 border border-gray-300/50 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -mr-2 lg:-mr-4"
            aria-label="Scroll right"
          >
            <PiArrowRight className="w-5 h-5" />
          </button>

          {/* Testimonials Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide px-2 snap-x snap-mandatory"
          >
            {testimonialsToShow.map((testimonial) => (
              <div
                key={testimonial.id}
                className="testimonial-card flex-shrink-0 w-[85vw] sm:w-[350px] md:w-[400px] lg:w-[350px] snap-start"
              >
                <WhatsAppTestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots (Optional) */}
        <div className="flex justify-center gap-2 mt-6">
          {[...Array(Math.min(testimonialsToShow.length, 8))].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-gray-300 transition-colors"
            />
          ))}
        </div>
      </div>

      {/* CSS to hide scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default WhatsAppTestimonialsSection;