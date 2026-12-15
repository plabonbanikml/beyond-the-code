'use client';

import { useEffect, useRef, useState } from 'react';
import { Code2, Image as ImageIcon } from 'lucide-react';
import { useLab } from '@/providers/LabProvider';

const ASCII_RAMP = ' .:-=+*#%@';

export function AsciiPortrait({ src, alt }) {
  const { reducedMotion } = useLab();
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [mode, setMode] = useState('ascii'); // 'ascii' | 'photo'
  const [hoverPos, setHoverPos] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let animId = null;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = src;

    img.onload = () => {
      if (cancelled || !canvasRef.current) return;

      const cols = 64;
      const rows = 80;
      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const octx = offscreen.getContext('2d', { willReadFrequently: true });

      // Center-top crop matching aspect-[4/5]
      const targetAspect = cols / rows;
      const srcAspect = img.width / img.height;
      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;

      if (srcAspect > targetAspect) {
        sw = img.height * targetAspect;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / targetAspect;
        sy = 0;
      }

      octx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const { data } = octx.getImageData(0, 0, cols, rows);

      // Precompute luminance & character grid
      const cells = new Array(cols * rows);
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const i = (y * cols + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Perceived brightness with slight contrast boost
          const lum = Math.min(
            1,
            Math.max(0, ((0.299 * r + 0.587 * g + 0.114 * b) / 255 - 0.06) * 1.18)
          );
          const charIdx = Math.min(
            ASCII_RAMP.length - 1,
            Math.floor(lum * ASCII_RAMP.length)
          );
          cells[y * cols + x] = {
            char: ASCII_RAMP[charIdx],
            lum,
            phase: (x * 0.21 + y * 0.17) % (Math.PI * 2),
          };
        }
      }

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = 400;
      const height = 500;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      const cellW = width / cols;
      const cellH = height / rows;
      const isMobileDevice = window.innerWidth < 768;
      let lastFrameTime = 0;

      const draw = (time) => {
        if (!isMobileDevice && !reducedMotion && time - lastFrameTime < 75 && time !== 0) {
          animId = requestAnimationFrame(draw);
          return;
        }
        lastFrameTime = time;

        ctx.fillStyle = '#0A0B0A';
        ctx.fillRect(0, 0, width, height);

        ctx.font = `600 ${Math.max(6.2, cellH * 1.05)}px var(--font-jetbrains-mono), monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const t = time * 0.0014;

        for (let y = 0; y < rows; y += 1) {
          for (let x = 0; x < cols; x += 1) {
            const cell = cells[y * cols + x];
            if (cell.char === ' ') continue;

            const shimmer =
              reducedMotion || isMobileDevice
                ? 0
                : Math.sin(t + cell.phase) * 0.06 * cell.lum;
            const b = Math.min(1, Math.max(0.12, cell.lum + shimmer));

            // Warm Amber -> Champagne Gold -> Warm Ivory ramp
            if (b > 0.72) {
              ctx.fillStyle = `rgba(245, 241, 232, ${0.78 + b * 0.22})`;
            } else if (b > 0.42) {
              ctx.fillStyle = `rgba(242, 201, 138, ${0.45 + b * 0.55})`;
            } else {
              ctx.fillStyle = `rgba(212, 155, 84, ${0.28 + b * 0.65})`;
            }

            ctx.fillText(
              cell.char,
              x * cellW + cellW * 0.5,
              y * cellH + cellH * 0.5
            );
          }
        }

        // Render once on mobile to eliminate continuous CPU/battery overhead
        if (!reducedMotion && !isMobileDevice && !cancelled) {
          animId = requestAnimationFrame(draw);
        }
      };

      setReady(true);
      draw(0);
    };

    return () => {
      cancelled = true;
      if (animId) cancelAnimationFrame(animId);
    };
  }, [src, reducedMotion]);

  const handlePointerMove = (e) => {
    if (!containerRef.current || mode !== 'ascii') return;
    const rect = containerRef.current.getBoundingClientRect();
    setHoverPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-lab-border/90 bg-lab-secondary/80 p-2 shadow-2xl shadow-black/70">
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoverPos(null)}
        onClick={() => setMode((m) => (m === 'ascii' ? 'photo' : 'ascii'))}
        title="Click to toggle ASCII / Photo view"
        className="relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl bg-lab-bg"
      >
        {/* Base Layer: Authentic Studio Portrait */}
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-top brightness-[0.96] contrast-[1.04]"
        />

        {/* Living ASCII Layer */}
        <canvas
          ref={canvasRef}
          aria-label="Interactive ASCII Portrait"
          className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
            mode === 'ascii' && ready ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
          style={
            mode === 'ascii' && hoverPos && !reducedMotion
              ? {
                  WebkitMaskImage: `radial-gradient(circle 88px at ${hoverPos.x}% ${hoverPos.y}%, transparent 0%, rgba(0,0,0,0.25) 55%, black 100%)`,
                  maskImage: `radial-gradient(circle 88px at ${hoverPos.x}% ${hoverPos.y}%, transparent 0%, rgba(0,0,0,0.25) 55%, black 100%)`,
                }
              : undefined
          }
        />

        {/* Warm Studio Rim Lighting & Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(242, 201, 138, 0.14) 0%, transparent 40%, transparent 68%, rgba(212, 155, 84, 0.22) 100%), linear-gradient(to top, rgba(10, 11, 10, 0.58) 0%, transparent 30%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-lab-cyan/35"
        />

        {/* Subtle Hover Hint */}
        {mode === 'ascii' && (
          <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-lab-border/80 bg-lab-bg/80 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-lab-cyan/85 backdrop-blur-md">
            Hover or tap · Beyond the Code
          </div>
        )}
      </div>

      {/* Mode Toggle Footer Bar */}
      <div className="mt-2.5 flex items-center justify-between px-2 pb-1 font-mono text-[10px] uppercase tracking-wider text-lab-muted">
        <span>UIU — CSE</span>
        <div className="inline-flex items-center rounded-lg border border-lab-border bg-lab-bg/80 p-0.5">
          <button
            type="button"
            onClick={() => setMode('ascii')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[9px] transition-colors ${
              mode === 'ascii'
                ? 'bg-lab-blue/25 text-lab-cyan'
                : 'text-lab-muted hover:text-lab-text'
            }`}
          >
            <Code2 className="h-2.5 w-2.5" />
            ASCII
          </button>
          <button
            type="button"
            onClick={() => setMode('photo')}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[9px] transition-colors ${
              mode === 'photo'
                ? 'bg-lab-blue/25 text-lab-cyan'
                : 'text-lab-muted hover:text-lab-text'
            }`}
          >
            <ImageIcon className="h-2.5 w-2.5" />
            Photo
          </button>
        </div>
      </div>
    </div>
  );
}
