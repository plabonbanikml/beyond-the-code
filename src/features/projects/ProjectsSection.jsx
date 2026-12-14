'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { useLab } from '@/providers/LabProvider';

gsap.registerPlugin(ScrollTrigger);

export function ProjectsSection() {
  const { reducedMotion } = useLab();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const additionalProjects = PROJECTS.filter((p) => !p.featured);

  // Horizontal scroll choreography on desktop (disabled on mobile & reduced motion)
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !trackRef.current) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const track = trackRef.current;
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 120);

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getScrollAmount() + 180}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.85,
          invalidateOnRefresh: true,
        },
      });
    });

    // Keep ScrollTrigger positions synchronized if any section above changes height
    let refreshTimer = null;
    const scheduleRefresh = () => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 120);
    };

    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);
    window.addEventListener('load', scheduleRefresh);
    scheduleRefresh();

    return () => {
      clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      window.removeEventListener('load', scheduleRefresh);
      mm.revert();
    };
  }, [reducedMotion]);

  return (
    <section id="projects" className="relative z-10 py-14 sm:py-24 lg:py-0">
      {/* Pinned Horizontal Exhibition for Featured Projects */}
      <div
        ref={sectionRef}
        className="relative flex flex-col justify-center overflow-hidden px-5 py-10 sm:px-10 lg:min-h-screen lg:pb-12 lg:pt-24"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-lab-cyan/70" />
            <span className="lab-eyebrow">Chamber 05 — The Exhibition</span>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold text-lab-text sm:text-5xl">
              Featured Projects
            </h2>
            <p className="font-mono text-[11px] uppercase tracking-wider text-lab-muted">
              Selected Builds
            </p>
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="mt-8 flex flex-col gap-6 sm:mt-12 sm:gap-8 lg:flex-row lg:items-stretch lg:pl-[max(2.5rem,calc((100vw-72rem)/2))] lg:pr-20"
        >
          {featuredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="lab-surface group relative flex w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-5 transition-colors hover:border-lab-cyan/45 sm:rounded-3xl sm:p-9 lg:w-[680px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 sm:gap-4">
                  <span className="truncate font-mono text-[10px] uppercase tracking-wider text-lab-cyan sm:text-[11px]">
                    0{idx + 1} / {project.category}
                  </span>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-lab-border bg-lab-bg/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-lab-muted sm:px-3 sm:text-[10px]">
                    {project.status}
                  </span>
                </div>

                {/* Visual Frame (Authentic Screenshot or Honest Blueprint Slot) */}
                <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-lab-border/80 bg-lab-bg">
                  {project.screenshot ? (
                    <img
                      src={project.screenshot}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="lab-grid-overlay flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <Layers className="h-8 w-8 text-lab-cyan/70" />
                      <p className="mt-3 font-display text-lg font-medium text-lab-text">
                        {project.title}
                      </p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                        Visual Preview Pending Real Screenshot
                      </p>
                    </div>
                  )}
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-lab-text sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-lab-muted sm:text-base">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-lab-border bg-lab-bg/70 px-2.5 py-1 font-mono text-[11px] text-lab-text/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-lab-border/70 pt-5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 font-sans text-sm font-medium text-lab-cyan transition-colors hover:text-white"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                <div className="flex items-center gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-lab-muted transition-colors hover:text-lab-text"
                    >
                      <Github className="h-4 w-4" />
                      <span>GitHub</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-lab-muted transition-colors hover:text-lab-cyan"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Additional Engineering Builds */}
      <div className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-10">
        <p className="font-mono text-[11px] uppercase tracking-ultra-wide text-lab-muted">
          Additional Engineering Builds
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {additionalProjects.map((project) => (
            <article
              key={project.slug}
              className="lab-surface flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-lab-cyan/40"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-lab-cyan">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-lab-text">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-lab-muted">
                  {project.tagline}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-lab-border/70 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-lab-cyan hover:text-white"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-lab-muted hover:text-lab-text"
                >
                  Source
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
