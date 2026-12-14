'use client';

import { useState } from 'react';
import {
  Award,
  Compass,
  Home,
  Layers,
  Send,
  X,
} from 'lucide-react';
import { LAB_CHAMBERS, SITE_CONFIG } from '@/config/site';
import { useLab } from '@/providers/LabProvider';
import { MagneticButton } from '@/components/ui/MagneticButton';

const MOBILE_DOCK_ITEMS = [
  { id: 'hero', label: 'Home', icon: Home },
  { id: 'projects', label: 'Projects', icon: Layers },
  { id: 'achievements', label: 'Certificates', icon: Award },
  { id: 'contact', label: 'Contact', icon: Send },
];

export function FloatingNav() {
  const { activeChamber, scrollProgress, scrollToSection } = useLab();
  const [chambersOpen, setChambersOpen] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const primaryItems = LAB_CHAMBERS.filter((c) => c.showInPrimaryNav);
  const secondaryItems = LAB_CHAMBERS.filter((c) => !c.showInPrimaryNav);

  const handleNav = (id) => {
    scrollToSection(id);
    setChambersOpen(false);
    setMobileSheetOpen(false);
  };

  const activeChamberMeta =
    LAB_CHAMBERS.find((c) => c.id === activeChamber) || LAB_CHAMBERS[0];

  return (
    <>
      {/* Top Floating Bar (Full nav on desktop, minimal brand pill on mobile) */}
      <header className="fixed inset-x-0 top-3 z-40 px-4 sm:top-4 sm:px-6">
        <nav
          aria-label="Primary Laboratory Navigation"
          className="lab-glass relative mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 shadow-lg shadow-black/40 sm:px-6"
        >
          {/* Scroll progress hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] overflow-hidden rounded-full bg-lab-border/40"
          >
            <div
              className="h-full bg-gradient-to-r from-lab-blue via-lab-cyan to-lab-blue transition-[width] duration-150"
              style={{
                width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%`,
              }}
            />
          </div>

          {/* Brand Identity — Full Name Only */}
          <button
            type="button"
            onClick={() => handleNav('hero')}
            className="truncate whitespace-nowrap text-left font-display text-[11px] font-semibold tracking-[0.14em] text-lab-text transition-colors hover:text-lab-cyan sm:text-sm sm:tracking-[0.16em]"
          >
            {SITE_CONFIG.name}
          </button>

          {/* Mobile Active Chamber Pill */}
          <span className="font-mono text-[10px] uppercase tracking-wider text-lab-cyan/85 md:hidden">
            {activeChamberMeta.index} · {activeChamberMeta.navLabel}
          </span>

          {/* Desktop Primary Links */}
          <div className="hidden items-center gap-1 md:flex">
            {primaryItems.map((item) => {
              const isActive = activeChamber === item.id;
              return (
                <MagneticButton
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative rounded-xl px-3.5 py-2 font-sans text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'bg-lab-blue/15 text-lab-text'
                      : 'text-lab-muted hover:text-lab-text'
                  }`}
                >
                  {item.navLabel}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-px bg-lab-cyan" />
                  )}
                </MagneticButton>
              );
            })}

            {/* Desktop Chambers Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setChambersOpen((v) => !v)}
                aria-expanded={chambersOpen}
                className="flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-lab-muted transition-colors hover:bg-lab-surface/60 hover:text-lab-cyan"
              >
                <Compass className="h-3.5 w-3.5" />
                Chambers
              </button>

              {chambersOpen && (
                <div className="lab-glass absolute right-0 mt-3 w-56 rounded-2xl p-2 shadow-2xl shadow-black/70">
                  {secondaryItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        activeChamber === item.id
                          ? 'bg-lab-blue/15 text-lab-cyan'
                          : 'text-lab-muted hover:bg-lab-surface/70 hover:text-lab-text'
                      }`}
                    >
                      <span>{item.navLabel}</span>
                      <span className="font-mono text-[10px] opacity-60">
                        {item.index}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile App-Style Bottom Sheet (All Chambers) */}
      {mobileSheetOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={() => setMobileSheetOpen(false)}
        >
          <div
            className="lab-glass fixed inset-x-3 bottom-[80px] rounded-3xl p-4 shadow-2xl shadow-black/80"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="font-mono text-[10px] uppercase tracking-ultra-wide text-lab-cyan">
                All Chambers
              </span>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close chambers menu"
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-lab-border bg-lab-bg/70 text-lab-muted"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {LAB_CHAMBERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    activeChamber === item.id
                      ? 'border border-lab-cyan/40 bg-lab-blue/20 text-lab-cyan'
                      : 'border border-lab-border/60 bg-lab-bg/60 text-lab-muted hover:text-lab-text'
                  }`}
                >
                  <span>{item.navLabel}</span>
                  <span className="font-mono text-[10px] opacity-60">
                    {item.index}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile App-Style Flush Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed inset-x-0 bottom-0 z-50 md:hidden"
      >
        <div className="lab-glass grid w-full grid-cols-5 items-center gap-1 border-x-0 border-b-0 border-t border-lab-border/90 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-12px_32px_rgba(0,0,0,0.75)]">
          {MOBILE_DOCK_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeChamber === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`relative flex flex-col items-center justify-center gap-1.5 rounded-xl py-2.5 transition-colors ${
                  isActive
                    ? 'bg-lab-blue/20 text-lab-cyan'
                    : 'text-lab-muted hover:text-lab-text'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="font-sans text-[11px] font-medium leading-none">
                  {label}
                </span>
                {isActive && (
                  <span className="absolute bottom-1 h-0.5 w-6 rounded-full bg-lab-cyan" />
                )}
              </button>
            );
          })}

          {/* Chambers Bottom Sheet Trigger */}
          <button
            type="button"
            onClick={() => setMobileSheetOpen((v) => !v)}
            aria-expanded={mobileSheetOpen}
            className={`relative flex flex-col items-center justify-center gap-1.5 rounded-xl py-2.5 transition-colors ${
              mobileSheetOpen
                ? 'bg-lab-blue/20 text-lab-cyan'
                : 'text-lab-muted hover:text-lab-text'
            }`}
          >
            <Compass className="h-5 w-5" />
            <span className="font-sans text-[11px] font-medium leading-none">
              More
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
