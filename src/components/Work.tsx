import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Play, Sparkles, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import ProjectMockup from './ProjectMockup';

gsap.registerPlugin(ScrollTrigger);

interface WorkProps {
  onNavigate?: (id: string) => void;
}

export default function Work(_props: WorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const portalSvgRef = useRef<SVGSVGElement>(null);
  const promptRef = useRef<HTMLParagraphElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [fillPct, setFillPct] = useState(0);
  const [activeVideo, setActiveVideo] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo]);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const portal = portalRef.current;
    const portalSvg = portalSvgRef.current;
    const prompt = promptRef.current;
    if (!section || !track || !portal || !portalSvg || !prompt) return;

    const totalSlides = PROJECTS.length;
    const mm = gsap.matchMedia();

    // Desktop only: pinned giant hollow WORK portal + horizontal 8-project showcase
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=700%',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (p <= 0.14) {
                setActiveIdx(0);
                setFillPct(0);
              } else {
                const slideP = Math.min(1, (p - 0.14) / 0.86);
                setFillPct(slideP * 100);
                const idx = Math.min(
                  totalSlides - 1,
                  Math.max(0, Math.round(slideP * (totalSlides - 1)))
                );
                setActiveIdx(idx);
              }
            },
          },
        });

        stRef.current = tl.scrollTrigger || null;

        tl.to(prompt, { opacity: 0, y: 18, duration: 0.045, ease: 'power1.out' }, 0)
          .fromTo(
            portalSvg,
            { scale: 1, transformOrigin: '50% 50%' },
            { scale: 24, duration: 0.14, ease: 'power2.in' },
            0
          )
          .to(portal, { autoAlpha: 0, duration: 0.045, ease: 'power1.out' }, 0.105)
          .to(
            track,
            {
              xPercent: -((totalSlides - 1) / totalSlides) * 100,
              duration: 0.86,
              ease: 'none',
            },
            0.14
          );
      }, section);

      return () => {
        stRef.current = null;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  const jumpToProject = (idx: number) => {
    const st = stRef.current;
    if (!st) return;
    const totalSlides = PROJECTS.length;
    const targetProgress =
      totalSlides > 1 ? 0.14 + (idx / (totalSlides - 1)) * 0.86 : 0.14;
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <div id="work" className="relative w-full bg-[#070606]">
      {/* ================= DESKTOP PINNED HORIZONTAL SHOWCASE (>= 1024px) ================= */}
      <section
        ref={sectionRef}
        className="relative hidden h-screen w-full overflow-hidden bg-[#070606] lg:block"
      >
        {/* Top sticky header inside pinned viewport */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between px-12 pt-20 xl:px-16">
          <div>
            <p className="font-mono-label mb-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8f8985]">
              Selected work
            </p>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span
                className="font-display text-white"
                style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.75rem)', lineHeight: 0.96 }}
              >
                THINGS I&apos;VE
              </span>
              <span
                className="font-editorial text-[#ff4d00]"
                style={{ fontSize: 'clamp(1.9rem, 3.5vw, 3rem)', lineHeight: 0.96 }}
              >
                shipped
              </span>
            </div>
          </div>

          <div className="font-display text-right tabular-nums leading-none">
            <span className="text-[clamp(2rem,4vw,3.4rem)] text-white">
              {String(activeIdx + 1).padStart(2, '0')}
            </span>
            <span className="ml-1.5 text-[0.95rem] text-[#8f8985]">
              / {String(PROJECTS.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Horizontal 8-Project Track */}
        <div
          ref={trackRef}
          className="relative z-10 flex h-full items-center will-change-transform"
          style={{ width: `${PROJECTS.length * 100}vw` }}
        >
          {PROJECTS.map((proj) => (
            <div
              key={proj.index}
              className="relative flex h-full w-screen shrink-0 items-center justify-center px-12 pt-16 pb-20 xl:px-20"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35"
                style={{
                  background: `radial-gradient(ellipse 46% 42% at 38% 52%, ${proj.accentColor}30 0%, rgba(7,6,6,0) 72%)`,
                }}
              />

              <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-[1.28fr_0.72fr] items-center gap-12">
                <div className="w-full">
                  <ProjectMockup type={proj.mockup} />
                </div>

                <div className="max-w-[460px]">
                  <div className="mb-3 flex flex-wrap items-center gap-2.5">
                    <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#ff6a1a]">
                      {proj.index} · {proj.category}
                    </p>
                    {proj.badge && (
                      <span className="font-mono-label inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/12 px-2.5 py-0.5 text-[9.5px] text-amber-300">
                        <Sparkles className="h-2.5 w-2.5" />
                        {proj.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className="font-display mb-4 text-white"
                    style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4.1rem)', lineHeight: 0.94 }}
                  >
                    {proj.title}
                  </h3>
                  <p className="mb-6 text-[14.5px] leading-relaxed text-[#beb7b1]">
                    {proj.description}
                  </p>
                  <p className="font-mono-label mb-7 text-[11px] leading-relaxed text-[#8f8985]">
                    {proj.stack}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    {proj.demoVideoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveVideo({
                            title: `${proj.title} — Full Walkthrough Demo (1:27)`,
                            url: proj.demoVideoUrl!,
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_0_24px_rgba(255,77,0,0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#ff6a1a]"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        {proj.demoVideoLabel || 'Watch Demo'}
                      </button>
                    )}

                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition-all duration-200 hover:scale-[1.03] ${
                        proj.ctaType === 'github'
                          ? 'border border-white/20 bg-white/[0.06] text-white hover:border-[#ff4d00]/60 hover:bg-white/10'
                          : 'bg-[#ff4d00] text-white shadow-[0_0_24px_rgba(255,77,0,0.45)] hover:bg-[#ff6a1a]'
                      }`}
                    >
                      {proj.ctaType === 'github' && <Github className="h-3.5 w-3.5" />}
                      {proj.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Sticky Progress Rail & Clickable Tabs */}
        <div className="absolute inset-x-0 bottom-0 z-20 px-12 pb-6 xl:px-16">
          <div className="relative mb-3 h-[2px] w-full overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#ff4d00] via-[#ff7b36] to-[#ff4d00]"
              style={{ width: `${Math.max(4, fillPct)}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
            {PROJECTS.map((proj, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={proj.index}
                  type="button"
                  onClick={() => jumpToProject(idx)}
                  className={`font-mono-label whitespace-nowrap text-[10px] transition-colors duration-200 ${
                    isActive
                      ? 'font-semibold text-[#ff4d00]'
                      : 'text-[#7c7570] hover:text-white'
                  }`}
                >
                  <span className="mr-1 opacity-70">{proj.index}</span>
                  {proj.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Phase 1: Giant Hollow WORK Portal Overlay */}
        <div
          ref={portalRef}
          className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center overflow-hidden bg-transparent"
        >
          <svg
            ref={portalSvgRef}
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full will-change-transform"
          >
            <defs>
              <mask id="work-portal-mask">
                <rect width="1440" height="810" fill="white" />
                <text
                  x="720"
                  y="540"
                  textAnchor="middle"
                  fill="black"
                  style={{
                    fontFamily: "'Anton', Impact, sans-serif",
                    fontSize: '470px',
                    letterSpacing: '0.02em',
                  }}
                >
                  WORK
                </text>
              </mask>
            </defs>
            <rect width="1440" height="810" fill="#070606" mask="url(#work-portal-mask)" />
            <text
              x="720"
              y="540"
              textAnchor="middle"
              fill="none"
              stroke="#ff4d00"
              strokeWidth="3.5"
              style={{
                fontFamily: "'Anton', Impact, sans-serif",
                fontSize: '470px',
                letterSpacing: '0.02em',
              }}
            >
              WORK
            </text>
          </svg>

          <p
            ref={promptRef}
            className="font-mono-label absolute bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] uppercase tracking-[0.28em] text-[#a59d98]"
          >
            SCROLL TO STEP INSIDE
          </p>
        </div>
      </section>

      {/* ================= MOBILE / TABLET VERTICAL SHOWCASE (< 1024px) ================= */}
      <section className="relative w-full bg-[#070606] px-4 py-20 sm:px-6 md:px-10 lg:hidden">
        <div className="mx-auto max-w-[760px]">
          <div className="mb-10">
            <p className="font-mono-label mb-2 text-[10.5px] uppercase tracking-[0.22em] text-[#8f8985]">
              Selected work · 01 – 0{PROJECTS.length}
            </p>
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span
                className="font-display text-white"
                style={{ fontSize: 'clamp(2.2rem, 9vw, 3.6rem)', lineHeight: 0.94 }}
              >
                THINGS I&apos;VE
              </span>
              <span
                className="font-editorial text-[#ff4d00]"
                style={{ fontSize: 'clamp(2.4rem, 9.4vw, 3.8rem)', lineHeight: 0.96 }}
              >
                shipped
              </span>
            </div>
          </div>

          <div className="space-y-8">
            {PROJECTS.map((proj) => (
              <article
                key={proj.index}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#100e0d] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.6)] sm:p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff4d00]/65 to-transparent"
                />

                <div className="mb-5">
                  <ProjectMockup type={proj.mockup} />
                </div>

                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#ff6a1a]">
                    {proj.index} · {proj.category}
                  </span>
                  {proj.badge && (
                    <span className="font-mono-label inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/12 px-2 py-0.5 text-[9px] text-amber-300">
                      <Sparkles className="h-2.5 w-2.5" />
                      {proj.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display mb-2.5 text-[clamp(1.85rem,7vw,2.7rem)] leading-[0.96] text-white">
                  {proj.title}
                </h3>
                <p className="mb-4 text-[13.5px] leading-relaxed text-[#c4bdb7]">
                  {proj.description}
                </p>
                <p className="font-mono-label mb-5 text-[10.5px] leading-relaxed text-[#8f8985]">
                  {proj.stack}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {proj.demoVideoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setActiveVideo({
                          title: `${proj.title} — Full Walkthrough Demo (1:27)`,
                          url: proj.demoVideoUrl!,
                        })
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_0_20px_rgba(255,77,0,0.45)] transition-transform active:scale-95"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      {proj.demoVideoLabel || 'Watch Demo'}
                    </button>
                  )}

                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition-transform active:scale-95 ${
                      proj.ctaType === 'github'
                        ? 'border border-white/20 bg-white/[0.06] text-white'
                        : 'bg-[#ff4d00] text-white shadow-[0_0_20px_rgba(255,77,0,0.45)]'
                    }`}
                  >
                    {proj.ctaType === 'github' && <Github className="h-3.5 w-3.5" />}
                    {proj.ctaLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeVideo &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[1040px] rounded-2xl border border-white/15 bg-[#0f0d0c] p-4 shadow-[0_32px_90px_rgba(0,0,0,0.9)] sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#ff6a1a] sm:text-[12px]">
                  {activeVideo.title}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video modal"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-[#ff4d00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <video
                src={activeVideo.url}
                controls
                autoPlay
                playsInline
                className="max-h-[78vh] w-full rounded-xl bg-black"
              />
              <p className="mt-3 text-[12px] leading-relaxed text-[#a8a19c]">
                Tested live across 12 Docker containers (Login &amp; Dashboard, Chat, Document Reader Worker, Quiz &amp; Grading, STT/TTS Kafka Queueing, Docker &amp; Kafka Logs).
              </p>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
