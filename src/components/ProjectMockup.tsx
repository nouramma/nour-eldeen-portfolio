import { useState } from 'react';
import { ChevronLeft, ChevronRight, Lock, ShieldCheck, Terminal } from 'lucide-react';
import type { MockupType } from '../data/portfolio';

const XUANHAI_SLIDES = [
  { src: '/images/projects/xuanhai-1.jpg', label: 'Storefront & Identity' },
  { src: '/images/projects/xuanhai-2.jpg', label: 'Collections & Filters' },
  { src: '/images/projects/xuanhai-3.jpg', label: 'Product Details' },
  { src: '/images/projects/xuanhai-4.jpg', label: 'Admin Inventory' },
  { src: '/images/projects/xuanhai-5.jpg', label: 'Cart & Checkout' },
  { src: '/images/projects/xuanhai-6.jpg', label: 'Orders & Shipping' },
];

function ShowcaseFrame({
  src,
  alt,
  overlay,
}: {
  src: string;
  alt: string;
  overlay?: React.ReactNode;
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
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0a09]">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover object-top"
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
      <div className="flex h-full flex-col bg-[#08090d] p-4 font-mono-label text-white">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
          <span className="flex items-center gap-2 text-[10px] font-semibold text-[#ff6a1a]">
            <Terminal className="h-3.5 w-3.5" />
            RECON v3.2 · 15-PHASE PIPELINE
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] text-emerald-400">
            30+ Tools Ready
          </span>
        </div>
        <div className="grid flex-1 grid-cols-[1.2fr_0.8fr] gap-3">
          <div className="space-y-1.5 rounded-lg border border-white/10 bg-[#0d1017] p-3 text-[8.5px] leading-relaxed">
            <p className="text-emerald-400">$ ./recon.sh --target target.com --full</p>
            <p className="text-slate-400">[01/15] subfinder + amass → <span className="text-white">418 subdomains</span></p>
            <p className="text-slate-400">[04/15] httpx probing → <span className="text-cyan-400">126 live hosts</span></p>
            <p className="text-slate-400">[08/15] nuclei + dalfox → <span className="text-amber-300">9 anomalies</span></p>
            <p className="text-slate-400">[12/15] chain correlation → <span className="text-[#ff6a1a]">2 HIGH paths</span></p>
            <p className="text-slate-400">[15/15] export → <span className="text-white">report.html · burp.xml</span></p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-full rounded-full bg-gradient-to-r from-[#ff4d00] via-amber-400 to-emerald-400" />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-2">
            {[
              { label: 'Valid Findings', val: '7+', col: 'text-[#ff6a1a]' },
              { label: 'Report Formats', val: '7', col: 'text-cyan-400' },
              { label: 'Export Target', val: 'Burp XML', col: 'text-emerald-400' },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border border-white/10 bg-[#0d1017] p-2.5">
                <p className="text-[7.5px] text-slate-400">{k.label}</p>
                <p className={`font-display text-[17px] tracking-wide ${k.col}`}>{k.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LaptopFrame>
  );
}

function CloudAiMockup() {
  return (
    <LaptopFrame>
      <div className="flex h-full flex-col bg-[#0a0c10] p-4 text-white">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
          <span className="flex items-center gap-2 text-[10px] font-bold text-amber-400">
            <ShieldCheck className="h-3.5 w-3.5" />
            AWS SECURE AI ARCHITECTURE
          </span>
          <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[7.5px] font-semibold text-amber-300">
            KMS · WAF · VPC Flow Logs
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 text-center text-[8px]">
          {['IAM Least-Priv', 'VPC Isolated', 'AWS WAF', 'ELB + Auto'].map((box) => (
            <div key={box} className="rounded-lg border border-amber-500/25 bg-[#12161f] px-2 py-2 font-semibold text-amber-200">
              {box}
            </div>
          ))}
        </div>
        <div className="my-2.5 rounded-lg border border-[#ff4d00]/40 bg-[#ff4d00]/10 py-1.5 text-center font-mono-label text-[9px] font-semibold text-[#ffb38a]">
          Apache Kafka Event Bus · Async Microservices
        </div>
        <div className="grid flex-1 grid-cols-5 gap-1.5">
          {['TTS', 'STT', 'AI Chat', 'Doc Reader', 'Quiz Gen'].map((svc) => (
            <div
              key={svc}
              className="flex flex-col items-center justify-center rounded-lg border border-white/10 bg-[#12161f] p-2 text-center"
            >
              <span className="mb-1.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="text-[8px] font-semibold text-white">{svc}</span>
              <span className="text-[6.5px] text-slate-400">Docker</span>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex items-center justify-between font-mono-label text-[7.5px] text-slate-400">
          <span>RDS · S3 · Lambda · EC2</span>
          <span className="text-emerald-400">Automated Vuln Scan: Passed</span>
        </div>
      </div>
    </LaptopFrame>
  );
}

function HomfyMockup() {
  return (
    <LaptopFrame>
      <div className="flex h-full flex-col bg-[#f8fafc] p-4 text-slate-900">
        <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-2">
          <span className="text-[11px] font-extrabold text-blue-700">
            HOMFY <span className="font-normal text-slate-400">· Student Housing</span>
          </span>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[7px] font-semibold text-emerald-700">
              <Lock className="h-2.5 w-2.5" /> Helmet · JWT · Zod
            </span>
            <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[7px] font-semibold text-white">
              EN / عربي
            </span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            ['Verified Homes', '240+', 'text-blue-600'],
            ['Active Chats', '84', 'text-emerald-600'],
            ['Visit Requests', '39', 'text-indigo-600'],
          ].map(([l, v, c]) => (
            <div key={l} className="rounded-lg border border-slate-200 bg-white p-2">
              <p className="text-[6.5px] text-slate-500">{l}</p>
              <p className={`text-[12px] font-bold ${c}`}>{v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 grid flex-1 grid-cols-2 gap-2">
          {[
            ['New Alamein Studio', '2 Rooms · Near AIU', 'Verified'],
            ['Smouha Shared Apt', '3 Beds · Wi-Fi', 'Instant Chat'],
            ['Miami Sea-View Flat', 'Furnished · Safe', 'Owner Checked'],
            ['RBAC Guard Layer', 'bcrypt + Rate Limit', 'Active'],
          ].map(([title, sub, badge]) => (
            <div key={title} className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-2.5">
              <div>
                <p className="text-[8.5px] font-bold text-slate-800">{title}</p>
                <p className="text-[7px] text-slate-500">{sub}</p>
              </div>
              <span className="mt-2 self-start rounded bg-blue-50 px-1.5 py-0.5 text-[6.5px] font-semibold text-blue-700">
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
