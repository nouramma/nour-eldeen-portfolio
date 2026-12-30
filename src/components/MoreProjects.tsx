import { ArrowUpRight, Code2, Github, Network, Shield, ShoppingBag, Sparkles } from 'lucide-react';
import { ADDITIONAL_PROJECTS } from '../data/portfolio';

const PROJECT_ICONS = [Shield, Network, Sparkles, Code2, ShoppingBag];

export default function MoreProjects() {
  return (
    <section
      id="more-projects"
      className="relative w-full bg-[#070606] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto w-full max-w-[1360px]">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
              Archive · CV Engineering &amp; Security
            </p>
            <h2 className="flex flex-wrap items-baseline gap-3">
              <span
                className="font-display text-white"
                style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.8rem)', lineHeight: 0.94 }}
              >
                MORE ENGINEERING
              </span>
              <span
                className="font-editorial text-[#ff4d00]"
                style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)', lineHeight: 0.96 }}
              >
                projects
              </span>
            </h2>
          </div>

          <p className="font-mono-label text-[11px] text-[#8f8985]">
            09 – 13 · 5 additional CV builds
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {ADDITIONAL_PROJECTS.map((proj, idx) => {
            const Icon = PROJECT_ICONS[idx % PROJECT_ICONS.length];
            const isGithub = proj.url?.includes('github.com');

            return (
              <div
                key={proj.index}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#100e0d] p-6 transition-all duration-300 hover:border-[#ff4d00]/45 hover:bg-[#14100e] hover:shadow-[0_18px_50px_rgba(255,68,0,0.1)]"
              >
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute right-4 top-2 select-none text-[3.4rem] leading-none text-white/[0.04]"
                >
                  {proj.index}
                </span>

                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff4d00]/30 bg-[#ff4d00]/12 text-[#ff6a1a]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-mono-label text-[10px] text-[#8f8985]">
                      {proj.year}
                    </span>
                  </div>

                  <p className="font-mono-label mb-1.5 text-[10px] uppercase tracking-[0.16em] text-[#ff6a1a]">
                    {proj.category}
                  </p>
                  <h3 className="mb-2.5 text-[17px] font-bold leading-snug text-white">
                    {proj.title}
                  </h3>
                  <p className="mb-5 text-[13px] leading-relaxed text-[#bdb6b0]">
                    {proj.description}
                  </p>
                </div>

                <div>
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] text-[#b4ada8]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#ff6a1a] transition-colors hover:text-white"
                    >
                      {isGithub && <Github className="h-3.5 w-3.5" />}
                      {proj.linkLabel || 'View project'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
