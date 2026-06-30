// components/custom/course-contact/UpcomingCohorts.js
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  PiCalendarCheck, 
  PiClock, 
  PiUsers, 
  PiSparkle,
  PiArrowRight,
  PiCheckCircle,
  PiVideoCamera,
  PiCertificate,
  PiGraduationCap,
  PiBookOpen,
  PiChartLine,
  PiHandshake
} from 'react-icons/pi';
import Link from 'next/link';

const UpcomingCohorts = ({ countdownData,schedules = [] }) => {
  const [selectedSchedule, setSelectedSchedule] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const features = [
    { icon: PiBookOpen, label: "Comprehensive Curriculum", color: "text-blue-600" },
    { icon: PiVideoCamera, label: "Live Interactive Sessions", color: "text-purple-600" },
    { icon: PiChartLine, label: "Real-world Projects", color: "text-green-600" },
    { icon: PiCertificate, label: "Industry Certification", color: "text-orange-600" },
    { icon: PiHandshake, label: "1:1 Mentorship", color: "text-indigo-600" },
    { icon: PiGraduationCap, label: "Career Support", color: "text-pink-600" }
  ];

  const currentSchedule = schedules[selectedSchedule] || schedules[0];

//   const stats = [
//     { value: "95%", label: "Placement Rate" },
//     { value: "150%", label: "Avg. Salary Hike" },
//     { value: "5000+", label: "Alumni Network" },
//     { value: "100+", label: "Hiring Partners" }
//   ];

  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Simple Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #00906D 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2 mb-6">
            <PiSparkle className="text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Limited Seats Available</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Upcoming Cohorts
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our intensive programs designed to transform you into an industry-ready professional
          </p>
        </motion.div>

        {/* Schedule Tabs */}
        {schedules.length > 1 && (
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {schedules.map((schedule, index) => (
              <button
                key={index}
                onClick={() => setSelectedSchedule(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  selectedSchedule === index 
                    ? 'bg-[#00906D] text-white shadow-lg' 
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                {schedule.name}
              </button>
            ))}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Schedule Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSchedule}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
              >
                {/* Schedule Header */}
                <div className="mb-8">
                  <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
                    <PiCheckCircle />
                    {currentSchedule?.type || "Next Cohort"}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {currentSchedule?.name}
                  </h3>
                  
                  <p className="text-gray-600">
                    {currentSchedule?.description || "Transform your career with our comprehensive program"}
                  </p>
                </div>

                {/* Schedule Details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <PiCalendarCheck className="text-xl text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Next Batch</p>
                      <p className="font-semibold text-gray-900">
                        {countdownData?.batchStartDate}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <PiClock className="text-xl text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-semibold text-gray-900">
                        {currentSchedule?.duration || "125+ Hours"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <PiUsers className="text-xl text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Available Slots</p>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900">
                          {currentSchedule?.slots || "5"} Seats
                        </p>
                        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">
                          Filling Fast
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                {/* <div className="mt-6 mb-8">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Seats Filled</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className="h-2 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "75%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div> */}

                {/* CTA Button */}
                {/* <Link href={currentSchedule?.link || "#"}>
                  <motion.button
                    className="w-full bg-[#00906D] text-white font-semibold py-4 px-6 rounded-xl hover:bg-[#007d5f] transition-colors duration-300 flex items-center justify-center gap-2 group"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Enroll Now
                    <PiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link> */}
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Side - Features & Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">What You&apos;ll Get</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  onHoverStart={() => setHoveredFeature(index)}
                  onHoverEnd={() => setHoveredFeature(null)}
                  className="bg-white p-5 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <feature.icon 
                    className={`text-2xl mb-3 transition-colors duration-300 ${
                      hoveredFeature === index ? 'text-emerald-600' : feature.color
                    }`} 
                  />
                  <p className="font-medium text-gray-800">
                    {feature.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quick Stats */}
            {/* <div className="mt-8 p-6 bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl">
              <h4 className="font-semibold text-gray-900 mb-4">Why Choose Us?</h4>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <motion.p 
                      className="text-2xl font-bold text-gray-900"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    >
                      {stat.value}
                    </motion.p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingCohorts;