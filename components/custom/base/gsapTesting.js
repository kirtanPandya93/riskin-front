'use client'; // Required for hooks like useRef and useGSAP

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Import relevant icons from react-icons
import { PiExam, PiBriefcase, PiUsersThree, PiArrowRight, PiRocketLaunch } from "react-icons/pi";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Specific Icon components (using react-icons)
const ExamIcon = () => <PiExam className="w-10 h-10 text-[#00906D] mb-4" />; // Assumes primary is #00906D in tailwind.config.js
const JobsIcon = () => <PiBriefcase className="w-10 h-10 text-[#00906D] mb-4" />;
const MentorIcon = () => <PiUsersThree className="w-10 h-10 text-[#00906D] mb-4" />;

function RiskinnOfferingsSection() { // Renamed component for clarity
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Animate Headline and Description
    gsap.from([".section-tag", ".section-headline", ".section-description"], {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
        // markers: true, // Uncomment for debugging
      },
    });

    // Animate Cards (staggered)
    gsap.from(".info-card", {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".cards-container",
        start: "top 85%",
        toggleActions: "play none none none",
        // markers: true, // Uncomment for debugging
      },
    });

  }, { scope: sectionRef }); // Scope animations to this section

  return (
    // Use Tailwind classes with your primary color (or inline styles)
    <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden w-[100%]">
      <div className="container mx-auto"> {/* Use container for better centering */}
        {/* Text Content */}
        <div className="mb-12 text-center md:text-left max-w-3xl mx-auto md:mx-0">
          {/* Updated Tagline - Using primary color */}
          <span className="section-tag inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-2">
            Your Risk Management Ecosystem
          </span>
          {/* Updated Headline */}
          <h2 className="section-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Achieve Your Career Goals in Finance & Risk
          </h2>
          {/* Updated Description */}
          <p className="section-description text-lg text-gray-600">
            From acing the FRM® exams with our targeted courses and realistic test series,
            to connecting with top employers and receiving expert 1:1 mentorship,
            Risk Inn provides the complete pathway for your success.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="cards-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Offering Card 1: Courses/Test Series */}
          <div className="info-card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <ExamIcon />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">FRM® Exam Prep</h3>
            <p className="text-gray-600 text-sm flex-grow">
              Master FRM® Part I & II with structured courses, extensive question banks,
              realistic mock exams, and essential study materials.
            </p>
            {/* Optional Link */}
             <a href="/frm-prep" className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80">
                Explore Prep
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
             </a>
          </div>

          {/* Offering Card 2: Jobs */}
          <div className="info-card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <JobsIcon />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Talent Placement</h3>
            <p className="text-gray-600 text-sm flex-grow">
              Connect with leading financial institutions seeking skilled Risk professionals.
              Browse exclusive job opportunities tailored to your profile.
            </p>
             {/* Optional Link */}
             <a href="/talent-placement" className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80">
                Find Jobs
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
             </a>
          </div>

          {/* Offering Card 3: Mentorship/Coaching */}
          <div className="info-card bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <MentorIcon />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Mentorship & Coaching</h3>
            <p className="text-gray-600 text-sm flex-grow">
              Accelerate your career with personalized guidance, 1:1 mentorship from
              industry experts, interview preparation, and strategic career counseling.
            </p>
              {/* Optional Link */}
             <a href="/mentorship" className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80">
                Get Guidance
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
             </a>
          </div>

          {/* Updated CTA Card - Using primary color */}
          <div className="info-card bg-[#00906D] text-white p-6 rounded-lg shadow-md flex flex-col justify-between relative overflow-hidden">
             {/* Optional: Add a subtle background pattern/icon */}
             {/* <PiSparkle className="absolute -right-4 -bottom-4 h-32 w-32 text-white/10" /> */}
            <div>
              <span className="text-sm font-semibold block mb-1 opacity-90">• Ready to Start?</span>
              <h3 className="text-xl font-bold mb-3 leading-tight">
                Take the Next Step in Your Risk Career
              </h3>
            </div>
             {/* Optional: Placeholder for a relevant graphic or keep simple */}
            <div className="mt-4 flex-grow flex items-center justify-center">
                 {/* Can add an icon or keep blank */}
                 <PiRocketLaunch className="h-16 w-16 text-white/50" />
            </div>
            <a
              href="/get-started" // <-- REPLACE with actual relevant link (e.g., programs page, contact)
              className="mt-auto block text-center text-sm font-semibold bg-white text-blue-950 px-4 py-2 rounded-md hover:bg-gray-100 transition-colors duration-300 group"
            >
              Explore Programs
              <PiArrowRight className="inline-block ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RiskinnOfferingsSection; // Renamed export