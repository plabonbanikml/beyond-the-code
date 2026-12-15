'use client';

const FLOATING_DOTS = [
  { left: '12%', top: '22%', size: 3, delay: '0s', duration: '7s' },
  { left: '26%', top: '68%', size: 2.5, delay: '1.4s', duration: '9s' },
  { left: '38%', top: '34%', size: 2, delay: '2.6s', duration: '8s' },
  { left: '54%', top: '18%', size: 3, delay: '0.8s', duration: '10s' },
  { left: '68%', top: '74%', size: 2.5, delay: '3.1s', duration: '8.5s' },
  { left: '82%', top: '28%', size: 3, delay: '1.9s', duration: '7.5s' },
  { left: '88%', top: '62%', size: 2, delay: '4.2s', duration: '9.5s' },
  { left: '18%', top: '84%', size: 2.5, delay: '2.2s', duration: '8s' },
  { left: '48%', top: '82%', size: 2, delay: '0.5s', duration: '11s' },
  { left: '74%', top: '44%', size: 2.5, delay: '3.7s', duration: '9s' },
];

export function LabCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-lab-bg"
    >
      {/* Breathing warm studio ambient light washes */}
      <div
        className="animate-lab-breathe absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full sm:h-[680px] sm:w-[680px]"
        style={{
          background:
            'radial-gradient(circle, rgba(212, 155, 84, 0.16) 0%, rgba(212, 155, 84, 0.04) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-lab-breathe absolute -bottom-28 -left-24 h-[420px] w-[420px] rounded-full sm:h-[620px] sm:w-[620px]"
        style={{
          animationDelay: '5s',
          background:
            'radial-gradient(circle, rgba(242, 201, 138, 0.11) 0%, rgba(212, 155, 84, 0.03) 48%, transparent 72%)',
        }}
      />

      {/* Crisp subtle architectural grid */}
      <div className="lab-grid-overlay absolute inset-0 opacity-55" />

      {/* Slowly orbiting geometric laboratory rings (pure GPU transform, zero WebGL lag) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-45">
        <svg
          viewBox="0 0 800 800"
          fill="none"
          className="animate-lab-orbit h-[620px] w-[620px] sm:h-[920px] sm:w-[920px]"
        >
          <circle
            cx="400"
            cy="400"
            r="260"
            stroke="#D49B54"
            strokeWidth="0.9"
            strokeOpacity="0.45"
            strokeDasharray="6 10"
          />
          <circle
            cx="400"
            cy="400"
            r="355"
            stroke="#F2C98A"
            strokeWidth="0.6"
            strokeOpacity="0.25"
          />
          <circle cx="660" cy="400" r="3" fill="#F2C98A" fillOpacity="0.8" />
          <circle cx="140" cy="400" r="2.2" fill="#D49B54" fillOpacity="0.65" />
        </svg>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-35">
        <svg
          viewBox="0 0 800 800"
          fill="none"
          className="animate-lab-orbit-reverse h-[520px] w-[520px] sm:h-[780px] sm:w-[780px]"
        >
          <ellipse
            cx="400"
            cy="400"
            rx="320"
            ry="130"
            transform="rotate(-22 400 400)"
            stroke="#D49B54"
            strokeWidth="0.8"
            strokeOpacity="0.4"
          />
          <ellipse
            cx="400"
            cy="400"
            rx="320"
            ry="130"
            transform="rotate(34 400 400)"
            stroke="#F2C98A"
            strokeWidth="0.6"
            strokeOpacity="0.28"
          />
          <polygon
            points="400,295 491,348 491,452 400,505 309,452 309,348"
            stroke="#D49B54"
            strokeWidth="0.7"
            strokeOpacity="0.32"
          />
        </svg>
      </div>

      {/* Lightweight floating golden dust motes */}
      {FLOATING_DOTS.map((dot, idx) => (
        <span
          key={idx}
          className="animate-lab-float absolute rounded-full bg-lab-cyan"
          style={{
            left: dot.left,
            top: dot.top,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDelay: dot.delay,
            animationDuration: dot.duration,
          }}
        />
      ))}

      {/* Soft edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 38%, rgba(10, 11, 10, 0.72) 100%)',
        }}
      />
    </div>
  );
}
