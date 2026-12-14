'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { useLab } from '@/providers/LabProvider';

gsap.registerPlugin(ScrollTrigger);

export function EducationSection() {
  const { reducedMotion } = useLab();
  const sectionRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.edu-node', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-10 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-lab-cyan/70" />
          <span className="lab-eyebrow">Chamber 03 — The Journey</span>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-3xl font-semibold text-lab-text sm:text-5xl">
            Academic Pathway
          </h2>
          <p className="max-w-md text-sm text-lab-muted">
            From CSE foundations toward reliable artificial intelligence.
          </p>
        </div>

        {/* Spatial Timeline */}
        <div className="relative mt-16 pl-8 sm:pl-12">
          {/* Base rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-lab-border sm:left-4"
          />
          {/* Illuminated progress rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-gradient-to-b from-lab-blue via-lab-cyan to-lab-blue shadow-cyan-glow sm:left-4"
          />

          <div className="space-y-10">
            {PROFILE.timeline.map((item, index) => (
              <article
                key={item.id}
                className="edu-node lab-surface relative rounded-3xl p-6 sm:p-8"
              >
                {/* Node beacon */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-lab-cyan bg-lab-bg shadow-cyan-glow sm:-left-[41px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-lab-cyan" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-lab-cyan">
                    <GraduationCap className="h-4 w-4" />
                    <span>
                      0{index + 1} / {item.phase}
                    </span>
                  </div>
                  <span className="rounded-full border border-lab-border bg-lab-bg/80 px-3 py-1 font-mono text-[11px] text-lab-muted">
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-lab-text">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-lab-cyan/85">
                  {item.institution} · {item.period}
                </p>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-lab-muted sm:text-base">
                  {item.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-lab-border/80 bg-lab-bg/60 px-3 py-1 font-mono text-[11px] text-lab-text/85"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
