// components/custom/corporate-solutions/ServicesOverview.js
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  PiGraduationCap,
  PiGear,
  PiHandsClapping,
  PiArrowRight,
  PiCheckCircle,
  PiSparkle
} from 'react-icons/pi';

const ServicesOverview = ({ onScrollToForm }) => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      icon: PiGraduationCap,
      title: "Training",
      tagline: "Build Future-Ready Teams",
      description: "Flagship programs designed for teams and professionals",
      features: [
        "Credit risk modelling, IFRS 9 / CECL",
        "AI/ML for finance",
        "Python/R for risk analytics",
        "Delivered by industry practitioners",
        "Rigorous, hands-on approach",
        "Tailored to regulatory demands"
      ],
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
      image: "/corporate-training/corpTraining1.png"
    },
    {
      icon: PiGear,
      title: "Solutions",
      tagline: "End-to-End Risk Frameworks",
      description: "Designing, validating, and operationalizing risk frameworks",
      features: [
        "PD/LGD/EAD models",
        "Scorecard development",
        "Transition matrices",
        "Stress testing frameworks",
        "IRB alignment",
        "Implementation-focused & audit-ready"
      ],
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
      image: "/corporate-training/corpTraining2.png"
    },
    {
      icon: PiHandsClapping,
      title: "Mentoring",
      tagline: "Sustainable Excellence",
      description: "Long-term engagements for capability building",
      features: [
        "From spreadsheets to explainable AI",
        "Automated decisioning systems",
        "Model governance",
        "Validation readiness",
        "Capability building programs",
        "Ensuring sustainable excellence"
      ],
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
      image: "/corporate-training/corpTraining3.png"
    }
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
            <div className="inline-flex items-center gap-2 bg-[#00906D]/10 rounded-full px-4 py-2 mb-4">
              <PiSparkle className="w-5 h-5 text-[#00906D]" />
              <span className="text-[#1E3A5F] font-semibold text-sm">What We Offer</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              Three Pillars of Excellence
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We don&apos;t just teach risk. We help you lead with it.
            </p>
          </motion.div>

          {/* Service Tabs - Mobile Optimized */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {services.map((service, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveService(index)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex-1 p-4 md:p-6 rounded-xl transition-all duration-300 ${
                  activeService === index
                    ? 'bg-gradient-to-br ' + service.color + ' text-white shadow-xl scale-105'
                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                }`}
              >
                <div className="flex items-center justify-center md:flex-col md:text-center gap-3">
                  <service.icon className={`w-8 h-8 md:w-12 md:h-12 ${
                    activeService === index ? 'text-white' : 'text-gray-600'
                  }`} />
                  <div>
                    <h3 className="font-bold text-lg md:text-xl">{service.title}</h3>
                    <p className={`text-xs md:text-sm mt-1 ${
                      activeService === index ? 'text-white/90' : 'text-gray-500'
                    }`}>
                      {service.tagline}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Active Service Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 md:p-10 shadow-xl border border-gray-100"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Left Content */}
                <div>
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${services[activeService].color} shadow-lg mb-4`}>
                    {React.createElement(services[activeService].icon, {
                      className: "w-8 h-8 text-white"
                    })}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
                    {services[activeService].title}
                  </h3>
                  <p className="text-gray-600 text-lg mb-6">
                    {services[activeService].description}
                  </p>
                  
                  {/* Features List */}
                  <ul className="space-y-3 mb-6">
                    {services[activeService].features.map((feature, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <PiCheckCircle className="w-5 h-5 text-[#00906D] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button
                    onClick={onScrollToForm}
                    className="group inline-flex items-center gap-2 px-6 py-3 bg-[#1E3A5F] text-white rounded-lg font-semibold hover:bg-[#2a4a70] transition-all duration-300"
                  >
                    Learn More
                    <PiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Right Visual */}
                <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-xl">
                  <Image
                    src={services[activeService].image}
                    alt={`${services[activeService].title} service`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;