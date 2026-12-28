import { motion } from 'motion/react';

export default function HeroArtComposition() {
  return (
    <div
      aria-label="Original decorative geometric sculpture composition"
      className="relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] rounded-[2rem] bg-[#EFECE5] border border-[#121316]/10 overflow-hidden shadow-[0_24px_64px_-32px_rgba(18,19,22,0.22)]"
    >
      {/* Subtle Architectural Hairline Grid */}
      <div className="absolute inset-0 bg-editorial-grid-light opacity-70 pointer-events-none" />

      {/* Warm Atmospheric Gradient Wash */}
      <div className="absolute -top-16 -right-12 w-72 h-72 rounded-full bg-[#D95D39]/[0.16] blur-[70px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-[#121316]/[0.08] blur-[75px] pointer-events-none" />

      {/* Top Editorial Corner Coordinates */}
      <div className="absolute top-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#52555E] z-10">
        <span>Studio Study / 26</span>
        <span>AI • Apps • Games</span>
      </div>

      {/* Bespoke Geometric Sculpture SVG */}
      <motion.svg
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
        viewBox="0 0 480 380"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label="Abstract architectural rings and prism sculpture"
      >
        <defs>
          <linearGradient id="obsidianSphere" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A2D36" />
            <stop offset="55%" stopColor="#121316" />
            <stop offset="100%" stopColor="#050608" />
          </linearGradient>
          <linearGradient id="terracottaCore" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F08A65" />
            <stop offset="55%" stopColor="#D95D39" />
            <stop offset="100%" stopColor="#9C381C" />
          </linearGradient>
          <linearGradient id="glassPrism" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#F7F5F0" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.14" />
          </linearGradient>
          <linearGradient id="cyanThread" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#121316" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Precision Drafting Circles */}
        <circle cx="240" cy="192" r="134" fill="none" stroke="#121316" strokeOpacity="0.08" strokeDasharray="3 5" />
        <circle cx="240" cy="192" r="98" fill="none" stroke="#121316" strokeOpacity="0.11" />

        {/* Crosshair Axes */}
        <line x1="76" y1="192" x2="404" y2="192" stroke="#121316" strokeOpacity="0.07" />
        <line x1="240" y1="54" x2="240" y2="330" stroke="#121316" strokeOpacity="0.07" />

        {/* Soft Elliptical Ground Shadow */}
        <ellipse cx="240" cy="306" rx="108" ry="16" fill="#121316" fillOpacity="0.09" />

        {/* Back Tilted Orbital Ring */}
        <ellipse
          cx="240"
          cy="192"
          rx="148"
          ry="52"
          transform="rotate(-18 240 192)"
          fill="none"
          stroke="#121316"
          strokeOpacity="0.22"
          strokeWidth="1.4"
        />

        {/* Subtle Spectral Orbit Accent */}
        <ellipse
          cx="240"
          cy="192"
          rx="126"
          ry="44"
          transform="rotate(24 240 192)"
          fill="none"
          stroke="url(#cyanThread)"
          strokeWidth="1.6"
        />

        {/* Primary Sculpted Obsidian Monolith Sphere */}
        <g filter="url(#softShadow)">
          <circle cx="222" cy="186" r="68" fill="url(#obsidianSphere)" />
          {/* Subtle Specular Rim */}
          <path
            d="M 176 144 A 62 62 0 0 1 258 134"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.25"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Warm Terracotta Accent Sphere */}
        <g filter="url(#softShadow)">
          <circle cx="306" cy="146" r="30" fill="url(#terracottaCore)" />
          <circle cx="297" cy="136" r="7" fill="#FFFFFF" fillOpacity="0.26" />
        </g>

        {/* Foreground Translucent Architectural Glass Slab */}
        <g filter="url(#softShadow)">
          <rect
            x="212"
            y="168"
            width="132"
            height="92"
            rx="18"
            fill="url(#glassPrism)"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.25"
          />
          <rect
            x="212"
            y="168"
            width="132"
            height="92"
            rx="18"
            fill="none"
            stroke="#121316"
            strokeOpacity="0.09"
            strokeWidth="1"
          />
          {/* Minimalist Architectural Node Lines inside Glass Slab */}
          <circle cx="236" cy="196" r="4" fill="#D95D39" />
          <circle cx="278" cy="216" r="4" fill="#121316" fillOpacity="0.75" />
          <circle cx="320" cy="192" r="4" fill="#10B981" />
          <path
            d="M 236 196 L 278 216 L 320 192"
            fill="none"
            stroke="#121316"
            strokeOpacity="0.32"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="232" y1="238" x2="292" y2="238" stroke="#121316" strokeOpacity="0.22" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="232" y1="246" x2="266" y2="246" stroke="#121316" strokeOpacity="0.12" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Small Precision Registration Nodes */}
        <circle cx="114" cy="230" r="3.5" fill="#121316" />
        <circle cx="364" cy="154" r="3.5" fill="#D95D39" />
        <circle cx="170" cy="108" r="2.5" fill="#121316" fillOpacity="0.45" />
      </motion.svg>

      {/* Bottom Subtle Caption */}
      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#52555E] z-10">
        <span>Bengaluru, IN</span>
        <span>Conceptual Editorial Study</span>
      </div>
    </div>
  );
}
