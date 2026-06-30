// components/SmoothScrollWrapper.jsx
"use client"; // Lenis is client-side only

import { useEffect, useRef } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap'; // Import GSAP
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // Import ScrollTrigger

// Ensure ScrollTrigger is registered (do this once in your app, layout or here)
// gsap.registerPlugin(ScrollTrigger); // Make sure it's registered

const SmoothScrollWrapper = ({ children }) => {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      // You can customize Lenis options here:
      // duration: 1.2,
      // easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // smoothTouch: true, // Optional: Enable smooth scrolling for touch devices
    });
    lenisRef.current = lenis;


    // ---- GSAP ScrollTrigger Integration ----
    // Ensure ScrollTrigger is ready before proceeding
    if (ScrollTrigger.isTouch !== 1) { // Check if not touch device for ScrollTrigger sync
        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
          // Lenis requires time in milliseconds
          lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }
     // ---- End GSAP Integration ----


    // Lenis requires a requestAnimationFrame loop to function
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // ---- Cleanup ----
    return () => {
      lenis.destroy(); // Destroy the Lenis instance on unmount
      lenisRef.current = null;
      // You might need to remove the GSAP ticker function if it was added uniquely for Lenis
      // Find the correct way based on how you add/manage ticker functions if necessary
      //  console.log("Lenis instance destroyed");
    };
  }, []); // Empty dependency array ensures this runs only once

  return <>{children}</>; // Render the wrapped content
};

export default SmoothScrollWrapper;