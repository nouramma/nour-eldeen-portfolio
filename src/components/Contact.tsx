import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { COUNTRY_CODES, PROFILE } from '../data/portfolio';

export type ProjectNeed = 'Website' | 'Business system' | 'Something else';

type FocusedField = 'name' | 'email' | 'phone' | 'about' | null;

const FIELD_BUBBLES: Record<Exclude<FocusedField, null>, string> = {
  name: 'Nice to meet you!',
  email: "I'll reply right here",
  phone: 'WhatsApp works great',
  about: 'Tell me everything...',
};

interface ContactProps {
  selectedNeed: ProjectNeed;
  onChangeNeed: (need: ProjectNeed) => void;
}

export default function Contact({ selectedNeed, onChangeNeed }: ContactProps) {
  const [focusedField, setFocusedField] = useState<FocusedField>(null);
  const [country, setCountry] = useState(COUNTRY_CODES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [about, setAbout] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setAbout('');
    }, 850);
  };

  const needs: ProjectNeed[] = ['Website', 'Business system', 'Something else'];

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#070606] px-4 py-20 sm:px-6 sm:py-28 md:px-12 lg:px-20"
    >
      {/* Subtle fiery ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[12%] top-[18%] h-[420px] w-[520px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 72, 0, 0.28) 0%, rgba(150, 28, 0, 0.08) 48%, rgba(7, 6, 6, 0) 74%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1320px]">
        {/* Top Header Row + Spinning Circular Stamp */}
        <div className="mb-14 flex items-start justify-between gap-6">
          <div>
            <p className="font-mono-label mb-3 text-[11px] uppercase tracking-[0.22em] text-[#8f8985]">
              Contact
            </p>
            <h2>
              <span
                className="font-display block text-white"
                style={{ fontSize: 'clamp(2.6rem, 5.8vw, 5.2rem)', lineHeight: 0.92 }}
              >
                HAVE A PROJECT
              </span>
              <span className="flex flex-wrap items-baseline gap-3">
                <span
                  className="font-display text-white"
                  style={{ fontSize: 'clamp(2.6rem, 5.8vw, 5.2rem)', lineHeight: 0.92 }}
                >
                  IN MIND?
                </span>
                <span
                  className="font-editorial text-[#ff4d00]"
                  style={{ fontSize: 'clamp(2.7rem, 6vw, 5.4rem)', lineHeight: 0.94 }}
                >
                  Let&apos;s talk.
                </span>
              </span>
            </h2>
          </div>

          {/* Rotating Circular Text Stamp */}
          <div className="relative hidden h-28 w-28 shrink-0 items-center justify-center sm:flex">
            <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full">
              <defs>
                <path
                  id="stamp-circle"
                  d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#c7c0ba"
                fontSize="8.8"
                letterSpacing="2.4"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <textPath href="#stamp-circle">
                  START A PROJECT · LET&apos;S TALK ·
                </textPath>
              </text>
            </svg>
            <div className="animate-pulse-glow absolute h-11 w-11 rounded-full bg-[#ff4d00] shadow-[0_0_28px_rgba(255,77,0,0.7)]" />
          </div>
        </div>

        {/* Two-column body */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          {/* Left column: info, steps, direct cards */}
          <div className="pt-2">
            <p className="mb-8 max-w-[360px] text-[15px] leading-relaxed text-[#d7d2ce]">
              Tell me what you need built. A few lines are enough to start.
            </p>

            {/* 3 numbered steps */}
            <ol className="mb-10 space-y-4">
              {[
                'I read your message and reply by email.',
                'We have a short call about the project.',
                'You get a written plan, timeline and price.',
              ].map((step, i) => (
                <li key={step} className="flex items-center gap-3.5 text-[13.5px] text-[#bdb6b0]">
                  <span className="font-mono-label flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#ff4d00]/50 bg-[#ff4d00]/12 text-[11px] font-semibold text-[#ff6a1a]">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            {/* 2 Glossy Action Cards */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#120f0e] p-4 text-left transition-all duration-200 hover:border-[#ff4d00]/45 hover:bg-[#171210]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff4d00]/18 text-[#ff6a1a]">
                    {copied ? <Check className="h-4.5 w-4.5" /> : <Mail className="h-4.5 w-4.5" />}
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white">
                      {copied ? 'Email copied!' : 'Email me'}
                    </p>
                    <p className="font-mono-label text-[11px] text-[#9f9893]">
                      {PROFILE.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8f8985] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff4d00]" />
              </button>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex w-full items-center justify-between rounded-2xl border border-white/10 bg-[#120f0e] p-4 text-left transition-all duration-200 hover:border-[#3b82f6]/50 hover:bg-[#11151d]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0a66c2]/22 text-[#38bdf8]">
                    <Linkedin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white">
                      Message me on LinkedIn
                    </p>
                    <p className="font-mono-label text-[11px] text-[#9f9893]">
                      {PROFILE.linkedinLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#8f8985] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#38bdf8]" />
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                className="group flex w-full items-center justify-between rounded-2xl border border-[#ff4d00]/30 bg-[#140f0d] p-4 text-left transition-all duration-200 hover:border-[#ff4d00]/70 hover:bg-[#1a120f]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff4d00]/20 text-[#ff6a1a]">
                    <Download className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-white">Download CV</p>
                    <p className="font-mono-label text-[11px] text-[#9f9893]">
                      {PROFILE.cvFileName}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#ff6a1a] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#120f0e] px-4 py-3 text-left transition-all duration-200 hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-white" />
                    <span className="text-[12.5px] font-semibold text-white">GitHub</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8f8985] group-hover:text-white" />
                </a>

                <a
                  href={PROFILE.mediumUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#120f0e] px-4 py-3 text-left transition-all duration-200 hover:border-[#ff4d00]/45 hover:bg-[#171210]"
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 text-[#ff6a1a]" />
                    <span className="text-[12.5px] font-semibold text-white">Medium</span>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8f8985] group-hover:text-[#ff4d00]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form Card with Reactive Peeking Portrait */}
          <div className="relative mt-24 lg:mt-16">
            {/* Peeking Portrait resting above top-right border */}
            <div className="pointer-events-none absolute -top-[116px] right-4 z-20 flex h-[124px] w-[124px] items-end justify-center sm:-top-[142px] sm:right-12 sm:h-[150px] sm:w-[150px]">
              {/* Contextual white speech bubble when focused */}
              <div
                className={`absolute -left-32 top-5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[10.5px] font-semibold text-[#111] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 sm:-left-36 sm:top-6 sm:px-3.5 sm:py-1.5 sm:text-[11.5px] ${
                  focusedField
                    ? 'translate-x-0 scale-100 opacity-100'
                    : 'translate-x-3 scale-90 opacity-0'
                }`}
              >
                {focusedField ? FIELD_BUBBLES[focusedField] : ''}
                <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 bg-white" />
              </div>

              <img
                src="/images/contact-smile.png"
                alt="Nour Eldeen smiling"
                className={`absolute inset-0 h-full w-full object-contain object-bottom transition-all duration-300 ${
                  focusedField ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
                }`}
              />
              <img
                src="/images/contact-think.png"
                alt="Nour Eldeen reading your message"
                className={`absolute inset-0 h-full w-full object-contain object-bottom transition-all duration-300 ${
                  focusedField ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                }`}
              />
            </div>

            {/* Form Card */}
            <form
              onSubmit={handleSubmit}
              className="relative z-10 rounded-3xl border border-white/12 bg-[#110e0d]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65),0_0_50px_rgba(255,77,0,0.08)] sm:p-8"
            >
              {/* What do you need? */}
              <div className="mb-6">
                <p className="mb-2.5 text-[12px] font-medium text-[#b5aea8]">
                  What do you need?
                </p>
                <div className="flex flex-wrap gap-2">
                  {needs.map((item) => {
                    const active = selectedNeed === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => onChangeNeed(item)}
                        className={`rounded-full border px-4 py-2 text-[12px] font-medium transition-all duration-200 ${
                          active
                            ? 'border-[#ff4d00] bg-[#ff4d00] text-white shadow-[0_0_20px_rgba(255,77,0,0.45)]'
                            : 'border-white/12 bg-white/[0.03] text-[#c7c0ba] hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2-col Name & Email */}
              <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[11.5px] font-medium text-[#a59d98]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Ahmed Hassan"
                    className="w-full rounded-xl border border-white/12 bg-[#0a0808] px-3.5 py-3 text-[13.5px] text-white placeholder-[#59534f] outline-none transition-all duration-200 focus:border-[#ff4d00] focus:shadow-[0_0_0_3px_rgba(255,77,0,0.18)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-[11.5px] font-medium text-[#a59d98]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/12 bg-[#0a0808] px-3.5 py-3 text-[13.5px] text-white placeholder-[#59534f] outline-none transition-all duration-200 focus:border-[#ff4d00] focus:shadow-[0_0_0_3px_rgba(255,77,0,0.18)]"
                  />
                </div>
              </div>

              {/* Phone / WhatsApp with interactive country code dropdown */}
              <div className="mb-4">
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-[11.5px] font-medium text-[#a59d98]"
                >
                  Phone / WhatsApp
                </label>
                <div className="relative flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((o) => !o)}
                    className="flex h-[46px] shrink-0 items-center gap-1.5 rounded-xl border border-white/12 bg-[#0a0808] px-3 text-[12.5px] font-medium text-white transition-colors hover:border-white/25"
                  >
                    <span>{country.flag}</span>
                    <span className="font-mono-label text-[11.5px]">{country.code}</span>
                    <ChevronDown className="h-3.5 w-3.5 text-[#8f8985]" />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute left-0 top-[52px] z-30 w-44 rounded-xl border border-white/12 bg-[#161311] p-1 shadow-[0_18px_40px_rgba(0,0,0,0.8)]">
                      {COUNTRY_CODES.map((c) => (
                        <button
                          key={c.code}
                          type="button"
                          onClick={() => {
                            setCountry(c);
                            setDropdownOpen(false);
                          }}
                          className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-[12px] text-[#d8d3cf] transition-colors hover:bg-white/10 hover:text-white"
                        >
                          <span>
                            {c.flag} {c.name}
                          </span>
                          <span className="font-mono-label text-[11px] text-[#8f8985]">
                            {c.code}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    placeholder={PROFILE.phonePlaceholder}
                    className="w-full rounded-xl border border-white/12 bg-[#0a0808] px-3.5 py-3 text-[13.5px] text-white placeholder-[#59534f] outline-none transition-all duration-200 focus:border-[#ff4d00] focus:shadow-[0_0_0_3px_rgba(255,77,0,0.18)]"
                  />
                </div>
              </div>

              {/* About the project */}
              <div className="mb-6">
                <label
                  htmlFor="contact-about"
                  className="mb-1.5 block text-[11.5px] font-medium text-[#a59d98]"
                >
                  About the project
                </label>
                <textarea
                  id="contact-about"
                  rows={4}
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  onFocus={() => setFocusedField('about')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Share your goal, timeline, or any reference links..."
                  className="w-full resize-none rounded-xl border border-white/12 bg-[#0a0808] px-3.5 py-3 text-[13.5px] text-white placeholder-[#59534f] outline-none transition-all duration-200 focus:border-[#ff4d00] focus:shadow-[0_0_0_3px_rgba(255,77,0,0.18)]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff4d00] px-6 py-3 text-[13px] font-semibold text-white shadow-[0_0_26px_rgba(255,77,0,0.5)] transition-all duration-200 hover:scale-[1.03] hover:bg-[#ff6a1a] disabled:opacity-65"
                >
                  {submitting
                    ? 'Sending...'
                    : submitted
                    ? 'Message sent!'
                    : 'Send message'}
                  {submitted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>

                {submitted && (
                  <p className="font-mono-label text-[11px] text-emerald-400">
                    Thanks! I&apos;ll reply by email shortly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
