// components/custom/home/FRMPrepTipsSection.js
"use client";

import React, { useState, useRef } from 'react';
import { PiArrowLeft, PiArrowRight, PiPlayCircle, PiLightbulb, PiBookOpen, PiUsersThree, PiClock } from "react-icons/pi";
import Link from 'next/link';
import Image from 'next/image';

// Import the Modal (reuse from Podcast section)
import PodcastPlayerModal from '../base/modal/home/PodcastPlayerModal';

// GSAP Optional
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// FRM Prep Videos Data
const frmPrepVideos = [
    {
        id: 'frm-video-4',
        title: 'Top Challenges & Getting Started with FRM Preparation - Curriculum, Discipline, Career',
        description: 'Facing Challenges balancing work and FRM Prep? Learn strategic planning techniques to optimize your study schedule and maximize your chances of success.',
        thumbnailUrl: 'https://img.youtube.com/vi/tIY0QNByVGA/maxresdefault.jpg',
        youtubeId: 'tIY0QNByVGA',
        duration: '02:45',
        category: 'Planning Strategy'
    },
    {
        id: 'frm-video-2',
        title: 'How to Balance 9-5 Work and FRM Prep?',
        description: 'Discover practical strategies to effectively manage your full-time job while preparing for the FRM exam. Real tips from successful candidates.',
        thumbnailUrl: 'https://img.youtube.com/vi/1Z_XaQcFNDE/maxresdefault.jpg',
        youtubeId: '1Z_XaQcFNDE',
        duration: '12:35',
        category: 'Balancing Work & FRM Prep.'
    },
    {
        id: 'frm-video-1',
        title: 'How to PLAN your FRM Prep?',
        description: 'Facing challenges balancing work and FRM Prep? Learn strategic planning techniques to optimize your study schedule and maximize your chances of success.',
        thumbnailUrl: 'https://img.youtube.com/vi/Pee28mAslkI/maxresdefault.jpg',
        youtubeId: 'Pee28mAslkI',
        duration: '15:42',
        category: 'Planning Strategy'
    }
];

// Video Card Component - Landscape Mode
const FRMVideoCard = ({ video, onPlay }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl border border-gray-200">
            {/* Thumbnail Container - Landscape aspect ratio */}
            <div className="relative aspect-video overflow-hidden bg-gray-100">
                <Image
                    src={video.thumbnailUrl}
                    alt={video.title}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-300 group-hover:scale-105"
                />

                {/* Play Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                        onClick={() => onPlay(video.youtubeId)}
                        className="p-4 bg-white/90 rounded-full transform scale-0 group-hover:scale-100 transition-all duration-300 hover:bg-white shadow-lg"
                        aria-label={`Play ${video.title}`}
                    >
                        <PiPlayCircle className="w-16 h-16 text-[#00906D]" />
                    </button>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                    <PiClock className="w-3 h-3" />
                    {video.duration}
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-[#00906D]/90 text-white text-xs px-3 py-1 rounded-full font-medium">
                    {video.category}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <h3 className="font-semibold text-gray-900 text-lg line-clamp-2 mb-2 group-hover:text-[#00906D] transition-colors">
                    {video.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                    {video.description}
                </p>
            </div>
        </div>
    );
};

const FRMPrepTipsSection = ({ isCourseContact, whichCourse }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentVideoId, setCurrentVideoId] = useState(null);

    const sectionRef = useRef(null);
    const scrollContainerRef = useRef(null);

    // GSAP Animations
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

        // Animate Videos Container
        gsap.from(sectionRef.current.querySelector('.videos-container'), {
            opacity: 0, y: 50, duration: 0.8,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.videos-container'),
                start: 'top 85%',
                toggleActions: 'play none none none',
            }
        });

        // Animate CTA Buttons
        gsap.from(sectionRef.current.querySelectorAll('.cta-button'), {
            opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.1,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.cta-buttons-container'),
                start: 'top 90%',
                toggleActions: 'play none none none',
            }
        });
    }, { scope: sectionRef });

    // Scroll Handlers for Mobile
    const handleScroll = (direction) => {
        const container = scrollContainerRef.current;
        if (container) {
            const cardWidth = container.querySelector('.video-card')?.offsetWidth || 300;
            const gap = parseInt(window.getComputedStyle(container).gap || '16', 10);
            const scrollAmount = cardWidth + gap;
            container.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    // Modal Handlers
    const openModal = (youtubeId) => {
        if (!youtubeId) return;
        setCurrentVideoId(youtubeId);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentVideoId(null);
        document.body.style.overflow = '';
    };

    return (
        <section ref={sectionRef} className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden w-full">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="section-header mb-10 md:mb-12 text-center max-w-3xl mx-auto">
                    <span className="inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        <PiLightbulb className="w-4 h-4" /> FRM Exam Insights
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-3">
                        Jump Into <span className="text-[#00906D]">FRM Prep Success</span>
                    </h2>
                    <p className="text-base lg:text-lg text-gray-600">
                        Quick tips and strategies from top-rated FRM mentors to accelerate your exam preparation
                    </p>
                </div>

                {/* Videos Container */}
                <div className="videos-container relative mb-12">
                    {/* Navigation Buttons */}
                    <button
                        onClick={() => handleScroll('left')}
                        className="absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2.5 rounded-full bg-white/80 border border-gray-300/50 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -ml-2 lg:-ml-4"
                        aria-label="Scroll left"
                    >
                        <PiArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => handleScroll('right')}
                        className="absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2.5 rounded-full bg-white/80 border border-gray-300/50 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all backdrop-blur-sm -mr-2 lg:-mr-4"
                        aria-label="Scroll right"
                    >
                        <PiArrowRight className="w-5 h-5" />
                    </button>

                    {/* Videos Grid/Scroll Container */}
                    <div
                        ref={scrollContainerRef}
                        className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide px-2 snap-x snap-mandatory"
                    >
                        {frmPrepVideos.map((video) => (
                            <div
                                key={video.id}
                                className="video-card flex-shrink-0 w-[90vw] sm:w-[400px] md:w-[450px] lg:w-[400px] snap-start"
                            >
                                <FRMVideoCard
                                    video={video}
                                    onPlay={openModal}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="cta-buttons-container flex flex-col sm:flex-row gap-4 justify-center items-center">
                    {/* FRM Guided Prep Button */}
                    {
                        !isCourseContact
                            ?
                            <Link href="/courses-contact/frm-guided-classes" className="cta-button w-full sm:w-auto">
                                <button className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#00906D] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#00906D]/90 hover:shadow-lg transform hover:scale-[1.02] overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                    <PiBookOpen className="w-5 h-5 relative z-10" />
                                    <span className="relative z-10">FRM Guided Prep</span>
                                </button>
                            </Link>
                            : whichCourse === "ace-frm-2025-live"
                            &&
                            <Link href="/courses-contact/frm-guided-classes" className="cta-button w-full sm:w-auto">
                                <button className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#00906D] text-white rounded-lg font-semibold transition-all duration-300 hover:bg-[#00906D]/90 hover:shadow-lg transform hover:scale-[1.02] overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                    <PiBookOpen className="w-5 h-5 relative z-10" />
                                    <span className="relative z-10">FRM Guided Prep</span>
                                </button>
                            </Link>
                    }

                    {
                        !isCourseContact
                            &&
                            // {/* FRM LIVE Prep Button */}
                            <Link href="/courses-contact/frm-classes" className="cta-button w-full sm:w-auto">
                                <button className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-lg font-semibold transition-all duration-300 hover:bg-gray-800 hover:shadow-lg transform hover:scale-[1.02] overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                                    <PiUsersThree className="w-5 h-5 relative z-10" />
                                    <span className="relative z-10">FRM LIVE Prep</span>
                                </button>
                            </Link>
                            // : whichCourse === "ace-frm-2025-guided"
                            // &&
                            // {/* FRM LIVE Prep Button */}
                            // <Link href="/courses-contact/ace-frm-2025-live" className="cta-button w-full sm:w-auto">
                            //     <button className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-lg font-semibold transition-all duration-300 hover:bg-gray-800 hover:shadow-lg transform hover:scale-[1.02] overflow-hidden">
                            //         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                            //         <PiUsersThree className="w-5 h-5 relative z-10" />
                            //         <span className="relative z-10">FRM LIVE Prep</span>
                            //     </button>
                            // </Link>
                    }

                </div>
            </div>

            {/* Modal */}
            {isModalOpen && currentVideoId && (
                <PodcastPlayerModal videoId={currentVideoId} onClose={closeModal} />
            )}

            {/* CSS to hide scrollbar */}
            <style jsx global>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
};

export default FRMPrepTipsSection;