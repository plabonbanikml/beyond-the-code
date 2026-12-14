'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { GUIDED_TOUR_STEPS } from '@/data/tour';
import { useLab } from '@/providers/LabProvider';

function getSectionScrollRange(stepIndex) {
  if (typeof window === 'undefined') return { startY: 0, endY: 0 };
  const step = GUIDED_TOUR_STEPS[stepIndex];
  if (!step) return { startY: 0, endY: 0 };

  const el = document.getElementById(step.id);
  if (!el) return { startY: 0, endY: 0 };

  const rect = el.getBoundingClientRect();
  const docTop = window.scrollY + rect.top;
  const vh = window.innerHeight;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - vh
  );

  const startY = step.id === 'hero' ? 0 : Math.max(0, docTop - 24);

  // Use the next section's actual document position so GSAP pin-spacers (#projects) are 100% covered
  const nextStep = GUIDED_TOUR_STEPS[stepIndex + 1];
  const nextEl = nextStep ? document.getElementById(nextStep.id) : null;

  let endY;
  if (nextEl) {
    const nextDocTop = window.scrollY + nextEl.getBoundingClientRect().top;
    // Glide all the way through this chamber (stopping cleanly just before the next chamber)
    endY = Math.max(startY, nextDocTop - vh * 0.65);
  } else {
    endY = maxScroll;
  }

  return {
    startY: Math.min(startY, maxScroll),
    endY: Math.min(Math.max(startY, endY), maxScroll),
  };
}

export function GuidedTourController() {
  const { scrollToPosition } = useLab();
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef(null);
  const stepIdxRef = useRef(0);
  const activeRef = useRef(false);
  const transitionTimerRef = useRef(null);
  const glideRafRef = useRef(null);
  const rangeRef = useRef({ startY: 0, endY: 0 });
  const arrivalDoneRef = useRef(false);

  const cancelGlide = useCallback(() => {
    if (glideRafRef.current) {
      cancelAnimationFrame(glideRafRef.current);
      glideRafRef.current = null;
    }
  }, []);

  const ensureAudio = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioRef.current) {
      const el = new Audio();
      el.preload = 'auto';
      el.volume = 0.92;
      audioRef.current = el;
    }
    return audioRef.current;
  }, []);

  const stopTour = useCallback(() => {
    clearTimeout(transitionTimerRef.current);
    cancelGlide();
    activeRef.current = false;
    setActive(false);
    setPlaying(false);
    setProgress(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [cancelGlide]);

  // Continuously glide through the current section in sync with audio playback
  const startGlideLoop = useCallback(() => {
    cancelGlide();

    const tick = () => {
      const audio = audioRef.current;
      if (!activeRef.current || !audio || audio.paused) return;

      const duration =
        audio.duration && Number.isFinite(audio.duration)
          ? audio.duration
          : GUIDED_TOUR_STEPS[stepIdxRef.current]?.durationSec || 6;

      const ratio = Math.min(1, Math.max(0, audio.currentTime / duration));
      setProgress(ratio * 100);

      // After initial smooth arrival (~0.9s), glide smoothly across the section's range
      if (arrivalDoneRef.current) {
        const { startY, endY } = rangeRef.current;
        if (endY > startY + 12) {
          // Remap ratio [0.12..0.95] -> [0..1] for cinematic ease-in-out glide
          const glideT = Math.min(1, Math.max(0, (ratio - 0.12) / 0.83));
          const eased =
            glideT < 0.5
              ? 2 * glideT * glideT
              : 1 - Math.pow(-2 * glideT + 2, 2) / 2;
          const targetY = startY + (endY - startY) * eased;
          scrollToPosition(targetY, { immediate: true });
        }
      }

      glideRafRef.current = requestAnimationFrame(tick);
    };

    glideRafRef.current = requestAnimationFrame(tick);
  }, [cancelGlide, scrollToPosition]);

  const playStep = useCallback(
    (index) => {
      clearTimeout(transitionTimerRef.current);
      cancelGlide();

      if (index < 0 || index >= GUIDED_TOUR_STEPS.length) {
        stopTour();
        return;
      }

      const step = GUIDED_TOUR_STEPS[index];
      stepIdxRef.current = index;
      activeRef.current = true;
      arrivalDoneRef.current = false;
      setStepIdx(index);
      setActive(true);
      setProgress(0);

      // Compute full scroll range & smoothly glide to section entrance
      const range = getSectionScrollRange(index);
      rangeRef.current = range;
      scrollToPosition(range.startY, { duration: 0.9 });

      transitionTimerRef.current = setTimeout(() => {
        rangeRef.current = getSectionScrollRange(index);
        arrivalDoneRef.current = true;
      }, 950);

      const audio = ensureAudio();
      if (!audio) return;

      audio.pause();
      audio.src = step.audioSrc;
      audio.currentTime = 0;

      audio.onended = () => {
        cancelGlide();
        setProgress(100);
        if (!activeRef.current) return;
        const nextIndex = stepIdxRef.current + 1;
        if (nextIndex < GUIDED_TOUR_STEPS.length) {
          transitionTimerRef.current = setTimeout(() => {
            if (activeRef.current) {
              playStep(nextIndex);
            }
          }, 450);
        } else {
          transitionTimerRef.current = setTimeout(() => {
            stopTour();
          }, 1200);
        }
      };

      audio
        .play()
        .then(() => {
          setPlaying(true);
          startGlideLoop();
        })
        .catch(() => setPlaying(false));
    },
    [cancelGlide, ensureAudio, scrollToPosition, startGlideLoop, stopTour]
  );

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      clearTimeout(transitionTimerRef.current);
      cancelGlide();
      audio.pause();
      setPlaying(false);
    } else {
      arrivalDoneRef.current = true;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          startGlideLoop();
        })
        .catch(() => {});
    }
  }, [cancelGlide, playing, startGlideLoop]);

  useEffect(() => {
    const onStart = () => {
      playStep(0);
    };
    window.addEventListener('lab:start-tour', onStart);
    return () => {
      window.removeEventListener('lab:start-tour', onStart);
      clearTimeout(transitionTimerRef.current);
      cancelGlide();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [cancelGlide, playStep]);

  if (!active) return null;

  const currentStep = GUIDED_TOUR_STEPS[stepIdx] || GUIDED_TOUR_STEPS[0];

  return (
    <aside
      aria-label="Guided Audio Tour"
      className="fixed inset-x-3 bottom-20 z-50 mx-auto max-w-2xl md:bottom-6"
    >
      <div className="lab-glass relative overflow-hidden rounded-2xl px-4 py-3.5 shadow-2xl shadow-black/80 sm:px-5">
        {/* Audio progress bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-lab-border/50"
        >
          <div
            className="h-full bg-gradient-to-r from-lab-blue to-lab-cyan transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-lab-cyan">
              <Headphones className="h-3.5 w-3.5 shrink-0" />
              <span>
                Guided Tour · {currentStep.index}/10 — {currentStep.title}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-lab-text/95 sm:text-sm">
              “{currentStep.caption}”
            </p>
          </div>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => playStep(Math.max(0, stepIdx - 1))}
              disabled={stepIdx === 0}
              aria-label="Previous chamber"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-lab-border bg-lab-bg/70 text-lab-muted transition-colors hover:text-lab-text disabled:opacity-35"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={togglePlayPause}
              aria-label={playing ? 'Pause tour' : 'Resume tour'}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-lab-blue text-[#0A0B0A] transition-colors hover:bg-lab-cyan"
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => playStep(stepIdx + 1)}
              disabled={stepIdx >= GUIDED_TOUR_STEPS.length - 1}
              aria-label="Next chamber"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-lab-border bg-lab-bg/70 text-lab-muted transition-colors hover:text-lab-text disabled:opacity-35"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={stopTour}
              aria-label="Close guided tour"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-lab-border bg-lab-bg/70 text-lab-muted transition-colors hover:text-lab-text"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
