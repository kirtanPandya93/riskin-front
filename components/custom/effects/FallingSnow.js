"use client";

import React, { useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const FallingSnow = ({
  count = 120,
  duration = 8,
  autoStart = true,
}) => {
  const [isActive, setIsActive] = useState(autoStart);
  const [flakes, setFlakes] = useState([]);

  useEffect(() => {
    if (!isActive) return;

    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      startX: Math.random() * 100,
      delay: Math.random() * 4,
      size: 6 + Math.random() * 10, // small = realistic
      duration: duration + Math.random() * 4,
      drift: (Math.random() - 0.5) * 120, // side-to-side
      opacity: 0.3 + Math.random() * 0.7,
    }));

    setFlakes(generated);

    return () => setIsActive(false);
  }, [isActive, count, duration]);

  useGSAP(
    () => {
      flakes.forEach((flake) => {
        const el = document.getElementById(`flake-${flake.id}`);
        if (!el) return;

        gsap.fromTo(
          el,
          {
            y: -20,
            x: 0,
            opacity: flake.opacity,
          },
          {
            y: window.innerHeight + 40,
            x: flake.drift,
            opacity: 0,
            duration: flake.duration,
            delay: flake.delay,
            ease: "none",
            force3D: true,
            onComplete: () => el.remove(),
          }
        );
      });
    },
    { dependencies: [flakes] }
  );

  if (!isActive || flakes.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      {flakes.map((flake) => (
        <div
          key={flake.id}
          id={`flake-${flake.id}`}
          className="absolute rounded-full bg-white"
          style={{
            left: `${flake.startX}%`,
            top: 0,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            filter: "blur(0.5px)",
            willChange: "transform, opacity",
          }}
        />
      ))}
    </div>
  );
};

export default FallingSnow;
