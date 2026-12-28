export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface JourneyEntry {
  id: string;
  date: string;
  title: string;
  context?: string;
  location?: string;
  summary: string;
  details?: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  date: string;
  outcome: string;
  note: string;
}

export interface TechGroup {
  title: string;
  items: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'stack', label: 'Stack', href: '#stack' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Optional local real-asset paths.
 * Replace `null` with the file path (e.g. '/portrait.jpg') once the real file is placed in `public/`.
 */
export const REAL_ASSETS = {
  portrait: null as string | null,
  nokeMarketsScreenshot: null as string | null,
  afterimagePrimaryScreenshot: null as string | null,
  afterimageSecondaryLeft: null as string | null,
  afterimageSecondaryRight: null as string | null,
  auraScreenshot: null as string | null,
  omniwireScreenshot: null as string | null,
};

export const NOKE_MARKETS = {
  index: '01',
  name: 'NOKE Markets',
  date: 'November 2026',
  subtitle: 'Gemini-powered NSE stock market analysis web application.',
  narrative:
    'Built to bring historical NSE market data, technical signals, and structured Gemini research briefs into a single readable research workspace, deployed on Google Cloud Run in Mumbai (asia-south1).',
  capabilities: [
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
  stack: ['Python', 'FastAPI', 'yfinance', 'Gemini API', 'Google Cloud Run'],
  deployment: 'Google Cloud Run — asia-south1',
  githubUrl: 'https://github.com/abeldanwilson-cyber/NOKE_TRADING_DEMO',
  note: 'Informational research tool — not a regulated investment advisory service.',
};

export const AFTERIMAGE = {
  index: '02',
  name: 'AFTERIMAGE',
  category: 'Game Development',
  genre: '2D Pixel-Art Puzzle Platformer',
  platform: 'PC / Keyboard',
  type: 'Single-player',
  lead: 'An original 2D pixel-art puzzle platformer built around a five-second movement recording and echo-replay mechanic.',
  story:
    'The player records up to five seconds of their own movement and replays it as a ghost-like echo. Working alongside your own past movement opens solutions to puzzles, switches, pressure plates, and environmental obstacles that cannot be cleared through ordinary platforming alone.',
  gameplay: [
    'Five-second movement recording',
    'Ghost / echo replay',
    'Puzzle solving',
    'Switches and pressure plates',
    'Platforming challenges',
    'Environmental obstacles and traps',
    'Portal progression',
    'Multi-level adventure',
    'Keyboard controls',
    'Custom pixel art',
    'Custom animations and effects',
  ],
  artDirection: [
    'Midnight-blue environments',
    'Cyan visual highlights',
    'Atmospheric pixel-art environments',
    'Custom animations and effects',
    'Distinct player and echo identities',
  ],
  development: [
    'Original gameplay mechanic',
    'Recording and replay-based puzzle system',
    'Interconnected levels and progression',
    'Environmental mechanics',
    'Animations and sound effects',
    'Interactive objects',
    'Expanded environments and challenges',
  ],
};

export const AURA = {
  index: '03',
  name: 'AURA',
  date: 'August 2026',
  subtitle: 'Real-time chat and group messaging application for Web and Android.',
  features: ['Real-time chat', 'Group messaging', 'Web application', 'Android application'],
  stack: ['React', 'Firebase', 'Capacitor'],
  liveUrl: 'https://aurachat.ai.studio/',
};

export const OMNIWIRE = {
  index: '04',
  name: 'OmniWire Global',
  date: 'August 2026',
  platform: 'Android',
  description: 'An Android global news application.',
};

export const AI_STUDIO_EXPERIMENTS = {
  index: '05',
  name: 'AI Studio Experiments',
  date: 'October 2026',
  intro:
    'A collection of three browser-based software experiments built to explore audio, video timelines, and offline 3D rendering.',
  items: [
    {
      id: 'sheet-music',
      title: 'Kinetic Guitar & Drum Sheet Music Transcriber',
      summary: 'Browser-based kinetic guitar and drum sheet music transcriber.',
      motif: 'notation' as const,
    },
    {
      id: 'video-editor',
      title: 'Multi-track Web Video Editor',
      summary: 'Browser-based multi-track video editing experiment.',
      motif: 'timeline' as const,
    },
    {
      id: 'webgl-game',
      title: 'Offline 3D WebGL Battle Royale Game',
      summary: 'Experimental offline 3D browser game built with WebGL.',
      motif: 'wireframe' as const,
    },
  ],
};

export const ARCHIVE_NOKE_AI = {
  name: 'NOKE AI Assistant',
  description: 'Earlier open-source offline Python personal AI assistant on GitHub.',
  githubUrl: 'https://github.com/abeldanwilson-cyber/NOKE-AI',
};

export const EDUCATION = {
  degree: 'BCA (IoT Elective)',
  fullDegree: 'Bachelor of Computer Applications — Internet of Things Elective',
  institution: 'Koshys Institute of Management, Bengaluru',
  period: '2025–2028',
  status: 'Ongoing',
};

export const INTERESTS = [
  'AI',
  'Software development',
  'Cloud',
  'Web',
  'Android',
  'Game development',
  'Cybersecurity fundamentals',
  'Experimental technology',
];

export const JOURNEY_2026: JourneyEntry[] = [
  {
    id: 'cloud-labs',
    date: 'December 2026',
    title: 'Cloud Technical Series: Labs OnAir Edition',
    summary: 'Completed hands-on technical labs and earned the Labs OnAir Edition badge.',
  },
  {
    id: 'devfest-workshops',
    date: 'December 2026',
    title: '12-Hour Virtual DevFest & AI Agent Workshops',
    summary: 'Participated in technical workshops focused on modern Gemini and agent engineering.',
    details: ['Gemini Decisions API', 'Multimodal agent design', 'Agentic workflows'],
  },
  {
    id: 'gemini-4-sprints',
    date: 'November 2026',
    title: 'Gemini 4 Sprints',
    context: 'Google DeepMind / Google Cloud',
    location: 'Bengaluru',
    summary:
      'Shortlisted builder. Built NOKE Markets and deployed the application on Google Cloud Run.',
  },
  {
    id: 'ai-studio-october',
    date: 'October 2026',
    title: 'AI Studio Browser Experiments',
    summary:
      'Built three standalone browser experiments across music sheet transcription, multi-track video editing, and offline 3D WebGL gameplay.',
  },
  {
    id: 'build-with-gemini',
    date: 'September 2026',
    title: 'Google Cloud "Build with Gemini" Developer Session',
    location: 'Bengaluru',
    summary: 'Participated in the developer session in Bengaluru.',
  },
  {
    id: 'aura-omniwire',
    date: 'August 2026',
    title: 'AURA & OmniWire Global',
    summary:
      'Built AURA for Web and Android real-time messaging alongside OmniWire Global for Android.',
  },
];

export const COMMUNITY_ITEMS = [
  {
    name: 'Masar by Google',
    detail: 'Developer community member.',
  },
  {
    name: 'GDG Bengaluru',
    detail: 'Active participant in Google Developer Groups Bengaluru.',
  },
  {
    name: 'GitHub Universe 2026',
    detail: 'Attended GitHub Universe 2026.',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'digital-edge',
    title: 'Digital Edge 101 Certification',
    date: 'July 2026',
    outcome: '100% score',
    note: 'Completed certification assessment with a 100% score.',
  },
  {
    id: 'handshake-ai',
    title: 'Handshake AI Fellowship',
    date: 'September 2026',
    outcome: 'Onboarding assessments completed',
    note: 'Completed onboarding assessments for the program.',
  },
  {
    id: 'labs-onair',
    title: 'Cloud Technical Series: Labs OnAir Edition',
    date: 'December 2026',
    outcome: 'Badge earned',
    note: 'Earned badge upon completing the Labs OnAir Edition technical series.',
  },
];

export const TECH_STACK: TechGroup[] = [
  {
    title: 'AI & Cloud',
    items: ['Gemini API', 'Google AI Studio', 'Google Cloud Run', 'ADK', 'Firebase'],
  },
  {
    title: 'Development',
    items: [
      'Python',
      'FastAPI',
      'JavaScript',
      'React',
      'HTML/CSS',
      'Capacitor',
      'C',
      'Java',
      'SQL',
      'R',
    ],
  },
  {
    title: 'Security & Networking',
    items: [
      'DNS-over-HTTPS',
      'AdGuard',
      'Cloudflare',
      'VirtualBox',
      'Linux',
      'Kali',
      'Tails',
    ],
  },
];

export const FOOTER_COMMUNITY_NOTES = [
  'Official BGMI Reviewer',
  'Google Maps Local Guide',
];

export const CONTACT_LINKS = {
  email: 'abeldanwilson@gmail.com',
  github: 'https://github.com/abeldanwilson-cyber',
  linkedin: 'https://www.linkedin.com/in/abel-dan-wilson-b0b043395',
  x: 'https://x.com/AbelDanWilson',
  instagram: 'https://www.instagram.com/ab_el.____',
};
