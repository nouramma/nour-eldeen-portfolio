import { useEffect, useMemo, useRef, useState } from 'react';
import { ALL_STACK_TOOLS, STACK_GROUPS } from '../data/portfolio';
import ToolIcon from './ToolIcons';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

function createFibonacciSphere(count: number, radius: number): Vec3[] {
  const pts: Vec3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    pts.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
    });
  }
  return pts;
}

export default function Stack() {
  const [hoveredGroupId, setHoveredGroupId] = useState<string | null>(null);
  const [lockedGroupId, setLockedGroupId] = useState<string | null>(null);
  const activeGroupId = lockedGroupId ?? hoveredGroupId;
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const basePositions = useMemo(
    () => createFibonacciSphere(ALL_STACK_TOOLS.length, 158),
    []
  );

  const activeGroupRef = useRef<string | null>(null);
  useEffect(() => {
    activeGroupRef.current = activeGroupId;
  }, [activeGroupId]);

  useEffect(() => {
    const n = ALL_STACK_TOOLS.length;
    const current = basePositions.map((p) => ({
      x: p.x,
      y: p.y,
      z: p.z,
      scale: 1,
      opacity: 1,
      labelOpacity: 0,
    }));

    let rotY = 0;
    let rotX = 0.22;
    let velY = 0.0042;
    let velX = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const stage = stageRef.current;
    if (!stage) return;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      velY = dx * 0.008;
      velX = dy * 0.006;
      rotY += velY;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + velX));
    };
    const onUp = () => {
      dragging = false;
    };

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);

    let rafId = 0;
    const animate = () => {
      const groupId = activeGroupRef.current;
      if (!dragging) {
        if (!groupId) {
          rotY += velY;
          velY = velY * 0.96 + 0.0042 * 0.04;
          rotX += velX;
          velX *= 0.93;
        } else {
          rotY += 0.002;
        }
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Matching tools list for crisp front row
      const matchingIndices: number[] = [];
      if (groupId) {
        ALL_STACK_TOOLS.forEach((tool, idx) => {
          if (tool.groupId === groupId) matchingIndices.push(idx);
        });
      }
      const vw = stage.clientWidth;
      const isTiny = vw < 380;
      const isMobile = vw < 520;
      const sphereScale = isTiny ? 0.68 : isMobile ? 0.78 : 1;
      const spacing = isTiny ? 60 : isMobile ? 66 : vw < 640 ? 78 : 104;

      for (let i = 0; i < n; i++) {
        const bp = basePositions[i];
        // Rotate 3D sphere point scaled for viewport
        const x1 = (bp.x * cosY - bp.z * sinY) * sphereScale;
        const z1 = (bp.z * cosY + bp.x * sinY) * sphereScale;
        const y2 = (bp.y * cosX - z1 * sinX) * sphereScale;
        const z2 = z1 * cosX + bp.y * sinX;

        const depthScale = (z2 + 340) / 480;
        const depthOpacity = Math.max(0.28, Math.min(1, (z2 + 230) / 360));

        let tx = x1;
        let ty = y2;
        let tz = z2;
        let ts = (isMobile ? 0.64 : 0.72) + depthScale * (isMobile ? 0.32 : 0.42);
        let to = depthOpacity;
        let tLabel = 0;

        if (groupId) {
          const matchPos = matchingIndices.indexOf(i);
          if (matchPos !== -1) {
            const total = matchingIndices.length;
            tx = (matchPos - (total - 1) / 2) * spacing;
            ty = -6;
            tz = 380;
            ts = isMobile ? 0.94 : vw < 640 ? 1.06 : 1.24;
            to = 1;
            tLabel = 1;
          } else {
            tx = x1 * 1.18;
            ty = y2 * 1.12;
            tz = z2 - 180;
            to = 0.1;
            ts = 0.54 + depthScale * 0.2;
            tLabel = 0;
          }
        }

        const c = current[i];
        c.x += (tx - c.x) * 0.12;
        c.y += (ty - c.y) * 0.12;
        c.z += (tz - c.z) * 0.12;
        c.scale += (ts - c.scale) * 0.12;
        c.opacity += (to - c.opacity) * 0.12;
        c.labelOpacity += (tLabel - c.labelOpacity) * 0.14;

        const tileEl = tileRefs.current[i];
        if (tileEl) {
          tileEl.style.transform = `translate3d(${c.x}px, ${c.y}px, 0) translate(-50%, -50%) scale(${c.scale})`;
          tileEl.style.opacity = String(c.opacity);
          tileEl.style.zIndex = String(Math.round(c.z + 300));
          tileEl.style.filter =
            groupId && matchingIndices.indexOf(i) === -1 ? 'blur(1.4px)' : 'none';
        }

        const labelEl = labelRefs.current[i];
        if (labelEl) {
          labelEl.style.opacity = String(c.labelOpacity);
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
    };
  }, [basePositions]);

  const activeGroup = STACK_GROUPS.find((g) => g.id === activeGroupId) || null;

  return (
    <section
      id="stack"
      className="relative w-full overflow-hidden bg-[#070606] px-6 py-28 md:px-12 lg:px-20"
    >
      {/* Subtle scroll transition cue above */}
      <div className="mb-14 flex flex-col items-center justify-center gap-2 text-center">
        <span className="animate-pulse-glow h-2 w-2 rounded-full bg-[#ff4d00]" />
        <p className="font-mono-label text-[10.5px] tracking-[0.2em] text-[#8f8985]">
          Entering · <span className="text-white/80">the stack</span>
        </p>
      </div>

      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left column */}
        <div>
          <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
            Stack
          </p>
          <h2 className="mb-5">
            <span
              className="font-display block text-white"
              style={{ fontSize: 'clamp(2.8rem, 5.2vw, 4.6rem)', lineHeight: 0.94 }}
            >
              TOOLS I
            </span>
            <span
              className="font-editorial block text-[#ff4d00]"
              style={{ fontSize: 'clamp(2.7rem, 5vw, 4.5rem)', lineHeight: 0.98 }}
            >
              ship with
            </span>
          </h2>
          <p className="mb-10 max-w-[380px] text-[13.5px] leading-relaxed text-[#9f9893]">
            From Burp Suite and AWS security pipelines to production React interfaces.
            Point at a group to light it up, or drag the sphere.
          </p>

          {/* 5 Interactive Categories */}
          <div
            className="relative space-y-1 border-l border-white/12 pl-5"
            onMouseLeave={() => setHoveredGroupId(null)}
          >
            {STACK_GROUPS.map((group) => {
              const isActive = activeGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onMouseEnter={() => setHoveredGroupId(group.id)}
                  onClick={() =>
                    setLockedGroupId((prev) => (prev === group.id ? null : group.id))
                  }
                  className="group relative block w-full py-2.5 text-left transition-all"
                >
                  {/* Active orange rail dot */}
                  <span
                    className={`absolute -left-[24.5px] top-4 h-2 w-2 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'scale-125 bg-[#ff4d00] shadow-[0_0_14px_#ff4d00]'
                        : 'bg-white/25 group-hover:bg-[#ff4d00]/60'
                    }`}
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono-label text-[10.5px] ${
                          isActive ? 'text-[#ff4d00]' : 'text-[#7c7570]'
                        }`}
                      >
                        {group.index}
                      </span>
                      <span
                        className={`font-display text-[clamp(1.25rem,2vw,1.65rem)] tracking-[0.02em] transition-colors ${
                          isActive ? 'text-white' : 'text-white/65 group-hover:text-white'
                        }`}
                      >
                        {group.label}
                      </span>
                    </div>
                    <span className="font-mono-label text-[10px] text-[#7c7570]">
                      {group.tools.length}
                    </span>
                  </div>

                  {/* Inline expanded tool pills when active */}
                  <div
                    className={`flex flex-wrap gap-1.5 overflow-hidden transition-all duration-300 ${
                      isActive ? 'mt-2.5 max-h-24 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    {group.tools.map((tool) => (
                      <span
                        key={tool.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#ff4d00]/35 bg-[#ff4d00]/10 px-2.5 py-1 text-[10.5px] font-medium text-[#ffd6c2]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d00]" />
                        {tool.name}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column — 3D Orbiting Sphere / Flat Focus Carousel */}
        <div className="relative flex flex-col items-center">
          <div
            ref={stageRef}
            data-interactive
            className="relative h-[320px] w-full max-w-[540px] cursor-grab touch-none select-none overflow-visible active:cursor-grabbing sm:h-[440px]"
          >
            {/* Fiery orange ambient orb behind sphere */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 77, 0, 0.42) 0%, rgba(190, 32, 0, 0.16) 46%, rgba(7, 6, 6, 0) 74%)',
              }}
            />

            {/* Subtle orbital guide rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[220px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff4d00]/15"
            />

            {ALL_STACK_TOOLS.map((tool, idx) => (
              <div
                key={tool.id}
                ref={(el) => {
                  tileRefs.current[idx] = el;
                }}
                className="pointer-events-none absolute left-1/2 top-1/2 flex flex-col items-center will-change-transform"
              >
                <div className="flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-white/80 bg-gradient-to-br from-white to-[#ece9e6] shadow-[0_14px_34px_rgba(0,0,0,0.55),0_0_18px_rgba(255,77,0,0.18)] sm:h-[56px] sm:w-[56px] sm:rounded-2xl">
                  <ToolIcon id={tool.id} />
                </div>
                <span
                  ref={(el) => {
                    labelRefs.current[idx] = el;
                  }}
                  className="font-mono-label mt-2 whitespace-nowrap rounded-full border border-white/15 bg-[#120e0d]/92 px-1.5 py-0.5 text-[8.5px] font-medium tracking-[0.03em] text-white opacity-0 shadow-[0_6px_18px_rgba(0,0,0,0.85)] sm:mt-2.5 sm:px-2 sm:text-[9.5px]"
                >
                  {tool.name}
                </span>
              </div>
            ))}
          </div>

          <p className="font-mono-label mt-2 text-[10.5px] tracking-[0.16em] text-[#8f8985]">
            {activeGroup
              ? `${activeGroup.displayLabel} · ${activeGroup.tools.length} tools`
              : `${ALL_STACK_TOOLS.length} tools · drag to spin`}
          </p>
        </div>
      </div>
    </section>
  );
}
