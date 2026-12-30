import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  seed: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  targetAlter: boolean;
  startTime: number;
  duration: number;
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [alterMode, setAlterMode] = useState(false);

  const alterModeRef = useRef(false);
  const trailRef = useRef<TrailPoint[]>([]);
  const shockRef = useRef<Shockwave | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const normalImg = new Image();
    const alterImg = new Image();
    let normalLoaded = false;
    let alterLoaded = false;

    normalImg.src = '/images/hero-normal.png';
    alterImg.src = '/images/hero-alter.png';

    normalImg.onload = () => {
      normalLoaded = true;
    };
    alterImg.onload = () => {
      alterLoaded = true;
    };

    // Offscreen canvas to compose organic masked alter layer cleanly
    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d');

    const resize = () => {
      const box = containerRef.current;
      if (!box) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = box.clientWidth;
      const h = box.clientHeight;
      if (w === 0 || h === 0) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      off.width = canvas.width;
      off.height = canvas.height;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (offCtx) offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawCoverContain = (
      targetCtx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      w: number,
      h: number
    ) => {
      const ratio = img.naturalWidth / Math.max(img.naturalHeight, 1);
      // Fit height while keeping bottom anchored
      let drawH = h * 0.99;
      let drawW = drawH * ratio;
      if (drawW > w * 1.15) {
        drawW = w * 1.15;
        drawH = drawW / ratio;
      }
      const dx = (w - drawW) / 2;
      const dy = h - drawH;
      targetCtx.drawImage(img, dx, dy, drawW, drawH);
    };

    const traceOrganicBlob = (
      targetCtx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      r: number,
      seed: number,
      time: number
    ) => {
      const steps = 16;
      targetCtx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const angle = (i / steps) * Math.PI * 2;
        const wobble =
          1 +
          0.16 * Math.sin(angle * 3 + seed + time * 0.004) +
          0.1 * Math.cos(angle * 5 - seed * 1.7 + time * 0.003);
        const px = cx + Math.cos(angle) * r * wobble;
        const py = cy + Math.sin(angle) * r * wobble;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.closePath();
    };

    let rafId = 0;
    const render = (now: number) => {
      const box = containerRef.current;
      if (box && offCtx) {
        const w = box.clientWidth;
        const h = box.clientHeight;
        ctx.clearRect(0, 0, w, h);

        const shock = shockRef.current;
        let shockProgress = 1;
        if (shock) {
          shockProgress = Math.min((now - shock.startTime) / shock.duration, 1);
          const eased = 1 - Math.pow(1 - shockProgress, 3);
          shock.radius = shock.maxRadius * eased;
          if (shockProgress >= 1) {
            alterModeRef.current = shock.targetAlter;
            setAlterMode(shock.targetAlter);
            shockRef.current = null;
          }
        }

        const baseIsAlter = alterModeRef.current;
        const baseImg = baseIsAlter ? alterImg : normalImg;
        const revealImg = baseIsAlter ? normalImg : alterImg;
        const baseReady = baseIsAlter ? alterLoaded : normalLoaded;
        const revealReady = baseIsAlter ? normalLoaded : alterLoaded;

        if (baseReady) {
          drawCoverContain(ctx, baseImg, w, h);
        }

        // Update decaying hover trail
        const trail = trailRef.current;
        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].alpha -= 0.022;
          trail[i].radius *= 0.992;
          if (trail[i].alpha <= 0.02 || trail[i].radius < 8) {
            trail.splice(i, 1);
          }
        }

        const activeShock = shockRef.current;
        const hasMask = trail.length > 0 || activeShock !== null;

        if (revealReady && hasMask) {
          offCtx.clearRect(0, 0, w, h);
          offCtx.save();
          offCtx.globalCompositeOperation = 'source-over';

          if (activeShock) {
            offCtx.beginPath();
            offCtx.arc(activeShock.x, activeShock.y, activeShock.radius, 0, Math.PI * 2);
            offCtx.fillStyle = '#fff';
            offCtx.fill();
          }

          for (let i = 0; i < trail.length; i++) {
            const p = trail[i];
            offCtx.globalAlpha = Math.min(1, p.alpha * 1.35);
            traceOrganicBlob(offCtx, p.x, p.y, p.radius, p.seed, now);
            offCtx.fillStyle = '#fff';
            offCtx.fill();
          }

          offCtx.globalAlpha = 1;
          offCtx.globalCompositeOperation = 'source-in';
          drawCoverContain(offCtx, revealImg, w, h);
          offCtx.restore();

          // Draw clipped reveal layer
          ctx.drawImage(off, 0, 0, w, h);

          // Draw glowing fiery red-orange plasma rim around hover trail blobs
          if (trail.length > 0) {
            ctx.save();
            ctx.shadowColor = '#ff3b00';
            ctx.shadowBlur = 22;
            ctx.lineWidth = 2.4;
            for (let i = 0; i < trail.length; i++) {
              const p = trail[i];
              ctx.strokeStyle = `rgba(255, 110, 40, ${Math.min(0.85, p.alpha * 0.95)})`;
              traceOrganicBlob(ctx, p.x, p.y, p.radius, p.seed, now);
              ctx.stroke();
            }
            ctx.restore();
          }

          // Fiery shockwave ring during click toggle
          if (activeShock) {
            ctx.save();
            const fade = Math.max(0, 1 - shockProgress * 0.7);
            ctx.shadowColor = '#ff3b00';
            ctx.shadowBlur = 36;
            ctx.strokeStyle = `rgba(255, 145, 70, ${fade})`;
            ctx.lineWidth = 5 * (1 - shockProgress * 0.5);
            ctx.beginPath();
            ctx.arc(activeShock.x, activeShock.y, activeShock.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
        }

        // Subtle aura glow when in alter mode
        if (baseIsAlter && alterLoaded) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          const grad = ctx.createRadialGradient(
            w * 0.5,
            h * 0.52,
            w * 0.08,
            w * 0.5,
            h * 0.52,
            w * 0.55
          );
          grad.addColorStop(0, 'rgba(255, 68, 0, 0.14)');
          grad.addColorStop(1, 'rgba(255, 30, 0, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const prev = mouseRef.current;
    const dist = Math.hypot(x - prev.x, y - prev.y);
    mouseRef.current = { x, y, active: true };

    if (!prev.active || dist > 10) {
      trailRef.current.push({
        x,
        y,
        radius: 62 + Math.random() * 18,
        alpha: 0.92,
        seed: Math.random() * Math.PI * 2,
      });
      if (trailRef.current.length > 18) {
        trailRef.current.shift();
      }
    }
  };

  const handlePointerLeave = () => {
    mouseRef.current.active = false;
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const maxRadius = Math.hypot(rect.width, rect.height) * 1.05;
    shockRef.current = {
      x,
      y,
      radius: 0,
      maxRadius,
      targetAlter: !alterModeRef.current,
      startTime: performance.now(),
      duration: 620,
    };
    trailRef.current = [];
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-end overflow-hidden bg-[#070606] pt-24"
    >
      {/* Dramatic red-orange radial backdrop behind portrait */}
      <div
        aria-hidden="true"
        className="hero-radial-glow pointer-events-none absolute inset-0"
      />

      {/* Giant ambient soft bottom vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#070606] via-[#070606]/70 to-transparent"
      />

      {/* Giant YOUSSEF headline layer */}
      <div className="pointer-events-none absolute inset-x-0 top-[15%] z-10 flex flex-col items-center px-3 md:top-[14%]">
        <div className="relative w-full max-w-[1440px]">
          <span
            className="font-editorial absolute -top-8 left-[3%] block text-[clamp(2rem,4.2vw,3.8rem)] leading-none text-[#ff4d00] md:-top-11"
            style={{ textShadow: '0 0 28px rgba(255,77,0,0.45)' }}
          >
            Hi, I&apos;m
          </span>
          <h1
            className="font-display w-full select-none text-center text-[#f5f5f5]"
            style={{
              fontSize: 'clamp(5.4rem, 21.5vw, 22.5rem)',
              lineHeight: 0.84,
              letterSpacing: '0.01em',
            }}
          >
            {PROFILE.firstName}
          </h1>
        </div>
      </div>

      {/* Left Callout */}
      <div className="pointer-events-none absolute left-[6%] top-[53%] z-30 hidden items-center gap-3 md:flex lg:left-[12%]">
        <div className="text-left">
          <p className="font-mono-label text-[11px] text-[#a59d98]">Full-stack</p>
          <p className="text-[13px] font-semibold tracking-tight text-white">developer</p>
        </div>
        <div className="flex items-center">
          <span className="h-px w-12 bg-gradient-to-r from-white/20 to-[#ff4d00]/80 lg:w-20" />
          <span className="animate-pulse-glow h-2 w-2 rounded-full bg-[#ff4d00]" />
        </div>
      </div>

      {/* Right Callout */}
      <div className="pointer-events-none absolute right-[6%] top-[55%] z-30 hidden items-center gap-3 md:flex lg:right-[11%]">
        <div className="flex items-center">
          <span className="animate-pulse-glow h-2 w-2 rounded-full bg-[#ff4d00]" />
          <span className="h-px w-12 bg-gradient-to-l from-white/20 to-[#ff4d00]/80 lg:w-20" />
        </div>
        <div className="text-right">
          <p className="font-mono-label text-[11px] text-[#a59d98]">Network &amp;</p>
          <p className="text-[13px] font-semibold tracking-tight text-white">
            cybersecurity
          </p>
        </div>
      </div>

      {/* Center Foreground Interactive Canvas Portrait */}
      <div
        ref={containerRef}
        data-interactive
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        className="relative z-20 mx-auto h-[72vh] w-[min(92vw,540px)] cursor-pointer select-none sm:h-[78vh] md:h-[82vh]"
        title="Hover to reveal alter ego, click to switch"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* Soft bottom fade to seat portrait seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070606] to-transparent"
        />

        {/* Interactive bottom hint pill */}
        <div className="pointer-events-none absolute bottom-5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap">
          <span
            className={`font-mono-label inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[10px] tracking-[0.2em] uppercase backdrop-blur-md transition-all duration-300 ${
              alterMode
                ? 'border-[#ff4d00]/70 bg-[#ff4d00]/20 text-[#ffd3bd] shadow-[0_0_24px_rgba(255,77,0,0.45)]'
                : 'border-white/15 bg-[#12100f]/75 text-[#d7d2ce]'
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00] shadow-[0_0_8px_#ff4d00]" />
            {alterMode ? 'CLICK TO GO BACK' : 'HOVER OVER ME · CLICK TO SWITCH'}
          </span>
        </div>
      </div>
    </section>
  );
}
