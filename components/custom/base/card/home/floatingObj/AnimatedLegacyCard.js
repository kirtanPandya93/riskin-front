// components/AnimatedLegacyCard.jsx
"use client";
import React, { useRef, useEffect } from 'react';
import FloatingPinIcon from './FloatingPinIcon'; // Adjust path if needed
import gsap from 'gsap';

const AnimatedLegacyCard = ({ className }) => {
  const wrapperRef = useRef(null);
  const cardRef = useRef(null);
  const pinContainerRef = useRef(null); // Ref for the div containing the pin icon

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const card = cardRef.current;
    const pinContainer = pinContainerRef.current;

    if (!wrapper || !card || !pinContainer) return;

    // --- Initial Animation Setup (Slightly offset for more dynamic feel) ---
    const tl = gsap.timeline({
        repeat: -1, // Loop indefinitely
        yoyo: true, // Reverse direction each time
        defaults: { ease: 'sine.inOut' } // Default easing
    });

    // Animate the card and pin container together (or slightly offset)
    tl.to(card, { y: "-=8", duration: 3.5 }, 0) // Move card up slightly, duration 3.5s, start at time 0
      .to(pinContainer, { y: "-=12", duration: 3.0 }, 0.1); // Move pin up slightly more/faster, start slightly later (0.1s)

    // --- Optional: Hover Animation ---
    const handleMouseEnter = () => {
        // Lift and tilt card slightly
        gsap.to(card, {
            y: "-=10", // Lift up
            rotationY: 8,
            rotationX: -4,
            scale: 1.02,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)", // Increase shadow
            duration: 0.3,
            ease: 'power2.out'
        });
        // Lift pin more dramatically
        gsap.to(pinContainer, {
            y: "-=20", // Lift higher
            scale: 1.1,
            duration: 0.3,
            ease: 'power2.out'
        });
    };

    const handleMouseLeave = () => {
        // Return card to its floating position (use clearProps to let timeline control y)
        gsap.to(card, {
            y: "+=10", // Counteract hover lift relative to timeline pos
            rotationY: 0,
            rotationX: 0,
            scale: 1,
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)", // Reset shadow
            duration: 0.5,
            ease: 'power2.out',
            clearProps: "y" // Let the timeline control 'y' again after animation
        });
         // Return pin to its floating position
        gsap.to(pinContainer, {
             y: "+=20", // Counteract hover lift relative to timeline pos
            scale: 1,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: "y" // Let the timeline control 'y' again after animation
        });
    };

    wrapper.addEventListener('mouseenter', handleMouseEnter);
    wrapper.addEventListener('mouseleave', handleMouseLeave);

    // Cleanup function
    return () => {
        wrapper.removeEventListener('mouseenter', handleMouseEnter);
        wrapper.removeEventListener('mouseleave', handleMouseLeave);
        tl.kill(); // Kill the timeline animations
        gsap.killTweensOf([card, pinContainer]); // Kill any remaining hover tweens
    };

  }, []); // Empty dependency array ensures this runs only once on mount

  return (
    // Apply className to the main wrapper for external positioning/styling
    <div
        ref={wrapperRef}
        className={`relative inline-block cursor-pointer ${className}`} // Main wrapper
        style={{ perspective: '1000px' }} // Enable 3D perspective for rotation
    >
      {/* Container for the Pin Icon (for independent animation control) */}
      {/* <div
        ref={pinContainerRef}
        className="absolute -top-8 left-1/2 z-10 h-20 w-20 -translate-x-1/2 transform" // Position the pin container
      >
        <FloatingPinIcon />
      </div> */}

      {/* The Card */}
      <div
        ref={cardRef}
        className="mt-8 rounded-lg bg-[#00906D] md:p-6 p-2 text-center shadow-lg" // Standard shadow, hover increases it
        style={{ transformStyle: 'preserve-3d' }} // Preserve 3D for rotations
      >
        <h2 className="md:text-xl text-[14px] font-bold text-white">Join the Legacy!</h2>
        {/* <p className="text-white text-[10px]">1% Club</p> */}
      </div>
    </div>
  );
};

export default AnimatedLegacyCard;