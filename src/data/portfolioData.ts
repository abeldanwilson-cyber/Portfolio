export interface NavItem {
  id: string;
  label: string;
  href: string;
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
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'tech-stack', label: 'Tech Stack', href: '#tech-stack' },
  { id: 'connect', label: 'Contact', href: '#connect' },
];

export const NOKE_MARKETS = {
  number: '01',
  status: 'Featured Project',
  name: 'NOKE Markets',
  date: 'November 2026',
  description:
    'An AI-powered NSE stock market analysis web application combining financial market data, technical signals, and Gemini-powered research insights.',
  features: [
    'Gemini-powered stock market analysis',
    'Technical trading signals',
    'AI-generated research briefs',
    'Price Action analysis',
    'Fundamental analysis',
    'Risk analysis',
    'Market outlook',
    'One-year historical charts',
    'Data caching',
    'Reliability verdicts',
  ],
  technologies: ['Python', 'FastAPI', 'yfinance', 'Gemini API', 'Google Cloud Run'],
  deployment: 'Google Cloud Run — asia-south1',
  githubUrl: 'https://github.com/abeldanwilson-cyber/NOKE_TRADING_DEMO',
  disclaimer:
    'Built for informational market research and analysis — not a regulated investment advisory service.',
};

export const AURA_PROJECT = {
  number: '02',
  status: 'Featured Project',
  name: 'AURA',
  date: 'August 2026',
  description:
    'A real-time communication application for web and Android, supporting individual conversations and group messaging.',
  features: [
    'Real-time chat',
    'Group messaging',
    'Web application',
    'Android application',
  ],
  technologies: ['React', 'Firebase', 'Capacitor'],
  liveUrl: 'https://aurachat.ai.studio/',
};

export const AFTERIMAGE_PROJECT = {
  number: '03',
  status: 'Original Game Development Project',
  category: 'Game Development',
  name: 'AFTERIMAGE',
  genre: '2D Pixel-Art Puzzle Platformer',
  platform: 'PC / Keyboard',
  type: 'Single-player',
  summary:
    'AFTERIMAGE is an original 2D pixel-art puzzle platformer built around a unique time-recording and echo-replay mechanic.',
  mechanicDetail:
    'The player can record up to five seconds of their own movement and replay that recorded movement as a ghost-like echo. The echo helps solve puzzles, activate mechanisms, and overcome obstacles that cannot be completed through ordinary movement alone.',
  coreFeatures: [
    'Five-second movement recording system',
    'Ghost / echo replay mechanic',
    'Puzzle-solving gameplay',
    'Interactive switches and pressure plates',
    'Platforming challenges',
    'Environmental obstacles and traps',
    'Portal-based progression',
    'Multi-level adventure campaign',
    'Keyboard-based controls',
    'Custom pixel-art visual direction',
  ],
  artDirection: [
    'Midnight-blue environments',
    'Cyan visual highlights',
    'Atmospheric pixel-art environments',
    'Custom animations and visual effects',
    'Distinctive echo and player visual identities',
  ],
  developmentHighlights: [
    'Designed an original gameplay mechanic',
    'Developed a recording and replay-based puzzle system',
    'Built interconnected levels and progression',
    'Worked on environmental mechanics, animations, sound effects, and interactive objects',
    'Expanded the game with new environments, puzzles, and challenges',
  ],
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
    'A collection of experimental browser-based creative and interactive software projects.',
  experiments: [
    {
      id: 'sheet-music-transcriber',
      title: 'Kinetic Guitar & Drum Sheet Music Transcriber',
      description: 'Browser-based music sheet transcription experiment.',
      icon: 'music',
    },
    {
      id: 'web-video-editor',
      title: 'Multi-track Web Video Editor',
      description: 'Browser-based multi-track video editing experiment.',
      icon: 'video',
    },
    {
      id: 'webgl-battle-royale',
      title: 'Offline 3D WebGL Battle Royale Game',
      description: 'An experimental offline 3D browser game built using WebGL.',
      icon: 'webgl',
    },
  ] as ExperimentalProject[],
};

export const EARLIER_PROJECT_NOKE_AI = {
  name: 'NOKE AI Assistant',
  tag: 'Open-Source Archive',
  description:
    'An earlier offline, privacy-first personal AI assistant project on GitHub exploring local Python automation and Llama 3.2.',
  githubUrl: 'https://github.com/abeldanwilson-cyber/NOKE-AI',
};

export const TIMELINE_EVENTS_2026: TimelineEvent[] = [
  {
    id: 'cloud-technical-series',
    date: 'December 2026',
    title: 'Cloud Technical Series — Labs OnAir Edition',
    badge: 'Badge Earned',
    description: 'Completed hands-on cloud labs and earned the Labs OnAir Edition badge.',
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
      'Deployed the project on Google Cloud Run',
    ],
  },
  {
    id: 'build-with-gemini-session',
    date: 'September 2026',
    title: 'Google Cloud — Build with Gemini Developer Session',
    badge: 'Developer Session',
    location: 'Bengaluru',
    description: 'Participated in the developer session.',
  },
];

export const ONGOING_COMMUNITIES: CommunityMembership[] = [
  {
    name: 'Masar by Google',
    role: 'Community Member',
    detail: 'Google developer community membership.',
  },
  {
    name: 'Google Developer Groups (GDG)',
    role: 'Active Participant',
    detail: 'Active participant in GDG Bengaluru.',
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
    detail: 'Completed the Digital Edge 101 certification assessment with a 100% score.',
  },
  {
    id: 'handshake-ai-fellowship',
    type: 'Program',
    title: 'Handshake AI Fellowship',
    date: 'September 2026',
    highlightLabel: 'Milestone',
    highlightValue: 'Onboarding Assessments',
    detail: 'Completed onboarding assessments.',
  },
];

export const EDUCATION_INFO = {
  institution: 'Koshys Institute of Management, Bengaluru',
  program: 'Bachelor of Computer Applications (BCA)',
  elective: 'Internet of Things (IoT)',
  period: '2025–2028',
  status: 'Ongoing',
};

export const TECH_STACK_CATEGORIES: TechCategory[] = [
  {
    id: 'ai-cloud',
    number: '01',
    title: 'AI & Cloud',
    subtitle: 'Model APIs, agent tooling, and cloud deployment platforms',
    items: ['Gemini API', 'Google AI Studio', 'Google Cloud Run', 'ADK', 'Firebase'],
  },
  {
    id: 'development',
    number: '02',
    title: 'Development',
    subtitle: 'Languages, web frameworks, and cross-platform application tooling',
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
    subtitle: 'Encrypted DNS, virtualization, and privacy-focused operating systems',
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
    category: 'Community Contributor',
  },
];

export const VERIFIED_CONTACT = {
  email: 'abeldanwilson@gmail.com',
  github: 'https://github.com/abeldanwilson-cyber',
  linkedin: 'https://www.linkedin.com/in/abel-dan-wilson-b0b043395',
  instagram: 'https://www.instagram.com/ab_el.____',
  x: 'https://x.com/AbelDanWilson',
};
