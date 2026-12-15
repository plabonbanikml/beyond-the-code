'use client';

import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useLab } from '@/providers/LabProvider';
import { LabScene } from './LabScene';

export function LabCanvas() {
  const { activeChamber, scrollProgress, pointerRef, webglAvailable, reducedMotion } =
    useLab();
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check, { passive: true });
    return () => window.removeEventListener('resize', check);
  }, []);

  // On mobile phones, reduced-motion, or non-WebGL devices:
  // Render a lightweight, 60fps GPU-friendly architectural laboratory atmosphere
  // so scrolling and touch interactions stay butter-smooth without WebGL lag.
  if (isMobile || !webglAvailable || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-lab-bg"
      >
        {/* Warm studio ambient glows */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 75% 18%, rgba(212, 155, 84, 0.16), transparent 48%), radial-gradient(circle at 20% 78%, rgba(242, 201, 138, 0.10), transparent 46%)',
          }}
        />
        {/* Subtle architectural grid */}
        <div className="lab-grid-overlay absolute inset-0 opacity-60" />
        {/* Crisp lightweight orbital rings SVG */}
        <svg
          viewBox="0 0 400 800"
          fill="none"
          className="absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="200" cy="360" r="155" stroke="#D49B54" strokeWidth="0.6" strokeOpacity="0.45" />
          <circle cx="200" cy="360" r="220" stroke="#F2C98A" strokeWidth="0.45" strokeOpacity="0.25" />
          <ellipse cx="200" cy="360" rx="260" ry="92" transform="rotate(-18 200 360)" stroke="#D49B54" strokeWidth="0.5" strokeOpacity="0.3" />
        </svg>
        {/* Soft vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, transparent 38%, rgba(10, 11, 10, 0.72) 100%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 9.5], fov: 46, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: false,
        }}
      >
        <LabScene
          activeChamber={activeChamber}
          scrollProgress={scrollProgress}
          pointerRef={pointerRef}
        />
      </Canvas>
      {/* Warm studio atmospheric light washes + soft edge vignette for widescreen depth */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at 76% 26%, rgba(212, 155, 84, 0.14) 0%, transparent 42%), radial-gradient(circle at 18% 72%, rgba(242, 201, 138, 0.09) 0%, transparent 45%), radial-gradient(circle at 50% 45%, transparent 42%, rgba(10, 11, 10, 0.62) 100%)',
        }}
      />
    </div>
  );
}
