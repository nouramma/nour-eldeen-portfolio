import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Globe, GraduationCap, MapPin, Shield } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface BioWord {
  text: string;
  accent?: boolean;
}

const BIO_WORDS: BioWord[] = [
  { text: "I'm" },
  { text: 'Youssef,' },
  { text: 'a' },
  { text: 'computer' },
  { text: 'science' },
  { text: 'student' },
  { text: 'in' },
  { text: 'Cairo' },
  { text: 'specialising' },
  { text: 'in' },
  { text: 'network', accent: true },
  { text: '&', accent: true },
  { text: 'cybersecurity.', accent: true },
  { text: 'I' },
  { text: 'build' },
  { text: 'websites' },
  { text: 'for' },
  { text: 'companies' },
  { text: 'and' },
  { text: 'the', accent: true },
  { text: 'systems', accent: true },
  { text: 'behind', accent: true },
  { text: 'them,', accent: true },
  { text: 'from' },
  { text: 'the' },
  { text: 'database' },
  { text: 'to' },
  { text: 'the' },
  { text: 'screen.' },
];

interface AboutProps {
  onNavigate: (id: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [poseTwo, setPoseTwo] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const wordEls = wordsRef.current.filter(Boolean) as HTMLSpanElement[];

      // Scrubbed word-by-word illumination
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          end: 'bottom 78%',
          scrub: 0.7,
          onUpdate: (self) => {
            setPoseTwo(self.progress > 0.52);
          },
        },
      });

      wordEls.forEach((el, idx) => {
        const isAccent = el.dataset.accent === 'true';
        tl.to(
          el,
          {
            color: isAccent ? '#ff4d00' : '#f5f5f5',
            opacity: 1,
            textShadow: isAccent ? '0 0 18px rgba(255,77,0,0.28)' : 'none',
            duration: 0.16,
            ease: 'none',
          },
          idx * 0.045
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const pills = [
    { icon: MapPin, text: PROFILE.location },
    { icon: Shield, text: PROFILE.degree },
    { icon: GraduationCap, text: PROFILE.university },
    { icon: Globe, text: PROFILE.languages },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#070606] px-6 py-28 md:px-12 lg:px-20"
    >
      {/* Ambient right-side spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[10%] h-[80vh] w-[55vw] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 72, 0, 0.22) 0%, rgba(160, 32, 0, 0.08) 45%, rgba(7, 6, 6, 0) 75%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        {/* Left column */}
        <div>
          <p className="font-mono-label mb-4 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
            About
          </p>

          <h2 className="mb-8">
            <span
              className="font-display block text-white"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: 0.94 }}
            >
              I BUILD THE SYSTEMS
            </span>
            <span
              className="font-editorial block text-[#ff4d00]"
              style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.9rem)', lineHeight: 0.98 }}
            >
              businesses run on.
            </span>
          </h2>

          {/* Scroll-scrubbed word-by-word illumination bio */}
          <p className="mb-9 max-w-[650px] text-[clamp(1.2rem,2.1vw,1.65rem)] leading-[1.45] font-medium tracking-[-0.01em]">
            {BIO_WORDS.map((word, idx) => (
              <span
                key={idx}
                ref={(el) => {
                  wordsRef.current[idx] = el;
                }}
                data-accent={word.accent ? 'true' : 'false'}
                className={word.accent ? 'font-editorial text-[1.14em]' : ''}
                style={{ color: '#3e3a38', opacity: 0.85 }}
              >
                {word.text}{' '}
              </span>
            ))}
          </p>

          {/* 4 metadata pills */}
          <div className="mb-9 flex flex-wrap gap-2.5">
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

          {/* CTA row */}
          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-6 py-3 text-[13px] font-semibold text-white shadow-[0_0_28px_rgba(255,77,0,0.45)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#ff6a1a]"
            >
              See what I&apos;ve built
            </button>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-transparent px-5 py-3 text-[13px] font-medium text-white transition-all duration-200 hover:border-white/35 hover:bg-white/5"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right column — Seated portrait crossfade with glowing orange floor ring */}
        <div className="relative mx-auto flex w-full max-w-[460px] flex-col items-center">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl">
            {/* Soft radial vignette mask melting portrait into #070606 */}
            <img
              src="/images/about-chair-1.png"
              alt="Youssef Mohamed leaning on studio chair"
              className={`absolute inset-0 h-full w-full object-contain object-bottom transition-all duration-700 ease-out ${
                poseTwo ? 'scale-[0.98] opacity-0' : 'scale-100 opacity-100'
              }`}
              style={{
                maskImage:
                  'radial-gradient(ellipse 76% 80% at 50% 49%, #000 44%, transparent 94%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 80% at 50% 49%, #000 44%, transparent 94%)',
              }}
            />
            <img
              src="/images/about-chair-2.png"
              alt="Youssef Mohamed working on laptop in leather armchair"
              className={`absolute inset-0 h-full w-full object-contain object-bottom transition-all duration-700 ease-out ${
                poseTwo ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
              }`}
              style={{
                maskImage:
                  'radial-gradient(ellipse 76% 80% at 50% 49%, #000 44%, transparent 94%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 80% at 50% 49%, #000 44%, transparent 94%)',
              }}
            />

            {/* Glowing orange floor ring beneath chair */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-1/2 h-12 w-56 -translate-x-1/2 rounded-full border border-[#ff4d00]/55"
              style={{
                boxShadow:
                  '0 0 36px 6px rgba(255, 77, 0, 0.35), inset 0 0 24px rgba(255, 77, 0, 0.25)',
                transform: 'translateX(-50%) rotateX(72deg)',
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => setPoseTwo((prev) => !prev)}
            className="font-mono-label mt-3 text-[10px] tracking-[0.2em] text-[#8f8985] uppercase transition-colors hover:text-[#ff4d00]"
          >
            {poseTwo ? 'back to work' : 'scroll or click to switch pose'}
          </button>
        </div>
      </div>
    </section>
  );
}
