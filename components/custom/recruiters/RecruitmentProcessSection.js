"use client";

import React, { useRef } from 'react';
import {
  PiClipboardText,
  PiUsersFour,
  PiChatsCircle,
  PiCheckSquareOffset,
  PiArrowRight
} from 'react-icons/pi';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Data for the process steps, adapted for RiskInn
const processStepsData = [
  {
    id: 'step1',
    icon: <PiClipboardText className="w-7 h-7 text-[#00906D]" />,
    title: 'Define Your Needs',
    description: 'We start by thoroughly understanding your specific talent requirements, role responsibilities, and company culture to ensure a precise match.',
    stepNumber: 1,
  },
  {
    id: 'step2',
    icon: <PiUsersFour className="w-7 h-7 text-[#00906D]" />,
    title: 'Targeted Talent Sourcing',
    description: 'Leveraging our extensive network of FRM®, CFA®, and specialized finance professionals, we identify and pre-vet candidates with the right skills and experience.',
    stepNumber: 2,
  },
  {
    id: 'step3',
    icon: <PiChatsCircle className="w-7 h-7 text-[#00906D]" />,
    title: 'Efficient Interview Coordination',
    description: 'We streamline the interview process, coordinating schedules and providing support to both you and the candidates for a smooth experience.',
    stepNumber: 3,
  },
  {
    id: 'step4',
    icon: <PiCheckSquareOffset className="w-7 h-7 text-[#00906D]" />,
    title: 'Successful Onboarding',
    description: 'Once you make your selection, we assist with the final offer stages and ensure a seamless transition for your new finance or risk management hire.',
    stepNumber: 4,
  },
];

const ProcessStepCard = ({ icon, title, description, link, stepNumber }) => {
  const cardRef = useRef(null);

  // GSAP animation for individual cards (remains similar)
  useGSAP(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 30,
      scale: 0.95,
      duration: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });
  }, { scope: cardRef });

  return (
    <div ref={cardRef} className="relative bg-white p-6 rounded-xl shadow-lg border border-gray-200/70 hover:shadow-xl transition-shadow duration-300 flex flex-col text-center items-center h-full">
      {/* Step Number Badge */}
      <div className="absolute -top-3 -left-3 w-8 h-8 bg-[#00906D] text-white rounded-full flex items-center justify-center text-sm font-bold shadow-md border-2 border-white">
        {stepNumber}
      </div>
      <div className="p-3 bg-[#00906D]/10 rounded-full mb-4 inline-block">
        {icon}
      </div>
      <h4 className="text-md font-semibold text-gray-900 mb-2">{title}</h4>
      <p className="text-xs text-gray-600 leading-relaxed flex-grow">{description}</p>
      {link && (
        <a
          href={link.href}
          className="inline-flex items-center gap-1 mt-4 text-xs font-medium text-[#00906D] hover:text-[#007a5c] group"
        >
          {link.text}
          <PiArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  );
};

const RecruitmentProcessSection = () => {
  const sectionRef = useRef(null);
  const connectorLineRef = useRef(null);

  useGSAP(() => {
    const headerElements = sectionRef.current.querySelectorAll(".section-header-animate");
    const cardContainers = sectionRef.current.querySelectorAll(".process-step-card-container");
    const line = connectorLineRef.current;

    // Animate section header
    gsap.from(headerElements, {
      opacity: 0,
      y: -30,
      duration: 0.6,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      }
    });

    // Animate cards sequentially
    const cardTl = gsap.timeline({
        scrollTrigger: {
            trigger: sectionRef.current.querySelector(".steps-grid-container"),
            start: "top 80%",
            toggleActions: "play none none none",
        }
    });

    cardContainers.forEach((card, index) => {
        cardTl.from(card, {
            opacity: 0,
            y: 40,
            scale:0.9,
            duration: 0.4,
            ease: "power2.out",
        }, index * 0.15); // Stagger start time
    });
    
    // Animate the connector line
    if (line) {
        gsap.fromTo(line, 
            { width: '0%' }, 
            { 
                width: 'calc(100% - 2rem)', // Adjust based on padding/gap
                duration: 1, 
                ease: 'power2.inOut',
                scrollTrigger: {
                    trigger: sectionRef.current.querySelector(".steps-grid-container"),
                    start: "top 70%", // Start line animation a bit later
                    toggleActions: "play none none none",
                }
            }
        );
    }

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-gray-50 py-16 md:py-24 lg:py-32 font-geist-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="section-header-animate inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
            OUR SEAMLESS PROCESS
          </span>
          <h2 className="section-header-animate text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            How We Connect You With Top Talent
          </h2>
          <p className="section-header-animate text-gray-700 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            A transparent and efficient journey from understanding your needs to successful candidate onboarding.
          </p>
        </div>

        {/* Connector Line - Positioned above the grid */}
        <div className="relative mb-8 hidden lg:flex justify-center items-center h-8">
            {/* The line itself */}
            <div ref={connectorLineRef} className="h-[2px] bg-gradient-to-r from-[#00906D]/30 via-[#00906D] to-[#00906D]/30 rounded-full" style={{width: '0%'}}></div>
            {/* Optional: Small circles on the line at each step point if desired, more complex */}
        </div>

        <div className="steps-grid-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 md:gap-x-8 gap-y-10 lg:gap-y-6">
          {processStepsData.map((step, index) => (
            <div key={step.id} className="process-step-card-container h-full">
              <ProcessStepCard {...step} stepNumber={index + 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecruitmentProcessSection;