import { useEffect, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  loaded: boolean;
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ loaded, onNavigate }: NavbarProps) {
  const [active, setActive] = useState<string>('');

  useEffect(() => {
    const trackedIds = ['about', 'experience', 'work', 'stack', 'services', 'contact'];
    const sections = trackedIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          const hit = visible[0].target.id;
          // Keep Stack clean without prematurely highlighting Services
          setActive(hit === 'stack' ? 'work' : hit);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`pointer-events-none fixed left-0 right-0 top-4 z-[120] flex items-center justify-center px-3 transition-all duration-700 ease-out sm:top-5 sm:px-4 ${
        loaded ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full border border-white/10 bg-[#12100f]/82 px-1.5 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-md sm:gap-1 sm:px-2"
      >
        {NAV_LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium tracking-[0.01em] transition-all duration-200 sm:px-3.5 sm:text-[12px] ${
                isActive
                  ? 'bg-white/12 text-white'
                  : 'text-[#a8a19c] hover:bg-white/5 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          );
        })}
        <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-white/15" />
        <a
          href={PROFILE.cvUrl}
          download={PROFILE.cvFileName}
          aria-label="Download CV"
          className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#ff4d00]/45 bg-[#ff4d00]/15 px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.01em] text-[#ffd3bd] transition-all duration-200 hover:bg-[#ff4d00] hover:text-white sm:px-3.5 sm:text-[12px]"
        >
          <Download className="h-3 w-3 shrink-0" />
          <span>CV</span>
        </a>
      </nav>

      {/* Top-right orange action indicator (hidden on small phones so it never collides with navbar) */}
      <button
        type="button"
        onClick={() => onNavigate('contact')}
        aria-label="Jump to contact"
        className="pointer-events-auto fixed right-5 top-5 hidden h-9 w-9 items-center justify-center rounded-full bg-[#ff4d00] text-white shadow-[0_0_24px_rgba(255,77,0,0.65)] transition-transform duration-200 hover:scale-110 md:flex"
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
      </button>
    </header>
  );
}
