"use client";

import { getTeamMemberImage } from '@/utils/teamImageHelper';
import Image from 'next/image';
import React, { useState, useEffect, useCallback } from 'react';
import { PiQuotes, PiCaretLeft, PiCaretRight, PiStar, PiBriefcase, PiTrendUp, PiStarFill } from 'react-icons/pi';

const TestimonialSection = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((newIndex) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(newIndex);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 200);
  }, [isTransitioning]);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      goToSlide(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
    }, 8000);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying, testimonials.length, goToSlide]);

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    goToSlide(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    goToSlide(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  };

  const handleDotClick = (index) => {
    setIsAutoPlaying(false);
    goToSlide(index);
  };

  // Extract key achievements from testimonials
  const getAchievement = (statement) => {
    if (!statement) return null;
    if (statement.includes('100% hike') || statement.includes('100% Salary'))
      return { icon: <PiTrendUp className="w-4 h-4" />, text: '100% Salary Hike' };
    if (statement.includes('big four') || statement.includes('Big Four') || statement.includes('big 4'))
      return { icon: <PiBriefcase className="w-4 h-4" />, text: 'Big 4 Company' };
    if (statement.includes('Associate Consultant'))
      return { icon: <PiStar className="w-4 h-4" />, text: 'Consultant Role' };
    if (statement.includes('Senior Data Scientist'))
      return { icon: <PiStar className="w-4 h-4" />, text: 'Senior Position' };
    return null;
  };

  const current = testimonials[currentIndex];
  const achievement = getAchievement(current?.userStatement);

  return (
    <section className="py-10 md:py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-block text-xs font-semibold text-[#00906D] uppercase tracking-wider mb-2">
            Success Stories
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            What Our Students Say
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            Real success stories from professionals who transformed their careers through our program
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 relative overflow-hidden">
            {/* Decorative background quote */}
            <div className="absolute top-4 right-4 md:top-6 md:right-6 opacity-[0.04] pointer-events-none">
              <PiQuotes className="w-32 h-32 md:w-48 md:h-48 text-[#00906D]" />
            </div>

            {/* Slide content with transition */}
            <div
              className="relative z-10 p-5 sm:p-8 md:p-10 lg:p-12"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ? 'translateY(8px)' : 'translateY(0)',
                transition: 'opacity 0.2s ease-out, transform 0.2s ease-out',
              }}
            >
              {/* Top section: Avatar + Name + Achievement */}
              <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4 mb-5 md:mb-6">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 sm:w-18 sm:h-18 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-[#00906D] to-teal-600 flex items-center justify-center text-white shadow-md ring-4 ring-[#00906D]/10">
                    {current?.userImage ? (
                      <Image
                        src={getTeamMemberImage(current.userImage)}
                        alt={current.userName || 'Student'}
                        className="w-full h-full rounded-full object-cover"
                        width={80}
                        height={80}
                      />
                    ) : (
                      <span className="text-xl md:text-2xl font-bold">
                        {current?.userName?.split(' ').map(n => n[0]).join('') || '?'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Name + Achievement */}
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                    {current?.userName}
                  </h3>
                  {achievement && (
                    <div className="inline-flex items-center gap-1.5 self-center sm:self-start px-3 py-1 bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 rounded-full border border-green-200/60">
                      {achievement.icon}
                      <span className="text-xs font-semibold">
                        {achievement.text}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quote mark */}
              <PiQuotes className="w-8 h-8 md:w-10 md:h-10 text-[#00906D]/20 mb-3" />

              {/* Testimonial Text — full text, no truncation */}
              <blockquote className="mb-5 md:mb-6">
                <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">
                  {current?.userStatement}
                </p>
              </blockquote>

              {/* Star Rating */}
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <PiStarFill key={i} className="w-5 h-5 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Controls — Unified for all viewports */}
          <div className="flex items-center justify-between mt-5 md:mt-6">
            {/* Previous button */}
            <button
              onClick={handlePrevious}
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 bg-white shadow-md border border-gray-200 rounded-full hover:bg-gray-50 hover:border-[#00906D]/30 active:scale-95 transition-all"
              aria-label="Previous testimonial"
            >
              <PiCaretLeft className="w-5 h-5 text-gray-600" />
            </button>

            {/* Dots Indicator */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 h-2.5 bg-[#00906D]'
                      : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next button */}
            <button
              onClick={handleNext}
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 bg-white shadow-md border border-gray-200 rounded-full hover:bg-gray-50 hover:border-[#00906D]/30 active:scale-95 transition-all"
              aria-label="Next testimonial"
            >
              <PiCaretRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;