'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Cpu, Grid, Sparkles } from 'lucide-react';
import {
  SKILL_CLUSTERS,
  SKILL_CONNECTIONS,
  SKILL_NODES,
} from '@/data/skills';
import { PROJECTS } from '@/data/projects';
import { useLab } from '@/providers/LabProvider';

function computeNodePositions() {
  const clusterMap = Object.fromEntries(SKILL_CLUSTERS.map((c) => [c.id, c]));
  return SKILL_NODES.map((node) => {
    const cluster = clusterMap[node.cluster];
    return {
      ...node,
      clusterName: cluster?.name || node.cluster,
      color: cluster?.color || '#007BFF',
      position: [
        (cluster?.position[0] || 0) + node.offset[0],
        (cluster?.position[1] || 0) + node.offset[1],
        (cluster?.position[2] || 0) + node.offset[2],
      ],
    };
  });
}

function NeuralNetworkGraph({ nodes, selectedId, onSelect }) {
  const groupRef = useRef();

  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map((n) => [n.id, n])),
    [nodes]
  );

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Synaptic connections */}
      {SKILL_CONNECTIONS.map(([fromId, toId]) => {
        const a = nodeMap[fromId];
        const b = nodeMap[toId];
        if (!a || !b) return null;
        const isHighlighted = selectedId === fromId || selectedId === toId;
        return (
          <Line
            key={`${fromId}-${toId}`}
            points={[a.position, b.position]}
            color={isHighlighted ? '#F2C98A' : '#2A2D28'}
            lineWidth={isHighlighted ? 1.8 : 0.8}
            transparent
            opacity={isHighlighted ? 0.9 : 0.45}
          />
        );
      })}

      {/* Interactive nodes */}
      {nodes.map((node) => {
        const isSelected = node.id === selectedId;
        return (
          <mesh
            key={node.id}
            position={node.position}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <sphereGeometry args={[isSelected ? 0.24 : 0.16, 20, 20]} />
            <meshStandardMaterial
              color={isSelected ? '#F2C98A' : node.color}
              emissive={isSelected ? '#F2C98A' : node.color}
              emissiveIntensity={isSelected ? 1.35 : 0.52}
              roughness={0.25}
              metalness={0.25}
            />
          </mesh>
        );
      })}
    </group>
  );
}

export function NeuralSkillsSection() {
  const { webglAvailable, reducedMotion, scrollToSection } = useLab();
  const nodes = useMemo(() => computeNodePositions(), []);
  const [selectedId, setSelectedId] = useState(nodes[0].id);
  const [viewMode, setViewMode] = useState('3d');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setViewMode('accessible');
    }
  }, []);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) || nodes[0],
    [nodes, selectedId]
  );

  const connectedNodes = useMemo(() => {
    const ids = new Set();
    SKILL_CONNECTIONS.forEach(([a, b]) => {
      if (a === selectedNode.id) ids.add(b);
      if (b === selectedNode.id) ids.add(a);
    });
    return nodes.filter((n) => ids.has(n.id));
  }, [nodes, selectedNode]);

  const linkedProjects = useMemo(
    () => PROJECTS.filter((p) => selectedNode.relatedProjects.includes(p.slug)),
    [selectedNode]
  );

  const show3D = mounted && viewMode === '3d' && webglAvailable && !reducedMotion;

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-10 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-lab-cyan/70" />
              <span className="lab-eyebrow">Chamber 04 — The Neural Core</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold text-lab-text sm:text-5xl">
              Technical Ecosystem
            </h2>
            <p className="mt-3 max-w-xl text-sm text-lab-muted sm:text-base">
              An interconnected map of programming, machine learning, and research capabilities.
            </p>
          </div>

          {/* Accessible View Toggle */}
          <div className="inline-flex rounded-xl border border-lab-border bg-lab-secondary/80 p-1">
            <button
              type="button"
              onClick={() => setViewMode('3d')}
              disabled={!webglAvailable || reducedMotion}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                show3D
                  ? 'bg-lab-blue/20 text-lab-cyan'
                  : 'text-lab-muted hover:text-lab-text disabled:opacity-40'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              3D Network
            </button>
            <button
              type="button"
              onClick={() => setViewMode('accessible')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                !show3D
                  ? 'bg-lab-blue/20 text-lab-cyan'
                  : 'text-lab-muted hover:text-lab-text'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              Structured View
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: 3D Neural Network or Accessible Cluster Matrix */}
          <div className="lab-surface relative overflow-hidden rounded-3xl lg:col-span-7">
            {show3D ? (
              <div className="relative h-[430px] w-full sm:h-[480px]">
                <Canvas camera={{ position: [0, 0.4, 8.2], fov: 44 }} dpr={[1, 1.5]}>
                  <ambientLight intensity={0.45} />
                  <pointLight position={[5, 5, 5]} intensity={1.4} color="#D49B54" />
                  <pointLight position={[-5, -3, 3]} intensity={1.1} color="#F2C98A" />
                  <NeuralNetworkGraph
                    nodes={nodes}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                  />
                  <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate={false}
                    dampingFactor={0.08}
                  />
                </Canvas>
                <div className="pointer-events-none absolute bottom-4 left-4 rounded-xl border border-lab-border bg-lab-bg/80 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-lab-muted backdrop-blur-md">
                  Drag · Click node
                </div>
              </div>
            ) : (
              <div className="grid gap-4 p-6 sm:grid-cols-2">
                {SKILL_CLUSTERS.map((cluster) => {
                  const clusterNodes = nodes.filter((n) => n.cluster === cluster.id);
                  return (
                    <div
                      key={cluster.id}
                      className="rounded-2xl border border-lab-border/80 bg-lab-bg/60 p-4"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-wider text-lab-cyan">
                        {cluster.name}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {clusterNodes.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            onClick={() => setSelectedId(n.id)}
                            className={`rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                              n.id === selectedId
                                ? 'border-lab-cyan bg-lab-cyan/15 text-lab-cyan'
                                : 'border-lab-border bg-lab-secondary/70 text-lab-muted hover:text-lab-text'
                            }`}
                          >
                            {n.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Contextual Inspector Panel */}
          <div className="lab-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-lab-cyan">
                  <Cpu className="h-3.5 w-3.5" />
                  {selectedNode.clusterName}
                </span>
                <span className="font-mono text-[10px] text-lab-muted">
                  NODE INSPECTOR
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-lab-text">
                {selectedNode.label}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-lab-muted">
                {selectedNode.summary}
              </p>

              {/* Connected Nodes */}
              {connectedNodes.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                    Connected Nodes
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {connectedNodes.map((cn) => (
                      <button
                        key={cn.id}
                        type="button"
                        onClick={() => setSelectedId(cn.id)}
                        className="rounded-lg border border-lab-border bg-lab-bg/70 px-2.5 py-1 font-mono text-[11px] text-lab-text/85 transition-colors hover:border-lab-cyan/50 hover:text-lab-cyan"
                      >
                        {cn.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Projects */}
              {linkedProjects.length > 0 && (
                <div className="mt-6">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                    Applied In Projects
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {linkedProjects.map((proj) => (
                      <button
                        key={proj.slug}
                        type="button"
                        onClick={() => scrollToSection('projects')}
                        className="rounded-lg border border-lab-blue/40 bg-lab-blue/10 px-3 py-1 text-xs font-medium text-lab-cyan transition-colors hover:bg-lab-blue/20"
                      >
                        {proj.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Node Selector */}
            <div className="mt-8 border-t border-lab-border/70 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                Quick Select Node
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {nodes.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setSelectedId(n.id)}
                    className={`rounded-md px-2 py-1 font-mono text-[10px] transition-colors ${
                      n.id === selectedId
                        ? 'bg-lab-cyan/20 text-lab-cyan'
                        : 'bg-lab-bg/60 text-lab-muted hover:text-lab-text'
                    }`}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
