'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '@/data/profile';
import { useLab } from '@/providers/LabProvider';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const { reducedMotion } = useLab();
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-stagger', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-10 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="about-stagger flex items-center gap-3">
          <span className="h-px w-8 bg-lab-cyan/70" />
          <span className="lab-eyebrow">{PROFILE.about.eyebrow}</span>
        </div>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetric Left Column */}
          <div className="lg:col-span-5">
            <h2 className="about-stagger font-display text-3xl font-semibold leading-tight text-lab-text sm:text-5xl">
              {PROFILE.about.headline}
            </h2>

            <p className="about-stagger mt-6 font-editorial text-2xl italic font-light leading-relaxed text-lab-cyan/90">
              “{PROFILE.secondaryTagline}”
            </p>

            {/* Primary Interests */}
            <div className="about-stagger mt-10">
              <p className="font-mono text-[11px] uppercase tracking-lab-wide text-lab-muted">
                Primary Interests
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.primaryInterests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-lab-border bg-lab-secondary/80 px-3.5 py-1.5 font-mono text-[11px] text-lab-text/90"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Editorial Right Column */}
          <div className="lg:col-span-7">
            <p className="about-stagger text-lg font-medium leading-relaxed text-lab-text sm:text-xl">
              {PROFILE.about.lead}
            </p>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-lab-muted">
              {PROFILE.about.paragraphs.map((p, idx) => (
                <p key={idx} className="about-stagger">
                  {p}
                </p>
              ))}
            </div>

            {/* Philosophy Principles */}
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {PROFILE.about.principles.map((item) => (
                <div
                  key={item.label}
                  className="about-stagger lab-surface rounded-2xl p-5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-lab-cyan">
                    {item.label}
                  </p>
                  <h3 className="mt-2 font-display text-base font-medium text-lab-text">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-lab-muted">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
