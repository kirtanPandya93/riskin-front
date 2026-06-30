"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowRight, PiCheckCircleFill, PiUsersThree, PiMedal, PiLightbulb } from 'react-icons/pi'; // Relevant icons
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sendGAEvent } from '@/utils/gtag';
import RiskInnpartner from "../../../public/recruitment/recruitmentPartner.png"
gsap.registerPlugin(ScrollTrigger);

// Placeholder data for stats - replace with actual or dynamic data
const statsData = [
  // { id: 'stat1', value: '95%', label: 'Placement Success Rate', icon: <PiMedal className="w-6 h-6 text-[#00906D]" /> },
  { id: 'stat2', value: '25000+', label: 'Risk Management and Finance Industry Experts', icon: <PiUsersThree className="w-6 h-6 text-[#00906D]" /> },
  { id: 'stat3', value: '2-15+', label: 'Upto 15 Years Industry Experience', icon: <PiLightbulb className="w-6 h-6 text-[#00906D]" /> },
];

// Placeholder data for features - replace with actual content
const featuresData = [
  { id: 'feat1', text: 'Access to Pre-Vetted FRM® & CFA® Talent' },
  { id: 'feat2', text: 'Specialized Quant & Risk Modeling Expertise' },
  { id: 'feat3', text: 'Streamlined Hiring & Quick Turnaround' },
  { id: 'feat4', text: 'Proven Success with Leading Financial Firms' },
];

// Placeholder image - replace with a relevant high-quality image
const sectionImageUrl = "https://placehold.co/800x600/D1FAE5/065F46?text=Risk+Talent+Collaboration";
const sectionImageFallbackUrl = "https://placehold.co/800x600/E5E7EB/4B5563?text=Collaboration";

const WhyChooseUsSection = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    // Animate left stats column
    tl.from(sectionRef.current.querySelectorAll(".stat-card-animate"), {
      opacity: 0,
      x: -30,
      duration: 0.6,
      stagger: 0.2,
      ease: "power3.out"
    });

    // Animate center image
    tl.from(sectionRef.current.querySelector(".center-image-animate"), {
      opacity: 0,
      scale: 0.9,
      duration: 0.7,
      ease: "power3.out"
    }, "-=0.5"); // Overlap with previous animation

    // Animate right text content
    tl.from(sectionRef.current.querySelectorAll(".right-content-animate"), {
      opacity: 0,
      x: 30,
      duration: 0.6,
      stagger: 0.15,
      ease: "power3.out"
    }, "-=0.5"); // Overlap

  }, { scope: sectionRef });

  const handleAboutUsClick = () => {
    sendGAEvent({
      action: 'click_navigation',
      category: 'Recruitment Why Choose Us',
      label: 'About Us Button',
    });
    // Navigation will be handled by Link component
  };

  return (
    <section ref={sectionRef} className="bg-white py-16 md:py-24 lg:py-32 font-geist-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
          {/* Left Column: Stats */}
          <div className="lg:w-1/4 space-y-6 w-full">
            {statsData.map((stat) => (
              <div key={stat.id} className="stat-card-animate bg-gray-50 p-5 rounded-lg shadow-md border border-gray-200 flex items-center gap-4 hover:shadow-lg transition-shadow">
                <div className="p-3 bg-[#00906D]/10 rounded-full">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Center Column: Image */}
          <div className="lg:w-1/2 w-full order-first lg:order-none">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-2xl center-image-animate">
              <Image
                src={RiskInnpartner}
                alt="Team of risk and finance professionals collaborating"
                layout="fill"
                objectFit="cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = sectionImageFallbackUrl;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Right Column: Text Content */}
          <div className="lg:w-1/4 text-center lg:text-left w-full">
            <span className="right-content-animate inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
              Why Partner with Risk Inn?
            </span>
            <h2 className="right-content-animate text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Elevate Your Finance & Risk Recruitment
            </h2>
            <p className="right-content-animate text-gray-700 text-sm sm:text-base mb-6">
              Our dedicated team of industry experts connects you with top-tier, pre-vetted talent, saving you time and ensuring the perfect fit for your critical finance and risk roles.
            </p>
            <ul className="space-y-2 mb-8">
              {featuresData.map((feature) => (
                <li key={feature.id} className="right-content-animate flex items-center gap-2 text-sm text-gray-700">
                  <PiCheckCircleFill className="w-4 h-4 text-[#00906D] flex-shrink-0" />
                  {feature.text}
                </li>
              ))}
            </ul>
            <div className="right-content-animate">
              <Link href="/about-us" legacyBehavior>
                <a
                  onClick={handleAboutUsClick}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#00906D] text-white text-sm font-semibold shadow-md hover:bg-[#007a5c] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00906D]/70 focus:ring-offset-2"
                >
                  Learn More About Us
                  <PiArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;