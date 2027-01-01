export const PROFILE = {
  firstName: 'NOUR',
  lastName: 'Eldeen',
  fullName: 'Nour Eldeen Mohamed',
  location: 'Alexandria, Egypt',
  degree: 'B.Sc. Cybersecurity Engineering · GPA 3.6',
  university: 'Al Alamein International University',
  honorBadge: 'DEPI Top Achiever · $1,250 Bug Bounties',
  languages: 'Arabic & English',
  cvUrl: '/Nour_Eldeen_Mohamed_CV.pdf',
  cvFileName: 'Nour_Eldeen_Mohamed_CV.pdf',
  email: 'nourammar877@gmail.com',
  phone: '+20 155012726',
  phonePlaceholder: '15 5012 726',
  linkedinLabel: 'in/nour-ammar-969b412b2',
  linkedinUrl: 'https://www.linkedin.com/in/nour-ammar-969b412b2',
  githubLabel: 'github.com/nouramma',
  githubUrl: 'https://github.com/nouramma',
  mediumLabel: 'medium.com/@nourammar877',
  mediumUrl: 'https://medium.com/@nourammar877',
  mediumArticleUrl:
    'https://medium.com/@nourammar877/critical-stored-xss-in-ticket-title-field-9d245e1240a7',
  copyrightYear: 2026,
};

export interface BugBountyFinding {
  id: string;
  program: string;
  platform: string;
  reward: string;
  severity: string;
  pocType: 'screenshot' | 'video';
  title: string;
  summary: string;
  videoUrl: string;
  embedUrl: string;
}

export const BUG_BOUNTY_FINDINGS: BugBountyFinding[] = [
  {
    id: 'spacelift-bac',
    program: 'Spacelift.io',
    platform: 'YesWeHack',
    reward: '$500',
    severity: 'CVSS 6.5 · BAC',
    pocType: 'screenshot',
    title: 'Broken Access Control on GraphQL Mutations',
    summary:
      'AttachPolicyToIntentProject / DetachPolicyFromIntentProject — Writer role bypassed backend authorization to attach or detach policies from Intent Projects.',
    videoUrl:
      'https://drive.google.com/file/d/1xNYgDCIF6K4I8mBmfmnkgbwhdb4OjoQ6/view?usp=sharing',
    embedUrl:
      'https://drive.google.com/file/d/1xNYgDCIF6K4I8mBmfmnkgbwhdb4OjoQ6/preview',
  },
  {
    id: 'spacelift-idor',
    program: 'Spacelift.io',
    platform: 'YesWeHack',
    reward: '$350',
    severity: 'CVSS 4.3 · IDOR',
    pocType: 'screenshot',
    title: 'IDOR on GraphQL Mutations',
    summary:
      'IntentProjectConfigAdd / IntentProjectConfigDelete — low-privilege users could add/delete environment variables across arbitrary Intent Projects with plaintext exposure.',
    videoUrl:
      'https://drive.google.com/file/d/1RZzgnp5XUtZIBSdFhpw0GO6bdk4bwBGd/view?usp=sharing',
    embedUrl:
      'https://drive.google.com/file/d/1RZzgnp5XUtZIBSdFhpw0GO6bdk4bwBGd/preview',
  },
  {
    id: 'hubstaff-bac',
    program: 'Hubstaff',
    platform: 'Direct Disclosure',
    reward: '$100',
    severity: 'Broken Access Control',
    pocType: 'video',
    title: 'Privilege Escalation via Replayed Owner Removal',
    summary:
      'Former Owner replayed captured requests to remove project owners after role downgrade; server failed to validate current role at request time.',
    videoUrl:
      'https://drive.google.com/file/d/1yGVwamKiOTnPgV2wOU7ED4LsR4s8nldv/view?usp=sharing',
    embedUrl:
      'https://drive.google.com/file/d/1yGVwamKiOTnPgV2wOU7ED4LsR4s8nldv/preview',
  },
  {
    id: 'hubstaff-race',
    program: 'Hubstaff',
    platform: 'Direct Disclosure',
    reward: '$100',
    severity: 'CWE-362 / CWE-284',
    pocType: 'video',
    title: 'Race Condition on Organization Invitations',
    summary:
      'Deleted invitation remained acceptable due to improper backend state handling, enabling unauthorized organization access.',
    videoUrl:
      'https://drive.google.com/file/d/1wPLYv0G7rnk9fhuS1PAkHLTgRopsIYXu/view?usp=sharing',
    embedUrl:
      'https://drive.google.com/file/d/1wPLYv0G7rnk9fhuS1PAkHLTgRopsIYXu/preview',
  },
  {
    id: 'hubstaff-unicode',
    program: 'Hubstaff',
    platform: 'Direct Disclosure',
    reward: '$100',
    severity: 'Unicode Bypass',
    pocType: 'video',
    title: 'Unicode Normalization Email Bypass',
    summary:
      'Injected Zero-Width Space characters into email field to bypass unique-email constraint, enabling seat exhaustion and dashboard pollution.',
    videoUrl:
      'https://drive.google.com/file/d/1trRl8sIXvXDsDRPGi7xVevDlmlw0BP7t/view?usp=sharing',
    embedUrl:
      'https://drive.google.com/file/d/1trRl8sIXvXDsDRPGi7xVevDlmlw0BP7t/preview',
  },
  {
    id: 'hubstaff-idor',
    program: 'Hubstaff',
    platform: 'Direct Disclosure',
    reward: '$100',
    severity: 'Cross-Org IDOR',
    pocType: 'video',
    title: 'IDOR on /organizations/{org_id}/expenses.json',
    summary:
      "Attacker attached victim's receipt_id to their own expense, gaining unauthorized access to sensitive financial documents across organizations.",
    videoUrl:
      'https://drive.google.com/file/d/1xdAoNm__vFmPoBA68KkZyKpXonWN8zSK/view?usp=sharing',
    embedUrl:
      'https://drive.google.com/file/d/1xdAoNm__vFmPoBA68KkZyKpXonWN8zSK/preview',
  },
];

export interface MediumArticle {
  title: string;
  date: string;
  tags: string[];
  url: string;
}

export const MEDIUM_ARTICLES: MediumArticle[] = [
  {
    title:
      'When dangerouslySetInnerHTML Lives Up to Its Name: Hunting a Stored XSS in a React Delete Modal',
    date: 'Dec 2026',
    tags: ['XSS', 'React', 'Bug Bounty'],
    url: 'https://medium.com/@nourammar877/when-dangerouslysetinnerhtml-lives-up-to-its-name-hunting-a-stored-xss-in-a-react-delete-modal-eb6915af1839',
  },
  {
    title: 'Old Root Password Still Grants Root Access in ***** Linux',
    date: 'Oct 2026',
    tags: ['Linux', 'Privilege Escalation', 'Research'],
    url: 'https://medium.com/@nourammar877/old-root-password-still-grants-root-access-in-linux-9e9cd8a9a3f2',
  },
  {
    title: "One GraphQL Mutation Let Me Change Another User's Alert Settings",
    date: 'Oct 2026',
    tags: ['GraphQL', 'IDOR', 'BAC'],
    url: 'https://medium.com/@nourammar877/one-graphql-mutation-let-me-change-another-users-alert-settings-a8ab6c1b4d2b',
  },
  {
    title: 'An Old Password Reset Link Was Enough to Take Back the Account',
    date: 'Oct 2026',
    tags: ['Account Takeover', 'Auth'],
    url: 'https://medium.com/@nourammar877/an-old-password-reset-link-was-enough-to-take-back-the-account-cdf5c788e1e5',
  },
  {
    title:
      "One GraphQL Mutation Let Me Delete Another Organization's Dashboard Widget",
    date: 'Jul 2026',
    tags: ['GraphQL', 'IDOR', 'Multi-Tenant'],
    url: 'https://medium.com/@nourammar877/one-graphql-mutation-let-me-delete-another-organizations-dashboard-widget-b824555e81fb',
  },
  {
    title: 'Critical Stored XSS in Ticket Title Field',
    date: 'May 2026',
    tags: ['Stored XSS', 'Critical'],
    url: 'https://medium.com/@nourammar877/critical-stored-xss-in-ticket-title-field-9d245e1240a7',
  },
];

export interface ExperienceItem {
  index: string;
  period: string;
  meta: string;
  title: string;
  org: string;
  bullets: string[];
  tags: string[];
  year: string;
  certificateUrl?: string;
  certificateLabel?: string;
  photo?: string;
  photoCaption?: string;
}

export interface BeyondItem {
  index: string;
  category: string;
  title: string;
  org: string;
  year: string;
  url?: string;
  certImage?: string;
  linkLabel?: string;
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    index: '01',
    period: '2025 – 2026',
    meta: 'YesWeHack · HackerOne · Bugcrowd',
    title: 'BUG BOUNTY & SECURITY RESEARCHER',
    org: 'Spacelift.io ($850) & Hubstaff ($400)',
    bullets: [
      'Earned $1,250 across 6 resolved & rewarded vulnerabilities plus 12 independently discovered valid findings across live production programs.',
      'Published 6 real-world vulnerability research writeups on Medium covering Stored XSS, GraphQL IDOR/BAC, Account Takeover & Linux access control.',
    ],
    tags: ['GraphQL Security', 'IDOR', 'Broken Access Control', 'Race Condition', 'XSS'],
    year: '2026',
  },
  {
    index: '02',
    period: 'Jul 2023 · Sep 2024 · Aug 2025',
    meta: '3 Consecutive Summer Internships · On-site',
    title: 'IT & SECURITY SUMMER INTERN',
    org: 'Sidi Keir Petrochemicals Co. (SIDPEC) — Alexandria',
    bullets: [
      'Secured and maintained enterprise IT systems and network infrastructure across 3 consecutive summer internship cycles.',
      'Assisted in IT security operations and infrastructure management during the 2025 track, enforcing security best practices.',
      'Awarded 3 Certificates of Achievement for consistent exemplary performance across all three cycles.',
    ],
    tags: ['Enterprise IT', 'Network Security', 'Security Operations'],
    year: '2025',
    certificateUrl:
      'https://drive.google.com/drive/folders/1tixR74R51m8L_RhC29sez41pv95Wg0it?usp=drive_link',
    certificateLabel: 'View 3 Certificates',
  },
  {
    index: '03',
    period: 'Jul 2024 – Aug 2024',
    meta: 'Intensive Bootcamp · Egypt',
    title: 'JAVA SOFTWARE ENGINEERING INTERN',
    org: 'Information Technology Institute (ITI)',
    bullets: [
      'Developed secure Java desktop applications adhering to clean code, multithreading, socket programming, and OOP principles.',
      'Awarded 4th Place at the ITI Java Desktop Application Competition for the Egyptian Grand Museum app.',
    ],
    tags: ['Java', 'JavaFX', 'OOP', 'SDLC'],
    year: '2024',
    certificateUrl:
      'https://drive.google.com/file/d/1Ykmf2uis65-U4n2ynbTBl7APvYJzu5zr/view?usp=sharing',
    certificateLabel: 'View Certificate',
    photo: '/images/iti-java-honor.jpg',
    photoCaption:
      'ITI Java Software Engineering Bootcamp Graduation & Certificate Ceremony — Alexandria',
  },
];

export const BEYOND_ITEMS: BeyondItem[] = [
  {
    index: '04',
    category: 'Honor',
    title: 'DEPI Top Achiever — Honored by Minister of Communications',
    org: 'H.E. Eng. Raafat Hindy · MCIT Egypt · Apr 2026',
    year: '2026',
  },
  {
    index: '05',
    category: 'Certificate',
    title: 'Advanced Bug Bounty Secrets: Web Hacking & Penetration Testing (49 hrs)',
    org: 'Red Nexus · Udemy (eWPT & eWPTX Curricula) · Dec 2026',
    year: '2026',
    certImage: '/images/certs/bug-bounty-rednexus.jpg',
    linkLabel: 'View Certificate',
  },
  {
    index: '06',
    category: 'Certificate',
    title: 'VMware vSphere 8: Install, Configure, Manage (ICM — 90 hrs)',
    org: 'National Telecommunication Institute (NTI) · ESXi & vCenter · 2026',
    year: '2026',
    certImage: '/images/certs/vmware-nti.jpg',
    linkLabel: 'View Certificate',
  },
  {
    index: '07',
    category: 'Certificate',
    title: 'Cyber Security: GRC Part 1 — Governance',
    org: 'Macquarie University · Mar 2026',
    year: '2026',
    url: 'https://drive.google.com/file/d/1N31CN996WqA2RYXOCIfv6c2UCMCgeseM/view?usp=sharing',
    linkLabel: 'Certificate',
  },
  {
    index: '08',
    category: 'Certificate',
    title: 'Certified Network Security Practitioner (CNSP) with Merit',
    org: 'The SecOps Group · Cert ID 10987201 · Feb 2026',
    year: '2026',
    url: 'https://drive.google.com/file/d/1JdleeV1p4zZ-JrXO9Rj_lUzdKw3CrvLG/view?usp=sharing',
    linkLabel: 'Certificate',
  },
  {
    index: '09',
    category: 'Certificate',
    title: 'Advent of Cyber 2025',
    org: 'TryHackMe · Jan 2026',
    year: '2026',
  },
  {
    index: '10',
    category: 'Certificate',
    title: 'AWS Academy Graduate — Cloud Foundations',
    org: 'Amazon Web Services · Dec 2025',
    year: '2025',
    url: 'https://www.credly.com/badges/c06e569a-7c6d-48c9-a37f-691b81b99d40/public_url',
    linkLabel: 'Verify Badge',
  },
  {
    index: '11',
    category: 'Certificate',
    title: 'Ethical Hacking Essentials (EHE)',
    org: 'EC-Council · Dec 2025',
    year: '2025',
    url: 'https://coursera.org/share/0597ffac3368485da220b329b1fb7428',
    linkLabel: 'Certificate',
  },
  {
    index: '12',
    category: 'Certificate',
    title: 'Cyber Security 101',
    org: 'TryHackMe · Dec 2025',
    year: '2025',
  },
  {
    index: '13',
    category: 'Certificate',
    title: 'DEPI: Vulnerability Analyst & Penetration Tester',
    org: 'Ministry of Communications, Egypt · Jun–Dec 2025',
    year: '2025',
    url: 'https://drive.google.com/file/d/1YqLrqM85WnLhbKqQPHs4JesJUMsQBoVM/view?usp=sharing',
    linkLabel: 'Certificate',
  },
  {
    index: '14',
    category: 'Certificate',
    title: 'Cyber Security Penetration Testing Diploma (150 hrs)',
    org: 'INSTANT Software Solutions · Jan 2025',
    year: '2025',
    url: 'https://drive.google.com/file/d/1LYG6P6PEzrJLqOr2kH5ztuhFqTc_s8zo/view?usp=sharing',
    linkLabel: 'Certificate',
  },
  {
    index: '15',
    category: 'Certificate',
    title: 'CCNAv7: Introduction to Networks',
    org: 'Cisco Networking Academy · Nov 2024',
    year: '2024',
    url: 'https://www.credly.com/badges/3d8dedc0-a493-498b-b6d0-b9d4f2036f0f/public_url',
    linkLabel: 'Verify Badge',
  },
  {
    index: '16',
    category: 'Certificate',
    title: 'DEPI: Cisco Network Administrator',
    org: 'Ministry of Communications, Egypt · Apr–Oct 2024',
    year: '2024',
    url: 'https://drive.google.com/file/d/1dPCw07ZX1uq_CHoYdLBEEYI0yE5NWTTG/view?usp=sharing',
    linkLabel: 'Certificate',
  },
  {
    index: '17',
    category: 'Award',
    title: 'Volunteer — Third Artificial Intelligence Olympiad',
    org: 'Al Alamein International University · Mar 2024',
    year: '2024',
  },
];

export type MockupType =
  | 'xuanhai'
  | 'shoply'
  | 'lightdigital'
  | 'mirhalgo'
  | 'tourbillon'
  | 'recon'
  | 'cloud-ai'
  | 'homfy';

export interface ProjectItem {
  index: string;
  shortName: string;
  title: string;
  category: string;
  description: string;
  stack: string;
  ctaLabel: string;
  ctaType: 'live' | 'github' | 'preview';
  url: string;
  demoVideoUrl?: string;
  demoVideoLabel?: string;
  mockup: MockupType;
  accentColor: string;
  badge?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    shortName: 'Talla / Xuan Hai',
    title: 'TALLA / XUAN HAI',
    category: 'E-Commerce · Full-Stack',
    description:
      'Complete Arabic fashion e-commerce platform with storefront, brand story, men/women/kids collections, product variants, cart & checkout, plus a full admin panel for inventory, orders, and shipping.',
    stack: 'Next.js · TypeScript · Admin Panel · RTL Arabic · Security-Hardened',
    ctaLabel: 'Live site',
    ctaType: 'live',
    url: 'https://xuan-hai-store.vercel.app/contact',
    mockup: 'xuanhai',
    accentColor: '#c26d3a',
  },
  {
    index: '02',
    shortName: 'Shoply',
    title: 'SHOPLY',
    category: 'Secure E-Commerce · Cloudflare',
    description:
      'Security-hardened e-commerce store deployed on Cloudflare Pages featuring curated product discovery, direct WhatsApp order requests, mobile notifications, and a sleek admin dashboard.',
    stack: 'React · Cloudflare Pages · WhatsApp Checkout · Admin Dashboard · Web Security',
    ctaLabel: 'Live site',
    ctaType: 'live',
    url: 'https://shoply-adh.pages.dev/',
    mockup: 'shoply',
    accentColor: '#10b981',
  },
  {
    index: '03',
    shortName: 'Light Digital',
    title: 'LIGHT DIGITAL',
    category: 'Agency Portfolio · Web Design',
    description:
      'Modern Arabic RTL digital marketing agency website showcasing 150+ projects, interactive client portfolios, medical/corporate campaigns, and a real-time client review wall.',
    stack: 'React · Tailwind CSS · Interactive Gallery · Client Showcase · Arabic RTL',
    ctaLabel: 'Live site',
    ctaType: 'live',
    url: 'https://lightdigita-portfolio.pages.dev/',
    mockup: 'lightdigital',
    accentColor: '#8b5cf6',
  },
  {
    index: '04',
    shortName: 'MirhalGO',
    title: 'MIRHALGO',
    category: 'Logistics · Shipping Platform',
    description:
      'Bilingual Arabic/English shipping & logistics marketplace in Egypt connecting customers with vetted local and international carriers, live tracking, dual customer/carrier onboarding, and e-commerce shipping from China, Europe & the US.',
    stack: 'React · RTL / EN Toggle · Live Tracking · Carrier Portal · Web Security',
    ctaLabel: 'Live site',
    ctaType: 'live',
    url: 'https://mirhalgo.online',
    mockup: 'mirhalgo',
    accentColor: '#4f46e5',
  },
  {
    index: '05',
    shortName: 'Tourbillon',
    title: 'TOURBILLON',
    category: 'Luxury Watches · Preview',
    description:
      'Arabic-language luxury watch showcase with brand pages, Watch DNA storytelling, catalogue filtering, side-by-side comparison, and private appointment booking — built with a security-first approach.',
    stack: 'Next.js · TypeScript · Vercel · Luxury UI · Security-Hardened',
    ctaLabel: 'Live preview',
    ctaType: 'preview',
    url: 'https://velora-five-umber.vercel.app/tourbillon#watch-dna',
    mockup: 'tourbillon',
    accentColor: '#d4af37',
    badge: 'In Progress · Live Preview',
  },
  {
    index: '06',
    shortName: 'RECON',
    title: 'RECON',
    category: 'Security · Autonomous Framework',
    description:
      'Production-grade modular bug bounty recon framework orchestrating 30+ tools across 15 phases with anomaly detection, bug chain correlation, HTML dashboard, and Burp Suite XML export.',
    stack: 'Bash · Python · Nuclei · Subfinder · Dalfox · Burp XML',
    ctaLabel: 'View on GitHub',
    ctaType: 'github',
    url: 'https://github.com/nouramma/recon-main',
    mockup: 'recon',
    accentColor: '#ff4d00',
  },
  {
    index: '07',
    shortName: 'Cloud AI',
    title: 'CLOUD AI PLATFORM',
    category: 'Event-Driven Microservices · Docker & Kafka',
    description:
      'Event-driven cloud learning platform running 12 Docker containers orchestrated with Apache Kafka & Zookeeper — unifying 5 decoupled microservices (AI Chat, Async Document Reader & Worker, Quiz Generator, plus queued STT & TTS pipelines) with Kong API Gateway, PostgreSQL, Redis, AWS S3/WAF/KMS architecture, and Prometheus/Grafana observability.',
    stack:
      'Microservices · Docker Compose · Apache Kafka · Kong · PostgreSQL · Redis · Prometheus · Grafana · AWS',
    ctaLabel: 'View on GitHub',
    ctaType: 'github',
    url: 'https://github.com/AbdulRhman-s3udiDv/Cloud_Project',
    demoVideoUrl: '/videos/cloud-ai-demo.mp4',
    demoVideoLabel: 'Watch Full Demo (1:27)',
    mockup: 'cloud-ai',
    accentColor: '#f59e0b',
    badge: '12 Containers · Video Demo',
  },
  {
    index: '08',
    shortName: 'Homfy',
    title: 'HOMFY',
    category: 'Full-Stack · Security-Hardened',
    description:
      'Smart student housing marketplace connecting Egyptian university students with property owners featuring RBAC, JWT auth, real-time messaging, Helmet headers, rate limiting, Zod validation, and EN/AR RTL.',
    stack: 'React · Node.js · PostgreSQL · Prisma · JWT · Helmet',
    ctaLabel: 'View on GitHub',
    ctaType: 'github',
    url: 'https://github.com/nouramma/Homfy-Smart-Student-Housing-Finder',
    mockup: 'homfy',
    accentColor: '#3b82f6',
  },
];

export interface AdditionalProject {
  index: string;
  title: string;
  year: string;
  category: string;
  description: string;
  tags: string[];
  url?: string;
  linkLabel?: string;
}

export const ADDITIONAL_PROJECTS: AdditionalProject[] = [
  {
    index: '09',
    title: 'Vulnerability Exploitation Framework',
    year: '2025',
    category: 'Security Automation',
    description:
      'Modular automated penetration testing framework in Python integrating sqlmap, Dalfox, LFImap, Nuclei & ParamSpider to detect SQLi, XSS, LFI, SSRF, and IDOR with automated HTML reporting.',
    tags: ['Python', 'sqlmap', 'Dalfox', 'LFImap', 'Nuclei', 'ParamSpider'],
    url: 'https://github.com/logicalerror1/Vulnerability_Exploitation',
    linkLabel: 'GitHub',
  },
  {
    index: '10',
    title: 'International School Network Infrastructure',
    year: '2025',
    category: 'Network Engineering',
    description:
      'Full-scale 2-branch network featuring VLAN segmentation across 10+ departments, DHCP, DNS, inter-VLAN routing (RIPv2), ACLs, WPA2/3, and fiber optic backbone.',
    tags: ['Cisco', 'VLANs', 'RIPv2', 'ACLs', 'WPA2/3', 'Fiber'],
    url: 'https://github.com/nouramma/ccna',
    linkLabel: 'GitHub',
  },
  {
    index: '11',
    title: 'Smart City Transportation Network Optimization',
    year: 'Apr 2025',
    category: 'Algorithms & Simulation',
    description:
      'Urban traffic routing optimization system for Cairo using MST, Dijkstra, A*, Dynamic Programming & Greedy algorithms with an interactive Streamlit & Folium live visualization.',
    tags: ['Python', 'Dijkstra / A*', 'MST', 'DP', 'Streamlit', 'Folium'],
    url: 'https://lnkd.in/dbmprjZn',
    linkLabel: 'Project Demo',
  },
  {
    index: '12',
    title: 'Egyptian Grand Museum — JavaFX Desktop App',
    year: '2024',
    category: 'Awarded 4th Place · ITI',
    description:
      'Co-developed museum exploration desktop app using JavaFX, socket programming, multithreading, MVC architecture & OOP. Awarded 4th Place at the ITI Java Desktop Application Competition.',
    tags: ['Java', 'JavaFX', 'Sockets', 'Multithreading', 'MVC'],
    url: 'https://github.com/nouramma/Egyptian-Grand-Museum-JavaFX-App',
    linkLabel: 'GitHub',
  },
  {
    index: '13',
    title: 'ShopEase — Electronics E-Commerce Platform',
    year: 'Fall 2025',
    category: 'Full-Stack Web',
    description:
      'Full-stack electronics e-commerce platform with dynamic product catalog, shopping cart, JWT authentication, checkout & real-time third-party inventory/payment API integration.',
    tags: ['JavaScript', 'REST APIs', 'JWT', 'Checkout', 'Full-Stack'],
  },
];

export interface StackTool {
  id: string;
  name: string;
  groupId: string;
}

export interface StackGroup {
  id: string;
  index: string;
  label: string;
  displayLabel: string;
  tools: StackTool[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    id: 'security',
    index: '01',
    label: 'SECURITY & PENTESTING',
    displayLabel: 'Security & Pentesting',
    tools: [
      { id: 'burpsuite', name: 'Burp Suite', groupId: 'security' },
      { id: 'nuclei', name: 'Nuclei', groupId: 'security' },
      { id: 'sqlmap', name: 'sqlmap', groupId: 'security' },
      { id: 'dalfox', name: 'Dalfox', groupId: 'security' },
      { id: 'kali', name: 'Kali Linux', groupId: 'security' },
    ],
  },
  {
    id: 'cloud',
    index: '02',
    label: 'CLOUD & DEVOPS',
    displayLabel: 'Cloud & DevOps',
    tools: [
      { id: 'aws', name: 'AWS', groupId: 'cloud' },
      { id: 'docker', name: 'Docker', groupId: 'cloud' },
      { id: 'kafka', name: 'Apache Kafka', groupId: 'cloud' },
      { id: 'git', name: 'Git', groupId: 'cloud' },
    ],
  },
  {
    id: 'languages',
    index: '03',
    label: 'LANGUAGES',
    displayLabel: 'Languages',
    tools: [
      { id: 'java', name: 'Java', groupId: 'languages' },
      { id: 'python', name: 'Python', groupId: 'languages' },
      { id: 'javascript', name: 'JavaScript', groupId: 'languages' },
      { id: 'cpp', name: 'C++', groupId: 'languages' },
    ],
  },
  {
    id: 'web',
    index: '04',
    label: 'WEB & DATA',
    displayLabel: 'Web & Data',
    tools: [
      { id: 'react', name: 'React', groupId: 'web' },
      { id: 'nodejs', name: 'Node.js', groupId: 'web' },
      { id: 'postgresql', name: 'PostgreSQL', groupId: 'web' },
    ],
  },
  {
    id: 'network',
    index: '05',
    label: 'NETWORK & PLATFORMS',
    displayLabel: 'Network & Platforms',
    tools: [
      { id: 'cisco', name: 'Cisco CCNA', groupId: 'network' },
      { id: 'linux', name: 'Linux', groupId: 'network' },
      { id: 'vercel', name: 'Vercel', groupId: 'network' },
    ],
  },
];

export const ALL_STACK_TOOLS: StackTool[] = STACK_GROUPS.flatMap((g) => g.tools);

export interface ServiceItem {
  index: string;
  title: string;
  formOption: 'Website' | 'Business system';
  description: string;
  bullets: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'SECURITY-HARDENED WEBSITES',
    formOption: 'Website',
    description:
      'Company sites, e-commerce stores & luxury showcases engineered with web security best practices, fast load, and RTL/EN support.',
    bullets: ['Security-first architecture', 'Design to launch', 'Arabic & English RTL'],
  },
  {
    index: '02',
    title: 'CLOUD & FULL-STACK SYSTEMS',
    formOption: 'Business system',
    description:
      'Custom dashboards, APIs, AWS/Docker/Kafka backends, and penetration testing / vulnerability assessments built to scale safely.',
    bullets: ['Penetration testing & VAPT', 'AWS, Docker & Kafka', 'RBAC, JWT & audit logs'],
  },
];

export const COUNTRY_CODES = [
  { code: '+20', flag: '🇪🇬', name: 'Egypt' },
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+1', flag: '🇺🇸', name: 'USA' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
];
