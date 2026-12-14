'use client';

import { useState } from 'react';
import {
  Check,
  Copy,
  Facebook,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '@/data/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-24 px-5 pb-16 pt-16 sm:px-10 sm:pb-20 sm:pt-28 lg:pt-36"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-lab-cyan/70" />
          <span className="lab-eyebrow">Chamber 09 — The Connection</span>
        </div>

        <h2 className="mt-6 max-w-3xl font-display text-3xl font-semibold leading-tight text-lab-text sm:text-6xl">
          Let’s build and explore{' '}
          <span className="font-editorial italic font-light text-lab-cyan">
            beyond the code.
          </span>
        </h2>

        {/* 1. Cinematic Editorial Portrait Right After Headline */}
        {PROFILE.contact.outroImage && (
          <div className="lab-surface mt-8 overflow-hidden rounded-3xl p-2 shadow-2xl shadow-black/70 sm:mt-10">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-lab-bg sm:aspect-[21/9]">
              <img
                src={PROFILE.contact.outroImage}
                alt="Plabon Krishna Banik — Beyond the Code"
                className="h-full w-full object-cover object-[50%_24%] brightness-[0.9] contrast-[1.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(10, 11, 10, 0.88) 0%, rgba(10, 11, 10, 0.25) 42%, rgba(212, 155, 84, 0.08) 100%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-lab-cyan/25"
              />
              <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-end justify-between gap-3 sm:inset-x-8 sm:bottom-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-ultra-wide text-lab-cyan">
                    Beyond the Code
                  </p>
                  <p className="mt-1 font-editorial text-xl italic text-lab-text sm:text-2xl">
                    “{PROFILE.secondaryTagline}”
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-lab-muted">
                  {PROFILE.education.location}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* 2. Direct Channels & Collaboration Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Direct Channels First */}
          <div className="lab-surface flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-ultra-wide text-lab-cyan">
                Direct Channels
              </p>

              <div className="mt-5 space-y-3">
                {/* Email + Copy (shown only when configured) */}
                {PROFILE.contact.email && (
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-lab-border bg-lab-bg/70 p-4">
                    <a
                      href={`mailto:${PROFILE.contact.email}`}
                      className="flex min-w-0 items-center gap-3 text-sm text-lab-text hover:text-lab-cyan"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-lab-cyan" />
                      <span className="truncate font-mono text-xs">
                        {PROFILE.contact.email}
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-lab-border bg-lab-secondary px-2.5 py-1.5 font-mono text-[10px] text-lab-muted hover:text-lab-text"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* GitHub */}
                <a
                  href={PROFILE.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-lab-border bg-lab-bg/70 p-4 text-sm text-lab-text transition-colors hover:border-lab-cyan/50 hover:text-lab-cyan"
                >
                  <span className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-lab-cyan" />
                    <span className="font-mono text-xs">
                      github.com/plabonbanikml
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-lab-muted">
                    OPEN
                  </span>
                </a>

                {/* LinkedIn */}
                {PROFILE.contact.linkedin && (
                  <a
                    href={PROFILE.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-lab-border bg-lab-bg/70 p-4 text-sm text-lab-text transition-colors hover:border-lab-cyan/50 hover:text-lab-cyan"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-lab-cyan" />
                      <span className="font-mono text-xs">
                        linkedin.com/in/plabonbanikml
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-lab-muted">
                      OPEN
                    </span>
                  </a>
                )}

                {/* Facebook */}
                {PROFILE.contact.facebook && (
                  <a
                    href={PROFILE.contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-lab-border bg-lab-bg/70 p-4 text-sm text-lab-text transition-colors hover:border-lab-cyan/50 hover:text-lab-cyan"
                  >
                    <span className="flex items-center gap-3">
                      <Facebook className="h-4 w-4 text-lab-cyan" />
                      <span className="font-mono text-xs">
                        facebook.com/plabonbanikml
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-lab-muted">
                      OPEN
                    </span>
                  </a>
                )}

                {/* Downloadable CV (when PDF is added) */}
                {PROFILE.contact.cvUrl && (
                  <a
                    href={PROFILE.contact.cvUrl}
                    download
                    className="flex items-center justify-between rounded-2xl border border-lab-blue/50 bg-lab-blue/15 p-4 text-sm text-lab-text transition-colors hover:bg-lab-blue/25"
                  >
                    <span className="flex items-center gap-3">
                      <FileDown className="h-4 w-4 text-lab-cyan" />
                      <span className="font-mono text-xs">Download CV (PDF)</span>
                    </span>
                    <span className="font-mono text-[10px] text-lab-cyan">
                      PDF
                    </span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Invitations */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {PROFILE.contact.invitations.map((inv) => (
              <div
                key={inv.title}
                className="lab-surface flex flex-col justify-center rounded-3xl p-6 sm:p-7"
              >
                <h3 className="font-display text-lg font-semibold text-lab-text">
                  {inv.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-lab-muted">
                  {inv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
