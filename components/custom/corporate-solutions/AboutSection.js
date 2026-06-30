// components/custom/corporate-solutions/AboutSection.js
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  PiBuildings, 
  PiTarget, 
  PiRocket,
  PiQuotes,
  PiCheckCircle,
  PiHandshake
} from 'react-icons/pi';
import Image from 'next/image';

const AboutSection = () => {
  const highlights = [
    "Bridge the gap between theory and real-world implementation",
    "Deep technical capabilities for credit, market, and quantitative risk",
    "Trusted by leading banks, NBFCs, fintechs, and regulators",
    "Global operations with local expertise"
  ];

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
            <div className="inline-flex items-center gap-2 bg-[#1E3A5F]/10 rounded-full px-4 py-2 mb-4">
              <PiBuildings className="w-5 h-5 text-[#1E3A5F]" />
              <span className="text-[#1E3A5F] font-semibold text-sm">About Risk Inn</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Your Partner in Risk Excellence
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Main Description */}
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-gray-100">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-[#00906D]/10 rounded-lg">
                    <PiRocket className="w-6 h-6 text-[#00906D]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                      Global Leader in Risk Excellence
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      Risk Inn is a global leader in Risk Modelling, Quantitative Analytics, 
                      and Financial Training, empowering banks and financial institutions to 
                      stay ahead of regulatory, technological, and market shifts with insight, 
                      precision, and innovation.
                    </p>
                  </div>
                </div>

                {/* Quote Box */}
                <div className="relative bg-gradient-to-br from-[#1E3A5F]/5 to-[#00906D]/5 rounded-xl p-5 mt-6">
                  <PiQuotes className="absolute top-3 left-3 w-8 h-8 text-[#00906D]/20" />
                  <p className="text-gray-700 italic font-medium text-center relative z-10 px-8">
                    &quot;In today&apos;s fast-evolving financial landscape, risk is not just a 
                    challenge—it&apos;s an opportunity.&quot;
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                {highlights.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
                  >
                    <PiCheckCircle className="w-5 h-5 text-[#00906D] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm md:text-base">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Content - Visual Elements */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Mission Card */}
              <div className="bg-gradient-to-br from-[#1E3A5F] to-[#2a4a70] rounded-2xl p-6 md:p-8 text-white shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <PiTarget className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold">Our Mission</h3>
                </div>
                <p className="text-white/90 leading-relaxed">
                  To bridge the gap between theory and real-world implementation in 
                  financial risk management, building deep technical capabilities for 
                  credit risk, market risk, and quantitative analytics teams across 
                  leading financial institutions.
                </p>
              </div>

              {/* Expertise Areas */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: "Credit Risk", desc: "PD/LGD/EAD Models" },
                  { title: "Market Risk", desc: "VaR, FRTB, xVA" },
                  { title: "Quant Finance", desc: "Derivatives & Pricing" },
                  { title: "AI & ML", desc: "Risk Intelligence" }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow cursor-pointer group"
                  >
                    <h4 className="font-bold text-gray-800 mb-1 group-hover:text-[#1E3A5F] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-600">{item.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Partnership CTA */}
              <div className="bg-gradient-to-r from-[#00906D] to-[#00a87e] rounded-xl p-6 shadow-xl">
                <div className="flex items-center gap-3">
                  <PiHandshake className="w-8 h-8 text-white" />
                  <div>
                    <h4 className="font-bold text-white text-lg">
                      Ready to Transform?
                    </h4>
                    <p className="text-white/90 text-sm">
                      Join 5000+ professionals who trust us
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;