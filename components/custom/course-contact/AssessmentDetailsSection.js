// components/custom/course-contact/AssessmentDetailsSection.js
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  PiFileXlsBold, 
  PiListChecksBold, 
  PiCheckCircle, 
  PiWarningCircle,
  PiCertificate,
  PiClock,
  PiEnvelope,
  PiBookOpen,
  PiTimer,
  PiTarget,
  PiChartBar,
  PiSparkle,
  PiArrowRight
} from 'react-icons/pi';

const iconMap = {
  PiFileXlsBold: PiFileXlsBold,
  PiListChecksBold: PiListChecksBold,
  PiCertificate: PiCertificate,
  PiBookOpen: PiBookOpen,
  PiTimer: PiTimer,
  PiTarget: PiTarget,
  PiChartBar: PiChartBar
};

const AssessmentModule = ({ module, index, totalModules }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const moduleRef = useRef(null);
  
  const IconComponent = iconMap[module.icon] || PiCertificate;
  
  // Dynamic color schemes that cycle through
  const colorSchemes = [
    { 
      gradient: 'from-emerald-500 to-teal-600',
      lightGradient: 'from-emerald-50 to-teal-50',
      shadow: 'shadow-emerald-200',
      text: 'text-emerald-600',
      border: 'border-emerald-200',
      progressBar: 'from-emerald-400 to-teal-500'
    },
    { 
      gradient: 'from-blue-500 to-indigo-600',
      lightGradient: 'from-blue-50 to-indigo-50',
      shadow: 'shadow-blue-200',
      text: 'text-blue-600',
      border: 'border-blue-200',
      progressBar: 'from-blue-400 to-indigo-500'
    },
    { 
      gradient: 'from-purple-500 to-pink-600',
      lightGradient: 'from-purple-50 to-pink-50',
      shadow: 'shadow-purple-200',
      text: 'text-purple-600',
      border: 'border-purple-200',
      progressBar: 'from-purple-400 to-pink-500'
    },
    { 
      gradient: 'from-orange-500 to-red-600',
      lightGradient: 'from-orange-50 to-red-50',
      shadow: 'shadow-orange-200',
      text: 'text-orange-600',
      border: 'border-orange-200',
      progressBar: 'from-orange-400 to-red-500'
    }
  ];
  
  const scheme = colorSchemes[index % colorSchemes.length];

  // Intersection Observer for animation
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

    if (moduleRef.current) {
      observer.observe(moduleRef.current);
    }

    return () => {
      if (moduleRef.current) {
        observer.unobserve(moduleRef.current);
      }
    };
  }, []);

  // Extract email from detail text
  const extractEmailFromDetail = (detail) => {
    const emailMatch = detail.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
    return emailMatch ? emailMatch[1] : null;
  };

  // Extract deadline info from detail
  const extractDeadlineInfo = (detail) => {
    if (detail.toLowerCase().includes('deadline') || detail.toLowerCase().includes('submission')) {
      return detail;
    }
    return null;
  };

  return (
    <div 
      ref={moduleRef}
      className={`relative bg-gradient-to-br ${scheme.lightGradient} ${scheme.border} border-2 rounded-2xl overflow-hidden transition-all duration-700 hover:shadow-2xl ${scheme.shadow} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-gray-800 to-gray-600 rounded-full"></div>
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-gradient-to-br from-gray-800 to-gray-600 rounded-full"></div>
      </div>

      {/* Module Number Badge */}
      <div className={`absolute top-4 right-4 w-12 h-12 bg-gradient-to-br ${scheme.gradient} rounded-full flex items-center justify-center text-white font-bold shadow-lg`}>
        {index + 1}
      </div>

      <div className="relative z-10 p-6 md:p-8 mr-5">
        {/* Module Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={`bg-gradient-to-br ${scheme.gradient} p-4 rounded-2xl shadow-xl flex-shrink-0 transform transition-transform duration-300 hover:scale-110 hover:rotate-3`}>
            <IconComponent className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
              {module.title}
            </h3>
            {module.subtitle && (
              <p className={`${scheme.text} font-medium text-sm md:text-base flex items-center gap-2`}>
                <PiSparkle className="w-4 h-4" />
                {module.subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Module Details */}
        <div className="space-y-4 mb-6">
          {module.details.map((detail, idx) => {
            const email = extractEmailFromDetail(detail);
            const isDeadline = extractDeadlineInfo(detail);
            
            return (
              <div 
                key={idx} 
                className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-300 ${
                  isDeadline ? 'bg-red-50 border border-red-200' : 'bg-white/50 hover:bg-white/70'
                }`}
              >
                {isDeadline ? (
                  <PiClock className="text-red-500 w-5 h-5 flex-shrink-0 mt-0.5" />
                ) : (
                  <PiCheckCircle className={`${scheme.text} w-5 h-5 flex-shrink-0 mt-0.5`} />
                )}
                <p className={`${isDeadline ? 'text-red-700 font-medium' : 'text-gray-700'} text-sm md:text-base leading-relaxed`}>
                  {email ? (
                    <>
                      {detail.replace(email, '')}
                      <a 
                        href={`mailto:${email}`} 
                        className={`${scheme.text} font-medium hover:underline inline-flex items-center gap-1`}
                      >
                        <PiEnvelope className="w-4 h-4" />
                        {email}
                      </a>
                    </>
                  ) : (
                    detail
                  )}
                </p>
              </div>
            );
          })}
        </div>

        {/* Scoring Criteria */}
        {module.scoring?.show && module.scoring.criteria && (
          <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-gray-200/50">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className={`w-full text-left font-semibold ${scheme.text} mb-4 flex items-center justify-between group`}
            >
              <span className="flex items-center gap-2">
                <PiChartBar className="w-5 h-5" />
                Scoring Criteria
              </span>
              <span className={`text-2xl transform transition-transform duration-300 ${isExpanded ? 'rotate-45' : ''}`}>
                +
              </span>
            </button>
            
            <div className={`space-y-4 overflow-hidden transition-all duration-500 ${
              isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              {module.scoring.criteria.map((criterion, idx) => {
                const percentage = parseInt(criterion.percentage);
                return (
                  <div key={idx} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-700 text-sm md:text-base font-medium">
                        {criterion.label}
                      </span>
                      <span className={`${scheme.text} font-bold text-lg md:text-xl`}>
                        {criterion.percentage}
                      </span>
                    </div>
                    <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className={`absolute inset-y-0 left-0 bg-gradient-to-r ${scheme.progressBar} rounded-full transition-all duration-1000 ease-out`}
                        style={{ 
                          width: isExpanded ? criterion.percentage : '0%',
                          transitionDelay: `${idx * 100}ms`
                        }}
                      >
                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const AssessmentDetailsSection = ({ assessmentDetails }) => {
  const [hoveredStep, setHoveredStep] = useState(null);
  
  if (!assessmentDetails?.isActive || !assessmentDetails?.modules) return null;

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-green-100 to-teal-100 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#00906D]/10 to-blue-500/10 backdrop-blur-sm border border-[#00906D]/20 px-5 py-2.5 rounded-full text-sm font-semibold mb-6 shadow-lg">
            <PiCertificate className="w-5 h-5 text-[#00906D]" />
            <span className="bg-gradient-to-r from-[#00906D] to-blue-600 bg-clip-text text-transparent">
              Certification Process
            </span>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 leading-tight">
            {assessmentDetails.headline}
          </h2>
          
          {assessmentDetails.subHeading && (
            <p className="text-base md:text-lg lg:text-xl text-gray-600 leading-relaxed">
              {assessmentDetails.subHeading}
            </p>
          )}
        </div>

        {/* Assessment Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12">
          {assessmentDetails.modules.map((module, index) => (
            <AssessmentModule 
              key={index} 
              module={module} 
              index={index} 
              totalModules={assessmentDetails.modules.length}
            />
          ))}
        </div>

        {/* Timeline Progress */}
        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute left-0 right-0 top-1/2 h-1 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 rounded-full -translate-y-1/2"></div>
              <div className="flex justify-between items-center relative">
                {assessmentDetails.modules.map((module, index) => (
                  <div 
                    key={index}
                    className="relative group cursor-pointer"
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                  >
                    <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-xl transform transition-all duration-300 ${
                      hoveredStep === index ? 'scale-110 -translate-y-2' : ''
                    } bg-gradient-to-br ${
                      index === 0 ? 'from-emerald-500 to-teal-600' : 
                      index === 1 ? 'from-blue-500 to-indigo-600' : 
                      'from-yellow-500 to-orange-500'
                    }`}>
                      {index < assessmentDetails.modules.length ? (
                        React.createElement(iconMap[module.icon] || PiCertificate, { 
                          className: "w-8 h-8 md:w-10 md:h-10 text-white" 
                        })
                      ) : (
                        <PiCertificate className="w-8 h-8 md:w-10 md:h-10 text-white" />
                      )}
                    </div>
                    <div className={`absolute top-full mt-3 text-center whitespace-nowrap transition-all duration-300 ${
                      hoveredStep === index ? 'opacity-100 translate-y-0' : 'opacity-70 translate-y-1'
                    }`}>
                      <p className="font-bold text-gray-800 text-sm md:text-base">{module.title}</p>
                    </div>
                  </div>
                ))}
                {/* Final Certificate Step */}
                <div 
                  className="relative group cursor-pointer"
                  onMouseEnter={() => setHoveredStep(assessmentDetails.modules.length)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center shadow-xl transform transition-all duration-300 ${
                    hoveredStep === assessmentDetails.modules.length ? 'scale-110 -translate-y-2' : ''
                  } bg-gradient-to-br from-yellow-500 to-orange-500`}>
                    <PiCertificate className="w-8 h-8 md:w-10 md:h-10 text-white" />
                  </div>
                  <div className={`absolute top-full mt-3 text-center whitespace-nowrap transition-all duration-300 ${
                    hoveredStep === assessmentDetails.modules.length ? 'opacity-100 translate-y-0' : 'opacity-70 translate-y-1'
                  }`}>
                    <p className="font-bold text-gray-800 text-sm md:text-base">Certificate</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="md:hidden">
            <div className="relative">
              <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-300"></div>
              <div className="space-y-8">
                {assessmentDetails.modules.map((module, index) => {
                  const IconComponent = iconMap[module.icon] || PiCertificate;
                  return (
                    <div key={index} className="flex items-center gap-4">
                      <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-xl bg-gradient-to-br ${
                        index === 0 ? 'from-emerald-500 to-teal-600' : 
                        index === 1 ? 'from-blue-500 to-indigo-600' : 
                        'from-purple-500 to-pink-600'
                      }`}>
                        <IconComponent className="w-10 h-10 text-white" />
                      </div>
                      <div className="flex-1 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                        <p className="font-bold text-gray-800">{module.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{module.subtitle}</p>
                      </div>
                    </div>
                  );
                })}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center shadow-xl bg-gradient-to-br from-yellow-500 to-orange-500">
                    <PiCertificate className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1 bg-white p-4 rounded-xl shadow-md border border-gray-200">
                    <p className="font-bold text-gray-800">Certificate</p>
                    <p className="text-sm text-gray-600 mt-1">Upon Completion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Important Note */}
        {/* {assessmentDetails.note && (
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl p-6 md:p-8 overflow-hidden">
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-red-100 rounded-full opacity-50"></div>
              <div className="relative z-10 flex items-start gap-4">
                <div className="bg-red-100 p-3 rounded-full flex-shrink-0">
                  <PiWarningCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h4 className="font-bold text-red-800 mb-2 text-lg">Important Note</h4>
                  <p className="text-red-700 text-sm md:text-base leading-relaxed">
                    {assessmentDetails.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )} */}
      </div>
    </section>
  );
};

export default AssessmentDetailsSection;