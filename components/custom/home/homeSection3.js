"use client";

import React, { useRef, useState } from 'react';
import { PiArrowLeft, PiArrowRight } from 'react-icons/pi';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import ListingSmallCourseCard from '../base/card/courses/ListingSmallCourseCard';
import Link from 'next/link';
import WaitlistModal from '../base/modal/home/waitlistModal';



const CoursesSection = ({ courseData, isHome }) => {
    const sectionRef = useRef(null);
    const scrollContainerRef = useRef(null); // Ref for the scrollable div
    const scrollPrevRef = useRef(null);
    const scrollNextRef = useRef(null);

    useGSAP(() => {
        // Animate Header
        gsap.from(sectionRef.current.querySelectorAll('.section-header > *'), {
            opacity: 0, y: 30, duration: 0.6, stagger: 0.2,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.section-header'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
        // Animate Scroll Container
        gsap.from(sectionRef.current.querySelector('.scroll-container-wrapper'), {
            opacity: 0, y: 50, duration: 0.8,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.scroll-container-wrapper'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });
    }, { scope: sectionRef });
    // --- End GSAP Animation ---

    // --- Scroll Button Handlers ---
    const handleScroll = (direction) => {
        const container = scrollContainerRef.current;
        if (container) {
            const scrollAmount = container.offsetWidth * 0.8; // Scroll by 80% of visible width
            container.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false);

    const handleOpenWaitlist = () => setIsWaitlistModalOpen(true);
    const handleCloseWaitlist = () => setIsWaitlistModalOpen(false);

    return (
        <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-[100%]" >
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="section-header mb-8 text-center max-w-2xl mx-auto">
                    {
                        isHome &&
                        <span className="inline-block bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                            Featured Learning
                        </span>
                    }
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                        {isHome ? "⁠Your Gateway to Finance & Risk Career" : "More from Risk Inn"}
                    </h2>
                    <p className="text-base text-gray-600">
                        ⁠⁠Comprehensive Programs crafted by Top Rated Experts ensuring Industry relevant mindset and skill development in Finance and Risk.
                    </p>
                </div>

                {/* Scrollable Container Wrapper (for positioning buttons) */}
                <div className="relative scroll-container-wrapper">

                    {/* Navigation Buttons */}
                    <button
                        ref={scrollPrevRef}
                        onClick={() => handleScroll('left')}
                        // Added responsive positioning and reduced horizontal margin slightly
                        className="absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2 rounded-full bg-white border border-gray-300 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all disabled:opacity-30 disabled:cursor-not-allowed -ml-2 md:-ml-4 lg:-ml-6"
                        aria-label="Scroll left"
                    >
                        <PiArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                        ref={scrollNextRef}
                        onClick={() => handleScroll('right')}
                        // Added responsive positioning and reduced horizontal margin slightly
                        className="absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2 rounded-full bg-white border border-gray-300 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all disabled:opacity-30 disabled:cursor-not-allowed -mr-2 md:-mr-4 lg:-mr-6"
                        aria-label="Scroll right"
                    >
                        <PiArrowRight className="w-5 h-5" />
                    </button>

                    <div
                        ref={scrollContainerRef}
                        className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide pl-2 pr-2 snap-x snap-mandatory"
                    >
                        {courseData.map((course) => (
                            <div
                                key={course.id}
                                className="flex-shrink-0 w-[350px] snap-start" // Adjusted width using percentages for better responsiveness
                            >
                                <div className="h-full">
                                    <ListingSmallCourseCard course={course} handleOpenWaitlist={handleOpenWaitlist} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* <Link className='w-[100%]' href={'/courses/listings'}>
                <button className="p-[3px] relative w-[100%]">
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00906D]/80  to-[#00906D] rounded-lg w-[100%] " />
                    <div className="px-8 py-2  bg-black rounded-[6px]  relative group transition duration-200 text-white hover:bg-transparent ">
                        All Courses -&gt;
                    </div>
                </button>
            </Link> */}
            </div>

            {isWaitlistModalOpen && (
                <WaitlistModal onClose={handleCloseWaitlist} />
            )}
            {/* CSS to hide scrollbar */}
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
};

export default CoursesSection;