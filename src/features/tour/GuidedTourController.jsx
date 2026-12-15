'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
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
  const isMobile = window.innerWidth < 768;
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - vh
  );

  const startY = step.id === 'hero' ? 0 : Math.max(0, docTop - 24);

  const nextStep = GUIDED_TOUR_STEPS[stepIndex + 1];
  const nextEl = nextStep ? document.getElementById(nextStep.id) : null;

  let naturalEndY;
  if (nextEl) {
    const nextDocTop = window.scrollY + nextEl.getBoundingClientRect().top;
    naturalEndY = Math.max(startY, nextDocTop - vh * 0.65);
  } else {
    naturalEndY = maxScroll;
  }

  // On mobile, cap scroll distance per chamber so it drifts slowly & calmly (~38px/sec)
  // instead of racing down tall stacked sections.
  let endY = naturalEndY;
  if (isMobile) {
    const maxGentleDistance = Math.round((step.durationSec || 6) * 38);
    endY = Math.min(naturalEndY, startY + maxGentleDistance);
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
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [cancelGlide]);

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

      if (arrivalDoneRef.current) {
        const { startY, endY } = rangeRef.current;
        if (endY > startY + 12) {
          const glideT = Math.min(1, Math.max(0, (ratio - 0.14) / 0.82));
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
      setActive(true);

      const range = getSectionScrollRange(index);
      rangeRef.current = range;
      scrollToPosition(range.startY, { duration: 1.0 });

      transitionTimerRef.current = setTimeout(() => {
        rangeRef.current = getSectionScrollRange(index);
        arrivalDoneRef.current = true;
      }, 1050);

      const audio = ensureAudio();
      if (!audio) return;

      audio.pause();
      audio.src = step.audioSrc;
      audio.currentTime = 0;

      audio.onended = () => {
        cancelGlide();
        if (!activeRef.current) return;
        const nextIndex = stepIdxRef.current + 1;
        if (nextIndex < GUIDED_TOUR_STEPS.length) {
          transitionTimerRef.current = setTimeout(() => {
            if (activeRef.current) {
              playStep(nextIndex);
            }
          }, 500);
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

  return (
    <aside
      aria-label="Guided Audio Tour Controls"
      className="fixed right-4 top-16 z-50 sm:right-6 sm:top-20"
    >
      <div className="lab-glass flex items-center gap-1.5 rounded-full p-1.5 shadow-2xl shadow-black/80">
        <button
          type="button"
          onClick={togglePlayPause}
          aria-label={playing ? 'Pause audio tour' : 'Play audio tour'}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-lab-blue text-[#0A0B0A] transition-colors hover:bg-lab-cyan"
        >
          {playing ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px]" />
          )}
        </button>

        <button
          type="button"
          onClick={stopTour}
          aria-label="Close audio tour"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-lab-border bg-lab-bg/80 text-lab-muted transition-colors hover:text-lab-text"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
