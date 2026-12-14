'use client';

import { useState } from 'react';
import { BookOpen, FlaskConical, ExternalLink } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import {
  PREPRINTS,
  PUBLICATIONS,
  RESEARCH_STATIONS,
  RESEARCH_STATUS_META,
} from '@/data/research';

export function ResearchSection() {
  const [activeStationId, setActiveStationId] = useState(RESEARCH_STATIONS[0].id);
  const activeStation =
    RESEARCH_STATIONS.find((s) => s.id === activeStationId) ||
    RESEARCH_STATIONS[0];
  const statusMeta =
    RESEARCH_STATUS_META[activeStation.status] ||
    RESEARCH_STATUS_META['Research Interest'];

  return (
    <section
      id="research"
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-10 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-lab-cyan/70" />
          <span className="lab-eyebrow">Chamber 06 — The Exploration Lab</span>
        </div>

        <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-lab-text sm:text-5xl">
              Research Directions
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-lab-muted sm:text-base">
              Studying calibration, interpretability, and robustness under class
              imbalance, label noise, and distribution shift.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {PROFILE.researchDirections.map((dir) => (
                <span
                  key={dir}
                  className="rounded-full border border-lab-border bg-lab-secondary/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-lab-text/85"
                >
                  {dir}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Research Stations */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Station Selector Rail */}
          <div className="space-y-3 lg:col-span-4">
            {RESEARCH_STATIONS.map((station) => {
              const isSelected = station.id === activeStation.id;
              return (
                <button
                  key={station.id}
                  type="button"
                  onClick={() => setActiveStationId(station.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    isSelected
                      ? 'border-lab-cyan/60 bg-lab-surface/90 shadow-cyan-glow'
                      : 'border-lab-border bg-lab-secondary/50 hover:border-lab-blue/50'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-lab-cyan">
                    <span>{station.code}</span>
                    <span className="text-lab-muted">{station.status}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-medium text-lab-text">
                    {station.title}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Active Research Station Workbench */}
          <div className="lab-surface rounded-3xl p-7 sm:p-9 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-lab-cyan">
                <FlaskConical className="h-4 w-4" />
                <span>Station {activeStation.code}</span>
              </div>
              <span
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${statusMeta.tone}`}
              >
                {statusMeta.badge}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-semibold text-lab-text sm:text-3xl">
              {activeStation.title}
            </h3>

            <div className="mt-8 space-y-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-ultra-wide text-lab-muted">
                  Core Research Question
                </p>
                <p className="mt-2 font-editorial text-2xl italic leading-snug text-lab-text/95">
                  “{activeStation.question}”
                </p>
              </div>

              <div className="lab-divider" />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-lab-cyan">
                    Proposed Methodology
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-lab-muted">
                    {activeStation.methodology}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-lab-cyan">
                    Research Notes
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-lab-muted">
                    {activeStation.notes}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-lab-border/70 pt-5">
                <div className="flex flex-wrap gap-2">
                  {activeStation.directions.map((d) => (
                    <span
                      key={d}
                      className="rounded-md border border-lab-border bg-lab-bg/70 px-2.5 py-1 font-mono text-[10px] text-lab-text/85"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <a
                  href={activeStation.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-lab-cyan hover:text-white"
                >
                  <span>Research Repositories</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Preprints & Publications Archive */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="lab-surface rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-lab-cyan">
              <BookOpen className="h-4 w-4" />
              <span>Preprints & Working Manuscripts</span>
            </div>
            {PREPRINTS.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {PREPRINTS.map((item) => (
                  <li key={item.id} className="text-sm text-lab-text">
                    {item.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-lab-muted">
                Exploratory manuscripts in preparation.
              </p>
            )}
          </div>

          <div className="lab-surface rounded-2xl p-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-lab-cyan">
              <BookOpen className="h-4 w-4" />
              <span>Peer-Reviewed Publications</span>
            </div>
            {PUBLICATIONS.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {PUBLICATIONS.map((item) => (
                  <li key={item.id} className="text-sm text-lab-text">
                    {item.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-lab-muted">
                Forthcoming conference and journal publications.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
