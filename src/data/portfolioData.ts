export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroFeaturedPreview {
  id: string;
  anchor: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  accent: string;
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  badge: string;
  organisers?: string;
  location?: string;
  highlights?: string[];
  topics?: string[];
  description?: string;
  featured?: boolean;
}

export interface CommunityMembership {
  name: string;
  role: string;
  detail: string;
}

export interface ExperimentalProject {
  id: string;
  title: string;
  description: string;
  icon: 'music' | 'video' | 'webgl';
}

export interface TechCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'experience', label: 'Journey', href: '#experience' },
  { id: 'certifications', label: 'Credentials', href: '#certifications' },
  { id: 'tech-stack', label: 'Stack', href: '#tech-stack' },
  { id: 'connect', label: 'Contact', href: '#connect' },
];

export const HERO_FEATURED_PREVIEWS: HeroFeaturedPreview[] = [
  {
    id: 'noke-markets',
    anchor: '#project-noke-markets',
    index: '01',
    title: 'NOKE Markets',
    category: 'AI Fintech • Cloud Run',
    summary:
      'Gemini-powered NSE stock market analysis combining technical signals, historical data, and structured research briefs.',
    accent: '#10B981',
  },
  {
    id: 'afterimage',
    anchor: '#project-afterimage',
    index: '02',
    title: 'AFTERIMAGE',
    category: 'Original 2D Puzzle Platformer',
    summary:
      'Pixel-art puzzle platformer built around a five-second movement recording and ghost-echo replay mechanic.',
    accent: '#22D3EE',
  },
  {
    id: 'spoke',
    anchor: '#project-spoke',
    index: '03',
    title: 'Spoke',
    category: 'Post-Quantum Encrypted Messaging',
    summary:
      'Zero-Knowledge, Post-Quantum encrypted 1-to-1 and group messaging app with client-side ML-KEM-768 + X25519 keys.',
    accent: '#4F46E5',
  },
];

export const ABOUT_INTERESTS = [
  'Artificial intelligence',
  'Software engineering',
  'Cloud computing',
  'Web development',
  'Android development',
  'Game development',
  'Cybersecurity fundamentals',
  'Experimental technology',
];

export const NOKE_MARKETS = {
  number: '01',
  status: 'Featured Showcase',
  name: 'NOKE Markets',
  date: 'November 2026',
  description:
    'A Gemini-powered NSE stock market analysis web application combining technical market signals, historical market data, and AI-generated research insights.',
  features: [
    'Gemini-powered market analysis',
    'Technical signals',
    'AI research briefs',
    'Price Action analysis',
    'Fundamental analysis',
    'Risk analysis',
    'Market outlook',
    'One-year charts',
    'Data caching',
    'Reliability verdicts',
  ],
  technologies: ['Python', 'FastAPI', 'yfinance', 'Gemini API', 'Google Cloud Run'],
  deployment: 'Google Cloud Run — asia-south1',
  githubUrl: 'https://github.com/abeldanwilson-cyber/NOKE_TRADING_DEMO',
  disclaimer:
    'Built as an informational financial research application — not a regulated investment advisory service.',
};

export const AFTERIMAGE_PROJECT = {
  number: '02',
  status: 'Original Game Development Project',
  category: 'Game Development',
  name: 'AFTERIMAGE',
  genre: '2D Pixel-Art Puzzle Platformer',
  platform: 'PC / Keyboard',
  type: 'Single-player',
  summary:
    'An original pixel-art puzzle platformer built around a five-second movement recording and echo-replay mechanic.',
  mechanicDetail:
    'The player records their movement and replays it as a ghost-like echo to solve puzzles, activate mechanisms, and overcome obstacles.',
  coreFeatures: [
    'Five-second movement recording',
    'Ghost / echo replay',
    'Puzzle-solving gameplay',
    'Interactive switches',
    'Pressure plates',
    'Platforming challenges',
    'Environmental obstacles and traps',
    'Portal-based progression',
    'Multi-level adventure campaign',
    'Keyboard controls',
    'Custom pixel-art visual direction',
  ],
  artDirection: [
    'Midnight-blue environments',
    'Cyan visual highlights',
    'Atmospheric pixel-art environments',
    'Custom animations and effects',
    'Distinct player and echo identities',
  ],
  developmentHighlights: [
    'Original gameplay mechanic',
    'Recording and replay-based puzzle system',
    'Interconnected levels and progression',
    'Environmental mechanics',
    'Animations and sound effects',
    'Interactive objects',
    'Expanded environments and challenges',
  ],
  playUrl: 'https://play.unity.com/en/games/ffce0985-75d0-49c6-89e7-a91e4b7b6c62/afterimage',
};

export const SPOKE_PROJECT = {
  number: '03',
  status: 'Live · 2026',
  name: 'Spoke',
  tagline: 'Zero-Knowledge, Post-Quantum Encrypted Messaging App',
  description:
    "Private 1-to-1 and group messaging built with client-side Hybrid Post-Quantum End-to-End Encryption (ML-KEM-768 + X25519 and AES-256-GCM). Keys stay strictly on the user's device, with Safety Number verification, PBKDF2 PIN lock, disappearing messages, and zero-knowledge push notifications.",
  highlights: [
    'Hybrid Post-Quantum E2EE (ML-KEM-768 + X25519 + AES-256-GCM with AAD) and automatic group key rotation.',
    'Local IndexedDB keystore + PBKDF2-SHA256 PIN lock (310,000 rounds).',
    'Zero-Knowledge TypeScript serverless API with token verification, rate limiting, strict CSP/HSTS and automated expired-message purge.',
    'Hardened default-deny Firestore security rules — zero plaintext stored on the server.',
  ],
  technologies: [
    'React',
    'TypeScript',
    'Vite',
    'Firebase',
    'Vercel Serverless',
    '@noble/post-quantum',
  ],
  liveUrl: 'https://usespoke.vercel.app',
  githubUrl: 'https://github.com/abeldanwilson-cyber/CHAT-BOT',
};

export const OMNIWIRE_PROJECT = {
  number: '04',
  name: 'OmniWire Global',
  date: 'August 2026',
  platform: 'Android Application',
  description: 'An Android global news application.',
};

export const AI_STUDIO_EXPERIMENTS = {
  number: '05',
  name: 'AI Studio Experimental Apps',
  date: 'October 2026',
  description:
    'Three browser-based experimental technology prototypes exploring audio transcription, video editing, and offline 3D graphics.',
  experiments: [
    {
      id: 'sheet-music-transcriber',
      title: 'Kinetic Guitar & Drum Sheet Music Transcriber',
      description: 'Browser-based kinetic guitar and drum sheet music transcriber.',
      icon: 'music',
    },
    {
      id: 'web-video-editor',
      title: 'Multi-track Web Video Editor',
      description: 'Multi-track web video editor running directly in the browser.',
      icon: 'video',
    },
    {
      id: 'webgl-battle-royale',
      title: 'Offline 3D WebGL Battle Royale Game',
      description: 'Offline 3D WebGL battle royale game experiment.',
      icon: 'webgl',
    },
  ] as ExperimentalProject[],
};

export const EARLIER_PROJECT_NOKE_AI = {
  name: 'NOKE AI Assistant',
  tag: 'Open-Source Archive',
  description:
    'Earlier open-source offline Python personal AI assistant repository on GitHub.',
  githubUrl: 'https://github.com/abeldanwilson-cyber/NOKE-AI',
};

export const TIMELINE_EVENTS_2026: TimelineEvent[] = [
  {
    id: 'cloud-technical-series',
    date: 'December 2026',
    title: 'Cloud Technical Series — Labs OnAir Edition',
    badge: 'Badge Earned',
    description: 'Earned the Labs OnAir Edition badge.',
  },
  {
    id: 'virtual-devfest-ai-agent-workshops',
    date: 'December 2026',
    title: '12-Hour Virtual DevFest & AI Agent Workshops',
    badge: 'Workshop Participant',
    topics: ['Gemini Decisions API', 'Multimodal agent design', 'Agentic workflows'],
  },
  {
    id: 'gemini-4-sprints',
    date: 'November 2026',
    title: 'Gemini 4 Sprints',
    badge: 'Shortlisted Builder',
    organisers: 'Google DeepMind & Google Cloud',
    location: 'Bengaluru',
    featured: true,
    highlights: [
      'Shortlisted builder',
      'Built NOKE Markets',
      'Deployed NOKE Markets on Google Cloud Run',
    ],
  },
  {
    id: 'build-with-gemini-session',
    date: 'September 2026',
    title: 'Google Cloud — Build with Gemini Developer Session',
    badge: 'Developer Session',
    location: 'Bengaluru',
    description: 'Participated in the Bengaluru developer session.',
  },
];

export const ONGOING_COMMUNITIES: CommunityMembership[] = [
  {
    name: 'Masar by Google',
    role: 'Member',
    detail: 'Masar by Google developer community member.',
  },
  {
    name: 'Google Developer Groups (GDG)',
    role: 'Active Participant',
    detail: 'Active Google Developer Groups (GDG) Bengaluru participant.',
  },
  {
    name: 'GitHub Universe 2026',
    role: 'Attendee',
    detail: 'Attended GitHub Universe 2026.',
  },
];

export const CERTIFICATIONS_AND_PROGRAMS = [
  {
    id: 'digital-edge-101',
    type: 'Certification',
    title: 'Digital Edge 101 Certification',
    date: 'July 2026',
    highlightLabel: 'Score',
    highlightValue: '100%',
    detail: 'Achieved a 100% score on the Digital Edge 101 certification.',
  },
  {
    id: 'handshake-ai-fellowship',
    type: 'Assessment Milestone',
    title: 'Handshake AI Fellowship',
    date: 'September 2026',
    highlightLabel: 'Status',
    highlightValue: 'Onboarding Assessments',
    detail: 'Completed onboarding assessments.',
  },
];

export const EDUCATION_INFO = {
  institution: 'Koshys Institute of Management, Bengaluru',
  program: 'Bachelor of Computer Applications (BCA)',
  elective: 'IoT Elective',
  period: '2025–2028',
  status: 'Ongoing',
};

export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    id: 'ai-cloud',
    number: '01',
    title: 'AI & Cloud',
    subtitle: 'Foundation model APIs, agent tooling, and serverless cloud platforms',
    items: ['Gemini API', 'Google AI Studio', 'Google Cloud Run', 'ADK', 'Firebase'],
  },
  {
    id: 'development',
    number: '02',
    title: 'Development',
    subtitle: 'Core languages, web frameworks, and cross-platform mobile tooling',
    items: [
      'Python',
      'FastAPI',
      'JavaScript',
      'React',
      'HTML',
      'CSS',
      'Capacitor',
      'C',
      'Java',
      'SQL',
      'R',
    ],
  },
  {
    id: 'security-networking',
    number: '03',
    title: 'Security & Networking',
    subtitle: 'Encrypted DNS resolvers, virtualization, and security-focused Linux systems',
    items: [
      'DNS-over-HTTPS',
      'AdGuard DNS',
      'Cloudflare DNS',
      'VirtualBox',
      'Linux',
      'Kali Linux',
      'Tails',
    ],
  },
];

export const COMMUNITY_RECOGNITION = [
  {
    title: 'Official BGMI Reviewer',
    category: 'Gaming Community',
  },
  {
    title: 'Google Maps Local Guide',
    category: 'Local Contributions',
  },
];

export const VERIFIED_CONTACT = {
  email: 'abeldanwilson@gmail.com',
  github: 'https://github.com/abeldanwilson-cyber',
  linkedin: 'https://www.linkedin.com/in/abel-dan-wilson-b0b043395',
  instagram: 'https://www.instagram.com/ab_el.____',
  x: 'https://x.com/AbelDanWilson',
};
