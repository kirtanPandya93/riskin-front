"use client";

import React, { useRef } from 'react';
import Image from 'next/image'; // Import Next.js Image component
import {
  PiCertificate,
  PiFunction,
  PiBank,
  PiChartLineUp,
  PiArrowRight
} from 'react-icons/pi';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sendGAEvent } from '@/utils/gtag';
import CandidateStrength from "../../../public/recruitment/CandidateStrength.jpeg"
gsap.registerPlugin(ScrollTrigger);

// Data for the candidate specialties - keeping 4 items for a 2xImagex2 layout
const specialtiesData = [
  {
    id: 'certProf',
    icon: <PiCertificate className="w-8 h-8 text-[#00906D]" />, // Slightly smaller icon for card
    title: 'Certified Risk Professionals',
    description: 'Access FRM®, CFA®, and SCR® certified candidates, equipped with globally recognized credentials to manage complex risk scenarios effectively.',
    // link: { text: "View Certified Profiles", href: "/recruiters/talent/certified" }
  },
  {
    id: 'quantTalent',
    icon: <PiFunction className="w-8 h-8 text-[#00906D]" />,
    title: 'Quantitative & Analytical Experts',
    description: 'Connect with skilled quants, data scientists, and risk modelers proficient in Python, R, SQL, and advanced financial modeling techniques.',
    // link: { text: "Explore Quant Talent", href: "/recruiters/talent/quantitative" }
  },
  {
    id: 'regCompliance',
    icon: <PiBank className="w-8 h-8 text-[#00906D]" />,
    title: 'Regulatory & Compliance Specialists',
    description: 'Find professionals adept at navigating financial regulations (Basel, IFRS 9, MiFID II) and building robust compliance frameworks for your firm.',
    // link: { text: "Meet Compliance Experts", href: "/recruiters/talent/compliance" }
  },
  {
    id: 'nicheRisk',
    icon: <PiChartLineUp className="w-8 h-8 text-[#00906D]" />,
    title: 'Niche Risk Specializations',
    description: 'Source talent with deep expertise in Market, Credit, Operational, Climate, or Model Risk Management, tailored to your specific industry needs.',
    // link: { text: "Discover Specialists", href: "/recruiters/talent/niche" }
  }
];

// Placeholder for the central illustration
const centralIllustrationUrl = "https://placehold.co/400x450/EFF6FF/1E40AF?text=RiskInn+Talent+Hub&font=roboto"; // Theme-aligned placeholder
const centralIllustrationFallbackUrl = "https://placehold.co/400x450/E5E7EB/4B5563?text=Talent+Focus";

const SpecialtyCard = ({ icon, title, description, link, align }) => {
  const cardRef = useRef(null);

  useGSAP(() => {
    gsap.from(cardRef.current, {
      opacity: 0,
      y: 30, // Slide up slightly
      duration: 0.6,
      ease: "power2.out",
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top 88%", // Start animation when card is 88% from top of viewport
        toggleActions: "play none none none",
      }
    });
  }, { scope: cardRef });

  const handleReadMoreClick = () => {
    if (link) {
        sendGAEvent({
            action: 'click_learn_more',
            category: 'Recruitment Candidate Specialties',
            label: `${title} - ${link.text}`,
        });
        if (link.href) window.location.href = link.href;
    }
  };

  return (
    // Added text alignment based on 'align' prop for desktop
    <div ref={cardRef} className={`bg-white p-5 rounded-xl shadow-lg border border-gray-200/60 hover:shadow-xl transition-shadow duration-300 flex flex-col items-center h-full ${align === 'left' ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left'}`}>
      <div className={`p-3 bg-[#00906D]/10 rounded-full mb-3 inline-block ${align === 'left' ? 'lg:ml-auto' : 'lg:mr-auto'}`}>
        {icon}
      </div>
      <h4 className={`text-md font-semibold text-gray-800 mb-1.5 ${align === 'left' ? 'lg:text-right' : 'lg:text-left'}`}>{title}</h4>
      <p className={`text-xs text-gray-600 leading-normal flex-grow ${align === 'left' ? 'lg:text-right' : 'lg:text-left'}`}>{description}</p>
      {link && (
        <button
          onClick={handleReadMoreClick}
          className={`inline-flex items-center gap-1 mt-4 text-xs font-medium text-[#00906D] hover:text-[#007a5c] group ${align === 'left' ? 'lg:ml-auto' : 'lg:mr-auto'}`}
        >
          {link.text}
          <PiArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      )}
    </div>
  );
};

const CandidateSpecialtiesSection = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
      }
    });

    tl.from(sectionRef.current.querySelectorAll(".section-header-animate"), {
      opacity: 0,
      y: -30,
      duration: 0.6,
      stagger: 0.15,
      ease: "power3.out"
    });

    // Animate central image
    tl.from(sectionRef.current.querySelector(".central-image-animate"), {
        opacity: 0,
        scale: 0.8,
        duration: 0.7,
        ease: "back.out(1.4)"
    }, "-=0.3"); // Overlap slightly

    // Note: Individual card animations are handled within SpecialtyCard
  }, { scope: sectionRef });

  const leftSpecialties = specialtiesData.slice(0, 2);
  const rightSpecialties = specialtiesData.slice(2, 4);

  return (
    <section ref={sectionRef} className="bg-gray-50 py-16 md:py-24 lg:py-32 font-geist-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <span className="section-header-animate inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
            OUR CANDIDATE STRENGTHS
          </span>
          <h2 className="section-header-animate text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Discover Talent Tailored to Your Needs
          </h2>
          <p className="section-header-animate text-gray-700 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
            We specialize in connecting you with professionals who possess the precise skills and certifications crucial for success in today&apos;s dynamic finance and risk landscape.
          </p>
        </div>

        {/* Main Content Layout with Central Image */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
          {/* Left Column - Specialties */}
          <div className="w-full lg:w-1/3 space-y-6 lg:space-y-8">
            {leftSpecialties.map((specialty) => (
              <SpecialtyCard key={specialty.id} {...specialty} align="left" />
            ))}
          </div>

          {/* Center Column - Illustration */}
          <div className="w-full lg:w-auto my-8 lg:my-0 order-first lg:order-none flex justify-center central-image-animate">
            <div className="relative w-[280px] h-[380px] sm:w-[300px] sm:h-[400px] md:w-[320px] md:h-[420px] rounded-xl overflow-hidden shadow-xl">
              <Image
                src={CandidateStrength}
                alt="Illustration of Risk Inn connecting talent with opportunities"
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-500 ease-out hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = centralIllustrationFallbackUrl;
                }}
              />
            </div>
          </div>

          {/* Right Column - Specialties */}
          <div className="w-full lg:w-1/3 space-y-6 lg:space-y-8">
            {rightSpecialties.map((specialty) => (
              <SpecialtyCard key={specialty.id} {...specialty} align="right" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CandidateSpecialtiesSection;