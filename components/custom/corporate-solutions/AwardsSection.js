// components/custom/corporate-solutions/AwardsSection.js
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { PiTrophy, PiMedal, PiStar, PiSparkle } from 'react-icons/pi';

const AwardsSection = () => {
  const awards = [
    {
      icon: PiTrophy,
      title: "Best Credit Risk Training Program",
      year: "2024",
      description: "Recognized for excellence in financial risk education",
      color: "from-yellow-400 to-yellow-600"
    },
    {
      icon: PiMedal,
      title: "Liquidity Risk Solution of the Year",
      year: "2024",
      description: "Industry-leading ALM and liquidity risk frameworks",
      color: "from-purple-400 to-purple-600"
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-[#1E3A5F]/5 to-[#00906D]/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-4 shadow-md">
              <PiStar className="w-5 h-5 text-[#00906D]" />
              <span className="text-[#1E3A5F] font-semibold text-sm">Industry Recognition</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
              Award-Winning Excellence
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              These accolades reflect our commitment to delivering future-ready, 
              high-impact solutions and training in the financial risk domain.
            </p>
          </motion.div>

          {/* Awards Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {awards.map((award, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#00906D]/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
                <div className="relative bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
                  <div className="flex items-start gap-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${award.color} shadow-lg flex-shrink-0`}>
                      <award.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-lg md:text-xl font-bold text-gray-800">
                          {award.title}
                        </h3>
                        <span className="px-2 py-1 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold rounded-full">
                          {award.year}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm md:text-base">
                        {award.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-2 right-2">
                    <PiSparkle className="w-6 h-6 text-[#00906D]/30" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;