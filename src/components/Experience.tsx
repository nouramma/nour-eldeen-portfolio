import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
  Play,
  ShieldAlert,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  BEYOND_ITEMS,
  BUG_BOUNTY_FINDINGS,
  EXPERIENCE_ITEMS,
  MEDIUM_ARTICLES,
  PROFILE,
  type BugBountyFinding,
} from '../data/portfolio';

interface CombinedItem {
  index: string;
  label: string;
  year: string;
  org: string;
}

const ALL_ITEMS: CombinedItem[] = [
  ...EXPERIENCE_ITEMS.map((item) => ({
    index: item.index,
    label: item.period,
    year: item.year,
    org: item.org,
  })),
  ...BEYOND_ITEMS.map((item) => ({
    index: item.index,
    label: item.category,
    year: item.year,
    org: item.org,
  })),
];

const BEYOND_ICONS: Record<string, typeof Award> = {
  Honor: Trophy,
  Certificate: Award,
  Research: BookOpen,
  Award: Trophy,
  Hackathon: Code2,
};

interface LightboxPhoto {
  src: string;
  title: string;
  subtitle: string;
}

function WireframeSkeleton({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl border border-[#3b82f6]/80 bg-[#070b14]/90 shadow-[0_0_24px_rgba(59,130,246,0.22)]">
        <div className="flex h-full items-center justify-between px-5">
          <div className="relative h-3 w-48 overflow-hidden rounded bg-[#3b82f6]/20">
            <span className="animate-packet absolute inset-y-0 left-0 w-16 rounded bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          </div>
          <div className="relative h-3 w-16 overflow-hidden rounded bg-[#ff4d00]/20">
            <span className="animate-packet-alt absolute inset-y-0 left-0 w-8 rounded bg-gradient-to-r from-transparent via-[#ff7b36] to-transparent" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl border border-[#3b82f6]/85 bg-[#070b14]/92 p-7 shadow-[0_0_32px_rgba(59,130,246,0.22)]">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(59,130,246,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.35) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative space-y-4">
        <div className="relative h-3 w-36 overflow-hidden rounded bg-[#3b82f6]/20">
          <span className="animate-packet absolute inset-y-0 left-0 w-14 rounded bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
        </div>
        <div className="relative h-7 w-4/5 overflow-hidden rounded bg-[#3b82f6]/20">
          <span className="animate-packet-alt absolute inset-y-0 left-0 w-24 rounded bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
        </div>
        <div className="space-y-2.5 pt-2">
          <div className="relative h-3 w-11/12 overflow-hidden rounded bg-[#3b82f6]/18">
            <span className="animate-packet absolute inset-y-0 left-0 w-20 rounded bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
          </div>
          <div className="relative h-3 w-3/4 overflow-hidden rounded bg-[#3b82f6]/18">
            <span className="animate-packet-alt absolute inset-y-0 left-0 w-16 rounded bg-gradient-to-r from-transparent via-[#ff6a1a] to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [compiled, setCompiled] = useState<boolean[]>(() =>
    ALL_ITEMS.map((_, idx) => idx === 0)
  );
  const [displayYear, setDisplayYear] = useState(ALL_ITEMS[0].year);
  const [progress, setProgress] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<LightboxPhoto | null>(null);
  const [activeVideo, setActiveVideo] = useState<BugBountyFinding | null>(null);

  const activeItem = ALL_ITEMS[activeIdx] || ALL_ITEMS[0];

  // Rapid numeric scramble/roll whenever the active year changes
  useEffect(() => {
    const targetYear = activeItem.year;
    let frame = 0;
    const totalFrames = 10;
    const timer = window.setInterval(() => {
      frame += 1;
      if (frame >= totalFrames) {
        setDisplayYear(targetYear);
        window.clearInterval(timer);
      } else {
        const rand = 1985 + Math.floor(Math.random() * 75);
        setDisplayYear(String(rand));
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [activeItem.year, activeIdx]);

  // Close modals on Escape
  useEffect(() => {
    if (!lightboxPhoto && !activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhoto, activeVideo]);

  // Track active item & compile wireframe cards on scroll
  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const secRect = section.getBoundingClientRect();
      const totalScrollable = Math.max(secRect.height - window.innerHeight * 0.65, 1);
      const passed = Math.min(Math.max(-secRect.top + window.innerHeight * 0.25, 0), totalScrollable);
      setProgress(passed / totalScrollable);

      const focalY = window.innerHeight * 0.44;
      let closestIdx = 0;
      let minDist = Infinity;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - focalY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
        if (rect.top < window.innerHeight * 0.85) {
          setCompiled((prev) => {
            if (prev[idx]) return prev;
            const next = [...prev];
            next[idx] = true;
            return next;
          });
        }
      });

      setActiveIdx(closestIdx);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const totalLabel = useMemo(
    () => `${String(activeIdx + 1).padStart(2, '0')} / ${ALL_ITEMS.length}`,
    [activeIdx]
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-[#070606] px-4 py-20 sm:px-6 sm:py-24 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        {/* ================= PROMINENT MINISTER OF COMMUNICATIONS HONOR SPOTLIGHT ================= */}
        <div className="relative mb-14 overflow-hidden rounded-2xl border border-[#ff6a1a]/45 bg-[#100b09] p-4 shadow-[0_30px_100px_rgba(255,68,0,0.16)] sm:mb-20 sm:rounded-[28px] sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[80%] -translate-x-1/2 rounded-full opacity-55"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255, 115, 25, 0.35) 0%, rgba(255, 68, 0, 0.1) 48%, transparent 76%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#ff6a1a] to-transparent"
          />

          <div className="relative z-10">
            <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <span className="font-mono-label mb-3 inline-flex items-center gap-2 rounded-full border border-[#ff6a1a]/45 bg-[#ff4d00]/12 px-3.5 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#ffb085]">
                  <Trophy className="h-3.5 w-3.5 text-[#ff6a1a]" />
                  National Recognition · Apr 2026 · Ministry of Communications &amp; IT
                </span>
                <h2>
                  <span
                    className="font-display block text-white"
                    style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.8rem)', lineHeight: 0.96 }}
                  >
                    HONORED AS TOP ACHIEVER
                  </span>
                  <span
                    className="font-editorial block text-[#ff5a14]"
                    style={{ fontSize: 'clamp(2rem, 4.2vw, 3.6rem)', lineHeight: 1.0 }}
                  >
                    by Egypt&apos;s Minister of Communications.
                  </span>
                </h2>
                <p className="mt-3 max-w-[760px] text-[14px] leading-relaxed text-[#cfc8c2]">
                  Digital Egypt Pioneers Initiative (DEPI) — Penetration Testing &amp; Vulnerability Assessment Track.
                  Recognized by <strong className="text-white">H.E. Eng. Raafat Hindy</strong>, Minister of Communications
                  and Information Technology of Egypt.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxPhoto({
                    src: '/images/minister-honor.jpg',
                    title: 'Top Achiever — Digital Egypt Pioneers Initiative (DEPI), Apr. 2026',
                    subtitle:
                      "Honored by H.E. Eng. Raafat Hindy, Minister of Communications and Information Technology of Egypt · Nour Eldeen on far right",
                  })
                }
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#ff6a1a]/45 bg-[#ff4d00]/15 px-4 py-2 text-[12px] font-semibold text-[#ffd7c2] transition-all hover:bg-[#ff4d00] hover:text-white lg:self-end"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                View full photo
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxPhoto({
                  src: '/images/minister-honor.jpg',
                  title: 'Top Achiever — Digital Egypt Pioneers Initiative (DEPI), Apr. 2026',
                  subtitle:
                    "Honored by H.E. Eng. Raafat Hindy, Minister of Communications and Information Technology of Egypt · Nour Eldeen on far right",
                })
              }
              className="group relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-[#090808] text-left shadow-[0_22px_60px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:scale-[1.005]"
            >
              <img
                src="/images/minister-honor.jpg"
                alt="Nour Eldeen Mohamed honored as DEPI Top Achiever alongside Egypt's Minister of Communications H.E. Eng. Raafat Hindy"
                className="block w-full object-cover"
              />
            </button>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[11.5px] text-[#a8a09a]">
              <span className="font-mono-label flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#ff4d00] shadow-[0_0_8px_#ff4d00]" />
                Official DEPI Ceremony · Nour Eldeen Mohamed standing on the far right with honor plaque
              </span>
              <span className="font-mono-label text-[#ffb085]">
                Click photo to expand fullscreen
              </span>
            </div>
          </div>
        </div>

        {/* ================= EXPERIENCE TIMELINE GRID ================= */}
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-[0.78fr_auto_1.35fr] lg:gap-10">
          {/* Left Sticky Column */}
          <div className="self-start lg:sticky lg:top-28">
            <p className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
              Experience &amp; Research
            </p>

            <h2 className="mb-5">
              <span
                className="font-display block text-white"
                style={{ fontSize: 'clamp(2.8rem, 5.2vw, 4.7rem)', lineHeight: 0.92 }}
              >
                WHERE I&apos;VE
              </span>
              <span
                className="font-editorial block text-[#ff4d00]"
                style={{ fontSize: 'clamp(2.8rem, 5.2vw, 4.7rem)', lineHeight: 0.96 }}
              >
                worked
              </span>
            </h2>

            <p className="mb-10 max-w-[310px] text-[13.5px] leading-relaxed text-[#9f9893]">
              Rewarded bug bounty research ($1,250 with Video &amp; Screenshot PoCs), 3 consecutive IT &amp; security internships at SIDPEC, and intensive Java engineering training at ITI.
            </p>

            {/* Dynamic Counter & Giant Hollow Orange Rolling Year */}
            <div className="border-t border-white/10 pt-6">
              <p className="font-mono-label mb-1.5 text-[11px] tracking-[0.14em] text-[#a59d98]">
                <span className="text-[#ff4d00]">{totalLabel}</span> · {activeItem.label}
              </p>
              <div
                className="font-display text-stroke-orange select-none tabular-nums leading-[0.88]"
                style={{ fontSize: 'clamp(5.2rem, 8.8vw, 8.6rem)' }}
              >
                {displayYear}
              </div>
              <p className="mt-3 text-[13px] font-medium text-[#d7d2ce]">{activeItem.org}</p>
            </div>
          </div>

          {/* Center Timeline Spine */}
          <div aria-hidden="true" className="relative hidden w-6 justify-center lg:flex">
            <div className="sticky top-0 h-full w-px bg-white/12">
              <div
                className="w-full origin-top bg-gradient-to-b from-[#ff4d00] via-[#ff6a1a] to-[#ff4d00]/40 transition-all duration-150"
                style={{ height: `${Math.min(100, Math.max(8, progress * 100))}%` }}
              />
              <span
                className="animate-pulse-glow absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4d00] transition-all duration-150"
                style={{ top: `${Math.min(98, Math.max(4, progress * 100))}%` }}
              />
            </div>
          </div>

          {/* Right Scrollable Experience Column */}
          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isCompiled = compiled[idx];
              const isActive = activeIdx === idx;
              const Icon = idx === 0 ? ShieldAlert : idx === 2 ? Code2 : Briefcase;

              return (
                <div
                  key={item.index}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className={`relative min-h-[215px] overflow-hidden rounded-2xl border p-5 transition-all duration-500 sm:p-7 ${
                    isActive
                      ? 'border-[#ff4d00]/45 bg-[#120e0d] shadow-[0_0_45px_rgba(255,77,0,0.12)]'
                      : 'border-white/10 bg-[#100e0d]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff4d00] to-transparent transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <span
                    aria-hidden="true"
                    className="font-display pointer-events-none absolute bottom-2 right-5 select-none text-[6rem] leading-none text-white/[0.035]"
                  >
                    {item.index}
                  </span>

                  <div
                    className={`relative z-10 transition-all duration-500 ${
                      isCompiled ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                    }`}
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 text-[11px]">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono-label inline-flex items-center gap-1.5 text-[#ff4d00]">
                          <Icon className="h-3.5 w-3.5" />
                          {item.period}
                        </span>
                        <span className="text-white/25">·</span>
                        <span className="font-mono-label text-[#8f8985]">{item.meta}</span>
                      </div>

                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono-label inline-flex items-center gap-1 rounded-full border border-[#ff4d00]/40 bg-[#ff4d00]/12 px-3 py-1 text-[10.5px] font-medium text-[#ffb085] transition-colors hover:bg-[#ff4d00] hover:text-white"
                        >
                          <Award className="h-3 w-3" />
                          {item.certificateLabel || 'Certificate'}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.35rem)] leading-[1.02] text-white">
                      {item.title}
                    </h3>
                    <div className="mb-5 mt-1 flex flex-wrap items-center gap-2">
                      <p className="text-[13px] font-medium text-[#ff6a1a]">{item.org}</p>
                      {idx === 2 && (
                        <span className="font-mono-label inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                          <Trophy className="h-3 w-3" />
                          4th Place · ITI Java Competition
                        </span>
                      )}
                    </div>

                    <ul className="mb-5 space-y-2 text-[13.5px] leading-relaxed text-[#c9c3be]">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4d00]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* All 6 Rewarded Bug Bounty Disclosures with Video PoC Modal Trigger */}
                    {idx === 0 && (
                      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {BUG_BOUNTY_FINDINGS.map((finding) => (
                          <div
                            key={finding.id}
                            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0a0808] p-3.5 transition-colors hover:border-[#ff4d00]/45"
                          >
                            <div>
                              <div className="mb-1.5 flex items-center justify-between gap-2">
                                <span className="font-mono-label text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#ff6a1a]">
                                  {finding.program} · {finding.platform}
                                </span>
                                <span className="font-mono-label rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9.5px] font-bold text-emerald-400">
                                  {finding.reward}
                                </span>
                              </div>
                              <p className="mb-1 text-[12.5px] font-semibold leading-snug text-white">
                                {finding.title}
                              </p>
                              <p className="mb-2.5 text-[11px] leading-relaxed text-[#9f9893]">
                                {finding.summary}
                              </p>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1">
                              <span className="font-mono-label rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[9px] text-[#c7c0ba]">
                                {finding.severity}
                              </span>
                              <button
                                type="button"
                                onClick={() => setActiveVideo(finding)}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4d00] px-3 py-1 text-[10.5px] font-semibold text-white shadow-[0_0_16px_rgba(255,77,0,0.45)] transition-transform hover:scale-105 hover:bg-[#ff6a1a]"
                              >
                                {finding.pocType === 'screenshot' ? (
                                  <>
                                    <ImageIcon className="h-2.5 w-2.5" />
                                    Screenshot PoC
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-2.5 w-2.5 fill-current" />
                                    Video PoC
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* ITI Java Ceremony Photo inside Card 03 */}
                    {item.photo && (
                      <div className="mb-5">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxPhoto({
                              src: item.photo!,
                              title: 'ITI Java Software Engineering Bootcamp Graduation',
                              subtitle: item.photoCaption || item.org,
                            })
                          }
                          className="group relative block w-full overflow-hidden rounded-xl border border-white/15 bg-[#090808] shadow-[0_12px_36px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-[1.01]"
                        >
                          <img
                            src={item.photo}
                            alt={item.photoCaption || item.title}
                            className="block w-full object-cover"
                          />
                          <div className="flex items-center justify-between bg-black/80 px-3.5 py-2 text-[10.5px] text-[#cfc8c2]">
                            <span className="font-mono-label truncate">
                              {item.photoCaption}
                            </span>
                            <span className="inline-flex shrink-0 items-center gap-1 text-[#ff6a1a]">
                              <Maximize2 className="h-3 w-3" />
                              Expand
                            </span>
                          </div>
                        </button>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-label rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10.5px] text-[#b4ada8]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`transition-opacity duration-500 ${
                      isCompiled ? 'pointer-events-none opacity-0' : 'opacity-100'
                    }`}
                  >
                    <WireframeSkeleton />
                  </div>
                </div>
              );
            })}

            {/* BEYOND the job divider */}
            <div className="pt-12 pb-3">
              <div className="flex items-center gap-5">
                <div className="flex items-baseline gap-2.5 whitespace-nowrap">
                  <span className="font-display text-[clamp(1.9rem,3vw,2.6rem)] leading-none text-white">
                    BEYOND
                  </span>
                  <span className="font-editorial text-[clamp(2rem,3.2vw,2.8rem)] leading-none text-[#ff4d00]">
                    the job
                  </span>
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-[#ff4d00]/80 via-[#ff4d00]/25 to-transparent" />
                <Sparkles className="h-4 w-4 shrink-0 text-[#ff4d00]" />
              </div>
            </div>

            {/* 12 Compact Honors & Verified Certificates (04 - 15) */}
            <div className="space-y-3">
              {BEYOND_ITEMS.map((item, bIdx) => {
                const globalIdx = EXPERIENCE_ITEMS.length + bIdx;
                const isCompiled = compiled[globalIdx];
                const isActive = activeIdx === globalIdx;
                const Icon = BEYOND_ICONS[item.category] || Award;

                const rowContent = (
                  <>
                    <div
                      className={`relative z-10 flex items-center gap-4 transition-all duration-500 ${
                        isCompiled ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isActive
                            ? 'border-[#ff4d00]/45 bg-[#ff4d00]/15 text-[#ff6a1a]'
                            : 'border-white/10 bg-white/[0.03] text-[#a8a19c]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#ff6a1a]">
                          {item.category}
                        </p>
                        <p className="text-[14px] font-semibold text-white">{item.title}</p>
                        <p className="text-[12px] text-[#8f8985]">{item.org}</p>
                      </div>
                    </div>

                    <div
                      className={`relative z-10 flex shrink-0 flex-col items-end gap-1.5 transition-all duration-300 sm:flex-row sm:items-center sm:gap-3 ${
                        isCompiled ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {item.certImage && (
                        <div className="flex items-center gap-2">
                          <img
                            src={item.certImage}
                            alt={item.title}
                            className="h-10 w-14 rounded-md border border-[#ff4d00]/45 object-cover shadow-[0_4px_14px_rgba(0,0,0,0.55)]"
                          />
                          <span className="font-mono-label inline-flex items-center gap-1 rounded-full border border-[#ff4d00]/45 bg-[#ff4d00]/18 px-2 py-0.5 text-[9px] font-medium text-[#ffd6c2] sm:px-2.5 sm:py-1 sm:text-[9.5px]">
                            <Maximize2 className="h-2.5 w-2.5" />
                            {item.linkLabel || 'View Certificate'}
                          </span>
                        </div>
                      )}
                      {!item.certImage && item.url && (
                        <span className="font-mono-label inline-flex items-center gap-1 rounded-full border border-[#ff4d00]/35 bg-[#ff4d00]/12 px-2 py-0.5 text-[9px] font-medium text-[#ffb085] sm:px-2.5 sm:py-1 sm:text-[9.5px]">
                          {item.linkLabel || 'Verify'}
                          <ArrowUpRight className="h-2.5 w-2.5" />
                        </span>
                      )}
                      <span
                        className={`font-display text-[1.35rem] tabular-nums transition-colors duration-300 sm:text-[1.6rem] ${
                          isActive ? 'text-[#ff4d00]' : 'text-white/28'
                        }`}
                      >
                        {item.year}
                      </span>
                    </div>

                    <div
                      className={`transition-opacity duration-500 ${
                        isCompiled ? 'pointer-events-none opacity-0' : 'opacity-100'
                      }`}
                    >
                      <WireframeSkeleton compact />
                    </div>
                  </>
                );

                return (
                  <div
                    key={item.index}
                    ref={(el) => {
                      itemRefs.current[globalIdx] = el;
                    }}
                  >
                    {item.certImage ? (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxPhoto({
                            src: item.certImage!,
                            title: item.title,
                            subtitle: item.org,
                          })
                        }
                        className={`relative flex min-h-[82px] w-full items-center justify-between gap-4 overflow-hidden rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                          isActive
                            ? 'border-[#ff4d00]/55 bg-[#150f0d] shadow-[0_0_24px_rgba(255,77,0,0.14)]'
                            : 'border-white/10 bg-[#0f0d0c] hover:border-[#ff4d00]/50'
                        }`}
                      >
                        {rowContent}
                      </button>
                    ) : item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`relative flex min-h-[78px] items-center justify-between gap-4 overflow-hidden rounded-xl border px-5 py-4 transition-all duration-300 ${
                          isActive
                            ? 'border-[#ff4d00]/55 bg-[#150f0d] shadow-[0_0_24px_rgba(255,77,0,0.14)]'
                            : 'border-white/10 bg-[#0f0d0c] hover:border-[#ff4d00]/45'
                        }`}
                      >
                        {rowContent}
                      </a>
                    ) : (
                      <div
                        className={`relative flex min-h-[78px] items-center justify-between gap-4 overflow-hidden rounded-xl border px-5 py-4 transition-all duration-300 ${
                          isActive
                            ? 'border-[#ff4d00]/55 bg-[#150f0d] shadow-[0_0_24px_rgba(255,77,0,0.14)]'
                            : 'border-white/10 bg-[#0f0d0c] hover:border-white/20'
                        }`}
                      >
                        {rowContent}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= ALL 6 PUBLISHED MEDIUM SECURITY WRITEUPS ================= */}
        <div className="mt-24 border-t border-white/10 pt-20">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
                Published Research · Medium
              </p>
              <h2 className="flex flex-wrap items-baseline gap-3">
                <span
                  className="font-display text-white"
                  style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.8rem)', lineHeight: 0.94 }}
                >
                  SECURITY WRITEUPS
                </span>
                <span
                  className="font-editorial text-[#ff4d00]"
                  style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)', lineHeight: 0.96 }}
                >
                  on Medium
                </span>
              </h2>
            </div>

            <a
              href={PROFILE.mediumUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono-label inline-flex items-center gap-2 self-start rounded-full border border-[#ff4d00]/40 bg-[#ff4d00]/12 px-4 py-2 text-[11.5px] font-medium text-[#ffb085] transition-colors hover:bg-[#ff4d00] hover:text-white md:self-end"
            >
              <BookOpen className="h-3.5 w-3.5" />
              View all on Medium
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {MEDIUM_ARTICLES.map((article) => (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#100e0d] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff4d00]/50 hover:bg-[#14100e] hover:shadow-[0_18px_48px_rgba(255,68,0,0.12)]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between text-[10.5px]">
                    <span className="font-mono-label text-[#ff6a1a]">{article.date}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#8f8985] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff4d00]" />
                  </div>
                  <h3 className="mb-4 text-[15px] font-semibold leading-snug text-white group-hover:text-[#ffd6c2]">
                    {article.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-label rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[9.5px] text-[#b4ada8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-[500] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close fullscreen photo"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-[#ff4d00]"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[1400px] overflow-hidden rounded-2xl border border-[#ff6a1a]/40 bg-[#0b0908] shadow-[0_30px_100px_rgba(0,0,0,0.9)]"
          >
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="block max-h-[82vh] w-full object-contain"
            />
            <div className="border-t border-white/10 px-6 py-4 text-center">
              <p className="text-[13.5px] font-semibold text-white">
                {lightboxPhoto.title}
              </p>
              <p className="font-mono-label mt-1 text-[11px] text-[#a59d98]">
                {lightboxPhoto.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* In-Page Bug Bounty Video PoC Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-[520] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label={activeVideo.pocType === 'screenshot' ? 'Close Screenshot PoC' : 'Close Video PoC'}
            className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-[#ff4d00] sm:right-5 sm:top-5 sm:h-11 sm:w-11"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-8 w-full max-w-[980px] overflow-hidden rounded-2xl border border-[#ff6a1a]/45 bg-[#0c0a09] shadow-[0_30px_100px_rgba(0,0,0,0.95)] sm:mt-0"
          >
            <div className="flex flex-col items-start justify-between gap-2.5 border-b border-white/10 px-4 py-3 sm:flex-row sm:items-center sm:px-5 sm:py-3.5">
              <div>
                <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#ff6a1a]">
                  {activeVideo.program} · {activeVideo.platform} · Reward {activeVideo.reward}
                </p>
                <p className="text-[14px] font-semibold text-white">{activeVideo.title}</p>
              </div>
              <a
                href={activeVideo.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-mono-label inline-flex items-center gap-1.5 rounded-full bg-[#ff4d00] px-4 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#ff6a1a]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open in Google Drive
              </a>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={activeVideo.embedUrl}
                title={`${activeVideo.pocType === 'screenshot' ? 'Screenshot PoC' : 'Video PoC'} — ${activeVideo.title}`}
                className="h-full w-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>

            <div className="border-t border-white/10 px-5 py-3 text-[12px] text-[#b4ada8]">
              {activeVideo.summary}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
