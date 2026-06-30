// components/PodcastSection.jsx
"use client";

import React, { useState, useRef } from 'react'; // Removed useMemo as not needed now
import { PiArrowLeft, PiArrowRight, PiPlayCircle } from "react-icons/pi";
// Import the Episode card and the Modal
// Adjust paths as per your project structure
import PodcastEpisodeCard from '../base/card/home/PodcastEpisodeCard';
import PodcastPlayerModal from '../base/modal/home/PodcastPlayerModal';

// --- GSAP Optional ---
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PodcastFeaturedCard from '../base/card/home/PodcastFeaturedCard';
gsap.registerPlugin(ScrollTrigger);
// --- End GSAP Optional ---

// --- Placeholder Data ---
// Replace with your actual data source/import
// Ensure 'youtubeId' and 'thumbnailUrl' are provided for each episode
const allPodcastEpisodes = [
    { id: 'p2', episodeNumber: 2, title: 'Global Trend In Financial Risk Management', description: 'This engaging session explored the tools, strategies, and competencies essential for success in a data-driven risk management landscape.', thumbnailUrl: 'https://img.youtube.com/vi/g8K3myRNlms/maxresdefault.jpg', youtubeId: 'g8K3myRNlms', waveformUrl: 'https://img.youtube.com/vi/g8K3myRNlms/maxresdefault.jpg' },
    { id: 'p1', episodeNumber: 1, title: 'The Future Of Market Risk', description: 'This session was packed with actionable insights into market risk, quantitative Finance, and career strategies in a rapidly evolving financial ecosystem. This webinar is designed to provide a roadmap for professionals seeking to excel in market risk, with a particular focus on leveraging cutting-edge quant applications.', thumbnailUrl: 'https://img.youtube.com/vi/vJNf8_Llqxg/maxresdefault.jpg', youtubeId: 'vJNf8_Llqxg', waveformUrl: 'https://img.youtube.com/vi/vJNf8_Llqxg/maxresdefault.jpg' },
];
// --- End Placeholder Data ---

const PodcastSection = () => {
    // State for Modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentVideoId, setCurrentVideoId] = useState(null);

    // Refs for DOM elements
    const sectionRef = useRef(null);
    const scrollContainerRef = useRef(null); // Ref for the scrollable div
    const scrollPrevRef = useRef(null);
    const scrollNextRef = useRef(null);

    // --- GSAP Animations ---
    useGSAP(() => {
        // Animate Header
        gsap.from(sectionRef.current.querySelectorAll('.section-header > *'), {
            opacity: 0, y: 30, duration: 0.6, stagger: 0.2,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.section-header'),
                start: 'top 85%',
                toggleActions: 'play none none none',
                //    markers: true,
            }
        });
        // Animate Scroll Container Wrapper
        gsap.from(sectionRef.current.querySelector('.scroll-container-wrapper'), {
            opacity: 0, y: 50, duration: 0.8,
            scrollTrigger: {
                trigger: sectionRef.current.querySelector('.scroll-container-wrapper'),
                start: 'top 85%',
                toggleActions: 'play none none none',
                //    markers: true,
            }
        });
    }, { scope: sectionRef });
    // --- End GSAP Animation ---

    // --- Scroll Button Handlers ---
    const handleScroll = (direction) => {
        const container = scrollContainerRef.current;
        if (container) {
            // Scroll by ~80% of the container's visible width for a noticeable jump
            const scrollAmount = container.offsetWidth * 0.8;
            container.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth' // Use browser's smooth scroll
            });
        }
    };

    // --- Modal Handlers ---
    const openModal = (youtubeId) => {
        if (!youtubeId) {
            console.warn("No YouTube ID provided for this podcast episode.");
            return;
        }
        setCurrentVideoId(youtubeId);
        setIsModalOpen(true);
        // Disable body scroll when modal is open
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setCurrentVideoId(null);
        // Re-enable body scroll
        document.body.style.overflow = '';
    };

    return (
        // Section with light background from Riskinn theme
        <section ref={sectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 overflow-hidden w-[100%]">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="section-header mb-8 text-center max-w-2xl mx-auto">
                    <span className="podcast-tagline inline-flex items-center gap-2 bg-[#00906D]/10 text-[#00906D] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                        <PiPlayCircle /> Recent Episodes
                    </span>
                    <h2 className="podcast-headline text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 leading-tight">
                        Discover the Power of Conversations
                    </h2>
                    <p className="podcast-description text-base text-gray-600">
                        Insights, strategies, and career journeys in Risk Management and Finance.
                    </p>
                </div>

                {/* Scrollable Container Wrapper (for positioning buttons) */}
                <div className="relative scroll-container-wrapper">

                    {/* Navigation Buttons */}
                    <button
                        ref={scrollPrevRef}
                        onClick={() => handleScroll('left')}
                        className="absolute top-1/2 -translate-y-1/2 left-0 z-10 p-2 rounded-full bg-white border border-gray-300 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all disabled:opacity-30 disabled:cursor-not-allowed -ml-2 md:-ml-4 lg:-ml-6"
                        aria-label="Scroll left"
                    >
                        <PiArrowLeft className="w-5 h-5" />
                    </button>
                    <button
                        ref={scrollNextRef}
                        onClick={() => handleScroll('right')}
                        className="absolute top-1/2 -translate-y-1/2 right-0 z-10 p-2 rounded-full bg-white border border-gray-300 text-gray-600 shadow-md hover:bg-gray-100 hover:text-[#00906D] transition-all disabled:opacity-30 disabled:cursor-not-allowed -mr-2 md:-mr-4 lg:-mr-6"
                        aria-label="Scroll right"
                    >
                        <PiArrowRight className="w-5 h-5" />
                    </button>

                    {/* Scrollable Div using Flexbox */}
                    <div
                        ref={scrollContainerRef}
                        // Enable horizontal scroll, hide scrollbar, add padding for button space
                        // Added snap properties for better scrolling feel
                        className="flex gap-4 md:gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide px-2 snap-x snap-mandatory"
                    >
                        {allPodcastEpisodes.map((episode, id) => (
                            <div
                                key={episode.id + '-' + id + episode.episodeNumber} // More unique key
                                // Adjust width: Make cards wide enough for content
                                className="flex-shrink-0 md:w-[600px] w-[400px] snap-start"
                            >
                                <div className="h-full">
                                    {/* Render PodcastEpisodeCard */}
                                    {/* Pass openModal, triggered by onSelect prop */}

                                    <PodcastFeaturedCard
                                        episode={episode}
                                        onPlay={openModal}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && currentVideoId && (
                <PodcastPlayerModal videoId={currentVideoId} onClose={closeModal} />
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

export default PodcastSection;