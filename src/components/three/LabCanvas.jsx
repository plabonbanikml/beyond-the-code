'use client';

import { Canvas } from '@react-three/fiber';
import { useLab } from '@/providers/LabProvider';
import { LabScene } from './LabScene';

export function LabCanvas() {
  const { activeChamber, scrollProgress, pointerRef, webglAvailable, reducedMotion } =
    useLab();

  if (!webglAvailable || reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-lab-bg"
        style={{
          backgroundImage:
            'radial-gradient(circle at 72% 24%, rgba(212, 155, 84, 0.14), transparent 48%), radial-gradient(circle at 22% 76%, rgba(242, 201, 138, 0.08), transparent 45%)',
        }}
      />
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
