// components/FloatingObject.jsx
"use client";
import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Dodecahedron, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

// Internal component to handle the mesh and animation logic
const AnimatedMesh = ({ shape = 'cube', position = [0, 0, 0], scale = 1, color = '#00906D' }) => {
  const meshRef = useRef();

  // GSAP Animation Effect
  useEffect(() => {
    if (meshRef.current) {
      // Simple floating animation
      gsap.to(meshRef.current.position, {
        y: position[1] + 0.25, // Float up/down range
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Simple rotation animation
      gsap.to(meshRef.current.rotation, {
        x: Math.PI * 2,
        y: Math.PI * 2,
        duration: 15, // Slower rotation
        repeat: -1,
        ease: 'none',
      });
    }
  }, [position]); // Re-run if initial position changes

  // Optional: subtle rotation adjustments on each frame for more dynamic feel
  // useFrame((state, delta) => {
  //   if (meshRef.current) {
  //     meshRef.current.rotation.x += delta * 0.1;
  //     meshRef.current.rotation.y += delta * 0.05;
  //   }
  // });

  const geometry = shape === 'star'
    ? <Dodecahedron args={[1, 0]} /> // Dodecahedron looks star-like
    : <Box args={[1, 1, 1]} />; // Default to Cube

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {geometry}
      <meshStandardMaterial
        color={color}
        metalness={0.6} // Adjust for metallic look
        roughness={0.2} // Adjust for shine
        emissive={color} // Make it glow slightly
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};

// Main component rendering the Canvas
const FloatingObject = ({ shape, initialPosition, scale = 1, color = '#00906D', className }) => {
  return (
    <div className={`absolute ${className}`}>
      <Canvas>
        {/* Camera - adjust position/fov as needed */}
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />

        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ffffff"/>

        {/* Render the animated mesh */}
        <AnimatedMesh
            shape={shape}
            position={initialPosition}
            scale={scale}
            color={color}
        />
      </Canvas>
    </div>
  );
};

export default FloatingObject;