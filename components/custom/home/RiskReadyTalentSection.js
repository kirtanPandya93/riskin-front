// components/RiskReadyTalentSection.jsx (adjust path as needed)
"use client"; // Needed for GSAP hook

import React, { useRef } from 'react';
import { PiStudent, PiUsersFour, PiLightbulbFilament, PiTarget, PiArrowsClockwise, PiCheckCircleFill } from 'react-icons/pi'; // Example icons

// --- GSAP Optional ---
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
// --- End GSAP Optional ---

// --- Data for the section ---
const talentDevelopmentData = {
  title: 'Talent Development',
  icon: <PiLightbulbFilament className="w-6 h-6 text-white" />, // Icon for the column header
  bgColor: 'bg-[#00906D]', // Main theme color
  textColor: 'text-white',
  points: [
    'Certification Pathways: Adaptive, time-bound simulations for FRM, SCR, and RAI, modeled on real exams and updated with current standards.',
    'Learning Analytics: Progress tracking, sectional diagnostics, and benchmarking to target weak areas and optimize learning curves.',
    'Practical Readiness: Real-world scenario walkthroughs, Excel modeling, credit risk assessments, and regulatory case studies.',
    'Behavioral Coaching: Interview simulation, STAR-method training, and communication workshops.'
  ]
};

const talentMatchingData = {
  title: 'Precision Talent Matching',
  icon: <PiTarget className="w-6 h-6 text-white" />, // Icon for the column header
  bgColor: 'bg-teal-600', // A complementary or slightly different shade
  textColor: 'text-white',
  points: [
    'Multi-Dimensional Candidate Profiling: Technical skill testing, psychometric fit analysis, communication evaluation, and career trajectory mapping.',
    'Cultural Alignment Filters: We assess work style, adaptability, and values to ensure long-term team cohesion.',
    'Curated Shortlists, Not Databases: No bulk resumes. Every candidate presented is pre-qualified and contextually aligned with the role and organization.',
    'End-to-End Recruitment Support: From role scoping to final onboarding, with our team handling coordination, updates, and hand-holding.'
  ]
};
// --- End Data ---

// --- Subcomponent for each column ---
const RiskReadyTalentColumn = ({ data }) => {
  return (
    <div className={`talent-column rounded-lg shadow-lg overflow-hidden h-full flex flex-col ${data.bgColor}`}>
      {/* Column Header */}
      <div className={`p-5 flex items-center gap-3 ${data.bgColor}`}> {/* Ensure header has same bg */}
        <span className="p-2 bg-black/20 rounded-full">
            {data.icon}
        </span>
        <h3 className={`text-lg font-semibold ${data.textColor}`}>
          {data.title}
        </h3>
      </div>
      {/* Column Points */}
      <ul className={`p-5 space-y-3 ${data.textColor} bg-opacity-90 flex-grow`}> {/* Lighten background for text if needed */}
        {data.points.map((point, index) => (
          <li key={index} className="flex items-start gap-2.5 text-sm">
            <PiCheckCircleFill className={`w-4 h-4 ${data.textColor}/80 flex-shrink-0 mt-0.5`} />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
// --- End Subcomponent ---


const RiskReadyTalentSection = () => {
    const sectionRef = useRef(null);

    // --- GSAP Animation (Optional) ---
    useGSAP(() => {
        // Animate Section Header
        gsap.from(sectionRef.current.querySelector('.section-header'), {
            opacity: 0, y: -30, duration: 0.6,
            scrollTrigger: { trigger: sectionRef.current.querySelector('.section-header'), start: 'top 85%', toggleActions: 'play none none none' }
        });
        // Animate Talent Columns Stagger
        gsap.from(sectionRef.current.querySelectorAll('.talent-column'), {
            opacity: 0, y: 50, duration: 0.7, stagger: 0.2,
            scrollTrigger: { trigger: sectionRef.current.querySelector('.talent-columns-container'), start: 'top 80%', toggleActions: 'play none none none' }
        });
    }, { scope: sectionRef });
    // --- End GSAP Animation ---

    return (
        // Use light background consistent with Riskinn theme for the overall section
        <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-100 overflow-hidden w-full">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="section-header mb-10 md:mb-16 text-center max-w-3xl mx-auto">
                    {/* Optional: Add "RiskInn" logo/text here if desired, like the image */}
                    {/* <Image src="/risk-inn-logo.svg" alt="Riskinn" width={80} height={40} className="mx-auto mb-2" /> */}
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                        Building Risk-Ready Talent
                    </h2>
                    {/* Optional Subtitle */}
                     <p className="mt-4 text-base lg:text-lg text-gray-600">
                        Our integrated approach ensures professionals are not just certified, but truly prepared for the complexities of the risk landscape.
                     </p>
                </div>

                {/* Talent Columns Container */}
                {/* Grid layout: 1 col on mobile, 2 cols on medium screens and up */}
                <div className="talent-columns-container grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
                    <RiskReadyTalentColumn data={talentDevelopmentData} />
                    <RiskReadyTalentColumn data={talentMatchingData} />
                </div>

            </div>
        </section>
    );
};

export default RiskReadyTalentSection;
