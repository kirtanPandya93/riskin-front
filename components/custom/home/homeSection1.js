"use client";
import React, { useRef } from 'react';
import Image from 'next/image'; // <<< Ensure next/image is imported
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Button } from '@/components/ui/moving-border'; // Adjust path if needed
import FloatingObject from '../base/card/home/FloatingObject'; // Adjust path
import ScrollingCards from '../base/card/home/ScrollingCards'; // Adjust path
import { Vortex } from '@/components/ui/vortex'; // Adjust path
import AnimatedLegacyCard from '../base/card/home/floatingObj/AnimatedLegacyCard'; // Adjust path
import AnimatedHappyUsersCard from '../base/card/home/floatingObj/AnimatedHappyUsersCard'; // Adjust path

const vortexBgGifPath = 'https://media.istockphoto.com/id/1141462780/photo/and-the-good-news-is-theres-more-good-news.jpg?s=612x612&w=0&k=20&c=DPNvFBREIks3jCYe-v4QXKvTJOLKRnBbztDqRK3DG-M=';

const HeroSection = () => {
    const heroRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { duration: 0.8, ease: 'power3.out', opacity: 0 } });
        tl.from('.hero-heading', { y: 30 }, 0.2)
            .from('.hero-subheading-wrapper', { y: 30 }, '-=0.6')
            .from('.hero-cta-button', { y: 30, scale: 0.9 }, '-=0.7')
            .from('.hero-legacy-card-container', { y: 50, scale: 0.8, opacity: 0 }, 0.6)
            .from('.hero-happy-card-container', { y: 50, scale: 0.8, opacity: 0 }, '-=0.7')
            .from('.hero-scrolling-cards-container', { y: 50, opacity: 0 }, 0.9);
    }, { scope: heroRef });

    return (
        // Main container - Needs 'relative' for positioning children
        // REMOVED background classes/styles
        <div
            ref={heroRef}
            className={`relative w-full overflow-hidden md:h-[110vh] h-[125vh]`}
        >
            {/* --- Background GIF using next/image --- */}
            <Image
                src={vortexBgGifPath}
                alt="Animated background"
                layout="fill" // Fill the parent container
                objectFit="cover" // Cover the area
                quality={90} // Adjust as needed
                unoptimized={true} // <<< IMPORTANT for GIFs
                priority // Load early
                className="-z-10" // <<< Position BEHIND other content
            />
            {/* --- End Background GIF --- */}

            {/* Optional: Dark overlay for contrast */}
            {/* Place it between the background Image and Vortex */}
            {/* <div className="absolute inset-0 bg-black/40 z-0"></div> */}

            {/* Vortex component needs to be above the background image */}
            <Vortex
                rangeY={0}
                particleCount={0}
                baseHue={0}
                // Ensure Vortex container itself doesn't obscure the background
                // The inner children wrapper needs z-index
                className="relative h-full w-full z-10" // <<< Ensure Vortex children wrapper is above background/overlay (z-0 or z-10)
                containerClassName="h-full w-full" // Vortex main container
            >
                {/* Container for absolutely positioned elements INSIDE Vortex's children wrapper */}
                {/* This div ensures content is within the Vortex flow */}
                <div className="relative h-full w-full">

                    {/* Floating Objects - z-index >= 10 */}
                    {/* <div className="hero-floating-object-1 absolute ... z-10"> ... </div> */}
                    {/* <div className="hero-floating-object-2 absolute ... z-10"> ... </div> */}

                    {/* Animated Cards - z-index >= 10 */}
                    <div className='absolute h-[100%] w-[100%] '>
                        <div className="flex flex-row justify-start items-center md:mt-[100px] mt-[50px] pl-[20px] hero-legacy-card">
                            <AnimatedLegacyCard className="some-margin-class-if-needed" />
                        </div>
                    </div>


                    <div className='absolute h-[100%] w-[100%] md:pb-[30vh] pt-[7vh] '>
                        <div className="h-[100%] w-[100%] flex flex-row justify-end md:items-end items-start pb-[50px] md:mr-[200px] pr-[50px] hero-happy-card">
                            <AnimatedHappyUsersCard className="some-margin-class-if-needed" />
                        </div>
                    </div>


                    {/* Central Content Container */}
                    <div className='absolute h-[100%] w-[100%] md:pb-[13vh] pb-[30vh]'>
                        <div className="z-20 mt-12 flex h-[100%] w-[100%] flex-col items-center text-center justify-center px-[10%] md:px-[0%] pb-[10%] md:pb-[0%]">
                            {/* Add animation class */}

                            <h1 className="text-4xl font-bold tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl hero-heading">
                                {/* Wrap first line */}
                                <span className="relative inline-block px-1 pb-1"> {/* Add slight padding for background */}
                                    <span
                                        className="relative z-10 px-3 py-1 bg-yellow-100/90 rounded-md inline-block transform -rotate-[1deg] shadow-sm" // Light yellow background, slight rotation
                                    >
                                        <span className="text-[#00906D]"> {/* Apply color to innermost span */}
                                            Empowering Finance & Risk Professionals
                                        </span>
                                    </span>
                                </span>
                                <br className="hidden md:block" />
                                {/* Wrap second line */}
                                <span className="relative inline-block mt-2 md:mt-4 px-1 pb-1">
                                    <span
                                        className="relative z-10 px-3 py-1 bg-yellow-100/90 rounded-md inline-block transform rotate-[1deg] shadow-sm"
                                    >
                                        <span className="text-[#00906D]">
                                            Globally
                                        </span>
                                    </span>
                                </span>
                            </h1>

                            <p className="mt-1 md:mt-8 max-w-xl hero-subheading text-transparent">
                                <span className="relative inline-block px-1">
                                    <span className="relative z-10 px-4 py-2 bg-yellow-100/90 rounded-md inline transform rotate-[-0.5deg] shadow leading-relaxed">
                                        <span className="text-gray-800 text-sm sm:text-lg ">
                                            Join the Top 1% in our Merit Based Network to Connect, Excel, Accelerate with over 40,000 Finance and Risk Professionals connected across 100+ Nations
                                        </span>
                                    </span>
                                </span>
                            </p>
                            <div className="mt-10 hero-cta-button z-[999]"> {/* Keep this div for positioning/animation */}
                                <a
                                    href="https://chat.whatsapp.com/CSCY7nNUjLr61OGVHyuX7o?mode=ems_copy_t"
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    aria-label="Join Risk Inn WhatsApp Community" 
                                >
                                    <Button
                                        borderRadius="1.75rem"
                                        className="border-neutral-200 bg-[#00906D] text-white text-[18px] font-[600] dark:border-slate-800 dark:text-white cursor-pointer"
                                    >
                                        Step Into Legacy
                                    </Button>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className='absolute h-[100%] w-[100%] hero-scrolling-cards bottom-0 left-0 right-0'>
                        <div className="h-[100%] w-[100%] flex flex-row justify-center items-end md:translate-y-[0px] -translate-y-[100px]">
                            <ScrollingCards />
                        </div>
                    </div>
                </div>
            </Vortex>
        </div>
    );
};

export default HeroSection;
