"use client";

import React, { useRef } from 'react';

// --- GSAP Optional ---
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LaunchCard from '../base/card/home/LaunchCard';
gsap.registerPlugin(ScrollTrigger);
// --- End GSAP Optional ---



const NewLaunchesSection = ({launchData, imageClassName, contentClassname,imagePosition}) => {
    const sectionRef = useRef(null);

    // --- GSAP Animation (Optional) ---
    useGSAP(() => {
        // Animate Header if it exists
        const header = sectionRef.current?.querySelector('.section-header');
        if (header) {
            gsap.from(header, {
                opacity: 0, y: -30, duration: 0.6,
                scrollTrigger: { trigger: header, start: 'top 85%', toggleActions: 'play none none none' }
            });
        }
        // Animate Cards Stagger if they exist
        const cardsContainer = sectionRef.current?.querySelector('.launch-cards-container');
        const cards = sectionRef.current?.querySelectorAll('.launch-card');
        if (cardsContainer && cards?.length > 0) {
            gsap.from(cards, {
                opacity: 0, y: 50, duration: 0.7, stagger: 0.2,
                scrollTrigger: { trigger: cardsContainer, start: 'top 85%', toggleActions: 'play none none none' }
            });
        }
    }, { scope: sectionRef });
    // --- End GSAP Animation ---

    // Don't render section if no launch data
    if (!launchData || launchData.length === 0) {
        return null;
    }

    return (
        // Use light background consistent with theme
        <section ref={sectionRef} className="pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden w-full">
            <div className="container mx-auto">
                {/* Section Header */}
                {/* <div className="section-header mb-10 md:mb-16 text-center max-w-xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                        New Launches
                    </h2>
                </div> */}

                {/* Cards Container */}
                <div className="launch-cards-container space-y-10 md:space-y-16  mx-auto">
                    {launchData.map((item, index) => (
                        <LaunchCard
                            key={item.id || index}
                            item={item}
                            // Alternate image position based on index (even/odd)
                            imagePosition={imagePosition}
                            imageClassName={imageClassName}
                            contentClassname={contentClassname}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default NewLaunchesSection;
