// components/custom/course-contact/FRMHolderJourneySection.js
"use client";

import React, { useRef, useEffect } from 'react';
import { PiExamDuotone, PiBriefcaseDuotone, PiNotePencilDuotone, PiCertificateDuotone, PiCheckCircleDuotone, PiCheckCircle, PiSparkleDuotone, PiArrowRight } from 'react-icons/pi';

const iconMap = {
    PiExamDuotone: <PiExamDuotone />,
    PiBriefcaseDuotone: <PiBriefcaseDuotone />,
    PiNotePencilDuotone: <PiNotePencilDuotone />,
    PiCertificateDuotone: <PiCertificateDuotone />,
    PiCheckCircleDuotone: <PiCheckCircleDuotone />,
    default: <PiSparkleDuotone />
};

const StepCard = ({ step, index, totalSteps }) => {
    const IconComponent = iconMap[step.icon] || iconMap.default;

    const colors = [
        { bg: 'bg-gray-800', iconBg: 'bg-teal-500' },
        { bg: 'bg-teal-500', iconBg: 'bg-gray-800' },
        { bg: 'bg-gray-800', iconBg: 'bg-teal-500' },
        { bg: 'bg-teal-500', iconBg: 'bg-gray-800' },
    ];
    
    const colorScheme = colors[index % colors.length];

    return (
        <div className="flex-1 relative group">
            {/* Desktop View */}
            <div className="hidden md:block">
                {/* Chevron Container */}
                <div className="relative h-36 flex items-center">
                    {/* Chevron Background */}
                    <div 
                        className={`absolute inset-0 ${colorScheme.bg} transition-all duration-300 group-hover:brightness-110`}
                        style={{
                            clipPath: index === 0 
                                ? 'polygon(0 0, calc(100% - 25px) 0, 100% 50%, calc(100% - 25px) 100%, 0 100%)' 
                                : index === totalSteps - 1
                                ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 25px 50%)'
                                : 'polygon(0 0, calc(100% - 25px) 0, 100% 50%, calc(100% - 25px) 100%, 0 100%, 25px 50%)',
                            marginLeft: index > 0 ? '-25px' : '0'
                        }}
                    />
                    
                    {/* Icon Circle - Centered */}
                    <div className="relative z-10 w-full flex justify-center">
                        <div className={`${colorScheme.iconBg} rounded-full p-4 shadow-xl`}>
                            {React.cloneElement(IconComponent, { 
                                className: "w-8 h-8 text-white", 
                                weight: "duotone" 
                            })}
                        </div>
                    </div>
                </div>

                {/* Content Below */}
                <div className="mt-6 text-center px-4">
                    <div className="w-0.5 h-8 bg-gray-300 mx-auto mb-4"></div>
                    <div className="w-3 h-3 bg-teal-500 rounded-full mx-auto mb-4"></div>
                    <h4 className="text-lg font-bold text-gray-800 mb-2">
                        {step.headline}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed max-w-[180px] mx-auto">
                        {step.description}
                    </p>
                </div>
            </div>

            {/* Mobile View */}
            <div className="md:hidden">
                <div className={`relative p-6 rounded-xl shadow-lg ${colorScheme.bg} text-white mb-4`}>
                    <div className="flex items-start gap-4">
                        <div className={`${colorScheme.iconBg} rounded-full p-3 shadow-xl flex-shrink-0`}>
                            {React.cloneElement(IconComponent, { 
                                className: "w-6 h-6 text-white", 
                                weight: "duotone" 
                            })}
                        </div>
                        <div>
                            <h4 className="text-base font-bold mb-1">
                                {step.headline}
                            </h4>
                            <p className="text-sm opacity-90 leading-relaxed">
                                {step.description}
                            </p>
                        </div>
                    </div>
                </div>
                {index < totalSteps - 1 && (
                    <div className="flex justify-center -mt-2 mb-2">
                        <PiArrowRight className="w-6 h-6 text-gray-400 rotate-90" />
                    </div>
                )}
            </div>
        </div>
    );
};

const FRMHolderJourneySection = ({
    title = "How to become an FRM Holder?",
    subTitle = "Know Your Timeline",
    description = "Charting Your Path To FRM Success: A Step-by-Step Journey with RiskInn",
    stepsData,
    cta,
    programTimeline
}) => {
    const sectionRef = useRef(null);

    // Default steps if API data is not available
    const defaultSteps = [
        { 
            id: 's1', 
            icon: 'PiExamDuotone', 
            headline: 'Pass the FRM Exams', 
            description: 'Clearing both FRM Exam Part I & Part II is the first crucial milestone.'
        },
        { 
            id: 's2', 
            icon: 'PiBriefcaseDuotone', 
            headline: 'Gain Work Experience', 
            description: 'Gain two years of full-time relevant financial risk management work experience.'
        },
        { 
            id: 's3', 
            icon: 'PiNotePencilDuotone', 
            headline: 'Apply for FRM® Charter', 
            description: 'Submit your membership application to GARP® Institute along with Experience letter.'
        },
        { 
            id: 's4', 
            icon: 'PiCheckCircleDuotone', 
            headline: 'Result', 
            description: "Once approved, you'll earn the letters 'FRM®' after your name."
        },
    ];

    const stepsToDisplay = programTimeline?.steps || stepsData || defaultSteps;

    return (
        <section ref={sectionRef} className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
                    {programTimeline?.subTitle || subTitle && (
                        <span className="inline-block text-sm font-semibold text-[#00906D] uppercase tracking-wider mb-3">
                            {programTimeline?.subTitle || subTitle}
                        </span>
                    )}
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        {programTimeline?.headline || title}
                    </h2>
                    {(programTimeline?.subHeading || description) && (
                        <p className="text-base md:text-lg text-gray-600">
                            {programTimeline?.subHeading || description}
                        </p>
                    )}
                </div>

                {/* Desktop Timeline - Fixed Layout */}
                <div className="hidden md:block max-w-6xl mx-auto">
                    <div className="flex items-start justify-between">
                        {stepsToDisplay.map((step, index) => (
                            <StepCard 
                                key={step.id || index} 
                                step={step} 
                                index={index} 
                                totalSteps={stepsToDisplay.length} 
                            />
                        ))}
                    </div>
                </div>

                {/* Mobile Timeline */}
                <div className="md:hidden max-w-md mx-auto">
                    {stepsToDisplay.map((step, index) => (
                        <StepCard 
                            key={step.id || index} 
                            step={step} 
                            index={index} 
                            totalSteps={stepsToDisplay.length} 
                        />
                    ))}
                </div>

                {/* CTA Button */}
                {cta && cta.text && cta.href && (
                    <div className="mt-16 text-center">
                        <a
                            href={cta.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-[#00906D] text-white text-base font-semibold shadow-md
                                transform transition-all duration-300 ease-in-out
                                hover:bg-[#007A5B] hover:shadow-xl hover:scale-105
                                focus:outline-none focus:ring-2 focus:ring-[#00906D]/70 focus:ring-offset-2"
                        >
                            {cta.text} <PiArrowRight />
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
};

export default FRMHolderJourneySection;