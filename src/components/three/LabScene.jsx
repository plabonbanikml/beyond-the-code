'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { LAB_CHAMBERS } from '@/config/site';
import { LAB_GRID_FRAGMENT, LAB_GRID_VERTEX } from '@/shaders/labShaders';

function AtmosphericParticles({ count = 420, speedRef }) {
  const pointsRef = useRef();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#D49B54');
    const c2 = new THREE.Color('#F2C98A');
    const c3 = new THREE.Color('#8E8A7E');

    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 34;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 3;

      const pick = Math.random();
      const c = pick < 0.45 ? c1 : pick < 0.8 ? c2 : c3;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const speed = speedRef.current || 0.3;
    pointsRef.current.rotation.y += delta * 0.025 * speed;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.12) * 0.04;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.82}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function LabArchitecture({ activeChamber }) {
  const ringsRef = useRef();
  const coreRef = useRef();
  const shaderMatRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 1.0 },
    }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (shaderMatRef.current) {
      shaderMatRef.current.uniforms.uTime.value = t;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.z += delta * 0.05;
      ringsRef.current.rotation.y = Math.sin(t * 0.18) * 0.16;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.12;
      coreRef.current.rotation.x = Math.cos(t * 0.25) * 0.15;
      const targetScale =
        activeChamber === 'skills' || activeChamber === 'research' ? 1.18 : 0.92;
      coreRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.04
      );
    }
  });

  return (
    <group>
      {/* Procedural holographic floor plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.2, -2]}>
        <planeGeometry args={[46, 46, 56, 56]} />
        <shaderMaterial
          ref={shaderMatRef}
          vertexShader={LAB_GRID_VERTEX}
          fragmentShader={LAB_GRID_FRAGMENT}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Architectural laboratory rings */}
      <group ref={ringsRef} position={[0, 0.2, -5.5]}>
        <mesh>
          <torusGeometry args={[5.2, 0.018, 12, 112]} />
          <meshBasicMaterial color="#D49B54" transparent opacity={0.44} />
        </mesh>
        <mesh rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[3.9, 0.015, 12, 96]} />
          <meshBasicMaterial color="#F2C98A" transparent opacity={0.34} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, -0.35, 0.2]}>
          <torusGeometry args={[6.8, 0.012, 10, 112]} />
          <meshBasicMaterial color="#D49B54" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Widescreen architectural laboratory side arches (fills 1920px+ monitors gracefully) */}
      <group position={[-8.8, 0.2, -5.2]} rotation={[0, 0.35, 0]}>
        <mesh>
          <torusGeometry args={[4.8, 0.014, 10, 84, Math.PI]} />
          <meshBasicMaterial color="#D49B54" transparent opacity={0.24} />
        </mesh>
        <mesh position={[0, -1.2, 0]}>
          <boxGeometry args={[0.025, 7.2, 0.025]} />
          <meshBasicMaterial color="#F2C98A" transparent opacity={0.18} />
        </mesh>
      </group>

      <group position={[8.8, 0.2, -5.2]} rotation={[0, -0.35, 0]}>
        <mesh>
          <torusGeometry args={[4.8, 0.014, 10, 84, Math.PI]} />
          <meshBasicMaterial color="#D49B54" transparent opacity={0.24} />
        </mesh>
        <mesh position={[0, -1.2, 0]}>
          <boxGeometry args={[0.025, 7.2, 0.025]} />
          <meshBasicMaterial color="#F2C98A" transparent opacity={0.18} />
        </mesh>
      </group>

      {/* Subtle central polyhedral research core */}
      <group ref={coreRef} position={[0, 0.2, -5.5]}>
        <mesh>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshStandardMaterial
            color="#121412"
            emissive="#D49B54"
            emissiveIntensity={0.42}
            wireframe
            transparent
            opacity={0.55}
          />
        </mesh>
      </group>
    </group>
  );
}

export function LabScene({ activeChamber, scrollProgress, pointerRef }) {
  const { camera } = useThree();
  const blueLightRef = useRef();
  const cyanLightRef = useRef();
  const desiredPosRef = useRef(new THREE.Vector3());
  const desiredTargetRef = useRef(new THREE.Vector3());
  const lookTarget = useRef(new THREE.Vector3(0, 0, 0));
  const speedRef = useRef(0.35);

  const chamberConfig = useMemo(() => {
    return (
      LAB_CHAMBERS.find((c) => c.id === activeChamber) || LAB_CHAMBERS[0]
    );
  }, [activeChamber]);

  useFrame(() => {
    const px = pointerRef?.current?.x || 0;
    const py = pointerRef?.current?.y || 0;

    const [cx, cy, cz] = chamberConfig.camera.position;
    const [tx, ty, tz] = chamberConfig.camera.target;

    desiredPosRef.current.set(
      cx + px * 0.55,
      cy + py * 0.35 - scrollProgress * 0.6,
      cz
    );
    desiredTargetRef.current.set(tx, ty, tz);

    camera.position.lerp(desiredPosRef.current, 0.045);
    lookTarget.current.lerp(desiredTargetRef.current, 0.05);
    camera.lookAt(lookTarget.current);

    if (blueLightRef.current) {
      blueLightRef.current.intensity = THREE.MathUtils.lerp(
        blueLightRef.current.intensity,
        chamberConfig.lighting.blueIntensity,
        0.04
      );
    }
    if (cyanLightRef.current) {
      cyanLightRef.current.intensity = THREE.MathUtils.lerp(
        cyanLightRef.current.intensity,
        chamberConfig.lighting.cyanIntensity,
        0.04
      );
    }

    speedRef.current = THREE.MathUtils.lerp(
      speedRef.current,
      chamberConfig.particleSpeed,
      0.04
    );
  });

  return (
    <>
      <color attach="background" args={['#0A0B0A']} />
      <fog attach="fog" args={['#0A0B0A', 6, 22]} />
      <ambientLight intensity={0.3} color="#A39E93" />
      <pointLight
        ref={blueLightRef}
        position={[4, 3, 4]}
        intensity={1.5}
        distance={20}
        color="#D49B54"
      />
      <pointLight
        ref={cyanLightRef}
        position={[-4, -1, 2]}
        intensity={0.9}
        distance={18}
        color="#F2C98A"
      />
      <AtmosphericParticles count={420} speedRef={speedRef} />
      <LabArchitecture activeChamber={activeChamber} />
    </>
  );
}
