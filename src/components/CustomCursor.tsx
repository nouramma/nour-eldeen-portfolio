import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine) return;

    document.documentElement.classList.add('custom-cursor-active');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let isHovering = false;
    let isVisible = false;
    let rafId = 0;

    const ring = ringRef.current;
    const dot = dotRef.current;

    const isInteractive = (el: EventTarget | null): boolean => {
      if (!(el instanceof Element)) return false;
      return Boolean(
        el.closest(
          'a, button, input, textarea, select, [data-interactive], [role="button"]'
        )
      );
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      isHovering = isInteractive(e.target);
      if (!isVisible) {
        isVisible = true;
        if (ring) ring.style.opacity = '1';
        if (dot) dot.style.opacity = '1';
      }
      if (dot) {
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
    };

    const onLeave = () => {
      isVisible = false;
      if (ring) ring.style.opacity = '0';
      if (dot) dot.style.opacity = '0';
    };

    const loop = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ring) {
        const size = isHovering ? 46 : 30;
        ring.style.width = `${size}px`;
        ring.style.height = `${size}px`;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        ring.style.borderColor = isHovering
          ? 'rgba(255, 77, 0, 0.85)'
          : 'rgba(255, 255, 255, 0.42)';
        ring.style.backgroundColor = isHovering
          ? 'rgba(255, 77, 0, 0.14)'
          : 'transparent';
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-[30px] w-[30px] rounded-full border border-white/40 opacity-0 transition-[width,height,border-color,background-color,opacity] duration-150 ease-out md:block"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-1.5 w-1.5 rounded-full bg-[#ff4d00] opacity-0 shadow-[0_0_8px_#ff4d00] transition-opacity duration-150 md:block"
      />
    </>
  );
}
