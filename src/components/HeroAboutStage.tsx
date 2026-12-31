import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Award, Download, Github, Globe, GraduationCap, MapPin, Shield } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface TrailBlob {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  seed: number;
}

interface EmberSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
}

interface BurnWave {
  originX: number;
  originY: number;
  radius: number;
  maxRadius: number;
  targetAlter: boolean;
  startTime: number;
  duration: number;
}

interface BioWord {
  text: string;
  accent?: boolean;
}

const BIO_WORDS: BioWord[] = [
  { text: "I'm" },
  { text: 'Nour' },
  { text: 'Eldeen,' },
  { text: 'a' },
  { text: 'Cybersecurity' },
  { text: 'Engineering' },
  { text: 'student' },
  { text: 'honored' },
  { text: 'as' },
  { text: 'Top', accent: true },
  { text: 'Achiever', accent: true },
  { text: 'by', accent: true },
  { text: "Egypt's", accent: true },
  { text: 'Minister', accent: true },
  { text: 'of', accent: true },
  { text: 'Communications', accent: true },
  { text: 'under' },
  { text: 'DEPI.' },
  { text: 'I' },
  { text: 'hunt' },
  { text: 'real-world' },
  { text: 'bugs' },
  { text: 'on' },
  { text: 'YesWeHack' },
  { text: '&' },
  { text: 'Hubstaff' },
  { text: 'and' },
  { text: 'build' },
  { text: 'security-hardened', accent: true },
  { text: 'web', accent: true },
  { text: 'apps', accent: true },
  { text: '&', accent: true },
  { text: 'cloud', accent: true },
  { text: 'systems', accent: true },
  { text: 'from' },
  { text: 'architecture' },
  { text: 'to' },
  { text: 'launch.' },
];

interface HeroPortraitCanvasProps {
  forceNormalSignal: number;
  className?: string;
}

function HeroPortraitCanvas({ forceNormalSignal, className = '' }: HeroPortraitCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [alterMode, setAlterMode] = useState(false);

  const alterModeRef = useRef(false);
  const blobsRef = useRef<TrailBlob[]>([]);
  const sparksRef = useRef<EmberSpark[]>([]);
  const burnRef = useRef<BurnWave | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  // Reset gracefully to normal suit when scrolling down past Hero
  useEffect(() => {
    if (forceNormalSignal === 0) return;
    if (alterModeRef.current && !burnRef.current) {
      const box = containerRef.current;
      const w = box?.clientWidth || 400;
      const h = box?.clientHeight || 600;
      burnRef.current = {
        originX: w * 0.5,
        originY: h * 0.48,
        radius: 0,
        maxRadius: Math.hypot(w, h) * 1.1,
        targetAlter: false,
        startTime: performance.now(),
        duration: 420,
      };
      blobsRef.current = [];
    }
  }, [forceNormalSignal]);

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

    const drawAnchored = (
      targetCtx: CanvasRenderingContext2D,
      img: HTMLImageElement,
      w: number,
      h: number
    ) => {
      const ratio = img.naturalWidth / Math.max(img.naturalHeight, 1);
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

    let rafId = 0;
    const render = (now: number) => {
      const box = containerRef.current;
      if (box && offCtx) {
        const w = box.clientWidth;
        const h = box.clientHeight;
        ctx.clearRect(0, 0, w, h);

        const burn = burnRef.current;
        let burnProgress = 1;
        if (burn) {
          burnProgress = Math.min((now - burn.startTime) / burn.duration, 1);
          const eased = 1 - Math.pow(1 - burnProgress, 2.8);
          burn.radius = burn.maxRadius * eased;
          if (burnProgress >= 1) {
            alterModeRef.current = burn.targetAlter;
            setAlterMode(burn.targetAlter);
            burnRef.current = null;
          }
        }

        const baseIsAlter = alterModeRef.current;
        const baseImg = baseIsAlter ? alterImg : normalImg;
        const revealImg = baseIsAlter ? normalImg : alterImg;
        const baseReady = baseIsAlter ? alterLoaded : normalLoaded;
        const revealReady = baseIsAlter ? normalLoaded : alterLoaded;

        // Pulsing crimson silhouette aura when in alter-ego mode
        if (baseReady && baseIsAlter) {
          ctx.save();
          const pulse = 0.78 + 0.22 * Math.sin(now * 0.005);
          ctx.shadowColor = `rgba(255, 50, 0, ${0.72 * pulse})`;
          ctx.shadowBlur = 32 + 12 * pulse;
          drawAnchored(ctx, baseImg, w, h);
          ctx.restore();
        } else if (baseReady) {
          drawAnchored(ctx, baseImg, w, h);
        }

        // Drift & fade organic smoky flame blobs
        const blobs = blobsRef.current;
        for (let i = blobs.length - 1; i >= 0; i--) {
          const b = blobs[i];
          b.x += b.vx + Math.sin(now * 0.006 + b.seed) * 0.35;
          b.y += b.vy - 0.55; // Gentle rising heat drift
          b.alpha -= 0.017;
          b.radius *= 1.004;
          if (b.alpha <= 0.02) blobs.splice(i, 1);
        }

        // Drift rising ember sparks
        const sparks = sparksRef.current;
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx + Math.sin(now * 0.012 + i) * 0.45;
          s.y += s.vy;
          s.life -= 0.025;
          s.alpha = Math.max(0, s.life);
          if (s.life <= 0) sparks.splice(i, 1);
        }

        const activeBurn = burnRef.current;
        const hasMask = blobs.length > 0 || activeBurn !== null;

        if (revealReady && hasMask) {
          offCtx.clearRect(0, 0, w, h);
          offCtx.save();
          offCtx.globalCompositeOperation = 'source-over';

          // Soft feathered radial mask for burn wave
          if (activeBurn) {
            const safeR = Math.max(0.5, activeBurn.radius);
            const innerR = Math.max(0, safeR - 68);
            const outerR = Math.max(innerR + 1, safeR + 14);
            const grad = offCtx.createRadialGradient(
              activeBurn.originX,
              activeBurn.originY,
              innerR,
              activeBurn.originX,
              activeBurn.originY,
              outerR
            );
            grad.addColorStop(0, 'rgba(255,255,255,1)');
            grad.addColorStop(0.75, 'rgba(255,255,255,0.92)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            offCtx.fillStyle = grad;
            offCtx.beginPath();
            offCtx.arc(activeBurn.originX, activeBurn.originY, outerR, 0, Math.PI * 2);
            offCtx.fill();
          }

          // Feathered organic smoky blobs (zero hard outlines!)
          for (let i = 0; i < blobs.length; i++) {
            const b = blobs[i];
            const safeBR = Math.max(1, b.radius);
            const grad = offCtx.createRadialGradient(
              b.x,
              b.y,
              Math.max(0.1, safeBR * 0.14),
              b.x,
              b.y,
              safeBR
            );
            grad.addColorStop(0, `rgba(255,255,255,${Math.min(1, b.alpha * 1.35)})`);
            grad.addColorStop(0.55, `rgba(255,255,255,${Math.min(0.9, b.alpha * 0.85)})`);
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            offCtx.fillStyle = grad;
            offCtx.beginPath();
            offCtx.arc(b.x, b.y, safeBR, 0, Math.PI * 2);
            offCtx.fill();
          }

          offCtx.globalCompositeOperation = 'source-in';
          drawAnchored(offCtx, revealImg, w, h);
          offCtx.restore();

          // Soft crimson smoky aura BEHIND the revealed slice
          if (blobs.length > 0) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            for (let i = 0; i < blobs.length; i++) {
              const b = blobs[i];
              const safeBR = Math.max(1, b.radius);
              const smokeR = Math.max(2, safeBR * 1.38);
              const smoke = ctx.createRadialGradient(
                b.x,
                b.y,
                Math.max(0.1, safeBR * 0.35),
                b.x,
                b.y,
                smokeR
              );
              smoke.addColorStop(0, `rgba(255, 110, 35, ${b.alpha * 0.42})`);
              smoke.addColorStop(0.55, `rgba(220, 38, 0, ${b.alpha * 0.3})`);
              smoke.addColorStop(1, 'rgba(180, 10, 0, 0)');
              ctx.fillStyle = smoke;
              ctx.beginPath();
              ctx.arc(b.x, b.y, smokeR, 0, Math.PI * 2);
              ctx.fill();
            }
            ctx.restore();
          }

          // Composite cleanly revealed portrait layer
          ctx.drawImage(off, 0, 0, w, h);

          // Glowing fiery fringe ring during click burn-wave
          if (activeBurn) {
            ctx.save();
            ctx.globalCompositeOperation = 'screen';
            const fade = Math.max(0, 1 - burnProgress * 0.55);
            const safeR = Math.max(0.5, activeBurn.radius);
            const ringInner = Math.max(0, safeR - 42);
            const ringOuter = Math.max(ringInner + 2, safeR + 36);
            const ringGrad = ctx.createRadialGradient(
              activeBurn.originX,
              activeBurn.originY,
              ringInner,
              activeBurn.originX,
              activeBurn.originY,
              ringOuter
            );
            ringGrad.addColorStop(0, 'rgba(255, 45, 0, 0)');
            ringGrad.addColorStop(0.45, `rgba(255, 72, 0, ${0.72 * fade})`);
            ringGrad.addColorStop(0.65, `rgba(255, 215, 130, ${0.9 * fade})`);
            ringGrad.addColorStop(0.82, `rgba(255, 50, 0, ${0.65 * fade})`);
            ringGrad.addColorStop(1, 'rgba(255, 20, 0, 0)');
            ctx.fillStyle = ringGrad;
            ctx.beginPath();
            ctx.arc(activeBurn.originX, activeBurn.originY, ringOuter, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        // Draw tiny rising glowing embers
        if (sparks.length > 0) {
          ctx.save();
          ctx.globalCompositeOperation = 'screen';
          for (let i = 0; i < sparks.length; i++) {
            const s = sparks[i];
            ctx.fillStyle = `rgba(255, 185, 95, ${s.alpha})`;
            ctx.shadowColor = '#ff4d00';
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fill();
          }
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

    if (!prev.active || dist > 8) {
      blobsRef.current.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -Math.random() * 0.5,
        radius: 68 + Math.random() * 26,
        alpha: 0.92,
        seed: Math.random() * Math.PI * 2,
      });
      if (blobsRef.current.length > 26) blobsRef.current.shift();

      // Spawn 1–2 tiny rising embers
      if (Math.random() > 0.35) {
        sparksRef.current.push({
          x: x + (Math.random() - 0.5) * 44,
          y: y + (Math.random() - 0.5) * 34,
          vx: (Math.random() - 0.5) * 1.1,
          vy: -(1.2 + Math.random() * 1.8),
          size: 1.3 + Math.random() * 1.8,
          alpha: 1,
          life: 0.9 + Math.random() * 0.4,
        });
        if (sparksRef.current.length > 36) sparksRef.current.shift();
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
    const maxRadius = Math.hypot(rect.width, rect.height) * 1.1;
    burnRef.current = {
      originX: x,
      originY: y,
      radius: 0,
      maxRadius,
      targetAlter: !alterModeRef.current,
      startTime: performance.now(),
      duration: 480,
    };
    // Burst of ember sparks from click origin
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2 + Math.random() * 0.3;
      const spd = 1.6 + Math.random() * 2.8;
      sparksRef.current.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.8,
        size: 1.6 + Math.random() * 2.2,
        alpha: 1,
        life: 0.95,
      });
    }
    blobsRef.current = [];
  };

  return (
    <div
      ref={containerRef}
      data-interactive
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      className={`relative cursor-pointer select-none ${className}`}
      title="Hover to reveal alter ego, click to switch"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      {/* Soft bottom vignette so portrait melts cleanly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070606] to-transparent"
      />

      {/* Interactive bottom hint pill */}
      <div className="hero-pill-anim pointer-events-none absolute bottom-4 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap sm:bottom-5">
        <span
          className={`font-mono-label inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[9.5px] tracking-[0.18em] uppercase backdrop-blur-md transition-all duration-300 sm:px-4 sm:text-[10px] sm:tracking-[0.2em] ${
            alterMode
              ? 'border-[#ff4d00]/70 bg-[#ff4d00]/20 text-[#ffd3bd] shadow-[0_0_24px_rgba(255,77,0,0.45)]'
              : 'border-white/15 bg-[#12100f]/78 text-[#d7d2ce]'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00] shadow-[0_0_8px_#ff4d00]" />
          <span className="md:hidden">
            {alterMode ? 'TAP TO GO BACK' : 'TAP TO SWITCH'}
          </span>
          <span className="hidden md:inline">
            {alterMode ? 'CLICK TO GO BACK' : 'HOVER OVER ME · CLICK TO SWITCH'}
          </span>
        </span>
      </div>
    </div>
  );
}

interface HeroAboutStageProps {
  loaded: boolean;
  onNavigate: (id: string) => void;
  registerAboutScrollTarget: (getter: () => number) => void;
}

const NAME_LETTERS = PROFILE.firstName.split('');

export default function HeroAboutStage({
  loaded,
  onNavigate,
  registerAboutScrollTarget,
}: HeroAboutStageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const heroLettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const hiImRef = useRef<HTMLSpanElement>(null);
  const calloutLeftRef = useRef<HTMLDivElement>(null);
  const calloutRightRef = useRef<HTMLDivElement>(null);
  const lineLeftRef = useRef<HTMLSpanElement>(null);
  const lineRightRef = useRef<HTMLSpanElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const flipperRef = useRef<HTMLDivElement>(null);
  const frontFaceRef = useRef<HTMLDivElement>(null);
  const backFaceRef = useRef<HTMLDivElement>(null);
  const flashBeamRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const aboutLeftRef = useRef<HTMLDivElement>(null);
  const aboutEyebrowRef = useRef<HTMLParagraphElement>(null);
  const aboutH1Ref = useRef<HTMLSpanElement>(null);
  const aboutH2Ref = useRef<HTMLSpanElement>(null);
  const aboutBodyMetaRef = useRef<HTMLDivElement>(null);
  const aboutWordsDesktopRef = useRef<(HTMLSpanElement | null)[]>([]);
  const aboutWordsMobileRef = useRef<(HTMLSpanElement | null)[]>([]);
  const chair1Ref = useRef<HTMLImageElement>(null);
  const chair2Ref = useRef<HTMLImageElement>(null);

  const mobileAboutRef = useRef<HTMLElement>(null);

  const [poseTwo, setPoseTwo] = useState(false);
  const [forceNormalSignal, setForceNormalSignal] = useState(0);
  const resetTriggeredRef = useRef(false);

  // 1. Hero Entrance Animation right when Preloader finishes
  useEffect(() => {
    const letters = heroLettersRef.current.filter(Boolean) as HTMLSpanElement[];
    const hiIm = hiImRef.current;
    const portrait = portraitWrapRef.current;
    const cLeft = calloutLeftRef.current;
    const cRight = calloutRightRef.current;
    const lLeft = lineLeftRef.current;
    const lRight = lineRightRef.current;

    if (!loaded) {
      gsap.set(letters, { yPercent: 118, opacity: 0 });
      if (hiIm) gsap.set(hiIm, { opacity: 0, x: -20 });
      if (portrait) gsap.set(portrait, { opacity: 0, scale: 0.92, filter: 'blur(20px)' });
      if (cLeft) gsap.set(cLeft, { opacity: 0, x: -16 });
      if (cRight) gsap.set(cRight, { opacity: 0, x: 16 });
      if (lLeft) gsap.set(lLeft, { scaleX: 0, transformOrigin: 'right center' });
      if (lRight) gsap.set(lRight, { scaleX: 0, transformOrigin: 'left center' });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.to(
      letters,
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.78,
        stagger: 0.055,
      },
      0.04
    )
      .to(
        hiIm,
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
        },
        0.18
      )
      .to(
        portrait,
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.88,
          ease: 'power3.out',
        },
        0.14
      )
      .to(
        [cLeft, cRight],
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
        },
        0.38
      )
      .to(
        [lLeft, lRight],
        {
          scaleX: 1,
          duration: 0.55,
          ease: 'power2.out',
        },
        0.42
      );

    return () => {
      tl.kill();
    };
  }, [loaded]);

  // 2. Desktop Pinned Hero -> About 3D Card-Flip Master ScrollTrigger
  useEffect(() => {
    const stage = stageRef.current;
    const heroLayer = heroLayerRef.current;
    const flipper = flipperRef.current;
    const frontFace = frontFaceRef.current;
    const backFace = backFaceRef.current;
    const flashBeam = flashBeamRef.current;
    const spotlight = spotlightRef.current;
    const aboutLeft = aboutLeftRef.current;
    const aboutEyebrow = aboutEyebrowRef.current;
    const aboutH1 = aboutH1Ref.current;
    const aboutH2 = aboutH2Ref.current;
    const aboutBodyMeta = aboutBodyMetaRef.current;
    const chair1 = chair1Ref.current;
    const chair2 = chair2Ref.current;
    if (!stage || !heroLayer || !flipper || !aboutLeft) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const words = aboutWordsDesktopRef.current.filter(Boolean) as HTMLSpanElement[];

        gsap.set(flipper, { x: 0, y: 0, rotateY: 0, scale: 1 });
        gsap.set(frontFace, { pointerEvents: 'auto' });
        gsap.set(backFace, { pointerEvents: 'none' });
        gsap.set(aboutLeft, { pointerEvents: 'none' });
        gsap.set(aboutEyebrow, { opacity: 0, y: 14 });
        gsap.set([aboutH1, aboutH2], { yPercent: 112 });
        gsap.set(aboutBodyMeta, { opacity: 0, y: 24 });
        if (flashBeam) gsap.set(flashBeam, { opacity: 0, scaleY: 0.7 });
        if (chair1) gsap.set(chair1, { opacity: 1, scale: 1 });
        if (chair2) gsap.set(chair2, { opacity: 0, scale: 1.04 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=270%',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;

              // Auto-reset alter-ego back to normal suit when leaving Hero
              if (p > 0.05 && !resetTriggeredRef.current) {
                resetTriggeredRef.current = true;
                setForceNormalSignal((s) => s + 1);
              } else if (p < 0.02) {
                resetTriggeredRef.current = false;
              }

              // Switch interactive pointer events past 90deg flip
              const pastHalf = p > 0.27;
              if (frontFace) frontFace.style.pointerEvents = pastHalf ? 'none' : 'auto';
              if (backFace) backFace.style.pointerEvents = pastHalf ? 'auto' : 'none';
              if (aboutLeft) aboutLeft.style.pointerEvents = p > 0.42 ? 'auto' : 'none';

              // Sync pose caption state cleanly
              setPoseTwo(p >= 0.78);
            },
          },
        });

        // Register smooth scroll target for Navbar / Footer "About" link
        registerAboutScrollTarget(() => {
          const st = tl.scrollTrigger;
          if (!st) return stage.offsetTop + window.innerHeight;
          return st.start + (st.end - st.start) * 0.56;
        });

        // Phase A (0 -> 0.22): Hero headline, Hi I'm, callouts, pill lift up & fade
        tl.to(
          heroLayer,
          { y: -150, opacity: 0, duration: 0.2, ease: 'power2.in' },
          0
        );
        // Ambient orange spotlight sweeps from center toward right column
        if (spotlight) {
          tl.to(
            spotlight,
            { xPercent: 22, yPercent: -6, scale: 1.08, opacity: 0.82, duration: 0.42, ease: 'power2.inOut' },
            0.02
          );
        }

        // Phase B (0.04 -> 0.44): 3D Flipper glides right & flips 180deg mid-air
        tl.to(
          flipper,
          {
            x: '23.5vw',
            y: '2vh',
            scale: 0.94,
            rotateY: 180,
            duration: 0.4,
            ease: 'power2.inOut',
          },
          0.04
        );

        // Glowing vertical fiery edge flash right at rotateY = 90deg
        if (flashBeam) {
          tl.to(
            flashBeam,
            { opacity: 1, scaleY: 1.05, duration: 0.08, ease: 'power2.out' },
            0.2
          ).to(
            flashBeam,
            { opacity: 0, scaleY: 0.85, duration: 0.1, ease: 'power2.in' },
            0.28
          );
        }

        // Phase C (0.34 -> 0.52): About Left Column masked entrance
        tl.to(aboutEyebrow, { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' }, 0.34)
          .to(aboutH1, { yPercent: 0, duration: 0.16, ease: 'power3.out' }, 0.36)
          .to(aboutH2, { yPercent: 0, duration: 0.16, ease: 'power3.out' }, 0.4)
          .to(aboutBodyMeta, { opacity: 1, y: 0, duration: 0.14, ease: 'power2.out' }, 0.43);

        // Phase D (0.48 -> 0.92): Word-by-word scroll illumination
        words.forEach((el, idx) => {
          const isAccent = el.dataset.accent === 'true';
          tl.to(
            el,
            {
              color: isAccent ? '#ff4d00' : '#f5f5f5',
              opacity: 1,
              textShadow: isAccent ? '0 0 18px rgba(255,77,0,0.3)' : 'none',
              duration: 0.04,
              ease: 'none',
            },
            0.48 + idx * 0.0145
          );
        });

        // Phase E (0.72 -> 0.84): Crossfade backwards-chair pose -> swivel armchair with laptop
        if (chair1 && chair2) {
          tl.to(chair1, { opacity: 0, scale: 0.96, duration: 0.12, ease: 'power2.inOut' }, 0.72).to(
            chair2,
            { opacity: 1, scale: 1, duration: 0.12, ease: 'power2.inOut' },
            0.72
          );
        }
      }, stage);

      return () => ctx.revert();
    });

    // Mobile / Tablet Fallback (< 1024px)
    mm.add('(max-width: 1023px)', () => {
      registerAboutScrollTarget(() => mobileAboutRef.current?.offsetTop ?? window.innerHeight);

      const mCtx = gsap.context(() => {
        const mWords = aboutWordsMobileRef.current.filter(Boolean) as HTMLSpanElement[];
        if (!mobileAboutRef.current || !mWords.length) return;
        const mTl = gsap.timeline({
          scrollTrigger: {
            trigger: mobileAboutRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.7,
            onUpdate: (self) => setPoseTwo(self.progress > 0.52),
          },
        });
        mWords.forEach((el, idx) => {
          const isAccent = el.dataset.accent === 'true';
          mTl.to(
            el,
            {
              color: isAccent ? '#ff4d00' : '#f5f5f5',
              opacity: 1,
              duration: 0.12,
              ease: 'none',
            },
            idx * 0.04
          );
        });
      }, mobileAboutRef);

      return () => mCtx.revert();
    });

    return () => mm.revert();
  }, [registerAboutScrollTarget]);

  const pills = [
    { icon: MapPin, text: PROFILE.location },
    { icon: Shield, text: PROFILE.degree },
    { icon: GraduationCap, text: PROFILE.university },
    { icon: Award, text: PROFILE.honorBadge },
    { icon: Globe, text: PROFILE.languages },
  ];

  return (
    <>
      {/* ================= DESKTOP PINNED UNIFIED HERO -> ABOUT STAGE ================= */}
      <section
        id="hero"
        ref={stageRef}
        className="relative flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-[#070606] pt-20 lg:block lg:h-screen"
      >
        {/* Anchor div for native #about semantics */}
        <span id="about" className="pointer-events-none absolute top-0 left-0 h-0 w-0" />

        {/* Dynamic radial fiery spotlight that sweeps from center to right column */}
        <div
          ref={spotlightRef}
          aria-hidden="true"
          className="hero-radial-glow pointer-events-none absolute inset-0 will-change-transform"
        />

        {/* Hero text + callouts layer (lifts up & fades on scroll) */}
        <div
          ref={heroLayerRef}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-start pt-28 will-change-transform md:pt-24"
        >
          <div className="relative w-full max-w-[1440px] px-3">
            <span
              ref={hiImRef}
              className="font-editorial absolute -top-7 left-[4%] block text-[clamp(2rem,4.2vw,3.8rem)] leading-none text-[#ff4d00] md:-top-10"
              style={{ textShadow: '0 0 28px rgba(255,77,0,0.45)' }}
            >
              Hi, I&apos;m
            </span>

            <h1
              className="font-display flex w-full select-none items-center justify-center overflow-hidden text-center text-[#f5f5f5]"
              style={{
                fontSize: 'clamp(5rem, 21.2vw, 22rem)',
                lineHeight: 0.88,
                letterSpacing: '0.01em',
              }}
            >
              {NAME_LETTERS.map((char, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    heroLettersRef.current[idx] = el;
                  }}
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              ))}
            </h1>
            {/* Mobile-only clean role pill below NOUR */}
            <div className="mt-3 flex justify-center md:hidden">
              <span className="font-mono-label inline-flex items-center gap-2 rounded-full border border-[#ff4d00]/35 bg-[#120e0d]/85 px-3 py-1 text-[9.5px] uppercase tracking-[0.14em] text-[#ffd3bd]">
                Cybersecurity · Full-Stack &amp; Bug Hunter
              </span>
            </div>
          </div>

          {/* Left Callout */}
          <div
            ref={calloutLeftRef}
            className="absolute left-[6%] top-[54%] hidden items-center gap-3 md:flex lg:left-[12%]"
          >
            <div className="text-left">
              <p className="font-mono-label text-[11px] text-[#a59d98]">Cybersecurity</p>
              <p className="text-[13px] font-semibold tracking-tight text-white">engineer</p>
            </div>
            <div className="flex items-center">
              <span
                ref={lineLeftRef}
                className="h-px w-12 bg-gradient-to-r from-white/20 to-[#ff4d00]/85 lg:w-20"
              />
              <span className="animate-pulse-glow h-2 w-2 rounded-full bg-[#ff4d00]" />
            </div>
          </div>

          {/* Right Callout */}
          <div
            ref={calloutRightRef}
            className="absolute right-[6%] top-[55%] hidden items-center gap-3 md:flex lg:right-[11%]"
          >
            <div className="flex items-center">
              <span className="animate-pulse-glow h-2 w-2 rounded-full bg-[#ff4d00]" />
              <span
                ref={lineRightRef}
                className="h-px w-12 bg-gradient-to-l from-white/20 to-[#ff4d00]/85 lg:w-20"
              />
            </div>
            <div className="text-right">
              <p className="font-mono-label text-[11px] text-[#a59d98]">Full-stack &amp;</p>
              <p className="text-[13px] font-semibold tracking-tight text-white">
                bug hunter
              </p>
            </div>
          </div>
        </div>

        {/* About Left Column (desktop pinned reveal) */}
        <div
          ref={aboutLeftRef}
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[56%] flex-col justify-center px-12 lg:flex xl:px-20"
        >
          <p
            ref={aboutEyebrowRef}
            className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]"
          >
            About
          </p>

          <h2 className="mb-7">
            <span className="block overflow-hidden">
              <span
                ref={aboutH1Ref}
                className="font-display block text-white will-change-transform"
                style={{ fontSize: 'clamp(2.8rem, 5.4vw, 5rem)', lineHeight: 0.96 }}
              >
                I SECURE &amp; BUILD
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                ref={aboutH2Ref}
                className="font-editorial block text-[#ff4d00] will-change-transform"
                style={{ fontSize: 'clamp(2.7rem, 5.2vw, 4.8rem)', lineHeight: 1.02 }}
              >
                systems that scale.
              </span>
            </span>
          </h2>

          <div ref={aboutBodyMetaRef} className="will-change-transform">
            <p className="mb-8 max-w-[610px] text-[clamp(1.18rem,1.85vw,1.55rem)] leading-[1.46] font-medium tracking-[-0.01em]">
              {BIO_WORDS.map((word, idx) => (
                <span
                  key={idx}
                  ref={(el) => {
                    aboutWordsDesktopRef.current[idx] = el;
                  }}
                  data-accent={word.accent ? 'true' : 'false'}
                  className={word.accent ? 'font-editorial text-[1.14em]' : ''}
                  style={{ color: '#3e3a38', opacity: 0.85 }}
                >
                  {word.text}{' '}
                </span>
              ))}
            </p>

            {/* 4 Metadata Pills */}
            <div className="mb-8 flex flex-wrap gap-2.5">
              {pills.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#13100f]/90 px-3.5 py-2 text-[12px] font-medium text-[#d8d3cf]"
                >
                  <Icon className="h-3.5 w-3.5 text-[#ff4d00]" />
                  {text}
                </span>
              ))}
            </div>

            {/* CTA Row */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-6 py-3 text-[13px] font-semibold text-white shadow-[0_0_28px_rgba(255,77,0,0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#ff6a1a]"
              >
                See what I&apos;ve built
              </button>
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="inline-flex items-center gap-2 rounded-full border border-[#ff4d00]/50 bg-[#ff4d00]/12 px-5 py-3 text-[13px] font-semibold text-white transition-all duration-200 hover:scale-[1.03] hover:border-[#ff4d00] hover:bg-[#ff4d00]"
              >
                <Download className="h-3.5 w-3.5" />
                Download CV
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-transparent px-5 py-3 text-[13px] font-medium text-white transition-all duration-200 hover:border-white/35 hover:bg-white/5"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-transparent px-5 py-3 text-[13px] font-medium text-white transition-all duration-200 hover:border-white/35 hover:bg-white/5"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Center Shared 3D Flipper Portrait Stage */}
        <div
          ref={portraitWrapRef}
          className="perspective-1400 relative z-30 mx-auto h-[62svh] w-[min(92vw,520px)] sm:h-[70svh] lg:absolute lg:bottom-0 lg:inset-x-0 lg:mx-auto lg:h-[84vh] lg:w-[520px]"
        >
          <div
            ref={flipperRef}
            className="preserve-3d relative h-full w-full will-change-transform"
          >
            {/* Mid-flip glowing vertical fiery edge streak */}
            <div
              ref={flashBeamRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[6%] z-40 hidden h-[86%] w-[3px] -translate-x-1/2 rounded-full opacity-0 lg:block"
              style={{
                background:
                  'linear-gradient(180deg, rgba(255,60,0,0) 0%, #ff5a14 18%, #fff3d6 50%, #ff5a14 82%, rgba(255,60,0,0) 100%)',
                boxShadow:
                  '0 0 28px 8px rgba(255, 85, 16, 0.92), 0 0 60px 18px rgba(255, 42, 0, 0.55)',
              }}
            />

            {/* FRONT FACE: Interactive Hero Standing Portrait Canvas */}
            <div ref={frontFaceRef} className="backface-hidden absolute inset-0">
              <HeroPortraitCanvas
                forceNormalSignal={forceNormalSignal}
                className="h-full w-full"
              />
            </div>

            {/* BACK FACE (Desktop Only): Transparent Chair Silhouette Portrait */}
            <div
              ref={backFaceRef}
              className="backface-hidden rotate-y-180 absolute inset-0 hidden flex-col items-center justify-end pb-10 lg:flex"
            >
              <div className="relative h-[86%] w-full">
                <img
                  ref={chair1Ref}
                  src="/images/about-chair-1.png"
                  alt="Nour Eldeen Mohamed leaning on studio chair"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom will-change-transform"
                  style={{
                    filter: 'drop-shadow(0 0 28px rgba(255, 72, 0, 0.52))',
                  }}
                />
                <img
                  ref={chair2Ref}
                  src="/images/about-chair-2.png"
                  alt="Nour Eldeen Mohamed working on laptop in leather armchair"
                  className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom opacity-0 will-change-transform"
                  style={{
                    filter: 'drop-shadow(0 0 28px rgba(255, 72, 0, 0.45))',
                  }}
                />

                {/* Glowing orange floor ring beneath chair */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-1/2 h-11 w-52 -translate-x-1/2 rounded-full border border-[#ff4d00]/60"
                  style={{
                    boxShadow:
                      '0 0 34px 6px rgba(255, 77, 0, 0.38), inset 0 0 22px rgba(255, 77, 0, 0.28)',
                    transform: 'translateX(-50%) rotateX(74deg)',
                  }}
                />
              </div>

              <span className="font-mono-label mt-3 text-[10px] uppercase tracking-[0.22em] text-[#9f9893]">
                {poseTwo ? 'back to work' : 'keep scrolling'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MOBILE / TABLET ABOUT FALLBACK (< 1024px) ================= */}
      <section
        ref={mobileAboutRef}
        className="relative w-full overflow-hidden bg-[#070606] px-6 py-24 lg:hidden"
      >
        <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
          About
        </p>
        <h2 className="mb-7">
          <span
            className="font-display block text-white"
            style={{ fontSize: 'clamp(2.5rem, 9vw, 4rem)', lineHeight: 0.94 }}
          >
            I SECURE &amp; BUILD
          </span>
          <span
            className="font-editorial block text-[#ff4d00]"
            style={{ fontSize: 'clamp(2.4rem, 8.6vw, 3.8rem)', lineHeight: 0.98 }}
          >
            systems that scale.
          </span>
        </h2>

        <p className="mb-8 text-[1.18rem] leading-[1.48] font-medium">
          {BIO_WORDS.map((word, idx) => (
            <span
              key={idx}
              ref={(el) => {
                aboutWordsMobileRef.current[idx] = el;
              }}
              data-accent={word.accent ? 'true' : 'false'}
              className={word.accent ? 'font-editorial text-[1.14em]' : ''}
              style={{ color: '#3e3a38', opacity: 0.85 }}
            >
              {word.text}{' '}
            </span>
          ))}
        </p>

        <div className="mb-8 flex flex-wrap gap-2">
          {pills.map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#13100f]/90 px-3 py-1.5 text-[11.5px] font-medium text-[#d8d3cf]"
            >
              <Icon className="h-3.5 w-3.5 text-[#ff4d00]" />
              {text}
            </span>
          ))}
        </div>

        <div className="mb-10 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-5 py-2.5 text-[12.5px] font-semibold text-white"
          >
            See what I&apos;ve built
          </button>
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFileName}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#ff4d00]/50 bg-[#ff4d00]/12 px-4 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#ff4d00]"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2.5 text-[12.5px] font-medium text-white"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="relative mx-auto aspect-[3/4] w-full max-w-[330px] pb-6">
          <img
            src="/images/about-chair-1.png"
            alt="Nour Eldeen Mohamed leaning on studio chair"
            className={`absolute inset-0 h-full w-full object-contain object-bottom transition-all duration-700 ${
              poseTwo ? 'opacity-0' : 'opacity-100'
            }`}
            style={{ filter: 'drop-shadow(0 0 24px rgba(255,72,0,0.48))' }}
          />
          <img
            src="/images/about-chair-2.png"
            alt="Nour Eldeen Mohamed working on laptop in armchair"
            className={`absolute inset-0 h-full w-full object-contain object-bottom transition-all duration-700 ${
              poseTwo ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ filter: 'drop-shadow(0 0 24px rgba(255,72,0,0.44))' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-1/2 h-10 w-44 -translate-x-1/2 rounded-full border border-[#ff4d00]/60"
            style={{
              boxShadow:
                '0 0 28px 5px rgba(255, 77, 0, 0.35), inset 0 0 18px rgba(255, 77, 0, 0.25)',
              transform: 'translateX(-50%) rotateX(74deg)',
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => setPoseTwo((p) => !p)}
          className="font-mono-label mx-auto mt-3 block rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#cfc8c2] transition-colors hover:border-[#ff4d00]/50 hover:text-white"
        >
          {poseTwo ? 'back to work · tap' : 'tap to switch pose'}
        </button>
      </section>
    </>
  );
}
