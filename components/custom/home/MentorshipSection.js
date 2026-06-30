"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PiArrowRight } from 'react-icons/pi';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);


import mentorImageUrl from "../../../public/team/ripul.jpeg"
import mentorImageUrl1 from "../../../public/team/ganesh_nayak.jpeg"; // Ensure path is correct
import mentorImageUrl2 from "../../../public/team/Sudhanshu_Kanwa.jpeg"; // Ensure path is correct

const MentorshipSection = () => {
    const sectionRef = useRef(null);

    // --- GSAP Animation (remains the same) ---
    useGSAP(() => { /* ... GSAP code ... */ }, { scope: sectionRef });
    // --- End GSAP Animation ---


    return (
        <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden w-[100%]">
            <div className="container mx-auto">
                {/* Section Header (remains the same) */}
                <div className="mb-12 text-center section-header">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                        Guided Growth with Our Mentors
                    </h2>
                </div>

                {/* Cards Container */}
                <div className="space-y-10 md:space-y-16">


                    {/* Card Top: Career Guidance (Image Left, Text Right) - Using Flexbox */}
                    {/* Changed grid to flex, removed grid-cols-*, added flex-col md:flex-row */}
                    <div className="mentor-card flex flex-col md:flex-row items-center bg-[rgb(204,192,134)] rounded-lg shadow-xl overflow-hidden">
                        {/* Image Content - Add md:w-1/2, comes first in source */}
                        <div className="relative w-full md:w-[20%] aspect-[3/4] md:aspect-auto md:h-[350px] lg:h-[350px] order-1">
                            <Image
                                src={mentorImageUrl}
                                alt="Ripul Dutt"
                                fill
                                sizes="(max-width: 768px) 100vw, 20vw"
                                style={{ objectFit: 'cover', objectPosition: 'top center' }}
                            />
                        </div>

                        {/* Text Content - Add md:w-1/2 */}
                        <div className="md:w-[80%] p-8 lg:p-12 order-2 text-gray-200">
                            <h3 className="text-2xl lg:text-3xl font-semibold text-black mb-4 uppercase">
                                Note from the Founder <span className="text-[#00906D]">Mr. Ripul Dutt</span>
                            </h3>
                            <p className="text-black mb-8">
                                At <span className="font-medium">Risk Inn</span>, our <span className="font-medium"> merit-based communities</span>, comprised of Finance and Risk Professionals, are dedicated to continuous upskilling, <span className="font-medium">AI-driven strategic networking</span>, and career acceleration. Members unlock exclusive resources, real-time peer support, and tailored growth pathways to stay at the cutting edge and shape the future of <span className="font-medium">Finance & Risk</span>. We’re on a mission to empower over <span className="font-medium"> 500,000 </span> finance and risk professionals worldwide with comprehensive learning materials, expert mentorship, and networking opportunities that <span className="font-medium">advance every career</span>.
                            </p>
                            
                        </div>
                    </div>


                    {/* Card 1: FRM Mentorship (Text Left, Image Right) - Using Flexbox */}
                    {/* Changed grid to flex, removed grid-cols-*, added flex-col md:flex-row */}
                    <div className="mentor-card flex flex-col md:flex-row items-center bg-gray-900 rounded-lg shadow-xl overflow-hidden">
                        {/* Text Content - Add md:w-1/2 */}
                        <div className="md:w-[80%] p-8 lg:p-12 text-gray-200 md:order-1 order-2"> {/* Ensure order is correct if needed */}
                            <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-4">
                                Unlock Your Potential With Expert <span className="text-[#00906D]">FRM Mentorship.</span>
                            </h3>
                            <p className="text-gray-300 mb-8">
                                Our FRM mentorship program, led by <span className="font-medium text-white">Ganesh Nayak</span>, provides comprehensive preparation and support to help you conquer the FRM exams and achieve your career goals.
                            </p>
                            <div className="flex justify-center md:justify-start">
                                <a
                                    href="https://www.riskinn.com/courses-contact/frm-classes"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded text-white text-sm font-medium transition-colors bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 focus:ring-offset-gray-900" // <<< Keep existing styles
                                >
                                    Explore FRM Prep
                                </a>
                            </div>
                        </div>

                        {/* Image Content - Add md:w-1/2 */}
                        <div className="relative w-full md:w-[20%] aspect-[3/4] md:aspect-auto md:h-[350px] lg:h-[350px] md:order-2 order-1">
                            <Image
                                src={mentorImageUrl1}
                                alt="Mentor Ganesh Nayak"
                                fill
                                sizes="(max-width: 768px) 100vw, 20vw"
                                style={{ objectFit: 'cover', objectPosition: 'top center' }}
                            />
                        </div>
                    </div>

                    {/* Card 2: Career Guidance (Image Left, Text Right) - Using Flexbox */}
                    {/* Changed grid to flex, removed grid-cols-*, added flex-col md:flex-row */}
                    <div className="mentor-card flex flex-col md:flex-row items-center bg-gray-900 rounded-lg shadow-xl overflow-hidden">
                        {/* Image Content - Add md:w-1/2, comes first in source */}
                        <div className="relative w-full md:w-[20%] aspect-[3/4] md:aspect-auto md:h-[350px] lg:h-[350px] order-1">
                            <Image
                                src={mentorImageUrl2}
                                alt="Mentor Sudhanshu Kanwar"
                                fill
                                sizes="(max-width: 768px) 100vw, 20vw"
                                style={{ objectFit: 'cover', objectPosition: 'top center' }}
                            />
                        </div>

                        {/* Text Content - Add md:w-1/2 */}
                        <div className="md:w-[80%] p-8 lg:p-12 order-2 text-gray-200">
                            <h3 className="text-2xl lg:text-3xl font-semibold text-white mb-4 uppercase">
                                ACCELERATE YOUR CAREER WITH <span className="text-[#00906D]">EXPERT GUIDANCE.</span>
                            </h3>
                            <p className="text-gray-300 mb-8">
                                Gain clarity on your career path with our expert <span className="font-medium text-white">Sudhanshu Kanwar (CFA, FRM, CQF)</span>, develop essential skills, and unlock your full potential in the Finance industry.
                            </p>
                            <div className="flex justify-center md:justify-start">
                                <a
                                    href="https://wa.me/+918859702673"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded text-white text-sm font-medium transition-colors bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-[#00906D] focus:ring-offset-2 focus:ring-offset-gray-900" // <<< Keep existing styles
                                >
                                    Book Now & Take First Step
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MentorshipSection;