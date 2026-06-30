"use client";

import React, { useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const FallingDiyas = ({
    count = 30,
    duration = 4,
    emoji = "🪔",
    autoStart = true
}) => {
    const [isActive, setIsActive] = useState(autoStart);
    const [diyas, setDiyas] = useState([]);

    useEffect(() => {
        if (isActive) {
            // Generate random diyas data
            const generatedDiyas = Array.from({ length: count }, (_, index) => ({
                id: index,
                startX: Math.random() * 100, // Random horizontal position (0-100%)
                delay: (index / count) * 3 + Math.random() * 0.5, // Sequential with randomness spread over 3 seconds
                size: 40 + Math.random() * 50, // Random size between 40-90px
                duration: duration + Math.random() * 1, // Random duration variation
                rotation: Math.random() * 720 - 360, // Random rotation -360 to 360 degrees
            }));
            setDiyas(generatedDiyas);

            // Auto cleanup after animation completes
            const totalDuration = (3.5 + duration + 1) * 1000; // max delay (3.5) + duration + buffer
            const cleanup = setTimeout(() => {
                setIsActive(false);
            }, totalDuration);

            return () => clearTimeout(cleanup);
        }
    }, [isActive, count, duration]);

    useGSAP(() => {
        if (diyas.length > 0) {
            diyas.forEach((diya) => {
                const element = document.getElementById(`diya-${diya.id}`);
                if (element) {
                    // Force GPU acceleration for smoother animation
                    gsap.set(element, {
                        force3D: true,
                        transformPerspective: 1000
                    });

                    // Single smooth animation from top to bottom
                    gsap.fromTo(element,
                        {
                            y: -100,
                            opacity: 1,
                            rotation: 0
                        },
                        {
                            y: window.innerHeight + 100,
                            rotation: diya.rotation,
                            opacity: 0,
                            duration: diya.duration,
                            delay: diya.delay,
                            ease: "none", // Most performant for constant speed
                            force3D: true, // GPU acceleration
                            onComplete: () => {
                                // Cleanup after animation
                                if (element) {
                                    element.remove();
                                }
                            }
                        }
                    );
                }
            });
        }
    }, { dependencies: [diyas] });

    if (!isActive || diyas.length === 0) return null;

    return (
        <div
            className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
            aria-hidden="true"
            style={{
                backfaceVisibility: 'hidden',
                perspective: 1000
            }}
        >
            {diyas.map((diya) => (
                <div
                    key={diya.id}
                    id={`diya-${diya.id}`}
                    className="absolute"
                    style={{
                        left: `${diya.startX}%`,
                        top: 0,
                        fontSize: `${diya.size}px`,
                        willChange: 'transform, opacity',
                        transform: 'translate3d(0, 0, 0)', // Force GPU acceleration
                        backfaceVisibility: 'hidden',
                        // Removed expensive drop-shadow filter for performance
                        // Added simple text-shadow instead which is much cheaper
                        textShadow: '0 0 10px rgba(255, 200, 0, 0.8), 0 0 20px rgba(255, 200, 0, 0.4)',
                    }}
                >
                    {emoji}
                </div>
            ))}
        </div>
    );
};

export default FallingDiyas;
