import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = 1850;
    const start = performance.now();
    let rafId = 0;
    let holdTimer: number | undefined;
    let exitTimer: number | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      // Smooth ease-out-cubic progression
      const eased = 1 - Math.pow(1 - raw, 2.2);
      setProgress(eased * 100);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        holdTimer = window.setTimeout(() => {
          setExiting(true);
          exitTimer = window.setTimeout(() => {
            onComplete();
          }, 560);
        }, 360);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const statusText =
    progress < 45
      ? 'loading the system'
      : progress < 86
      ? 'wiring the sensors'
      : 'ready';

  const topClip = Math.max(0, 100 - progress);

  return (
    <div
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#070606] transition-all duration-500 ease-out ${
        exiting ? 'pointer-events-none scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      {/* Centered warm fiery glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 35% at 50% 50%, rgba(255, 72, 0, 0.28) 0%, rgba(190, 32, 0, 0.12) 45%, rgba(7, 6, 6, 0) 78%)',
        }}
      />

      <div className="relative flex flex-col items-center px-6">
        <div className="relative inline-block select-none">
          {/* Bottom layer: hollow dim outline */}
          <span
            className="font-display text-stroke-white-dim block whitespace-nowrap leading-[0.9] tracking-[0.02em]"
            style={{ fontSize: 'clamp(4.2rem, 15vw, 12.5rem)' }}
          >
            {PROFILE.firstName}
          </span>

          {/* Top layer: clipped white->amber->orange fill */}
          <span
            aria-hidden="true"
            className="font-display text-fire-gradient absolute inset-0 block whitespace-nowrap leading-[0.9] tracking-[0.02em]"
            style={{
              fontSize: 'clamp(4.2rem, 15vw, 12.5rem)',
              clipPath: `inset(${topClip}% 0 0 0)`,
              filter: 'drop-shadow(0 0 28px rgba(255, 77, 0, 0.35))',
            }}
          >
            {PROFILE.firstName}
          </span>

          {/* Synchronized fiery red-orange horizontal laser line */}
          {progress > 0 && progress < 99.6 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 -right-8 h-[3px] rounded-full"
              style={{
                top: `${topClip}%`,
                transform: 'translateY(-50%)',
                background:
                  'linear-gradient(90deg, rgba(255,40,0,0) 0%, rgba(255,60,0,0.95) 14%, #fff3d1 50%, rgba(255,60,0,0.95) 86%, rgba(255,40,0,0) 100%)',
                boxShadow:
                  '0 0 18px 4px rgba(255, 68, 0, 0.85), 0 0 42px 10px rgba(255, 38, 0, 0.45)',
              }}
            />
          )}
        </div>

        {/* Status mono label */}
        <p className="font-mono-label mt-6 text-[11px] tracking-[0.22em] text-[#a59d98] lowercase">
          {statusText}
        </p>
      </div>
    </div>
  );
}
