'use client';

import { useState } from 'react';
import { Award, ExternalLink, FileText, ShieldCheck, X } from 'lucide-react';
import { ACHIEVEMENTS, CREDLY_PROFILE_URL } from '@/data/achievements';

export function AchievementsSection() {
  const [selected, setSelected] = useState(null);

  const categories = [...new Set(ACHIEVEMENTS.map((a) => a.category))];

  return (
    <section
      id="achievements"
      className="relative z-10 scroll-mt-24 px-5 py-16 sm:px-10 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-lab-cyan/70" />
              <span className="lab-eyebrow">Chamber 07 — The Milestones</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-semibold text-lab-text sm:text-5xl">
              Certificates & Achievements
            </h2>
            <p className="mt-3 max-w-xl text-sm text-lab-muted sm:text-base">
              Verified certifications and Credly digital badges.
            </p>
          </div>

          {CREDLY_PROFILE_URL && (
            <a
              href={CREDLY_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-secondary/80 px-5 py-2.5 font-mono text-xs text-lab-text transition-colors hover:border-lab-cyan/50 hover:text-lab-cyan"
            >
              <ShieldCheck className="h-4 w-4 text-lab-cyan" />
              <span>Verified Credly Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        {ACHIEVEMENTS.length === 0 ? (
          <div className="lab-surface mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-lab-border bg-lab-bg text-lab-cyan">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-medium text-lab-text">
                  Verified Credentials Archive
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-lab-muted">
                  Only verified certificates, academic honors, and credentials are
                  exhibited here.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 space-y-14">
            {categories.map((cat) => {
              const catItems = ACHIEVEMENTS.filter((a) => a.category === cat);
              const gridCols =
                catItems.length === 4
                  ? 'md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3';
              return (
              <div key={cat}>
                <div className="flex items-center gap-3">
                  <p className="font-mono text-xs uppercase tracking-ultra-wide text-lab-cyan">
                    {cat}
                  </p>
                  <span className="h-px flex-1 bg-lab-border/60" />
                </div>

                <div className={`mt-6 grid gap-6 ${gridCols}`}>
                  {catItems.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => setSelected(item)}
                      className="lab-surface group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all hover:border-lab-cyan/50 hover:shadow-cyan-glow"
                    >
                      <div>
                        {item.image ? (
                          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-lab-border/80 bg-[#F5F1E8] p-4">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                        ) : (
                          <div className="lab-grid-overlay relative flex aspect-[16/9] flex-col items-center justify-center rounded-xl border border-lab-border/80 bg-lab-bg/90 p-5 text-center">
                            {item.tag && (
                              <span
                                className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                                  item.tag === 'HackerRank'
                                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                                    : 'border-lab-cyan/35 bg-lab-blue/15 text-lab-cyan'
                                }`}
                              >
                                {item.tag}
                              </span>
                            )}
                            <Award className="h-8 w-8 text-lab-cyan/85 transition-transform duration-300 group-hover:scale-110" />
                            <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-lab-cyan">
                              Verified Certificate PDF
                            </p>
                            {item.credentialId && (
                              <p className="mt-1 max-w-full truncate font-mono text-[10px] text-lab-muted">
                                ID: {item.credentialId}
                              </p>
                            )}
                          </div>
                        )}

                        <p className="mt-4 font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                          {item.issuer} · {item.date}
                        </p>
                        <h3 className="mt-1.5 font-display text-lg font-medium leading-snug text-lab-text group-hover:text-lab-cyan">
                          {item.title}
                        </h3>
                        {item.summary && (
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-lab-muted">
                            {item.summary}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-lab-border/70 pt-3.5 font-mono text-[11px]">
                        <span className="text-lab-cyan/90">Inspect Credential</span>
                        <ExternalLink className="h-3.5 w-3.5 text-lab-muted transition-colors group-hover:text-lab-cyan" />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Full-Screen Inspection Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="lab-surface relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-lab-border bg-lab-bg text-lab-muted hover:text-lab-text"
            >
              <X className="h-4 w-4" />
            </button>

            {selected.image && (
              <div className="flex max-h-[420px] items-center justify-center overflow-hidden rounded-2xl border border-lab-border bg-[#F5F1E8] p-6">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="max-h-[360px] w-auto object-contain"
                />
              </div>
            )}

            {selected.pdfUrl && !selected.image && (
              <div className="overflow-hidden rounded-2xl border border-lab-border bg-lab-bg">
                <iframe
                  src={selected.pdfUrl}
                  title={selected.title}
                  className="h-[420px] w-full"
                />
              </div>
            )}

            <h3 className="mt-5 font-display text-2xl font-semibold text-lab-text">
              {selected.title}
            </h3>
            <p className="mt-1 font-mono text-xs text-lab-cyan">
              {selected.issuer} · {selected.date}
            </p>
            {selected.credentialId && (
              <p className="mt-2 font-mono text-xs text-lab-muted">
                Credential ID: {selected.credentialId}
              </p>
            )}
            {selected.summary && (
              <p className="mt-3 text-sm leading-relaxed text-lab-muted">
                {selected.summary}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              {selected.verificationUrl && (
                <a
                  href={selected.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-lab-blue px-5 py-2.5 text-xs font-semibold text-[#0A0B0A] hover:bg-lab-cyan"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {selected.pdfUrl && (
                <a
                  href={selected.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-lab-border bg-lab-secondary px-5 py-2.5 text-xs font-medium text-lab-text hover:border-lab-cyan/50 hover:text-lab-cyan"
                >
                  <FileText className="h-3.5 w-3.5 text-lab-cyan" />
                  <span>Open Certificate PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
