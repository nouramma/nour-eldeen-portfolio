import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onSelectService: (option: 'Website' | 'Business system') => void;
}

function WebsitesPreview() {
  return (
    <div className="relative grid h-[175px] grid-cols-2 gap-3 overflow-hidden rounded-xl border border-white/10 bg-[#0b0908] p-3.5">
      {/* Mini code editor */}
      <div className="flex flex-col rounded-lg border border-white/10 bg-[#14110f] p-2.5 font-mono-label text-[8.5px] leading-relaxed">
        <div className="mb-2 flex gap-1">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </div>
        <p className="text-[#ff6a1a]">&lt;section class=&quot;hero&quot;&gt;</p>
        <p className="pl-2 text-[#f5f5f5]/80">&lt;h1&gt;Launch fast&lt;/h1&gt;</p>
        <p className="pl-2 text-[#9f9893]">&lt;p&gt;Convert visitors&lt;/p&gt;</p>
        <p className="pl-2 text-[#ffb38a]">&lt;Button variant=&quot;glow&quot; /&gt;</p>
        <p className="text-[#ff6a1a]">&lt;/section&gt;</p>
      </div>

      {/* Mini live landing page preview */}
      <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#1a1411] p-3">
        <div className="flex items-center justify-between">
          <span className="h-2 w-10 rounded-full bg-white/30" />
          <span className="h-3 w-12 rounded-full bg-[#ff4d00]" />
        </div>
        <div className="space-y-1.5">
          <span className="block h-3 w-4/5 rounded bg-white/85" />
          <span className="block h-3 w-3/5 rounded bg-[#ff4d00]" />
          <span className="block h-1.5 w-full rounded bg-white/25" />
          <span className="block h-1.5 w-2/3 rounded bg-white/20" />
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <span className="h-7 rounded bg-white/[0.06] border border-white/10" />
          <span className="h-7 rounded bg-[#ff4d00]/15 border border-[#ff4d00]/30" />
          <span className="h-7 rounded bg-white/[0.06] border border-white/10" />
        </div>
      </div>
    </div>
  );
}

function BusinessSystemPreview() {
  return (
    <div className="relative flex h-[175px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0908] p-3.5">
      {/* Top KPIs */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { val: 'AWS', label: 'Cloud Arch' },
          { val: 'Kafka', label: '5 AI Svcs' },
          { val: 'VAPT', label: 'Hardened' },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-white/10 bg-[#14110f] px-2.5 py-1.5"
          >
            <p className="font-display text-[13px] tracking-wide text-white">{kpi.val}</p>
            <p className="font-mono-label text-[7.5px] text-[#8f8985]">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Orange area sparkline */}
      <div className="h-14 w-full overflow-hidden rounded-lg border border-white/5 bg-[#120e0d]">
        <svg viewBox="0 0 300 60" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="svc-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ff4d00" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ff4d00" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,48 L35,42 L72,44 L108,28 L145,33 L184,18 L225,24 L262,10 L300,16 L300,60 L0,60 Z"
            fill="url(#svc-area)"
          />
          <path
            d="M0,48 L35,42 L72,44 L108,28 L145,33 L184,18 L225,24 L262,10 L300,16"
            fill="none"
            stroke="#ff6a1a"
            strokeWidth="2.2"
          />
        </svg>
      </div>

      {/* Order status rows */}
      <div className="space-y-1.5 font-mono-label text-[8.5px]">
        <div className="flex items-center justify-between rounded bg-[#14110f] px-2.5 py-1">
          <span className="text-white/80">WAF · IAM · KMS Policy</span>
          <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[7px] text-emerald-400">
            Secured
          </span>
        </div>
        <div className="flex items-center justify-between rounded bg-[#14110f] px-2.5 py-1">
          <span className="text-white/80">Bug Bounty · CVSS 6.5</span>
          <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[7px] text-amber-300">
            Resolved
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Services({ onSelectService }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const card0Ref = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const c0 = card0Ref.current;
    const c1 = card1Ref.current;
    if (!section || !c0 || !c1) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=180%',
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
          },
        });

        // Initial stacked deck state (02 glowing orange on top of 01)
        gsap.set(c0, {
          xPercent: -50,
          yPercent: -50,
          x: -24,
          y: 12,
          rotateZ: -6,
          rotateY: 0,
          scale: 0.84,
          zIndex: 10,
        });
        gsap.set(c1, {
          xPercent: -50,
          yPercent: -50,
          x: 16,
          y: -8,
          rotateZ: 4,
          rotateY: 0,
          scale: 0.88,
          zIndex: 20,
        });

        // Separate horizontally into crisp 2-col layout + flip 180° in 3D
        tl.to(
          c0,
          {
            x: -318,
            y: 0,
            rotateZ: 0,
            rotateY: 180,
            scale: 1,
            duration: 0.72,
            ease: 'power2.inOut',
          },
          0.08
        ).to(
          c1,
          {
            x: 318,
            y: 0,
            rotateZ: 0,
            rotateY: 180,
            scale: 1,
            duration: 0.72,
            ease: 'power2.inOut',
          },
          0.08
        );
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#070606] px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Subtle fiery center glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 72, 0, 0.25) 0%, rgba(160, 32, 0, 0.08) 48%, rgba(7, 6, 6, 0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Header Row */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
              Services
            </p>
            <h2 className="flex flex-wrap items-baseline gap-3">
              <span
                className="font-display text-white"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.4rem)', lineHeight: 0.94 }}
              >
                WHAT I CAN
              </span>
              <span
                className="font-editorial text-[#ff4d00]"
                style={{ fontSize: 'clamp(2.7rem, 5.2vw, 4.6rem)', lineHeight: 0.94 }}
              >
                build for you
              </span>
            </h2>
          </div>

          <p className="max-w-[280px] text-[13.5px] leading-relaxed text-[#9f9893] md:text-right">
            Two things, done properly, from the first call to launch day.
          </p>
        </div>

        {/* Desktop 3D Pinned Deck Stage */}
        <div className="perspective-1400 relative hidden h-[470px] w-full lg:block">
          {SERVICES.map((service, idx) => (
            <div
              key={service.index}
              ref={idx === 0 ? card0Ref : card1Ref}
              className="preserve-3d absolute left-1/2 top-1/2 h-[450px] w-[600px] max-w-[46vw] will-change-transform"
            >
              {/* Back face (Fiery Orange Glowing Number Card visible initially) */}
              <div
                className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-[#ff9d66]/35 shadow-[0_30px_90px_rgba(255,64,0,0.42)]"
                style={{
                  background:
                    'linear-gradient(140deg, #ff6319 0%, #e63900 58%, #b81d00 100%)',
                }}
              >
                <span className="font-display text-[8.5rem] leading-none text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.28)]">
                  {service.index}
                </span>
                <span className="font-mono-label mt-2 text-[11px] font-medium uppercase tracking-[0.28em] text-white/90">
                  {service.title}
                </span>
              </div>

              {/* Front face (Detailed Obsidian Card revealed on 180° flip) */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[#110f0e] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                {idx === 0 ? <WebsitesPreview /> : <BusinessSystemPreview />}

                <div className="mt-5 flex-1">
                  <div className="mb-2 flex items-baseline gap-2.5">
                    <span className="font-display text-[2rem] leading-none text-[#ff4d00]">
                      {service.index}
                    </span>
                    <h3 className="font-display text-[1.65rem] leading-none text-white">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mb-4 text-[13.5px] leading-relaxed text-[#bdb6b0]">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-[#e6e1dd]">
                    {service.bullets.map((bullet) => (
                      <span key={bullet} className="inline-flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]" />
                        {bullet}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formOption)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_0_22px_rgba(255,77,0,0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#ff6a1a]"
                  >
                    Start here
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile / Tablet Responsive Fallback Cards */}
        <div className="grid grid-cols-1 gap-6 lg:hidden">
          {SERVICES.map((service, idx) => (
            <div
              key={service.index}
              className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#110f0e] p-5"
            >
              {idx === 0 ? <WebsitesPreview /> : <BusinessSystemPreview />}
              <div className="mt-5">
                <div className="mb-2 flex items-baseline gap-2.5">
                  <span className="font-display text-[2rem] leading-none text-[#ff4d00]">
                    {service.index}
                  </span>
                  <h3 className="font-display text-[2rem] leading-none text-white">
                    {service.title}
                  </h3>
                </div>
                <p className="mb-4 text-[13.5px] leading-relaxed text-[#bdb6b0]">
                  {service.description}
                </p>
                <div className="mb-5 flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-[#e6e1dd]">
                  {service.bullets.map((bullet) => (
                    <span key={bullet} className="inline-flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]" />
                      {bullet}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService(service.formOption)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-5 py-2.5 text-[12.5px] font-semibold text-white"
                >
                  Start here
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
