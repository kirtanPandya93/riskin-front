"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import {
    PiBrain,         // For AI Matching
    PiChartDonut,    // For Data-Driven Insights
    PiRocketLaunch,  // For Accelerated Process
    PiShieldCheck    // For Verified Talent (could also be PiCheckCircle)
} from 'react-icons/pi';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { sendGAEvent } from '@/utils/gtag'; // Import if you add interactive elements to track
import RecruitmentTechnology from "../../../public/recruitment/RecruitmentTEchnology.jpeg"

gsap.registerPlugin(ScrollTrigger);

// Data for the technology-driven features
const techFeaturesData = [
    {
        id: 'aiMatching',
        icon: <PiBrain className="w-7 h-7 text-white" />, // Updated icon
        title: 'AI-Powered Talent Matching',
        description: 'Our intelligent algorithms go beyond keywords, matching candidates based on nuanced skills, experience, and cultural fit for complex finance and risk roles.',
    },
    {
        id: 'dataInsights',
        icon: <PiChartDonut className="w-7 h-7 text-white" />,
        title: 'Data-Driven Insights',
        description: 'Leverage real-time market data and analytics on candidate availability, compensation benchmarks, and skill demand to make informed hiring decisions.',
    },
    {
        id: 'acceleratedProcess',
        icon: <PiRocketLaunch className="w-7 h-7 text-white" />,
        title: 'Accelerated Hiring Cycles',
        description: 'Streamline your recruitment pipeline with automated screening, efficient communication tools, and a platform designed for rapid, effective placements.',
    },
    // Optional 4th card if needed or combine ideas
    {
        id: 'verifiedNetwork',
        icon: <PiShieldCheck className="w-7 h-7 text-white" />,
        title: 'Verified & Engaged Network',
        description: 'Tap into our curated network of actively engaged, pre-verified professionals, including FRM® and CFA® certified individuals, ensuring quality and readiness.',
    }
];

// Placeholder for the main image on the left
const sectionImageUrl = "https://placehold.co/600x700/1E3A8A/FFFFFF?text=FinTech+Recruitment&font=roboto"; // Dark blue theme placeholder
const sectionImageFallbackUrl = "https://placehold.co/600x700/D1D5DB/4B5563?text=Tech+Solutions";

const FeatureCard = ({ icon, title, description }) => {
    const cardRef = useRef(null);

    useGSAP(() => {
        gsap.from(cardRef.current, {
            opacity: 0,
            x: 20, // Slide in from right
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: cardRef.current,
                start: "top 88%",
                toggleActions: "play none none none",
            }
        });
    }, { scope: cardRef });

    return (
        <div ref={cardRef} className="bg-white p-5 rounded-lg shadow-md border border-gray-200/60 hover:shadow-lg transition-shadow duration-300 flex items-start gap-4">
            <div className="flex-shrink-0 p-3 bg-[#00906D] rounded-lg"> {/* Changed icon bg to theme color */}
                {icon}
            </div>
            <div>
                <h4 className="text-md font-semibold text-gray-800 mb-1">{title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">{description}</p>
            </div>
        </div>
    );
};

const TechPoweredRecruitmentSection = () => {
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
        })
            .from(sectionRef.current.querySelector(".main-image-animate"), {
                opacity: 0,
                x: -50, // Slide in from left
                duration: 0.7,
                ease: "power3.out"
            }, "-=0.4"); // Overlap slightly

        // Note: Individual card animations are handled within FeatureCard
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="bg-gray-100 py-16 md:py-24 lg:py-32 font-geist-sans"> {/* Light gray background */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
                    {/* Left Column: Image */}
                    <div className="lg:w-5/12 w-full main-image-animate">
                        <div className="relative aspect-[5/6] rounded-xl overflow-hidden shadow-2xl">
                            <Image
                                src={RecruitmentTechnology}
                                alt="Technology and AI enhancing recruitment for finance and risk roles"
                                layout="fill"
                                objectFit="cover"
                                className="transition-transform duration-500 ease-out hover:scale-105"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = sectionImageFallbackUrl;
                                }}
                            />
                        </div>
                    </div>

                    {/* Right Column: Text Content & Feature Cards */}
                    <div className="lg:w-7/12 w-full">
                        <span className="section-header-animate inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                            Recruitment Technologies
                        </span>
                        <h2 className="section-header-animate text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            Solving Risk & Finance Recruitment with Technology & AI
                        </h2>
                        <p className="section-header-animate text-gray-700 text-sm sm:text-base mb-8 md:mb-10">
                            Risk Inn leverages cutting-edge technology, including AI-driven insights and automated processes, to make sourcing specialized finance and risk talent faster, more precise, and highly efficient for recruiters.
                        </p>
                        <div className="space-y-5 md:space-y-6">
                            {techFeaturesData.map((feature) => (
                                <FeatureCard key={feature.id} {...feature} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechPoweredRecruitmentSection;