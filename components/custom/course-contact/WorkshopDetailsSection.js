// components/custom/course-contact/WorkshopDetailsSection.js
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  PiChartLineUpBold, 
  PiCalculatorBold,
  PiClockBold,
  PiCalendarCheckBold,
  PiCheckCircle,
  PiCaretRight,
  PiSparkle,
  PiBookOpenBold,
  PiCertificateBold,
  PiUsersBold,
  PiTargetBold,
  PiRocketLaunchBold
} from 'react-icons/pi';
import { motion, AnimatePresence } from 'framer-motion';

const iconMap = {
  PiChartLineUpBold: PiChartLineUpBold,
  PiCalculatorBold: PiCalculatorBold,
  PiBookOpenBold: PiBookOpenBold,
  PiCertificateBold: PiCertificateBold,
  PiUsersBold: PiUsersBold,
  PiTargetBold: PiTargetBold
};

const WorkshopCard = ({ workshop, index, isExpanded, onToggle }) => {
  const [selectedDay, setSelectedDay] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);
  
  const IconComponent = iconMap[workshop.icon] || PiBookOpenBold;
  
  // Color schemes
  const colorSchemes = [
    {
      gradient: 'from-emerald-500 to-teal-600',
      lightGradient: 'from-emerald-50 to-teal-50',
      accent: 'emerald',
      shadow: 'shadow-emerald-200'
    },
    {
      gradient: 'from-blue-500 to-indigo-600',
      lightGradient: 'from-blue-50 to-indigo-50',
      accent: 'blue',
      shadow: 'shadow-blue-200'
    },
    {
      gradient: 'from-purple-500 to-pink-600',
      lightGradient: 'from-purple-50 to-pink-50',
      accent: 'purple',
      shadow: 'shadow-purple-200'
    }
  ];
  
  const scheme = colorSchemes[index % colorSchemes.length];

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className={`bg-gradient-to-br ${scheme.lightGradient} rounded-2xl border-2 border-${scheme.accent}-200 overflow-hidden ${scheme.shadow} hover:shadow-2xl transition-all duration-300`}
    >
      {/* Workshop Header */}
      <div 
        className="p-6 md:p-8 cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div className={`bg-gradient-to-br ${scheme.gradient} p-4 rounded-xl shadow-lg`}>
              <IconComponent className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                {workshop.title}
              </h3>
              <p className="text-gray-600 text-sm md:text-base mb-3">
                {workshop.subtitle}
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <PiClockBold className={`w-5 h-5 text-${scheme.accent}-600`} />
                  <span className="font-semibold text-gray-700">{workshop.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <PiCalendarCheckBold className={`w-5 h-5 text-${scheme.accent}-600`} />
                  <span className="font-semibold text-gray-700">
                    {workshop.dayWiseContent.length} Modules
                  </span>
                </div>
              </div>
            </div>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.3 }}
            className="ml-4"
          >
            <PiCaretRight className="w-6 h-6 text-gray-600" />
          </motion.div>
        </div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="border-t-2 border-gray-200"
          >
            <div className="p-6 md:p-8 bg-white/50">
              {/* Day Selector Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {workshop.dayWiseContent.map((day, dayIndex) => (
                  <button
                    key={dayIndex}
                    onClick={() => setSelectedDay(dayIndex)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      selectedDay === dayIndex
                        ? `bg-gradient-to-r ${scheme.gradient} text-white shadow-lg`
                        : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                    }`}
                  >
                    {day.day}
                  </button>
                ))}
              </div>

              {/* Day Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDay}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-xl p-6 shadow-inner border border-gray-100"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <PiSparkle className={`w-5 h-5 text-${scheme.accent}-600`} />
                    <h4 className="text-lg font-bold text-gray-800">
                      {workshop.dayWiseContent[selectedDay].day} Topics
                    </h4>
                  </div>
                  
                  <div className="space-y-3">
                    {workshop.dayWiseContent[selectedDay].topics.map((topic, topicIndex) => (
                      <motion.div
                        key={topicIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: topicIndex * 0.1 }}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <PiCheckCircle className={`w-5 h-5 text-${scheme.accent}-600 flex-shrink-0 mt-0.5`} />
                        <p className="text-gray-700 text-sm md:text-base leading-relaxed">
                          {topic}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Progress Indicator */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-600">
                        Day Progress
                      </span>
                      <span className="text-sm font-bold text-gray-800">
                        {selectedDay + 1} of {workshop.dayWiseContent.length}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r ${scheme.gradient}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${((selectedDay + 1) / workshop.dayWiseContent.length) * 100}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Workshop Features */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className={`bg-gradient-to-br ${scheme.lightGradient} p-4 rounded-lg text-center`}>
                  <PiUsersBold className={`w-6 h-6 text-${scheme.accent}-600 mx-auto mb-2`} />
                  <p className="text-xs font-semibold text-gray-700">Interactive Sessions</p>
                </div>
                <div className={`bg-gradient-to-br ${scheme.lightGradient} p-4 rounded-lg text-center`}>
                  <PiBookOpenBold className={`w-6 h-6 text-${scheme.accent}-600 mx-auto mb-2`} />
                  <p className="text-xs font-semibold text-gray-700">Hands-on Practice</p>
                </div>
                <div className={`bg-gradient-to-br ${scheme.lightGradient} p-4 rounded-lg text-center`}>
                  <PiTargetBold className={`w-6 h-6 text-${scheme.accent}-600 mx-auto mb-2`} />
                  <p className="text-xs font-semibold text-gray-700">Real Case Studies</p>
                </div>
                <div className={`bg-gradient-to-br ${scheme.lightGradient} p-4 rounded-lg text-center`}>
                  <PiCertificateBold className={`w-6 h-6 text-${scheme.accent}-600 mx-auto mb-2`} />
                  <p className="text-xs font-semibold text-gray-700">Certificate</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const WorkshopDetailsSection = ({ workshopDetails }) => {
  const [expandedWorkshop, setExpandedWorkshop] = useState(null);
  
  if (!workshopDetails?.isActive || !workshopDetails?.workshops) return null;

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-green-100 to-teal-100 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 border border-purple-300 px-5 py-2.5 rounded-full text-sm font-semibold mb-6">
            <PiRocketLaunchBold className="w-5 h-5 text-purple-600" />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Intensive Learning
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 leading-tight">
            {workshopDetails.headline}
          </h2>
          
          {workshopDetails.subHeading && (
            <p className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed">
              {workshopDetails.subHeading}
            </p>
          )}
        </motion.div>

        {/* Workshops Grid */}
        <div className="space-y-6 max-w-5xl mx-auto">
          {workshopDetails.workshops.map((workshop, index) => (
            <WorkshopCard
              key={index}
              workshop={workshop}
              index={index}
              isExpanded={expandedWorkshop === index}
              onToggle={() => setExpandedWorkshop(expandedWorkshop === index ? null : index)}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        {/* <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Ready to accelerate your learning journey?
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#00906D] to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            <PiRocketLaunchBold className="w-5 h-5" />
            Enroll in Workshop
          </button>
        </motion.div> */}
      </div>
    </section>
  );
};

export default WorkshopDetailsSection;