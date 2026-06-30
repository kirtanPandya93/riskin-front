// components/custom/corporate-solutions/ClientLogosSection.js
"use client";

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { PiBuildings, PiHandshake } from 'react-icons/pi';
import { getFirmLogoImage } from '@/utils/firmLogoHelper';

const ClientLogosSection = () => {
  const scrollRef = useRef(null);

  // Alumni company logos
  const alumniCompanies = [
    'CanaraBankLogo.png',
    'CibilLogo.png',
    'CitiBankLogo.png',
    'DeloitteLogo.jpeg',
    'EYLogo.png',
    'HDFCLogo.png',
    'HSBCLogo.png',
    'IciciBankLogo.png',
    'kpmgLogo.png',
    'MoodysLogo.png',
    'OliverWymanLogo.png'
  ];

  // Duplicate for infinite scroll
  const duplicatedLogos = [...alumniCompanies, ...alumniCompanies, ...alumniCompanies];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const scroll = () => {
      scrollPosition += scrollSpeed;
      if (scrollPosition >= scrollContainer.scrollWidth / 3) {
        scrollPosition = 0;
      }
      scrollContainer.scrollLeft = scrollPosition;
    };

    const intervalId = setInterval(scroll, 20);
    return () => clearInterval(intervalId);
  }, []);

  const alumniSectors = [
    "Leading private and public sector banks",
    "Regulatory bodies and credit bureaus",
    "Global consulting firms",
    "Fintech innovators"
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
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
              <span className="text-[#1E3A5F] font-semibold text-sm">Alumni Network</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              WHERE OUR ALUMNI WORK
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              5000+ professionals trained, now working at leading financial institutions across Asia
            </p>
          </motion.div>

          {/* Alumni Sectors */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {alumniSectors.map((sector, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-shadow"
              >
                <PiBuildings className="w-8 h-8 text-[#00906D] mx-auto mb-2" />
                <p className="text-sm text-gray-700 font-medium">{sector}</p>
              </motion.div>
            ))}
          </div>

          {/* Scrolling Logos */}
          <div className="relative overflow-hidden">
            {/* Gradient Overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

            {/* Logos Container */}
            <div
              ref={scrollRef}
              className="flex items-center gap-8 md:gap-12 overflow-hidden py-8"
            >
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={`${logo}-${index}`}
                  className="flex-shrink-0 bg-white rounded-xl shadow-md border border-gray-200 p-6 md:p-8 h-20 md:h-24 w-36 md:w-44 flex items-center justify-center hover:shadow-xl transition-shadow"
                >
                  <Image
                    src={getFirmLogoImage(logo)}
                    alt={`${logo.replace('Logo.png', '')} logo`}
                    width={100}
                    height={50}
                    className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Expertise Areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 bg-gradient-to-r from-[#1E3A5F] to-[#2a4a70] rounded-2xl p-6 md:p-8 text-white"
          >
            <h3 className="text-xl md:text-2xl font-bold mb-4 text-center">
              Our Alumni Excel In
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#00906D] mb-2">
                  Retail
                </div>
                <p className="text-white/80">Credit Risk & Modelling</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#00906D] mb-2">
                  Regulatory
                </div>
                <p className="text-white/80">Compliance & Risk Frameworks</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-[#00906D] mb-2">
                  Innovation
                </div>
                <p className="text-white/80">AI/ML in Risk Management</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ClientLogosSection;