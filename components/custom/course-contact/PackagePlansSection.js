// components/custom/course-contact/PackagePlansSection.js
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { PiCheckCircle, PiClock, PiSparkle, PiArrowRight, PiCrownSimple, PiArrowLeft } from 'react-icons/pi';
import { getUserCountryFromIP } from '@/utils/locationUtils';
import { findPriceByCurrency } from '@/utils/utils';
import { redirect } from 'next/navigation';

const PackagePlansSection = ({ packagePlans, onScrollToForm }) => {
  const [selectedCurrency, setSelectedCurrency] = useState('INR');
  const [isLoading, setIsLoading] = useState(true);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const detectUserCurrency = async () => {
      try {
        const countryCode = await getUserCountryFromIP();
        if (countryCode === 'IN') {
          setSelectedCurrency('INR');
        } else {
          setSelectedCurrency('USD');
        }
      } catch (error) {
        console.error('Error detecting user location:', error);
        setSelectedCurrency('USD'); // Default to USD on error
      } finally {
        setIsLoading(false);
      }
    };

    detectUserCurrency();
  }, []);

  const formatPrice = (price, currency) => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    return formatter.format(price);
  };

  const getPlanIcon = (type) => {
    if (type) return <PiCrownSimple className="w-6 h-6" />;
    return <PiClock className="w-6 h-6" />;
  };

  const getPlanColor = (type) => {
    if (type) return 'from-purple-600 to-indigo-600';
    return 'from-[#00906D] to-teal-600';
  };

  // Scroll Button Handler
  const handleScroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = container.querySelector('.package-plan-card')?.offsetWidth || 400;
      const gap = parseInt(window.getComputedStyle(container).gap || '24', 10);
      const scrollAmount = cardWidth + gap;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (isLoading) {
    return (
      <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 w-64 bg-gray-300 rounded mx-auto mb-8"></div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <div className="h-96 bg-gray-200 rounded-xl"></div>
              <div className="h-96 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!packagePlans || packagePlans.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <span className="inline-block text-sm font-semibold text-[#00906D] uppercase tracking-wider mb-2">
            Choose Your Plan
          </span>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            Flexible Learning Packages
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Select the duration that works best for your schedule and career goals
          </p>
        </div>

        {/* Scrollable Container Wrapper with Navigation Buttons */}
        <div className="relative max-w-7xl mx-auto">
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

          {/* Scrollable Package Cards Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide px-2 snap-x snap-mandatory"
          >
            {packagePlans.map((plan, index) => {
              const priceData = findPriceByCurrency(plan.price, selectedCurrency);
              const isPopular = plan.isPopular;

              return (
                <div
                  key={index}
                  className="package-plan-card flex-shrink-0 w-[90vw] sm:w-[400px] md:w-[450px] lg:w-[400px] snap-start"
                >
                  <div
                    className={`relative h-full bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${
                      isPopular ? 'border-purple-500' : 'border-gray-200'
                    }`}
                  >
                    {/* Popular Badge */}
                    {isPopular && (
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                        Most Popular
                      </div>
                    )}

                    {/* Card Header */}
                    <div className={`bg-gradient-to-r ${getPlanColor(plan.isPopular)} p-6 text-white`}>
                      <div className="flex items-center gap-3 mb-3">
                        {getPlanIcon(plan.isPopular)}
                        <h3 className="text-xl font-bold">{plan.packageName}</h3>
                      </div>
                      <p className="text-white/90 text-sm">
                        {plan.packageDescp}
                      </p>
                    </div>

                    {/* Pricing Section */}
                    <div className="p-6">
                      {priceData && (
                        <div className="mb-6">
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="text-3xl font-bold text-gray-900">
                              {formatPrice(priceData.current, selectedCurrency)}
                            </span>
                            {priceData.original && priceData.original > priceData.current && (
                              <span className="text-lg text-gray-500 line-through">
                                {formatPrice(priceData.original, selectedCurrency)}
                              </span>
                            )}
                          </div>
                          {priceData.original && priceData.original > priceData.current && (
                            <div className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                              <PiSparkle />
                              Save {Math.round(((priceData.original - priceData.current) / priceData.original) * 100)}%
                            </div>
                          )}
                        </div>
                      )}

                      {/* Features */}
                      <ul className="space-y-3 mb-6">
                        {plan?.pointers?.map((pointer, id) => (
                          <li className="flex items-start gap-2" key={id}>
                            <PiCheckCircle className="text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-gray-700">
                              {pointer}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA Button */}
                      <button
                        onClick={plan.redirectURL === "/" ? onScrollToForm : () => { redirect(plan.redirectURL) }}
                        className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 group ${
                          isPopular
                            ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700'
                            : 'bg-[#00906D] text-white hover:bg-[#007A5B]'
                        }`}
                      >
                        Get Started
                        <PiArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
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

export default PackagePlansSection;