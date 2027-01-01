import { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, Terminal } from 'lucide-react';
import type { MockupType } from '../data/portfolio';

const XUANHAI_SLIDES = [
  { src: '/images/projects/xuanhai-1.jpg', label: 'Storefront & Identity' },
  { src: '/images/projects/xuanhai-2.jpg', label: 'Collections & Filters' },
  { src: '/images/projects/xuanhai-3.jpg', label: 'Product Details' },
  { src: '/images/projects/xuanhai-4.jpg', label: 'Admin Inventory' },
  { src: '/images/projects/xuanhai-5.jpg', label: 'Cart & Checkout' },
  { src: '/images/projects/xuanhai-6.jpg', label: 'Orders & Shipping' },
];

const CLOUD_AI_SLIDES = [
  { src: '/images/projects/cloud-ai-1.jpg', label: 'Unified Microservices Dashboard' },
  { src: '/images/projects/cloud-ai-2.jpg', label: '12 Healthy Docker Containers' },
  { src: '/images/projects/cloud-ai-3.jpg', label: 'Apache Kafka Event Logs' },
  { src: '/images/projects/cloud-ai-4.jpg', label: 'Async Document Reader & Worker' },
  { src: '/images/projects/cloud-ai-5.jpg', label: 'Quiz Generator & 100% Grading' },
  { src: '/images/projects/cloud-ai-6.jpg', label: 'Real-Time Chat Microservice' },
];

function ShowcaseFrame({
  src,
  alt,
  overlay,
  imgClassName = 'h-full w-full object-cover object-top',
}: {
  src: string;
  alt: string;
  overlay?: React.ReactNode;
  imgClassName?: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-[660px] overflow-hidden rounded-2xl border border-white/12 bg-[#0e0c0b] shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
      {/* Subtle macOS top bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#151210] px-3.5 py-2">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
        </div>
        <span className="font-mono-label truncate text-[9.5px] text-[#8f8985]">
          {alt}
        </span>
        <span className="w-8" />
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d1220]">
        <img
          src={src}
          alt={alt}
          className={imgClassName}
        />
        {overlay}
      </div>
    </div>
  );
}

function XuanHaiShowcase() {
  const [idx, setIdx] = useState(0);
  const current = XUANHAI_SLIDES[idx];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i - 1 + XUANHAI_SLIDES.length) % XUANHAI_SLIDES.length);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i + 1) % XUANHAI_SLIDES.length);
  };

  return (
    <div className="relative mx-auto w-full max-w-[660px]">
      <ShowcaseFrame
        src={current.src}
        alt={`Talla / Xuan Hai — ${current.label}`}
        overlay={
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-[#ff4d00]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-[#ff4d00]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md">
              {XUANHAI_SLIDES.map((slide, sIdx) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setIdx(sIdx)}
                  aria-label={slide.label}
                  className={`h-2 rounded-full transition-all ${
                    sIdx === idx ? 'w-5 bg-[#ff4d00]' : 'w-2 bg-white/35 hover:bg-white/65'
                  }`}
                />
              ))}
            </div>
          </>
        }
      />
      <p className="font-mono-label mt-2.5 text-center text-[10.5px] text-[#9f9893]">
        Slide {idx + 1} / {XUANHAI_SLIDES.length} · <span className="text-white/85">{current.label}</span>
      </p>
    </div>
  );
}

function LaptopFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto w-full max-w-[620px] select-none">
      <div className="relative rounded-t-[16px] border-[6px] border-[#1f1f22] bg-[#0e0e10] p-[2px] shadow-[0_28px_80px_rgba(0,0,0,0.75)]">
        <div className="absolute left-1/2 top-0 z-20 h-[7px] w-14 -translate-x-1/2 rounded-b-md bg-[#1f1f22]">
          <span className="mx-auto mt-[2px] block h-1 w-1 rounded-full bg-[#3f3f46]" />
        </div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#0b0a09]">
          {children}
        </div>
      </div>
      <div className="relative mx-[-5%] h-[11px] rounded-b-[14px] bg-gradient-to-b from-[#d4d4d8] via-[#a1a1aa] to-[#52525b] shadow-[0_14px_30px_rgba(0,0,0,0.65)]">
        <div className="mx-auto h-[3px] w-24 rounded-b-full bg-[#3f3f46]/80" />
      </div>
    </div>
  );
}

function ReconMockup() {
  return (
    <LaptopFrame>
      <div className="flex h-full flex-col bg-[#08090d] p-2.5 font-mono-label text-white sm:p-4">
        <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 sm:mb-3 sm:pb-2">
          <span className="flex items-center gap-1.5 text-[8px] font-semibold text-[#ff6a1a] sm:gap-2 sm:text-[10px]">
            <Terminal className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            RECON v3.2 · 15-PHASE
          </span>
          <span className="rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[6.5px] text-emerald-400 sm:px-2 sm:text-[8px]">
            30+ Tools
          </span>
        </div>
        <div className="grid flex-1 grid-cols-[1.25fr_0.75fr] gap-2 sm:gap-3">
          <div className="space-y-1 overflow-hidden rounded-lg border border-white/10 bg-[#0d1017] p-2 text-[6.5px] leading-snug sm:space-y-1.5 sm:p-3 sm:text-[8.5px] sm:leading-relaxed">
            <p className="truncate text-emerald-400">$ ./recon.sh --target target.com</p>
            <p className="truncate text-slate-400">[01/15] subfinder → <span className="text-white">418 subs</span></p>
            <p className="truncate text-slate-400">[04/15] httpx → <span className="text-cyan-400">126 live</span></p>
            <p className="truncate text-slate-400">[08/15] nuclei → <span className="text-amber-300">9 hits</span></p>
            <p className="truncate text-slate-400">[12/15] chains → <span className="text-[#ff6a1a]">2 HIGH</span></p>
            <p className="truncate text-slate-400">[15/15] export → <span className="text-white">html · xml</span></p>
            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/10 sm:mt-2 sm:h-1.5">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#ff4d00] via-amber-400 to-emerald-400" />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-1.5 sm:gap-2">
            {[
              { label: 'Findings', val: '7+', col: 'text-[#ff6a1a]' },
              { label: 'Formats', val: '7', col: 'text-cyan-400' },
              { label: 'Export', val: 'Burp XML', col: 'text-emerald-400' },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border border-white/10 bg-[#0d1017] p-1.5 sm:p-2.5">
                <p className="text-[6px] text-slate-400 sm:text-[7.5px]">{k.label}</p>
                <p className={`font-display text-[11px] leading-tight tracking-wide sm:text-[17px] ${k.col}`}>{k.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LaptopFrame>
  );
}

function CloudAiMockup() {
  const [idx, setIdx] = useState(0);
  const current = CLOUD_AI_SLIDES[idx];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i - 1 + CLOUD_AI_SLIDES.length) % CLOUD_AI_SLIDES.length);
  };
  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIdx((i) => (i + 1) % CLOUD_AI_SLIDES.length);
  };

  return (
    <div className="relative mx-auto w-full max-w-[660px]">
      <ShowcaseFrame
        src={current.src}
        alt={`Cloud AI Microservices — ${current.label}`}
        imgClassName="h-full w-full object-contain bg-[#0d1220]"
        overlay={
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-[#ff4d00]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-colors hover:bg-[#ff4d00]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md">
              {CLOUD_AI_SLIDES.map((slide, sIdx) => (
                <button
                  key={slide.label}
                  type="button"
                  onClick={() => setIdx(sIdx)}
                  aria-label={slide.label}
                  className={`h-2 rounded-full transition-all ${
                    sIdx === idx ? 'w-5 bg-[#ff4d00]' : 'w-2 bg-white/35 hover:bg-white/65'
                  }`}
                />
              ))}
            </div>
          </>
        }
      />
      <p className="font-mono-label mt-2.5 text-center text-[10.5px] text-[#9f9893]">
        Slide {idx + 1} / {CLOUD_AI_SLIDES.length} · <span className="text-white/85">{current.label}</span>
      </p>
    </div>
  );
}

function HomfyMockup() {
  return (
    <LaptopFrame>
      <div className="flex h-full flex-col bg-[#f8fafc] p-2.5 text-slate-900 sm:p-4">
        <div className="mb-2 flex items-center justify-between border-b border-slate-200 pb-1.5 sm:mb-3 sm:pb-2">
          <span className="text-[9px] font-extrabold text-blue-700 sm:text-[11px]">
            HOMFY <span className="hidden font-normal text-slate-400 sm:inline">· Student Housing</span>
          </span>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-[5.5px] font-semibold text-emerald-700 sm:gap-1 sm:px-2 sm:text-[7px]">
              <Lock className="h-2 w-2 sm:h-2.5 sm:w-2.5" /> JWT · Zod
            </span>
            <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[5.5px] font-semibold text-white sm:px-2 sm:text-[7px]">
              EN/ع
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {[
            ['Verified', '240+', 'text-blue-600'],
            ['Chats', '84', 'text-emerald-600'],
            ['Visits', '39', 'text-indigo-600'],
          ].map(([l, v, c]) => (
            <div key={l} className="rounded-md border border-slate-200 bg-white p-1.5 sm:rounded-lg sm:p-2">
              <p className="text-[5.5px] text-slate-500 sm:text-[6.5px]">{l}</p>
              <p className={`text-[10px] font-bold sm:text-[12px] ${c}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 grid flex-1 grid-cols-2 gap-1.5 sm:mt-3 sm:gap-2">
          {[
            ['New Alamein Studio', 'Near AIU', 'Verified'],
            ['Smouha Shared Apt', '3 Beds · Wi-Fi', 'Chat'],
            ['Miami Flat', 'Furnished', 'Checked'],
            ['RBAC Guard', 'Helmet · Rate Limit', 'Active'],
          ].map(([title, sub, badge]) => (
            <div key={title} className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-1.5 sm:rounded-lg sm:p-2.5">
              <div>
                <p className="truncate text-[6.5px] font-bold text-slate-800 sm:text-[8.5px]">{title}</p>
                <p className="truncate text-[5.5px] text-slate-500 sm:text-[7px]">{sub}</p>
              </div>
              <span className="mt-1 self-start rounded bg-blue-50 px-1 py-0.5 text-[5.5px] font-semibold text-blue-700 sm:mt-2 sm:px-1.5 sm:text-[6.5px]">
                {badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </LaptopFrame>
  );
}

export default function ProjectMockup({ type }: { type: MockupType }) {
  switch (type) {
    case 'xuanhai':
      return <XuanHaiShowcase />;
    case 'shoply':
      return (
        <ShowcaseFrame
          src="/images/projects/shoply-showcase.jpg"
          alt="Shoply — Secure E-Commerce Platform"
        />
      );
    case 'lightdigital':
      return (
        <ShowcaseFrame
          src="/images/projects/lightdigital-showcase.jpg"
          alt="Light Digital Marketing Agency Portfolio"
        />
      );
    case 'mirhalgo':
      return (
        <ShowcaseFrame
          src="/images/projects/mirhalgo-showcase.jpg"
          alt="MirhalGo — Live Web Platform"
        />
      );
    case 'tourbillon':
      return (
        <ShowcaseFrame
          src="/images/projects/tourbillon-showcase.jpg"
          alt="Tourbillon — Luxury Watches Showcase"
        />
      );
    case 'recon':
      return <ReconMockup />;
    case 'cloud-ai':
      return <CloudAiMockup />;
    case 'homfy':
      return <HomfyMockup />;
  }
}
