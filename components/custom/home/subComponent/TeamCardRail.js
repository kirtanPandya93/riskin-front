// components/TeamCardRail.jsx
"use client";

import React, { useRef, useLayoutEffect, useEffect } from 'react';
import gsap from 'gsap';
import TeamMemberCard from '../../base/card/home/TeamMemberCard';

const TeamCardRail = ({ teamData = [], onCardClick }) => {
    const railContainerRef = useRef(null);
    const railWrapperRef = useRef(null);
    const animationRef = useRef(null);
    const teamDataRef = useRef(teamData);
    const onCardClickHandlerRef = useRef(onCardClick);

    // Update handler ref if prop changes
    useEffect(() => {
        onCardClickHandlerRef.current = onCardClick;
    }, [onCardClick]);

    // Event Delegation Click Handler (No change)
    const handleCardClick = (event) => {
        const button = event.target.closest('.open-modal-button');
        if (button) {
            const memberId = button.getAttribute('data-member-id');
            if (memberId) {
                const member = teamDataRef.current.find(m => m.id.toString() === memberId);
                if (member && onCardClickHandlerRef.current) {
                    onCardClickHandlerRef.current(member);
                }
            }
        }
    };

    // --- GSAP Setup ---
    useLayoutEffect(() => {
        const container = railContainerRef.current;
        const wrapper = railWrapperRef.current;

        // Store the reference to the currently active ticker function
        let currentTickerFunction = null;
        let currentRafId = null;

        // Define the function that will run on each tick *before* the RAF callback
        const updateCardAnimations = () => {
            if (!container || !wrapper || !wrapper.children || wrapper.children.length === 0) return; // Added check
            const containerRect = container.getBoundingClientRect();
            const containerWidth = container.offsetWidth;
            const activeZoneStart = containerWidth * 0.2;
            const activeZoneEnd = containerWidth * 0.8;
            const cards = gsap.utils.toArray(wrapper.children);

            cards.forEach(card => {
                const cardRect = card.getBoundingClientRect();
                const cardCenter = (cardRect.left - containerRect.left) + cardRect.width / 2;
                const visibilityFactor = gsap.utils.mapRange( // Use imported mapRange
                    activeZoneStart, activeZoneEnd, 1, 1,
                    gsap.utils.mapRange(0, activeZoneStart, 0, 1,
                        gsap.utils.mapRange(activeZoneEnd, containerWidth, 1, 0, cardCenter)
                    )
                );
                const clampedFactor = gsap.utils.clamp(0, 1, visibilityFactor); // Use imported clamp
                const targetOpacity = gsap.utils.mapRange(0, 1, 0.4, 1)(clampedFactor);
                const targetScale = gsap.utils.mapRange(0, 1, 0.95, 1)(clampedFactor);
                gsap.set(card, { opacity: targetOpacity, scale: targetScale });
            });
        };

        // Assign the function to the variable for use in cleanup
        currentTickerFunction = updateCardAnimations;

        currentRafId = requestAnimationFrame(() => { // Defer execution
            if (!container || !wrapper || !wrapper.children || wrapper.children.length === 0) return;

            const cards = gsap.utils.toArray(wrapper.children);
            if (cards.length < teamDataRef.current.length || teamDataRef.current.length === 0) return;

            // --- Width Calculation ---
            const gap = parseFloat(window.getComputedStyle(wrapper).gap) || 0;
            let singleSetWidth = 0;
            for (let i = 0; i < teamDataRef.current.length; i++) {
                if (!cards[i]) return;
                singleSetWidth += cards[i].offsetWidth + gap;
            }
            singleSetWidth -= gap;
            const distanceToMove = singleSetWidth + gap;
            if (distanceToMove <= 0) return;
            const speed = 60;
            const duration = distanceToMove / speed;
            // --- End Width Calculation ---

            // --- Kill Previous & Reset ---
            animationRef.current?.kill();
            // Clean up potential listeners from a *previous* run if exists
            animationRef.current?.cleanupListeners?.();
            // Remove previous ticker function *before* starting new one
            if (currentTickerFunction) { // Check if function ref exists before removing
               // Note: We are removing the reference assigned *before* this RAF callback
               // This assumes that if the effect re-runs, the *previous* ticker needs removal
               // If the function definition changes, this needs careful management
               // For now, assuming definition is stable within the effect scope
               // gsap.ticker.remove(currentTickerFunction); // Let's remove only in final cleanup
            }

            gsap.set(wrapper, { x: 0 });
            // Set initial state directly - ensure cards are visible enough to measure
            gsap.set(cards, { opacity: 0.4, scale: 0.95 });


            // --- Main Wrapper Animation ---
            animationRef.current = gsap.to(wrapper, {
                x: `-=${distanceToMove}`, duration: duration, ease: 'none', repeat: -1,
                modifiers: { x: gsap.utils.unitize(x => parseFloat(x) % distanceToMove) }
            });
            // --- End Main Wrapper Animation ---

            // --- Add Ticker ---
            gsap.ticker.add(currentTickerFunction); // Add the defined function

            // --- Pause on Hover ---
            const handleMouseEnter = () => animationRef.current?.pause();
            const handleMouseLeave = () => animationRef.current?.resume();
            container.addEventListener('mouseenter', handleMouseEnter);
            container.addEventListener('mouseleave', handleMouseLeave);

            // Store cleanup function for listeners
            animationRef.current.cleanupListeners = () => {
                container.removeEventListener('mouseenter', handleMouseEnter);
                container.removeEventListener('mouseleave', handleMouseLeave);
            };
        }); // End requestAnimationFrame

        // Cleanup function for useLayoutEffect
        return () => {
            cancelAnimationFrame(currentRafId);
            // Remove the specific ticker function using the stored reference
            if (currentTickerFunction) {
                 gsap.ticker.remove(currentTickerFunction);
            }
            animationRef.current?.cleanupListeners?.(); // Run listener cleanup
            animationRef.current?.kill(); // Kill the main animation
        };
    }, []); // Run once

    const duplicatedTeam = [...(teamDataRef.current || []), ...(teamDataRef.current || [])];
    return (
        <div
            ref={railContainerRef}
            className="w-full overflow-hidden cursor-pointer group h-[100%]"
            style={{ perspective: '1000px' }}
            onClick={handleCardClick}
        >
            <div
                ref={railWrapperRef}
                className="flex w-max gap-6 lg:gap-8 py-4  h-[100%]"
                style={{ transformStyle: 'preserve-3d' }}
            >
                {duplicatedTeam.map((member, index) => (
                    <div
                        key={`${member.id}-${index}`}
                        // Add class for targeting, start invisible
                        className="flex-shrink-0 team-card-instance opacity-0  h-[50vh]"
                    >
                        <TeamMemberCard member={member} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeamCardRail;