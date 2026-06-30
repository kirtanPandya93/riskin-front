// components/custom/corporate-solutions/SolutionProducts.js
"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PiChartBar,
  PiRainbow,
  PiLightningA,
  PiCalculator,
  PiUsers,
  PiArrowRight,
  PiArrowLeft,
  PiCheckCircle,
  PiGear
} from 'react-icons/pi';

const SolutionProducts = () => {
  const [selectedProduct, setSelectedProduct] = useState(0);
  const scrollRef = useRef(null);

  const products = [
    {
      id: 'clear-ops',
      icon: PiChartBar,
      title: "CLEAR OPS",
      tagline: "Integrated Risk Management",
      description: "Integrated tool for Integrated Treasury Risk Modeling (ICAAP, ILAAP, IRRBB) Modelling",
      features: [
        "Comprehensive capital adequacy assessment",
        "Liquidity risk management",
        "Interest rate risk in banking book",
        "Stress testing scenarios",
        "Regulatory reporting automation"
      ],
      color: "from-blue-500 to-cyan-600"
    },
    {
      id: 'risk-rainbow',
      icon: PiRainbow,
      title: "RISK RAINBOW",
      tagline: "Visual Risk Framework",
      description: "Visual framework to define Risk Appetite, Tolerance & Capacity",
      features: [
        "Interactive risk dashboard",
        "Real-time risk monitoring",
        "Customizable risk metrics",
        "Board-ready visualizations",
        "Automated alerts and thresholds"
      ],
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 'credit-spark',
      icon: PiLightningA,
      title: "CREDIT SPARK",
      tagline: "Dynamic Lending Engine",
      description: "Comprehensive Loan Pricing engine for dynamic lending strategies",
      features: [
        "Risk-based pricing models",
        "Profitability analysis",
        "Competitive benchmarking",
        "Portfolio optimization",
        "Real-time decisioning"
      ],
      color: "from-yellow-500 to-orange-600"
    },
    {
      id: 'ecl-smart',
      icon: PiCalculator,
      title: "ECL SMART",
      tagline: "IFRS 9/CECL Solution",
      description: "Full-suite IFRS 9/CECL solution for ECL Model Development, Validation & Audit",
      features: [
        "Expected credit loss calculation",
        "Stage migration analysis",
        "Forward-looking scenarios",
        "Model validation toolkit",
        "Audit trail and documentation"
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      id: 'mentos-champs',
      icon: PiUsers,
      title: "MENTOS & CHAMPS",
      tagline: "Capability Excellence",
      description: "Mentoring-led capability building for risk, quants & model functions",
      features: [
        "5-stage structured process",
        "Hands-on Excel + Python codes",
        "Documentation support",
        "Ongoing query resolution",
        "Self-independence achievement"
      ],
      color: "from-indigo-500 to-blue-600"
    }
  ];

  const handleScroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const cardWidth = 350; // Approximate card width
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-[#00906D]/10 rounded-full px-4 py-2 mb-4">
              <PiGear className="w-5 h-5 text-[#00906D]" />
              <span className="text-[#1E3A5F] font-semibold text-sm">Solution Products</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Cutting-Edge Risk Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Modular & scalable solutions built with Excel and Python for rapid implementation
            </p>
          </motion.div>

          {/* Product Grid - Scrollable with Navigation */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={() => handleScroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 md:p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all -ml-2 md:-ml-4"
              aria-label="Previous product"
            >
              <PiArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 md:p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all -mr-2 md:-mr-4"
              aria-label="Next product"
            >
              <PiArrowRight className="w-5 h-5 text-gray-700" />
            </button>

            {/* Scrollable Container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide px-2"
              style={{ scrollSnapType: 'x mandatory' }}
            >
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedProduct(index)}
                className="relative cursor-pointer group flex-shrink-0 w-[90vw] sm:w-[320px] md:w-[350px] transition-all duration-300"
                style={{ scrollSnapAlign: 'start' }}
              >
                <div className={`h-full bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                  selectedProduct === index ? 'border-[#00906D] shadow-[#00906D]/20' : 'border-transparent'
                }`}>
                  {/* Product Header */}
                  <div className={`bg-gradient-to-br ${product.color} p-4 relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, white 0.5px, transparent 0.5px)`,
                        backgroundSize: '15px 15px',
                      }} />
                    </div>
                    <div className="relative z-10 flex items-center justify-between">
                      <product.icon className="w-8 h-8 text-white" />
                      {selectedProduct === index && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="px-2 py-1 bg-white rounded-full"
                        >
                          <span className="text-xs font-semibold text-[#00906D]">Selected</span>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Product Content */}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {product.title}
                    </h3>
                    <p className="text-sm text-[#00906D] font-semibold mb-2">
                      {product.tagline}
                    </p>
                    <p className="text-sm text-gray-600 mb-4">
                      {product.description}
                    </p>

                    {/* Features Preview */}
                    <div className="space-y-2">
                      {product.features.slice(0, 3).map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <PiCheckCircle className="w-4 h-4 text-[#00906D] flex-shrink-0 mt-0.5" />
                          <span className="text-xs text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Click Indicator */}
                    <div className="mt-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[#1E3A5F] font-semibold text-sm group-hover:text-[#00906D] transition-colors">
                          <span>Click for details</span>
                          <PiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                        {selectedProduct === index && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-2 h-2 bg-[#00906D] rounded-full animate-pulse"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            </div>
          </div>

          {/* Selected Product Details - Mobile Optimized */}
          <div className="mt-6 md:mt-10">
            <div className="flex items-center justify-center gap-2 mb-4">
              <motion.div
                animate={{ x: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <PiArrowLeft className="w-4 h-4 text-gray-400" />
              </motion.div>
              <p className="text-sm text-gray-500 text-center">
                Tap on any card above to see detailed information
              </p>
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <PiArrowRight className="w-4 h-4 text-gray-400" />
              </motion.div>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedProduct}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-[#1E3A5F] to-[#2a4a70] rounded-2xl p-6 md:p-8 text-white shadow-2xl relative overflow-hidden"
              >
                {/* Selected Indicator Badge */}
                <div className="absolute top-4 right-4 bg-[#00906D] text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Currently Viewing
                </div>
              <div className="flex items-center gap-3 mb-4">
                {React.createElement(products[selectedProduct].icon, {
                  className: "w-8 h-8 text-[#00906D]"
                })}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold">
                    {products[selectedProduct].title} - Deep Dive
                  </h3>
                  <p className="text-white/80 text-sm">
                    {products[selectedProduct].tagline}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-[#00906D] mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {products[selectedProduct].features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <PiCheckCircle className="w-5 h-5 text-[#00906D] flex-shrink-0 mt-0.5" />
                        <span className="text-white/90 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-[#00906D] mb-3">Benefits</h4>
                  <ul className="space-y-2">
                    <li className="text-white/90 text-sm">• Rapid implementation with documentation</li>
                    <li className="text-white/90 text-sm">• Seamless integration with existing systems</li>
                    <li className="text-white/90 text-sm">• End-to-end ownership and support</li>
                    <li className="text-white/90 text-sm">• Customizable to your specific needs</li>
                    <li className="text-white/90 text-sm">• Trusted by leading institutions</li>
                  </ul>
                </div>
              </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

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

export default SolutionProducts;