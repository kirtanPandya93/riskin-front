"use client";

import { getTeamMemberImage } from '@/utils/teamImageHelper';
import Image from 'next/image';
import React, { useState, useEffect } from 'react';
import { PiQuotes, PiCaretLeft, PiCaretRight, PiStar, PiBriefcase, PiTrendUp, PiStarFill } from 'react-icons/pi';

const TestimonialSection = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      );
    }, 8000); // Change slide every 8 seconds

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying, testimonials.length]);

  const handlePrevious = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1
    );
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1
    );
  };

  const handleDotClick = (index) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  // Extract key achievements from testimonials
  const getAchievement = (statement) => {
    if (statement.includes('100% hike')) return { icon: <PiTrendUp className="w-5 h-5" />, text: '100% Salary Hike' };
    if (statement.includes('big four')) return { icon: <PiBriefcase className="w-5 h-5" />, text: 'Big 4 Company' };
    if (statement.includes('Associate Consultant')) return { icon: <PiStar className="w-5 h-5" />, text: 'Consultant Role' };
    if (statement.includes('Senior Data Scientist')) return { icon: <PiStar className="w-5 h-5" />, text: 'Senior Position' };
    return null;
  };

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold text-[#00906D] uppercase tracking-wider mb-2">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real success stories from professionals who transformed their careers through our program
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
              <PiQuotes className="w-full h-full text-[#00906D]" />
            </div>

            {/* Navigation Buttons - Desktop */}
            <button
              onClick={handlePrevious}
              className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors z-10"
              aria-label="Previous testimonial"
            >
              <PiCaretLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={handleNext}
              className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors z-10"
              aria-label="Next testimonial"
            >
              <PiCaretRight className="w-5 h-5 text-gray-700" />
            </button>
            {/* Testimonial Content */}
            <div className="relative z-10">
              {/* User Info */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00906D] to-teal-600 flex items-center justify-center text-white shadow-lg">
                    {testimonials[currentIndex].userImage ? (
                      <Image
                        src={getTeamMemberImage(testimonials[currentIndex].userImage)}
                        alt={testimonials[currentIndex].userName}
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl font-bold">
                        {testimonials[currentIndex].userName.split(' ').map(n => n[0]).join('')}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-bold text-gray-900">
                    {testimonials[currentIndex].userName}
                  </h3>
                  {getAchievement(testimonials[currentIndex].userStatement) && (
                    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 bg-green-50 text-green-700 rounded-full">
                      {getAchievement(testimonials[currentIndex].userStatement).icon}
                      <span className="text-sm font-medium">
                        {getAchievement(testimonials[currentIndex].userStatement).text}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quote Icon */}
              <PiQuotes className="w-10 h-10 text-[#00906D] opacity-20 mb-4" />

              {/* Testimonial Text */}
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed text-base md:text-lg line-clamp-6 md:line-clamp-none">
                  {testimonials[currentIndex].userStatement}
                </p>
              </div>

              {/* 5 Star Rating */}
              <div className="flex items-center gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <PiStarFill key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center justify-between mt-6 px-4">
            <button
              onClick={handlePrevious}
              className="bg-white shadow-md rounded-full p-2 hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <PiCaretLeft className="w-5 h-5 text-gray-700" />
            </button>

            {/* Dots Indicator */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                      ? 'w-8 bg-[#00906D]'
                      : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="bg-white shadow-md rounded-full p-2 hover:bg-gray-50 transition-colors"
              aria-label="Next testimonial"
            >
              <PiCaretRight className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {/* Desktop Dots Indicator */}
          <div className="hidden md:flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`transition-all duration-300 ${index === currentIndex
                    ? 'w-12 h-3 bg-[#00906D] rounded-full'
                    : 'w-3 h-3 bg-gray-300 hover:bg-gray-400 rounded-full'
                  }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Success Metrics */}
        {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#00906D] mb-1">100%</div>
            <p className="text-sm text-gray-600">Salary Hike</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#00906D] mb-1">Big 4</div>
            <p className="text-sm text-gray-600">Companies</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#00906D] mb-1">7 Mo</div>
            <p className="text-sm text-gray-600">To Success</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#00906D] mb-1">95%</div>
            <p className="text-sm text-gray-600">Placement Rate</p>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default TestimonialSection;