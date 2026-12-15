'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LAB_CHAMBERS } from '@/config/site';
import { labAudio } from '@/lib/audio';

gsap.registerPlugin(ScrollTrigger);

const LabContext = createContext(null);

export function LabProvider({ children }) {
  const [activeChamber, setActiveChamber] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [audioStatus, setAudioStatus] = useState('idle');
  const [preloaderDone, setPreloaderDone] = useState(false);

  const pointerRef = useRef({ x: 0, y: 0 });
  const lenisRef = useRef(null);

  // Detect reduced motion & WebGL capability
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMqChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMqChange);

    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setWebglAvailable(Boolean(gl));
    } catch {
      setWebglAvailable(false);
    }

    return () => mq.removeEventListener('change', onMqChange);
  }, []);

  // Synchronize Lenis smooth scrolling with GSAP ScrollTrigger (desktop fine-pointer only;
  // mobile uses native touch momentum scrolling for butter-smooth 60-120fps performance)
  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) return undefined;
    const isTouchOrMobile =
      window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    if (isTouchOrMobile) {
      const onNativeScroll = () => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ({ progress }) => {
      setScrollProgress(progress || 0);
      ScrollTrigger.update();
    });

    const raf = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  // Fallback scroll progress listener for reduced motion
  useEffect(() => {
    if (typeof window === 'undefined' || !reducedMotion) return undefined;
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? window.scrollY / docHeight : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  // Pointer tracking for subtle 3D parallax
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Active chamber observer
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveChamber(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    LAB_CHAMBERS.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = useCallback((id, options = {}) => {
    if (typeof window === 'undefined') return;
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        offset: options.offset ?? -24,
        duration: options.duration ?? 1.25,
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToPosition = useCallback((top, options = {}) => {
    if (typeof window === 'undefined') return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(top, {
        duration: options.duration ?? 1.1,
        immediate: Boolean(options.immediate),
        force: true,
      });
      if (options.immediate) {
        ScrollTrigger.update();
      }
    } else {
      window.scrollTo({
        top,
        behavior: options.immediate ? 'auto' : 'smooth',
      });
    }
  }, []);

  const toggleAudio = useCallback(() => {
    const next = !audioEnabled;
    if (next) {
      setAudioEnabled(true);
      setAudioStatus('starting');
      labAudio.enable().then((ok) => {
        const st = labAudio.getStatus();
        setAudioStatus(
          ok
            ? `playing:t=${st.currentTime}:v=${st.volume}`
            : `error:${st.error || 'blocked'}`
        );
      });
      try {
        sessionStorage.setItem('lab-audio', 'on');
      } catch {}
    } else {
      labAudio.disable();
      setAudioEnabled(false);
      setAudioStatus('paused');
      try {
        sessionStorage.setItem('lab-audio', 'off');
      } catch {}
    }
  }, [audioEnabled]);

  useEffect(() => {
    if (!audioEnabled) return undefined;
    const id = setInterval(() => {
      const st = labAudio.getStatus();
      setAudioStatus(
        st.playing
          ? `playing:t=${st.currentTime}:v=${st.volume}:rs=${st.readyState}`
          : `stopped:t=${st.currentTime}:err=${st.error || 'none'}`
      );
    }, 600);
    return () => clearInterval(id);
  }, [audioEnabled]);

  const value = useMemo(
    () => ({
      activeChamber,
      scrollProgress,
      reducedMotion,
      webglAvailable,
      audioEnabled,
      audioStatus,
      toggleAudio,
      preloaderDone,
      setPreloaderDone,
      scrollToSection,
      scrollToPosition,
      pointerRef,
    }),
    [
      activeChamber,
      scrollProgress,
      reducedMotion,
      webglAvailable,
      audioEnabled,
      audioStatus,
      toggleAudio,
      preloaderDone,
      scrollToSection,
      scrollToPosition,
    ]
  );

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLab() {
  const ctx = useContext(LabContext);
  if (!ctx) throw new Error('useLab must be used within LabProvider');
  return ctx;
}
