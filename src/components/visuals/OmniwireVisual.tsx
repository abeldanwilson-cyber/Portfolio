export default function OmniwireVisual() {
  return (
    <div
      aria-label="Conceptual architectural meridian globe illustration for OmniWire Global"
      className="relative aspect-[16/10] w-full bg-[#EFECE5] border-b border-[#121316]/[0.08] overflow-hidden"
    >
      {/* Subtle Paper Grid */}
      <div className="absolute inset-0 bg-editorial-grid-light opacity-65 pointer-events-none" />

      {/* Warm Terracotta Ambient Glow */}
      <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-[#D95D39]/[0.14] blur-[55px] pointer-events-none" />
      <div className="absolute -bottom-12 -left-10 w-44 h-44 rounded-full bg-[#121316]/[0.08] blur-[55px] pointer-events-none" />

      {/* Sculptural Meridian Globe Rings SVG */}
      <svg
        viewBox="0 0 360 225"
        className="relative z-10 w-full h-full"
        role="img"
        aria-label="Architectural ceramic and smoked-glass meridian rings with terracotta orbital filament"
      >
        <defs>
          <linearGradient id="omniCeramic" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#ECE8DF" />
            <stop offset="100%" stopColor="#D8D2C5" />
          </linearGradient>
          <linearGradient id="omniSlateRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2B2E36" />
            <stop offset="100%" stopColor="#121316" />
          </linearGradient>
          <linearGradient id="omniTerracottaArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D95D39" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#D95D39" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#E67856" stopOpacity="0.15" />
          </linearGradient>
          <filter id="omniSoftDrop" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#121316" floodOpacity="0.14" />
          </filter>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="180" cy="188" rx="68" ry="10" fill="#121316" fillOpacity="0.09" />

        {/* Outer Meridian Latitude Guide */}
        <circle cx="180" cy="112" r="78" fill="none" stroke="#121316" strokeOpacity="0.1" strokeDasharray="3 4" />

        {/* Ceramic Core Sphere */}
        <g filter="url(#omniSoftDrop)">
          <circle cx="180" cy="112" r="54" fill="url(#omniCeramic)" stroke="#FFFFFF" strokeWidth="1.2" />
          {/* Sculpted Meridian & Latitude Ellipses */}
          <ellipse cx="180" cy="112" rx="26" ry="54" fill="none" stroke="#121316" strokeOpacity="0.18" strokeWidth="1.15" />
          <ellipse cx="180" cy="112" rx="54" ry="20" fill="none" stroke="#121316" strokeOpacity="0.16" strokeWidth="1.15" />
          <line x1="126" y1="112" x2="234" y2="112" stroke="#121316" strokeOpacity="0.12" strokeWidth="1" />
        </g>

        {/* Precision Smoked-Charcoal Orbital Ring */}
        <ellipse
          cx="180"
          cy="112"
          rx="96"
          ry="30"
          transform="rotate(-20 180 112)"
          fill="none"
          stroke="url(#omniSlateRing)"
          strokeWidth="2.4"
          strokeOpacity="0.82"
        />

        {/* Warm Terracotta Signal Filament */}
        <ellipse
          cx="180"
          cy="112"
          rx="84"
          ry="24"
          transform="rotate(24 180 112)"
          fill="none"
          stroke="url(#omniTerracottaArc)"
          strokeWidth="2"
        />

        {/* Minimalist Signal Nodes */}
        <circle cx="94" cy="144" r="4" fill="#121316" />
        <circle cx="258" cy="146" r="4.5" fill="#D95D39" />
        <circle cx="264" cy="82" r="3" fill="#121316" fillOpacity="0.5" />
      </svg>

      {/* Subtle Corner Caption */}
      <div className="absolute top-3 left-4 right-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#52555E] z-10 pointer-events-none">
        <span>Global Dispatch</span>
        <span>Editorial Study</span>
      </div>
    </div>
  );
}
