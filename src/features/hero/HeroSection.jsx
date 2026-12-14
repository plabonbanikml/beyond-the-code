'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Headphones } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { useLab } from '@/providers/LabProvider';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { AsciiPortrait } from './AsciiPortrait';

export function HeroSection() {
  const { scrollToSection, reducedMotion, preloaderDone } = useLab();
  const containerRef = useRef(null);
  const portraitRef = useRef(null);

  // Staggered cinematic typography reveal
  useEffect(() => {
    if (!preloaderDone || reducedMotion || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [preloaderDone, reducedMotion]);

  // Mouse-responsive portrait parallax
  useEffect(() => {
    if (reducedMotion) return undefined;
    const onMove = (e) => {
      if (!portraitRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 16;
      const y = (e.clientY / window.innerHeight - 0.5) * 16;
      portraitRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-20 sm:px-10 sm:pb-24 sm:pt-36"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-12 lg:gap-12 xl:max-w-7xl">
        {/* Left Editorial & Typography Layer */}
        <div className="relative z-10 order-2 text-center lg:order-1 lg:col-span-7 lg:text-left">
          <div className="hero-reveal flex items-center justify-center gap-3 lg:justify-start">
            <span className="h-px w-8 bg-lab-cyan/70" />
            <span className="lab-eyebrow">
              Chamber 01 — The Entrance
            </span>
          </div>

          <h1 className="hero-reveal mt-3 font-display text-3xl font-semibold leading-[1.06] tracking-tight text-lab-text sm:mt-6 sm:text-6xl lg:text-[4.25rem]">
            {PROFILE.displayName}
          </h1>

          <p className="hero-reveal mt-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-lab-cyan sm:mt-4 sm:text-sm sm:tracking-[0.2em]">
            {PROFILE.title}
          </p>

          <p className="hero-reveal mt-3 font-editorial text-2xl italic font-light text-lab-text/95 sm:mt-6 sm:text-4xl">
            {PROFILE.primaryTagline}
          </p>

          <p className="hero-reveal mx-auto mt-3 max-w-xl text-sm leading-relaxed text-lab-muted sm:mt-5 sm:text-lg lg:mx-0">
            {PROFILE.heroSupportingText}
          </p>

          {/* Primary Actions */}
          <div className="hero-reveal mt-5 flex flex-row flex-wrap items-center justify-center gap-3 sm:mt-9 sm:gap-4 lg:justify-start">
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-lab-blue px-5 py-3 font-sans text-xs font-semibold text-[#0A0B0A] shadow-lab-glow transition-colors hover:bg-lab-cyan sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => window.dispatchEvent(new CustomEvent('lab:start-tour'))}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-lab-cyan/40 bg-lab-blue/15 px-4 py-3 font-mono text-[11px] uppercase tracking-wider text-lab-cyan backdrop-blur-md transition-colors hover:bg-lab-blue/25 sm:gap-2.5 sm:px-5 sm:py-3.5 sm:text-xs"
            >
              <Headphones className="h-4 w-4" />
              <span>Audio Tour</span>
            </MagneticButton>
          </div>

          {/* Subtle Technical Annotations */}
          <div className="hero-reveal mt-9 flex flex-wrap justify-center gap-x-6 gap-y-2.5 border-t border-lab-border/70 pt-5 font-mono text-[10px] text-lab-muted sm:mt-12 sm:gap-x-8 sm:pt-6 sm:text-[11px] lg:justify-start">
            <div>
              <span className="text-lab-cyan/80">INSTITUTION /</span>{' '}
              {PROFILE.education.institution}
            </div>
            <div>
              <span className="text-lab-cyan/80">ETHOS /</span>{' '}
              {PROFILE.secondaryTagline}
            </div>
          </div>
        </div>

        {/* Right Portrait Layer with Warm Studio Rim Lighting */}
        <div className="hero-reveal relative z-10 order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div
            ref={portraitRef}
            className="relative w-full max-w-[235px] transition-transform duration-300 ease-out will-change-transform sm:max-w-[340px] lg:max-w-[390px]"
          >
            {/* Rim lighting backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-lab-blue/35 via-lab-cyan/15 to-transparent opacity-80 blur-2xl"
            />

            <AsciiPortrait
              src={PROFILE.portrait.src}
              alt={PROFILE.portrait.alt}
            />
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-ultra-wide text-lab-muted transition-colors hover:text-lab-cyan sm:flex"
      >
        <span>Enter Lab</span>
        <ArrowDown className="h-4 w-4 animate-bounce text-lab-cyan/80" />
      </button>
    </section>
  );
}
