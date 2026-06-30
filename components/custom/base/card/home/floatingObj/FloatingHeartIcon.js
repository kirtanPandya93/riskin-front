// components/FloatingHeartIcon.jsx
"use client";
import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Circle, Edges, Extrude, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

// Internal component for the 3D model and animation
const AnimatedHeart = ({ initialPosition = [0, 0, 0] }) => {
  const groupRef = useRef();
  const edgesRef = useRef();

  const baseColor = "#7dd3fc"; // Light blue color (approx sky-300)
  const heartOutlineColor = "#FFFFFF"; // White

  // Define Heart Shape using THREE.Shape (SVG path style)
  const heartShape = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0; // Start point can be adjusted

    shape.moveTo(x + 0.25, y + 0.25);
    shape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y);
    shape.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35);
    shape.bezierCurveTo(x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95);
    shape.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35);
    shape.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y);
    shape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);

    return shape;
  }, []);

  // Extrude settings for the heart shape (make it slightly thick)
  const extrudeSettings = {
    steps: 1,
    depth: 0.05, // Small depth
    bevelEnabled: false,
  };

  // GSAP Animation
  useEffect(() => {
    if (groupRef.current) {
      // Floating animation
      gsap.to(groupRef.current.position, {
        y: initialPosition[1] + 0.15,
        duration: 3.2, // Slightly different timing
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Slow rotation
      gsap.to(groupRef.current.rotation, {
        y: Math.PI * 2,
        duration: 22, // Slightly different timing
        repeat: -1,
        ease: 'none',
      });

       // Optional: Pulse the heart outline slightly?
      // gsap.to(edgesRef.current.scale, {
      //   x: 1.1, y: 1.1, z: 1.1,
      //   duration: 1.5,
      //   repeat: -1,
      //   yoyo: true,
      //   ease: 'sine.inOut'
      // });
    }
  }, [initialPosition]);

  return (
    <group ref={groupRef} position={initialPosition} scale={1.0}> {/* Adjust scale */}
      {/* Base Disc */}
      <Circle args={[0.7, 32]} rotation={[-Math.PI / 2, 0, 0]}> {/* Flat circle */}
        <meshStandardMaterial
            color={baseColor}
            metalness={0.1}
            roughness={0.6}
            side={THREE.DoubleSide} // Make sure both sides are visible
        />
      </Circle>

      {/* Heart Outline (using Edges on an Extruded Shape) */}
      <group position={[-0.25, 0.06, -0.45]} scale={0.8}> {/* Adjust position/scale to center heart */}
        {/* Invisible extruded heart shape */}
        <Extrude args={[heartShape, extrudeSettings]}>
           <meshStandardMaterial visible={false} /> {/* Hide the solid shape */}
        </Extrude>
        {/* Visible Edges */}
        <Edges scale={1} threshold={1} color={heartOutlineColor} ref={edgesRef}>
            {/* Apply edges to the same geometry */}
            <extrudeGeometry args={[heartShape, extrudeSettings]} />
        </Edges>
      </group>
    </group>
  );
};

// Main component rendering the Canvas
const FloatingHeartIcon = ({ initialPosition = [0,0,0], className }) => {
  return (
    <div className={`absolute ${className}`}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
         <pointLight position={[-3, -3, 2]} intensity={0.5} color="#ffffff"/>

        <AnimatedHeart initialPosition={initialPosition} />
      </Canvas>
    </div>
  );
};

export default FloatingHeartIcon;