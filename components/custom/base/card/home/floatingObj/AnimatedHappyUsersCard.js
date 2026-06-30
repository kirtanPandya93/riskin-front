// components/AnimatedHappyUsersCard.jsx
"use client";
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // Import ScrollTrigger
import Image from 'next/image';
import AvatarGroup from "../../../../../../public/homepage/avater-group.png"; // Adjust path if needed
// import FloatingHeartIcon from './FloatingHeartIcon'; // Assuming this is not needed based on current code

// --- IMPORTANT: Ensure ScrollTrigger is registered globally in your app ---
// Example: Add this line ONCE in your root layout or main page component
// gsap.registerPlugin(ScrollTrigger);
// ---

const AnimatedHappyUsersCard = ({ className }) => {
    const wrapperRef = useRef(null);
    const cardRef = useRef(null);
    const iconContainerRef = useRef(null); // Ref for the icon container (currently commented out)
    const numberRef = useRef(null); // Ref for the number display div

    useEffect(() => {
        // --- Register ScrollTrigger locally if not done globally (less ideal) ---
        // It's safer to register globally once. If you are sure it's not registered,
        // uncomment the line below. But prefer global registration.
        // gsap.registerPlugin(ScrollTrigger);
        // ---

        const wrapper = wrapperRef.current;
        const card = cardRef.current;
        const iconContainer = iconContainerRef.current; // Will be null if icon is commented out
        const numberElement = numberRef.current;

        // Ensure refs are connected
        if (!wrapper || !card || !numberElement) {
            console.error("AnimatedHappyUsersCard: Refs not ready.");
            return;
        }

        // --- Floating/Hover Animations (Keep as is) ---
        const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'sine.inOut' } });
        tl.to(card, { y: "-=8", duration: 3.5 }, 0);
        // Only animate icon container if it exists
        // if (iconContainer) {
        //     tl.to(iconContainer, { y: "-=12", duration: 3.0 }, 0.1);
        // }
        const handleMouseEnter = () => { /* ... hover logic ... */ };
        const handleMouseLeave = () => { /* ... hover logic ... */ };
        wrapper.addEventListener('mouseenter', handleMouseEnter);
        wrapper.addEventListener('mouseleave', handleMouseLeave);
        // --- End Floating/Hover ---


        // --- Number Ticker Animation ---
        const targetNumber = 40; // <<< CORRECTED TARGET NUMBER
        const counter = { value: 0 };

        // Set initial text content explicitly
        numberElement.textContent = '0K+';

        const tickerTween = gsap.to(counter, {
            value: targetNumber,
            duration: 2,
            ease: 'power1.out',
            scrollTrigger: {
                trigger: card,
                start: "top 85%", // When the top of the card is 85% down from the viewport top
                toggleActions: "play none none none", // Play once when entering
                markers: false, // <<< ENABLE MARKERS FOR DEBUGGING
                onEnter: () => console.log("ScrollTrigger Entered!"), // Debug Log 3
                // onToggle: self => console.log("ScrollTrigger Toggled:", self.isActive), // More detailed log
            },
            onUpdate: () => {
                // Update text content on each animation frame
                numberElement.textContent = `${Math.round(counter.value)}K+`;
                // console.log("Updating number:", counter.value); // Debug Log 4 (can be very noisy)
            },
            onComplete: () => {
                // console.log("Ticker Animation Completed!"); // Debug Log 5
            }
        });


        // --- Cleanup ---
        return () => {
            wrapper.removeEventListener('mouseenter', handleMouseEnter);
            wrapper.removeEventListener('mouseleave', handleMouseLeave);
            tl.kill();
            tickerTween.kill(); // Kill the specific number tween
            // Also kill ScrollTrigger instance associated with the tween
            ScrollTrigger.getAll().forEach(trigger => {
                if (trigger.animation === tickerTween) {
                    trigger.kill();
                }
            });
            gsap.killTweensOf([card, iconContainer]);
        };

    }, []); 
    return (
        <div
            ref={wrapperRef}
            className={`relative inline-block cursor-pointer ${className}`}
            style={{ perspective: '1000px' }}
        >
            <div
                ref={cardRef}
                // Added min-h-[...] to ensure it has some height even before content fully renders
                className="rounded-lg bg-[#00906D] md:p-6 p-3 text-center shadow-lg min-h-[80px]" // Adjusted padding/min-height
                style={{ transformStyle: 'preserve-3d' }}
            >
                <div ref={numberRef} className="md:text-5xl text-[18px] font-bold text-white min-h-[1em]">
                </div>
                <p className="md:mt-1 text-white md:text-xl text-[10px]">Happy Professionals</p>

                <div className="md:mt-5 flex justify-center -space-x-2">
                    <Image
                        src={AvatarGroup}
                        alt={`Happy Professionals Group`}
                        width={100}
                        height={32}
                        className="h-8 w-auto rounded-full object-cover"
                    />
                </div>
            </div>
        </div>
    );
};

export default AnimatedHappyUsersCard;
