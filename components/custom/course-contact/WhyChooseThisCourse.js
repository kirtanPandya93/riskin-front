// components/custom/course-contact/WhyChooseThisCourse.js
"use client";

import React, { useRef, useEffect, useState } from 'react';
import { 
  PiCheckCircle, 
  PiMedal, 
  PiTrendUp,
  PiGlobe,
  PiUsers,
  PiLightbulb,
  PiCertificate,
  PiRocket,
  PiTarget,
  PiStar
} from 'react-icons/pi';

// Icon mapping for dynamic icons from API
const iconMap = {
  PiCheckCircle: PiCheckCircle,
  PiMedal: PiMedal,
  PiTrendUp: PiTrendUp,
  PiGlobe: PiGlobe,
  PiUsers: PiUsers,
  PiLightbulb: PiLightbulb,
  PiCertificate: PiCertificate,
  PiRocket: PiRocket,
  PiTarget: PiTarget,
  PiStar: PiStar
};

const WhyChooseThisCourse = ({ 
  heading = "Why Choose the FRM Certification?",
  subheading = "Transform your career with the gold standard in risk management",
  points = [],
  backgroundColor = "gradient", // "gradient", "solid", or "pattern"
  layout = "grid" // "grid", "list", or "cards"
}) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Default points if none provided
  const defaultPoints = [
    {
      icon: "PiGlobe",
      title: "Globally Recognized",
      description: "Globally recognized credential in risk management"
    },
    {
      icon: "PiTrendUp",
      title: "Career Growth",
      description: "Demonstrates expertise to employers and clients"
    },
    {
      icon: "PiUsers",
      title: "Exclusive Network",
      description: "Access to exclusive risk management networks"
    },
    {
      icon: "PiMedal",
      title: "Higher Earnings",
      description: "Higher earning potential and career advancement"
    },
    {
      icon: "PiLightbulb",
      title: "Practical Knowledge",
      description: "Practical knowledge applicable across industries"
    }
  ];

  const displayPoints = points.length > 0 ? points : defaultPoints;

  // Intersection Observer for triggering animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setIsVisible(true);
            setHasAnimated(true);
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
  }, [hasAnimated]);

  // Background styles
  const getBackgroundStyle = () => {
    switch (backgroundColor) {
      case 'gradient':
        return 'bg-gradient-to-br from-blue-50 via-white to-teal-50';
      case 'pattern':
        return 'bg-white relative overflow-hidden';
      default:
        return 'bg-gray-50';
    }
  };

  // Animation classes
  const getAnimationClass = (index) => {
    if (!isVisible) return 'opacity-0 translate-y-8';
    return `opacity-100 translate-y-0 transition-all duration-700 ease-out delay-${index * 100}`;
  };

  // Render different layouts
  const renderGridLayout = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {displayPoints.map((point, index) => {
        const IconComponent = iconMap[point.icon] || PiCheckCircle;
        
        return (
          <div
            key={index}
            className={`group relative bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 ${getAnimationClass(index)}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {/* Icon Container */}
            <div className="mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00906D] to-teal-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                <IconComponent className="w-7 h-7" />
              </div>
            </div>

            {/* Content */}
            <h3 className="text-lg font-semibold text-gray-800 mb-2 group-hover:text-[#00906D] transition-colors">
              {point.title || point.description.split(' ').slice(0, 2).join(' ')}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {point.description}
            </p>

            {/* Hover Effect Line */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#00906D] to-teal-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-b-xl"></div>
          </div>
        );
      })}
    </div>
  );

  const renderListLayout = () => (
    <div className="max-w-4xl mx-auto space-y-4">
      {displayPoints.map((point, index) => {
        const IconComponent = iconMap[point.icon] || PiCheckCircle;
        
        return (
          <div
            key={index}
            className={`group flex items-start gap-4 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 ${getAnimationClass(index)}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {/* Icon */}
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00906D] to-teal-600 flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-300">
                <IconComponent className="w-6 h-6" />
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800 mb-1 group-hover:text-[#00906D] transition-colors">
                {point.title || point.description}
              </h3>
              {point.title && (
                <p className="text-gray-600 text-sm">
                  {point.description}
                </p>
              )}
            </div>

            {/* Arrow */}
            <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <PiCheckCircle className="w-6 h-6 text-[#00906D]" />
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderCardsLayout = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {displayPoints.map((point, index) => {
        const IconComponent = iconMap[point.icon] || PiCheckCircle;
        const isEven = index % 2 === 0;
        
        return (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 ${
              isEven ? 'bg-gradient-to-br from-[#00906D] to-teal-700' : 'bg-gradient-to-br from-blue-600 to-indigo-700'
            } ${getAnimationClass(index)}`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            <div className="p-8 text-white">
              {/* Icon */}
              <div className="mb-4">
                <IconComponent className="w-10 h-10 opacity-90" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-2">
                {point.title || point.description.split(' ').slice(0, 3).join(' ')}
              </h3>
              <p className="text-white/90 text-sm leading-relaxed">
                {point.description}
              </p>
            </div>

            {/* Decorative Element */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
          </div>
        );
      })}
    </div>
  );

  return (
    <section ref={sectionRef} className={`py-12 md:py-20 ${getBackgroundStyle()}`}>
      {/* Pattern Overlay for pattern background */}
      {backgroundColor === 'pattern' && (
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #00906D 1px, transparent 1px)`,
              backgroundSize: '30px 30px',
            }}
          />
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-10 md:mb-16 max-w-3xl mx-auto ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} transition-all duration-700 ease-out`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            {heading}
          </h2>
          {subheading && (
            <p className="text-lg md:text-xl text-gray-600">
              {subheading}
            </p>
          )}

          {/* Decorative Line */}
          <div className="mt-6 flex justify-center">
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#00906D] to-transparent rounded-full"></div>
          </div>
        </div>

        {/* Points Container */}
        {layout === 'grid' && renderGridLayout()}
        {layout === 'list' && renderListLayout()}
        {layout === 'cards' && renderCardsLayout()}
      </div>

      {/* Bottom Decorative Element */}
      <div className={`mt-12 md:mt-16 flex justify-center ${isVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-1000 delay-500`}>
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <PiStar className="w-4 h-4 text-yellow-500" />
          <span>Join thousands of certified professionals worldwide</span>
          <PiStar className="w-4 h-4 text-yellow-500" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseThisCourse;