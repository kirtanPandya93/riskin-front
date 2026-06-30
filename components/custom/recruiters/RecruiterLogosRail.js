// components/custom/recruiters/RecruiterLogosRail.js
"use client";

import React, { useRef } from 'react';
import { InfiniteMovingCards } from '@/components/ui/infinite-moving-cards'; // Adjust path if necessary
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import DeloitteLogo from "../../../public/firmLogos/DeloitteLogo.jpeg"
import KpmgLogo from "../../../public/firmLogos/kpmgLogo.png"
import PwcLogo from "../../../public/firmLogos/pwcLogo.png"
import StateStreetLogo from "../../../public/firmLogos/State-StreetLogo.jpg"

const recruiterLogos = [
  { id: 'logo1', src: DeloitteLogo, alt: 'FinBank Logo' },
  { id: 'logo2', src: KpmgLogo, alt: 'RiskGlobal Solutions Logo' },
  { id: 'logo3', src: PwcLogo, alt: 'InvestCorp Logo' },
  { id: 'logo4', src: StateStreetLogo, alt: 'QuantSecure Analytics Logo' },
  { id: 'logo5', src: DeloitteLogo, alt: 'FinBank Logo' },
  { id: 'logo6', src: KpmgLogo, alt: 'RiskGlobal Solutions Logo' },
  { id: 'logo7', src: PwcLogo, alt: 'InvestCorp Logo' },
  { id: 'logo8', src: StateStreetLogo, alt: 'QuantSecure Analytics Logo' },
];

// You should aim for logos that are primarily white or light-colored to look good on a dark background,
// or ensure your actual logo assets have transparent backgrounds.
// The placeholder images are white text on a dark background.

const RecruiterLogosRail = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    gsap.from(sectionRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });
  }, { scope: sectionRef });

  const logoItems = recruiterLogos.map((logo) => (
    <li
      className="flex-shrink-0 w-auto h-12 md:h-14 flex items-center justify-center mx-4 md:mx-6" // Added margin for spacing
      key={logo.id}
      aria-label={logo.alt}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={150}
        height={60}
        className="max-h-10 md:max-h-12 w-auto object-contain  transition-all duration-300" // Grayscale effect
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/150x60/cccccc/4A5568.png?text=Logo+Error"; // Also request PNG for fallback
        }}
      />
    </li>
  ));

  return (
    <section ref={sectionRef} className="bg-gray-900 py-12 md:py-16 font-geist-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <InfiniteMovingCards
          items={logoItems}
          direction="right" // Or "left"
          speed="normal"    // "slow", "normal", "fast", "super-fast"
          pauseOnHover={true}
          className="[mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]" // Standard fade mask
        />
      </div>
    </section>
  );
};

export default RecruiterLogosRail;