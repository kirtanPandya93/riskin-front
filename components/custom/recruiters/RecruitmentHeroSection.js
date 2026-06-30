"use client"
import React, { useRef, useEffect } from 'react';
import { PiArrowRight } from 'react-icons/pi'; // Using react-icons/pi
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sendGAEvent } from '@/utils/gtag'; // Assuming gtag.js is in utils
import HeroREcruitmentImage from "@/public/recruitment/recruitmentHero.png"
import Image from 'next/image';
gsap.registerPlugin(ScrollTrigger);

// Placeholder for the team avatar images
const Avatar = ({ src, alt }) => (
  <Image
    className="w-8 h-8 rounded-full border-2 border-white object-cover -ml-2 first:ml-0 shadow-sm"
    src={src}
    alt={alt}
    onError={(e) => {
      e.target.onerror = null; // Prevent infinite loop if fallback also fails
      e.target.src = "https://placehold.co/32x32/cccccc/ffffff?text=P"; // Generic placeholder
    }}
  />
);
import Avatar1 from "../../../public/avatar/avatar1.jpg"
import Avatar2 from "../../../public/avatar/avatar2.jpg"
import Avatar3 from "../../../public/avatar/avatar3.jpg"
import Avatar4 from "../../../public/avatar/avatar4.jpeg"
import Avatar5 from "../../../public/avatar/avatar5.jpeg"
import Avatar6 from "../../../public/avatar/avatar6.jpeg"

const RecruitmentHeroSection = () => {
  const sectionRef = useRef(null);
  const textContentRef = useRef(null);
  const imageContentRef = useRef(null);

  // GSAP Animations
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      }
    });

    tl.from(textContentRef.current.querySelectorAll(".animate-text-in"), {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.2,
      ease: "power3.out"
    })
      .from(textContentRef.current.querySelectorAll(".animate-button-in"), {
        opacity: 0,
        y: 20,
        scale: 0.95,
        duration: 0.5,
        stagger: 0.15,
        ease: "back.out(1.7)"
      }, "-=0.3");

    gsap.from(imageContentRef.current.querySelectorAll(".animate-image-in"), {
      opacity: 0,
      x: 50,
      duration: 0.8,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: imageContentRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });

  }, { scope: sectionRef });

  const teamAvatars = [
    { src: Avatar1, alt: "FRM Certified Talent" },
    { src: Avatar2, alt: "CFA Charterholder" },
    { src: Avatar3, alt: "Risk & AI Specialist" },
    { src: Avatar4, alt: "Quant Risk Analyst" },
  ];

  const heroImageUrl = "@/public/recruitment/recruitmentHero.png";
  const heroImageFallbackUrl = "https://placehold.co/600x500/E5E7EB/4B5563?text=Specialized+Team";

  const handleStartSearchClick = () => {
    sendGAEvent({
      action: 'click_cta',
      category: 'Recruitment Hero',
      label: 'Find Risk Talent Button', // Updated Label
    });
    // console.log("Find Risk Talent clicked");
    window.open('https://wa.me/918859702673', '_blank');
  };

  const handleDiscoverMoreClick = () => {
    sendGAEvent({
      action: 'click_cta',
      category: 'Recruitment Hero',
      label: 'Recruitment Solutions Button', // Updated Label
    });
    // router.push('/recruiters/solutions'); // Example navigation
  };

  return (
    <section ref={sectionRef} className="bg-gray-50 py-16 md:py-24 lg:py-32 font-geist-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          <div ref={textContentRef} className="lg:w-1/2 text-center lg:text-left">
            <span className="animate-text-in inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3 md:mb-4">
              Sourcing Top-Tier Finance, Risk & Quant Talent
            </span>
            <h1 className="animate-text-in text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5 md:mb-6 leading-tight">
              AI Powered Talent <br className="hidden md:inline" />
              Intelligence for <br className="hidden md:inline" />
              Finance
            </h1>
            <p className="animate-text-in text-gray-700 text-base sm:text-lg mb-8 md:mb-10 max-w-xl mx-auto lg:mx-0">
              Risk Inn connects you with pre-vetted FRM®, CFA and CQF charterholders, including quants, credit and market-risk specialists and investment banking professionals, through a merit-based global network. We combine rigorous vetting, precision hiring and AI-powered matching to deliver risk talent tailored to your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button
                type="button"
                onClick={handleStartSearchClick}
                className="animate-button-in inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 rounded-lg bg-[#00906D] text-white text-sm sm:text-base font-semibold shadow-md hover:bg-[#244b42] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2"
              >
                Connect with a Talent Specialist
                <PiArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              {/* <button
                type="button"
                onClick={handleDiscoverMoreClick}
                className="animate-button-in inline-flex items-center justify-center px-6 py-3 sm:px-8 sm:py-3.5 rounded-lg border border-[#00906D] text-[#00906D] text-sm sm:text-base font-semibold bg-white shadow-sm hover:bg-[#00906D]/5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#00906D]/70 focus:ring-offset-2"
              >
                Our Solutions
                <PiArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </button> */}
            </div>




          </div>

          <div ref={imageContentRef} className="lg:w-1/2 relative mt-10 lg:mt-0">
            <div className="relative w-full max-w-xl mx-auto lg:max-w-none">
              <Image
                src={HeroREcruitmentImage}
                alt="Team of finance and risk management experts"
                className="animate-image-in rounded-xl shadow-2xl w-full h-auto object-cover aspect-[6/5]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = heroImageFallbackUrl;
                }}
              />

              <div className="animate-image-in absolute -bottom-8 -right-4 sm:-bottom-10 sm:-right-6 md:-bottom-12 md:-right-8 bg-white p-3 sm:p-4 rounded-lg shadow-xl border border-gray-200 flex items-center gap-2 sm:gap-3 hover:shadow-2xl transition-shadow">
                <div className="flex -space-x-2 overflow-hidden">
                  {teamAvatars.map((avatar, index) => (
                    <Avatar key={index} src={avatar.src} alt={avatar.alt} />
                  ))}
                  <div className="w-8 h-8 rounded-full bg-[#00906D] text-white flex items-center justify-center text-xs font-semibold border-2 border-white -ml-2 shadow-sm">
                    15k+
                  </div>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
                  Qualified Professionals
                </span>
              </div>
              <div className="absolute -top-8 -left-8 w-20 h-20 bg-[#00906D]/20 rounded-full opacity-50 blur-xl -z-10 animate-pulse"></div>
              <div className="absolute -bottom-8 -right-12 w-24 h-24 bg-orange-500/10 rounded-lg opacity-50 blur-2xl transform rotate-12 -z-10 animate-pulse delay-500"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecruitmentHeroSection;
