// components/custom/corporate-solutions/ProgramsShowcase.js
"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  PiChartLine,
  PiFunction,
  PiTrendUp,
  PiBank,
  PiBrain,
  PiClock,
  PiDesktop,
  PiArrowLeft,
  PiArrowRight,
  PiCheckCircle,
  PiSparkle
} from 'react-icons/pi';

const ProgramsShowcase = ({ onScrollToForm }) => {
  const [activeProgram, setActiveProgram] = useState(0);
  const scrollRef = useRef(null);

  const programs = [
    {
      icon: PiChartLine,
      title: "Mastering Credit Risk Modelling",
      duration: "225+ Hours",
      tools: "Excel + Python",
      approach: "End-to-End Implementation",
      highlights: [
        "Full loan lifecycle understanding",
        "PD, LGD & EAD modelling",
        "IFRS 9 / CECL techniques",
        "Scorecard development",
        "Basel & IRB mastery",
        "Stress testing & validation"
      ],
      modules: 22,
      color: "from-blue-500 to-blue-600",
      bgPattern: "from-blue-50 to-blue-100"
    },
    {
      icon: PiFunction,
      title: "Deep Quant Finance (DQF) Certificate",
      duration: "200+ Hours",
      tools: "Excel + Python",
      approach: "From Theory to Trading Floors",
      highlights: [
        "Stochastic calculus primer",
        "Derivatives pricing methods",
        "Portfolio optimization",
        "Interest rate & FX derivatives",
        "Credit derivatives",
        "AI in quantitative finance"
      ],
      modules: 24,
      color: "from-purple-500 to-purple-600",
      bgPattern: "from-purple-50 to-purple-100"
    },
    {
      icon: PiTrendUp,
      title: "Market Risk & CCR",
      duration: "180+ Hours",
      tools: "Python + Excel",
      approach: "Risk, Valuation & Capital",
      highlights: [
        "VaR and Expected Shortfall",
        "FRTB implementation",
        "Derivative valuation",
        "Counterparty credit risk",
        "xVA frameworks",
        "Model validation"
      ],
      modules: 18,
      color: "from-green-500 to-green-600",
      bgPattern: "from-green-50 to-green-100"
    },
    {
      icon: PiBank,
      title: "Asset Liability Management",
      duration: "100+ Hours",
      tools: "Excel + Python",
      approach: "ICAAP | ILAAP | IRRBB",
      highlights: [
        "Liquidity risk management",
        "Interest rate risk",
        "Fund transfer pricing",
        "Behavioral modelling",
        "Regulatory integration",
        "Dynamic balance sheet"
      ],
      modules: 15,
      color: "from-orange-500 to-orange-600",
      bgPattern: "from-orange-50 to-orange-100"
    },
    {
      icon: PiBrain,
      title: "Risk and AI (RAI)",
      duration: "155+ Hours",
      tools: "Excel + Python",
      approach: "Regulation, Risk & Intelligence",
      highlights: [
        "AI foundations for risk",
        "Machine learning models",
        "NLP & text mining",
        "Explainable AI",
        "Model governance",
        "Real-world use cases"
      ],
      modules: 12,
      color: "from-pink-500 to-pink-600",
      bgPattern: "from-pink-50 to-pink-100"
    }
  ];

  const handleScroll = (direction) => {
    const container = scrollRef.current;
    if (container) {
      const cardWidth = 320; // Approximate card width
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-20 bg-white overflow-hidden">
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
            <div className="inline-flex items-center gap-2 bg-[#1E3A5F]/10 rounded-full px-4 py-2 mb-4">
              <PiSparkle className="w-5 h-5 text-[#1E3A5F]" />
              <span className="text-[#1E3A5F] font-semibold text-sm">Our Programs</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Comprehensive Training Portfolio
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Industry-leading programs designed and delivered by practitioners
            </p>
          </motion.div>

          {/* Programs Carousel */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={() => handleScroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 md:p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all -ml-2 md:-ml-4"
              aria-label="Previous program"
            >
              <PiArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 md:p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all -mr-2 md:-mr-4"
              aria-label="Next program"
            >
              <PiArrowRight className="w-5 h-5 text-gray-700" />
            </button>

            {/* Scrollable Container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide px-2"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {programs.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex-shrink-0 w-[90vw] sm:w-[380px] md:w-[420px]"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <div className="h-full bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden group">
                    {/* Header with Gradient */}
                    <div className={`bg-gradient-to-br ${program.color} p-6 text-white relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute inset-0" style={{
                          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
                          backgroundSize: '20px 20px',
                        }} />
                      </div>
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-3">
                          <program.icon className="w-10 h-10" />
                          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold">
                            {program.modules} Modules
                          </span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold mb-2">
                          {program.title}
                        </h3>
                        <p className="text-white/90 text-sm font-medium">
                          {program.approach}
                        </p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      {/* Duration & Tools */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <PiClock className="w-5 h-5 text-gray-500" />
                          <span className="text-sm font-semibold text-gray-700">
                            {program.duration}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <PiDesktop className="w-5 h-5 text-gray-500" />
                          <span className="text-sm font-semibold text-gray-700">
                            {program.tools}
                          </span>
                        </div>
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-2 mb-6">
                        {program.highlights.slice(0, 4).map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <PiCheckCircle className="w-4 h-4 text-[#00906D] flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-600">{highlight}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA Button */}
                      <button
                        onClick={onScrollToForm}
                        className="w-full py-3 px-4 bg-[#1E3A5F] text-white rounded-lg font-semibold hover:bg-[#2a4a70] transition-colors group-hover:shadow-lg"
                      >
                        Learn More
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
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

export default ProgramsShowcase;