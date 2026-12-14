'use client';

import { useEffect, useState } from 'react';
import { PROFILE } from '@/data/profile';
import { useLab } from '@/providers/LabProvider';

const INIT_LABELS = [
  'CALIBRATING SPATIAL ENVIRONMENT',
  'LOADING RESEARCH ARCHIVE',
  'INITIALIZING NEURAL CORE',
  'READY — ENTERING LABORATORY',
];

export function Preloader() {
  const { reducedMotion, setPreloaderDone } = useLab();
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [labelIdx, setLabelIdx] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const alreadyVisited = sessionStorage.getItem('lab-prologue-seen') === '1';
    if (reducedMotion || alreadyVisited) {
      setPreloaderDone(true);
      setVisible(false);
      return undefined;
    }

    setVisible(true);

    let frame = 0;
    const interval = setInterval(() => {
      frame += 1;
      const next = Math.min(100, frame * 6 + (document.readyState === 'complete' ? 14 : 0));
      setProgress(next);
      setLabelIdx(Math.min(INIT_LABELS.length - 1, Math.floor((next / 100) * INIT_LABELS.length)));
      if (next >= 100) {
        clearInterval(interval);
        setExiting(true);
        setTimeout(() => {
          sessionStorage.setItem('lab-prologue-seen', '1');
          setVisible(false);
          setPreloaderDone(true);
        }, 620);
      }
    }, 95);

    return () => clearInterval(interval);
  }, [reducedMotion, setPreloaderDone]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem('lab-prologue-seen', '1');
    } catch {}
    setExiting(true);
    setTimeout(() => {
      setVisible(false);
      setPreloaderDone(true);
    }, 280);
  };

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070807] px-6 transition-opacity duration-700 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle scanning light beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-lab-cyan/70 to-transparent opacity-60 blur-[1px]"
      />

      {/* Restrained electric-blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-lab-blue/15 blur-3xl transition-opacity duration-700"
        style={{ opacity: progress > 35 ? 0.9 : 0.2 }}
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <p className="font-mono text-[11px] uppercase tracking-ultra-wide text-lab-cyan/80">
          {INIT_LABELS[labelIdx]}
        </p>

        <h1 className="mt-6 font-display text-2xl font-medium tracking-[0.22em] text-lab-text sm:text-4xl">
          {PROFILE.displayName}
        </h1>

        <p className="mt-3 font-editorial text-lg italic text-lab-muted">
          {PROFILE.primaryTagline}
        </p>

        <div className="mt-10 h-[2px] w-56 overflow-hidden rounded-full bg-lab-border">
          <div
            className="h-full bg-gradient-to-r from-lab-blue to-lab-cyan transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-4 flex items-center gap-6 font-mono text-[11px] text-lab-muted">
          <span>{String(progress).padStart(3, '0')}%</span>
          <button
            type="button"
            onClick={handleSkip}
            className="underline decoration-lab-border underline-offset-4 transition-colors hover:text-lab-text"
          >
            Skip Prologue
          </button>
        </div>
      </div>
    </div>
  );
}
