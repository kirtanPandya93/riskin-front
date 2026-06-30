// components/custom/corporate-solutions/StatsSection.js
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import CountUp from 'react-countup';
import { 
  PiUsers, 
  PiGraduationCap, 
  PiBuildings, 
  PiGlobe,
  PiCertificate,
  PiClock
} from 'react-icons/pi';

const StatsSection = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  const stats = [
    {
      icon: PiUsers,
      value: 5000,
      suffix: '+',
      label: 'Professionals Trained',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: PiClock,
      value: 225,
      suffix: '+',
      label: 'Hours Per Program',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section ref={sectionRef} className="py-8 md:py-12 bg-white border-y border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:gap-8 max-w-2xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={hasAnimated ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group cursor-pointer"
            >
              <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${stat.color} shadow-lg group-hover:shadow-xl transform group-hover:scale-110 transition-all duration-300 mb-3`}>
                <stat.icon className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>
              <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800">
                {hasAnimated && (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    separator=","
                    suffix={stat.suffix}
                  />
                )}
              </div>
              <p className="text-xs md:text-sm text-gray-600 mt-1 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;