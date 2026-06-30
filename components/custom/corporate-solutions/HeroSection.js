// components/custom/corporate-solutions/HeroSection.js
"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  PiArrowRight, 
  PiChartLineUp, 
  PiTarget, 
  PiLightning,
  PiPlayCircle,
  PiDownloadSimple
} from 'react-icons/pi';

const HeroSection = ({ onScrollToForm }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const words = ['TRANSFORM', 'RISK', 'INTO', 'OPPORTUNITY'];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1E3A5F] via-[#2a4a70] to-[#1E3A5F] py-20 md:py-0">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #F5B800 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }} />
      </div>

      {/* Floating Shapes Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-[#00906D] rounded-full opacity-10 blur-3xl"
          animate={{
            x: [0, 30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-[#00906D] rounded-full opacity-10 blur-3xl"
          animate={{
            x: [0, -20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-16 md:pt-0">
        <div className="max-w-6xl mx-auto">
          {/* Main Content */}
          <div className="text-center">
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-[#00906D]/20 backdrop-blur-sm border border-[#00906D]/30 rounded-full px-4 py-2 mb-8"
            >
              <PiLightning className="w-5 h-5 text-[#00906D]" />
              <span className="text-[#00906D] font-semibold text-sm md:text-base">
                5000+ Professionals Trained Globally
              </span>
            </motion.div>

            {/* Animated Title */}
            <div className="mb-6 overflow-hidden">
              {words.map((word, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.8, 
                    delay: index * 0.2,
                    ease: "easeOut"
                  }}
                  className="inline-block"
                >
                  <span className={`text-4xl md:text-6xl lg:text-7xl font-bold ${
                    index === 3 ? 'text-[#00906D]' : 'text-white'
                  } ${index !== words.length - 1 ? 'mr-3 md:mr-4' : ''}`}>
                    {word}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-4 font-light"
            >
              TRAINING | SOLUTIONING | MENTORING
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="text-base md:text-lg text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed px-4"
            >
              Global leader in Risk Modelling, Quantitative Analytics, and Financial Training, 
              empowering banks and financial institutions to stay ahead of regulatory, 
              technological, and market shifts.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <button
                onClick={onScrollToForm}
                className="group relative px-8 py-4 bg-[#00906D] text-white rounded-lg font-bold text-base md:text-lg shadow-2xl hover:shadow-[#00906D]/30 transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <span>Get Started Today</span>
                <PiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 rounded-lg bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
              </button>

              <button 
                onClick={onScrollToForm}
                className="group px-8 py-4 bg-transparent text-white border-2 border-[#00906D]/50 rounded-lg font-semibold text-base md:text-lg hover:bg-[#00906D]/10 transition-all duration-300 flex items-center gap-2">
                <PiDownloadSimple className="w-5 h-5" />
                <span>Download Brochure</span>
              </button>
            </motion.div>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="mt-12 flex flex-wrap gap-3 justify-center"
            >
              {[
                { icon: PiChartLineUp, text: "225+ Hours Programs" },
                { icon: PiTarget, text: "Award-Winning Training" },
                { icon: PiLightning, text: "Industry Practitioners" }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20"
                >
                  <item.icon className="w-4 h-4 text-[#00906D]" />
                  <span className="text-white text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
            >
              <div className="w-1 h-3 bg-white/60 rounded-full mt-2" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;