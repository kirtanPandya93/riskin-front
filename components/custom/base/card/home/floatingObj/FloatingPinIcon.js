// components/FloatingPinIcon.jsx
"use client";
import React, { useRef, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Cylinder, Sphere, Cone, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

// Internal component for the 3D model and animation
const AnimatedPin = ({ initialPosition = [0, 0, 0] }) => {
  const groupRef = useRef();
  const pinMaterialRef = useRef();

  const baseColor = "#7c3aed"; // Purple color from the image (approx)
  const pinColor = "#FFFFFF"; // White

  // GSAP Animation
  useEffect(() => {
    if (groupRef.current) {
      // Floating animation
      gsap.to(groupRef.current.position, {
        y: initialPosition[1] + 0.15, // Smaller float range
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Slow rotation
      gsap.to(groupRef.current.rotation, {
        y: Math.PI * 2,
        duration: 20,
        repeat: -1,
        ease: 'none',
      });

      // Subtle pulse for the white pin (optional)
      gsap.to(pinMaterialRef.current.emissiveIntensity, {
          value: 0.5, // Pulse intensity
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
      });
    }
  }, [initialPosition]);

  return (
    // Group to animate all parts together
    <group ref={groupRef} position={initialPosition} scale={1.5}> {/* Adjust scale as needed */}
      {/* Base Disc */}
      <Cylinder args={[0.7, 0.7, 0.1, 32]} rotation={[Math.PI / 2, 0, 0]}>
         {/* Flat purple base */}
        <meshStandardMaterial color={baseColor} metalness={0.3} roughness={0.4} />
      </Cylinder>

      {/* Pin Shape (simplified) */}
      <group position={[0, 0.06, 0]}> {/* Lift pin slightly above base */}
        {/* Pin Head */}
        <Sphere args={[0.15, 32, 32]} position={[0, 0.35, 0]}>
           <meshStandardMaterial
             ref={pinMaterialRef} // Ref for pulsing animation
             color={pinColor}
             metalness={0.1}
             roughness={0.5}
             emissive={pinColor} // Make it glow slightly
             emissiveIntensity={0.2} // Base intensity
            />
        </Sphere>
        {/* Pin Stem */}
        <Cone args={[0.04, 0.4, 32]} position={[0, 0.15, 0]} rotation={[0,0, Math.PI]}>
          {/* Cone points down, so rotate */}
           <meshStandardMaterial
             color={pinColor}
             metalness={0.1}
             roughness={0.5}
            />
        </Cone>
      </group>
    </group>
  );
};

// Main component rendering the Canvas
const FloatingPinIcon = ({ initialPosition = [0,0,0], className }) => {
  return (
    <div className={`absolute ${className}`}> {/* Use className for positioning */}
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.0} />
        <pointLight position={[-3, -3, 2]} intensity={0.7} color="#ffffff"/>

        <AnimatedPin initialPosition={initialPosition} />
      </Canvas>
    </div>
  );
};

export default FloatingPinIcon;