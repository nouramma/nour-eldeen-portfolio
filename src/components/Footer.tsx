import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate: (id: string) => void;
  onBackToTop: () => void;
}

const PAGES = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer({ onNavigate, onBackToTop }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmark,
        { yPercent: 38, opacity: 0.5 },
        {
          yPercent: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            end: 'bottom bottom',
            scrub: 0.8,
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#070606] pt-20 pb-8"
    >
      {/* Intense fiery horizon radial glow along bottom */}
      <div
        aria-hidden="true"
        className="footer-radial-glow pointer-events-none absolute inset-x-0 bottom-0 h-[55vh]"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 md:px-12 lg:px-20">
        {/* Top Row */}
        <div className="mb-14 grid grid-cols-1 gap-12 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
              Get in touch
            </p>
            <div className="flex flex-wrap items-baseline gap-x-3">
              <span
                className="font-display text-white"
                style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)', lineHeight: 0.96 }}
              >
                LET&apos;S BUILD
              </span>
              <span
                className="font-editorial text-[#ff4d00]"
                style={{ fontSize: 'clamp(2.7rem, 5vw, 4.4rem)', lineHeight: 0.96 }}
              >
                it
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span
                className="font-editorial text-[#ff4d00]"
                style={{ fontSize: 'clamp(2.7rem, 5vw, 4.4rem)', lineHeight: 0.96 }}
              >
                together
              </span>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                aria-label="Start a project"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#ff4d00] text-white shadow-[0_0_24px_rgba(255,77,0,0.65)] transition-transform duration-200 hover:scale-110"
              >
                <ArrowUpRight className="h-5 w-5" strokeWidth={2.4} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 text-[13px]">
            <div>
              <p className="font-mono-label mb-4 text-[10px] uppercase tracking-[0.2em] text-[#7c7570]">
                Pages
              </p>
              <ul className="space-y-2.5">
                {PAGES.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => onNavigate(p.id)}
                      className="text-[#c7c0ba] transition-colors hover:text-[#ff4d00]"
                    >
                      {p.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono-label mb-4 text-[10px] uppercase tracking-[0.2em] text-[#7c7570]">
                Elsewhere
              </p>
              <ul className="space-y-2.5 text-[#c7c0ba]">
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#ff4d00]"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#ff4d00]"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.mediumUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#ff4d00]"
                  >
                    Medium
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li className="text-[#8f8985]">{PROFILE.location}</li>
                <li className="pt-2">
                  <button
                    type="button"
                    onClick={onBackToTop}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[11.5px] font-medium text-white transition-all hover:border-[#ff4d00]/50 hover:text-[#ff6a1a]"
                  >
                    Back to top
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Monumental Bottom-Lit Wordmark */}
      <div
        ref={wordmarkRef}
        className="relative z-10 mx-auto max-w-[1440px] px-3 pt-4 will-change-transform"
      >
        <div className="relative select-none text-center">
          <span
            className="font-display text-footer-fire block w-full leading-[0.84]"
            style={{
              fontSize: 'clamp(4.8rem, 22vw, 22rem)',
              filter: 'drop-shadow(0 18px 45px rgba(255, 68, 0, 0.42))',
            }}
          >
            {PROFILE.firstName}
          </span>
          <span
            className="font-editorial absolute bottom-[4%] right-[3%] text-white drop-shadow-[0_10px_28px_rgba(0,0,0,0.8)]"
            style={{ fontSize: 'clamp(2rem, 6.2vw, 6.2rem)', lineHeight: 0.9 }}
          >
            {PROFILE.lastName}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between px-4 text-[11px] text-[#a89f99]">
          <span className="font-mono-label">
            © {PROFILE.copyrightYear} {PROFILE.fullName}
          </span>
          <span className="font-mono-label hidden sm:inline">
            Built with React · GSAP · Lenis
          </span>
        </div>
      </div>
    </footer>
  );
}
