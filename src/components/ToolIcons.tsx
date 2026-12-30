export default function ToolIcon({ id }: { id: string }) {
  switch (id) {
    case 'burpsuite':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <rect x="4" y="4" width="40" height="40" rx="8" fill="#ff6633" />
          <path d="M22 10h4v8l-6 6h8v6l-6 6v2h-4v-6l6-6h-8v-6l6-6z" fill="#fff" />
        </svg>
      );
    case 'nuclei':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <circle cx="24" cy="24" r="18" fill="#18181b" />
          <ellipse cx="24" cy="24" rx="13" ry="5.5" fill="none" stroke="#22d3ee" strokeWidth="2.4" />
          <ellipse cx="24" cy="24" rx="13" ry="5.5" fill="none" stroke="#22d3ee" strokeWidth="2.4" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="13" ry="5.5" fill="none" stroke="#22d3ee" strokeWidth="2.4" transform="rotate(120 24 24)" />
          <circle cx="24" cy="24" r="3" fill="#ff4d00" />
        </svg>
      );
    case 'sqlmap':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <ellipse cx="24" cy="14" rx="14" ry="5.5" fill="#dc2626" />
          <path d="M10 14v10c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5V14" fill="none" stroke="#dc2626" strokeWidth="3.2" />
          <path d="M10 24v10c0 3 6.3 5.5 14 5.5s14-2.5 14-5.5V24" fill="none" stroke="#991b1b" strokeWidth="3.2" />
          <text x="24" y="27" textAnchor="middle" fill="#111" fontSize="8" fontWeight="900" fontFamily="monospace">SQL</text>
        </svg>
      );
    case 'dalfox':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <polygon points="10,12 20,20 28,20 38,12 36,30 24,40 12,30" fill="#ea580c" />
          <polygon points="18,28 24,34 30,28" fill="#fff" />
          <circle cx="19" cy="24" r="2" fill="#111" />
          <circle cx="29" cy="24" r="2" fill="#111" />
        </svg>
      );
    case 'kali':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <path
            d="M24 6L9 13v11c0 10 6.5 16.5 15 19 8.5-2.5 15-9 15-19V13L24 6z"
            fill="#0284c7"
          />
          <path
            d="M17 28c2-6 8-10 14-10-4 3-5 6-4 9 3 1 5 3 5 5-5-2-9-1-15-4z"
            fill="#fff"
          />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <text x="24" y="24" textAnchor="middle" fill="#232f3e" fontSize="15" fontWeight="900" fontFamily="sans-serif">aws</text>
          <path d="M10 29c8 6 20 6 28 0" fill="none" stroke="#ff9900" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M34 27l5 2-2 5" fill="none" stroke="#ff9900" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <rect x="13" y="18" width="5" height="5" rx="0.8" fill="#0ea5e9" />
          <rect x="19.5" y="18" width="5" height="5" rx="0.8" fill="#0ea5e9" />
          <rect x="26" y="18" width="5" height="5" rx="0.8" fill="#0ea5e9" />
          <rect x="19.5" y="11.5" width="5" height="5" rx="0.8" fill="#0284c7" />
          <path d="M7 25h29c2.5 0 4-1.5 5-4 1.5 2 1 5-1 7-3 5-10 8-18 8C13 36 8 31 7 25z" fill="#0284c7" />
        </svg>
      );
    case 'kafka':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <circle cx="24" cy="24" r="6" fill="#18181b" />
          <circle cx="24" cy="10" r="3.6" fill="#18181b" />
          <circle cx="24" cy="38" r="3.6" fill="#18181b" />
          <circle cx="36" cy="17" r="3.6" fill="#18181b" />
          <circle cx="36" cy="31" r="3.6" fill="#18181b" />
          <path d="M24 13.6v4.4M24 30v4.4M29 21l4.5-2.6M29 27l4.5 2.6" stroke="#18181b" strokeWidth="2.6" />
          <circle cx="24" cy="24" r="2.6" fill="#fff" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <rect
            x="10"
            y="10"
            width="28"
            height="28"
            rx="5"
            transform="rotate(45 24 24)"
            fill="#f05032"
          />
          <circle cx="24" cy="17" r="2.7" fill="#fff" />
          <circle cx="24" cy="31" r="2.7" fill="#fff" />
          <circle cx="31" cy="24" r="2.7" fill="#fff" />
          <path d="M24 19v10M24 21l5 3" stroke="#fff" strokeWidth="2.2" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <path d="M16 28c0 6 4 10 9 10s9-4 9-10H16z" fill="#e76f00" />
          <path d="M34 29h3a3 3 0 010 6h-3" fill="none" stroke="#e76f00" strokeWidth="2.6" />
          <path d="M21 22c0-4 5-4 5-9M27 22c0-3 3-4 3-7" fill="none" stroke="#5382a1" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="13" y1="40" x2="35" y2="40" stroke="#5382a1" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <path
            d="M23.5 6C15.8 6 16 9.5 16 9.5v4.5h8v2H12.5S7 15.4 7 23.5s4.8 7.8 4.8 7.8H15v-4.2s-.2-4.8 4.8-4.8h8.2s4.6.1 4.6-4.5V10.6S33.3 6 23.5 6zm-4.3 2.7a1.5 1.5 0 110 3 1.5 1.5 0 010-3z"
            fill="#3776ab"
          />
          <path
            d="M24.5 42c7.7 0 7.5-3.5 7.5-3.5V34h-8v-2h11.5s5.5.6 5.5-7.5-4.8-7.8-4.8-7.8H33v4.2s.2 4.8-4.8 4.8H20s-4.6-.1-4.6 4.5v7.2s-.7 4.6 9.1 4.6zm4.3-2.7a1.5 1.5 0 110-3 1.5 1.5 0 010 3z"
            fill="#ffd43b"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <rect x="4" y="4" width="40" height="40" rx="6" fill="#f7df1e" />
          <text
            x="27"
            y="35"
            textAnchor="middle"
            fill="#111"
            fontSize="19"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#00599c" />
          <text x="24" y="29" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="900" fontFamily="sans-serif">C++</text>
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <circle cx="24" cy="24" r="3.6" fill="#00b4d8" />
          <g fill="none" stroke="#00b4d8" strokeWidth="2.4">
            <ellipse cx="24" cy="24" rx="18" ry="7" />
            <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
            <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" />
          </g>
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#539e43" />
          <text x="24" y="29" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <path
            d="M14 15c0-6 5-9 11-9s11 4 11 11c0 8-4 15-8 19l-2 6h-5l1-7c-5-2-8-6-8-12v-8z"
            fill="#336791"
          />
          <circle cx="28" cy="17" r="2" fill="#fff" />
          <path
            d="M16 14c-4 1-6 4-5 9s5 6 7 4"
            fill="none"
            stroke="#336791"
            strokeWidth="3.2"
          />
        </svg>
      );
    case 'cisco':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <g stroke="#049fd9" strokeWidth="3.2" strokeLinecap="round">
            <line x1="8" y1="22" x2="8" y2="27" />
            <line x1="14" y1="18" x2="14" y2="30" />
            <line x1="20" y1="12" x2="20" y2="34" />
            <line x1="26" y1="18" x2="26" y2="30" />
            <line x1="32" y1="12" x2="32" y2="34" />
            <line x1="38" y1="22" x2="38" y2="27" />
          </g>
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <ellipse cx="24" cy="28" rx="12" ry="14" fill="#18181b" />
          <ellipse cx="24" cy="30" rx="7.5" ry="10" fill="#fafafa" />
          <circle cx="24" cy="14" r="7.5" fill="#18181b" />
          <circle cx="21" cy="13" r="1.8" fill="#fff" />
          <circle cx="27" cy="13" r="1.8" fill="#fff" />
          <polygon points="21,17 27,17 24,21" fill="#f59e0b" />
          <ellipse cx="18" cy="40" rx="4.5" ry="2.5" fill="#f59e0b" />
          <ellipse cx="30" cy="40" rx="4.5" ry="2.5" fill="#f59e0b" />
        </svg>
      );
    case 'vercel':
    default:
      return (
        <svg viewBox="0 0 48 48" className="h-8 w-8">
          <polygon points="24,8 42,38 6,38" fill="#0a0a0a" />
        </svg>
      );
  }
}
