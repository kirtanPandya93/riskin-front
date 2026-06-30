'use client'; // Required for hooks like useRef and useGSAP

import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PiExam, PiBriefcase, PiUsersThree, PiArrowRight, PiRocketLaunch, PiArrowLeft, PiBrain } from "react-icons/pi";
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

// Icon components
const ExamIcon = () => <PiExam className="w-10 h-10 text-[#00906D] mb-4" />;
const JobsIcon = () => <PiBriefcase className="w-10 h-10 text-[#00906D] mb-4" />;
const MentorIcon = () => <PiUsersThree className="w-10 h-10 text-[#00906D] mb-4" />;
const KnowledgeIcon = () => <PiBrain className="w-10 h-10 text-[#00906D] mb-4" />;

function RiskinnOfferingsSection() {
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const scrollPrevRef = useRef(null);
  const scrollNextRef = useRef(null);

  useGSAP(() => {
    // GSAP animations for section header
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
      },
    });

    // GSAP animations for cards
    gsap.from(".info-card", {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.2,
      scrollTrigger: {
        trigger: ".cards-container", // Target the container
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

  }, { scope: sectionRef });

  // Function to handle scrolling the card container
  const handleScroll = (direction) => {
    const container = cardsContainerRef.current;
    if (container) {
      const firstCard = container.querySelector('.info-card');
      // Estimate card width if not found, or use a fixed value
      const cardWidth = firstCard ? firstCard.offsetWidth : 280; // Default width if card not found
      const gap = parseInt(window.getComputedStyle(container).gap || '16', 10);
      const scrollAmount = cardWidth + gap; // Scroll by one card width + gap

      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Function to handle smooth scrolling to a target section
  const handleScrollToTarget = (event, targetId) => {
    event.preventDefault(); // Prevent default link behavior
    gsap.to(window, {
      duration: 1.2, // Duration of the scroll animation
      ease: "power2.inOut", // Easing function for smooth scroll
      scrollTo: {
        y: `#${targetId}`, // Target element ID
        offsetY: 80 // Offset for fixed/sticky header
      }
    });
  };

  return (
    <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden w-full">
      <div className="container mx-auto">
        {/* Section Text Content */}
        <div className="mb-12 text-center md:text-left max-w-3xl mx-auto md:mx-0">
          <span className="section-tag inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-2">
            Explore our Ecosystem NOW!
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Overcome Obstacles, Own Your Success.
          </h2>
          <p className="section-description text-lg text-gray-600">
            Risk Inn is here to fuel your finance & risk career with focused FRM prep, real time testing, upskilling led by top rated industry experts, and direct access to leading employers.
          </p>
        </div>

        {/* Cards Section with Scroll Buttons */}
        <div className="relative">
          {/* Previous Scroll Button - Always visible */}
          <button
            ref={scrollPrevRef}
            onClick={() => handleScroll('left')}
            className="absolute top-1/2 -translate-y-1/2 left-0 z-20 p-2.5 rounded-full bg-white/80 border border-gray-300/60 text-gray-700 shadow-lg hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -ml-3 md:-ml-4 focus:outline-none focus:ring-2 focus:ring-[#00906D]/50"
            aria-label="Scroll left"
          >
            <PiArrowLeft className="w-5 h-5" />
          </button>
          {/* Next Scroll Button - Always visible */}
          <button
            ref={scrollNextRef}
            onClick={() => handleScroll('right')}
            className="absolute top-1/2 -translate-y-1/2 right-0 z-20 p-2.5 rounded-full bg-white/80 border border-gray-300/60 text-gray-700 shadow-lg hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -mr-3 md:-mr-4 focus:outline-none focus:ring-2 focus:ring-[#00906D]/50"
            aria-label="Scroll right"
          >
            <PiArrowRight className="w-5 h-5" />
          </button>

          {/* Card Container - Modified for consistent horizontal scrolling */}
          <div
            ref={cardsContainerRef}
            className="cards-container py-4 px-1 flex flex-nowrap gap-4 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory"
          >
            {/* Talent Placement Card */}
            <div
              onClick={(e) => handleScrollToTarget(e, 'jobs-section')}
              className="info-card flex-shrink-0 w-64 sm:w-72 md:w-80 snap-start bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
            >
              <JobsIcon />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Talent Placement</h3>
              <p className="text-gray-600 text-sm flex-grow">
                Top finance talent meets the world’s leading institutions. Discover elite opportunities or connect with professionals shaping the future.
              </p>
              <button
                onClick={(e) => { e.stopPropagation(); handleScrollToTarget(e, 'jobs-section');}} // Prevent card click if button is clicked
                className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80"
              >
                Learn More
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* FRM Exam Prep Card */}
            <div
              onClick={(e) => handleScrollToTarget(e, 'courses-section')}
              className="info-card flex-shrink-0 w-64 sm:w-72 md:w-80 snap-start bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
            >
              <ExamIcon />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">FRM® Exam Prep</h3>
              <p className="text-gray-600 text-sm flex-grow">
                Defy Convention. Dominate FRM Part&nbsp;1 &amp;&nbsp;2 with live expert mentorship, daily doubt solving, personalized planners, exam grade timed mocks, study assets, and a private circle of driven peers
              </p>
              <button
                onClick={(e) => { e.stopPropagation(); handleScrollToTarget(e, 'courses-section');}}
                className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80"
              >
                Explore FRM Programs
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Upskilling Card */}
            <div
              onClick={(e) => handleScrollToTarget(e, 'upskilling-section')}
              className="info-card flex-shrink-0 w-64 sm:w-72 md:w-80 snap-start bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
            >
              <MentorIcon />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Upskilling</h3>
              <p className="text-gray-600 text-sm flex-grow">
                We infuse your career with invaluable industry perspective. Explore Upskilling opportunities from seasoned professionals in market risk, credit risk, investment banking, and more.
              </p>
              <button
                onClick={(e) => { e.stopPropagation(); handleScrollToTarget(e, 'upskilling-section');}}
                className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80"
              >
                Get Guidance
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

              <Link
                href="/courses-contact/investment-banking-intensive-certification-summer-bootcamp"
              className="info-card flex-shrink-0 w-64 sm:w-72 md:w-80 snap-start bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
            >
              <KnowledgeIcon />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">IBI Certification</h3>
              <p className="text-gray-600 text-sm flex-grow">
                Led by VP Investment Bankers - Goldman Sachs, HSBC, Citi Bank, IIT, IIM Alumni, this Investment Banking Intensive Certification certification program delivers hands-on Excel financial modeling (incl. scenario/sensitivity), valuation (DCF, comps, precedent), M&A/LBO structuring, and equity research/pitchbook storytelling, culminating in timed mock interviews with tailored feedback and on-demand support.
              </p>
              <button
                onClick={()=>{}}
                className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80"
              >
                Explore Course
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>

            {/* Bridging Academia & Industry Card */}
            <div
              onClick={(e) => handleScrollToTarget(e, 'kp-section')}
              className="info-card flex-shrink-0 w-64 sm:w-72 md:w-80 snap-start bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col cursor-pointer"
            >
              <KnowledgeIcon />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Bridging Academia & Industry</h3>
              <p className="text-gray-600 text-sm flex-grow">
                Explore cutting‑edge research summaries from finance and risk, stay informed on breakthroughs in Risk Management and the unfolding impacts of AI, climate change, and more on global markets.
              </p>
              <button
                onClick={(e) => { e.stopPropagation(); handleScrollToTarget(e, 'kp-section');}}
                className="group mt-4 inline-flex items-center text-sm font-medium text-[#00906D] transition-colors hover:text-[#00906D]/80"
              >
                Explore Insights
                <PiArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* CTA Card */}
            <div
              onClick={(e) => handleScrollToTarget(e, 'courses-section')}
              className="info-card flex-shrink-0 w-64 sm:w-72 md:w-80 snap-start bg-[#00906D] text-white p-6 rounded-lg shadow-md flex flex-col justify-between relative overflow-hidden cursor-pointer"
            >
              <div>
                <span className="text-sm font-semibold block mb-1 opacity-90">• Ready to Start?</span>
                <h3 className="text-xl font-bold mb-3 leading-tight">
                  Take the Next Step in Your Risk Career
                </h3>
              </div>
              <div className="mt-4 flex-grow flex items-center justify-center">
                <PiRocketLaunch className="h-16 w-16 text-white/50" />
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); handleScrollToTarget(e, 'courses-section');}}
                className="mt-auto block text-center text-sm font-semibold bg-white text-[#00906D] px-4 py-2 rounded-md hover:bg-gray-100 transition-colors duration-300 group"
              >
                Explore Programs
                <PiArrowRight className="inline-block ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* CSS to hide scrollbar, applied globally for this component */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* Safari and Chrome */
        }
        .scrollbar-hide {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `}</style>
    </section>
  );
}

export default RiskinnOfferingsSection;
