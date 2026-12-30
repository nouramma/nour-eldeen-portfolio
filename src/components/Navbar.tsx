import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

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
      className={`pointer-events-none fixed left-0 right-0 top-5 z-[120] flex items-center justify-center px-4 transition-all duration-700 ease-out ${
        loaded ? 'translate-y-0 opacity-100' : '-translate-y-6 opacity-0'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-[#12100f]/78 px-2 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
      >
        {NAV_LINKS.map((link) => {
          const isActive = active === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium tracking-[0.01em] transition-all duration-200 ${
                isActive
                  ? 'bg-white/12 text-white'
                  : 'text-[#a8a19c] hover:bg-white/5 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </nav>

      {/* Subtle top-right orange action indicator matching the video */}
      <button
        type="button"
        onClick={() => onNavigate('contact')}
        aria-label="Jump to contact"
        className="pointer-events-auto fixed right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#ff4d00] text-white shadow-[0_0_24px_rgba(255,77,0,0.65)] transition-transform duration-200 hover:scale-110"
      >
        <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
      </button>
    </header>
  );
}
