import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroAboutStage from './components/HeroAboutStage';
import Experience from './components/Experience';
import Work from './components/Work';
import MoreProjects from './components/MoreProjects';
import Stack from './components/Stack';
import Services from './components/Services';
import Contact, { type ProjectNeed } from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [selectedNeed, setSelectedNeed] = useState<ProjectNeed>('Website');
  const lenisRef = useRef<Lenis | null>(null);
  const aboutScrollGetterRef = useRef<(() => number) | null>(null);

  const registerAboutScrollTarget = useCallback((getter: () => number) => {
    aboutScrollGetterRef.current = getter;
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // Pause scroll while preloader is visible
    if (!loaded) {
      lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis.start();
      document.body.style.overflow = '';
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      const t1 = window.setTimeout(() => ScrollTrigger.refresh(), 160);
      const t2 = window.setTimeout(() => ScrollTrigger.refresh(), 720);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        gsap.ticker.remove(tickerCb);
        lenis.destroy();
        lenisRef.current = null;
      };
    }

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loaded]);

  const handleNavigate = useCallback((id: string) => {
    if (id === 'about' && aboutScrollGetterRef.current) {
      const targetY = aboutScrollGetterRef.current();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetY, { duration: 1.25 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.15, offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.3 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectService = useCallback(
    (option: 'Website' | 'Business system') => {
      setSelectedNeed(option);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handlePreloaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#070606] text-[#f5f5f5]">
      <div aria-hidden="true" className="grain-overlay" />
      <CustomCursor />

      {!loaded && <Preloader onComplete={handlePreloaderComplete} />}

      <Navbar loaded={loaded} onNavigate={handleNavigate} />

      <main>
        <HeroAboutStage
          loaded={loaded}
          onNavigate={handleNavigate}
          registerAboutScrollTarget={registerAboutScrollTarget}
        />
        <Experience />
        <Work onNavigate={handleNavigate} />
        <MoreProjects />
        <Stack />
        <Services onSelectService={handleSelectService} />
        <Contact selectedNeed={selectedNeed} onChangeNeed={setSelectedNeed} />
      </main>

      <Footer onNavigate={handleNavigate} onBackToTop={handleBackToTop} />
    </div>
  );
}
