import { Activity, ShieldCheck, Sparkles, Database, TrendingUp } from 'lucide-react';

const ANALYSIS_MODULES = [
  { label: 'Price Action', tag: '1Y Chart' },
  { label: 'Fundamentals', tag: 'Structured' },
  { label: 'Risk Analysis', tag: 'Evaluated' },
  { label: 'Market Outlook', tag: 'Gemini Brief' },
];

export default function NokeMarketsVisual() {
  return (
    <div
      aria-label="NOKE Markets interface preview"
      className="relative rounded-2xl bg-[#070b0f]/95 border border-white/10 overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]"
    >
      {/* Subtle Ambient Accent */}
      <div className="absolute -top-20 -right-16 w-56 h-56 bg-emerald-500/10 rounded-full blur-[70px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-16 w-56 h-56 bg-amber-500/[0.07] rounded-full blur-[70px] pointer-events-none" />

      {/* Top Terminal Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
          <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-neutral-200 truncate">
            NOKE Markets / NSE
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 font-mono text-[10px] text-emerald-300 shrink-0">
          asia-south1
        </span>
      </div>

      {/* Main Chart Canvas */}
      <div className="relative z-10 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              One-Year Historical View
            </p>
            <p className="text-sm font-semibold text-white mt-0.5 flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>Technical Signals &amp; Price Action</span>
            </p>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-neutral-300">
            1Y Window
          </span>
        </div>

        {/* Stylized Market Chart SVG (Illustrative — zero fabricated figures) */}
        <div className="relative rounded-xl bg-neutral-950/80 border border-white/[0.06] p-3 mb-4 overflow-hidden">
          <svg
            viewBox="0 0 360 128"
            className="w-full h-28 sm:h-32 overflow-visible"
            role="img"
            aria-label="Illustrative one-year stock trend chart with technical signal markers"
          >
            <defs>
              <linearGradient id="nokeAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="nokeLineGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.65" />
                <stop offset="60%" stopColor="#10b981" stopOpacity="1" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Horizontal Gridlines */}
            {[22, 52, 82, 112].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="360"
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="3 4"
              />
            ))}

            {/* Secondary Reference Trend Line */}
            <path
              d="M 4 98 Q 92 86, 178 68 T 356 36"
              fill="none"
              stroke="rgba(245,158,11,0.35)"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />

            {/* Area Fill */}
            <path
              d="M 4 102 L 32 95 L 58 100 L 88 82 L 118 88 L 148 68 L 178 74 L 210 54 L 238 62 L 270 42 L 302 48 L 330 28 L 356 22 L 356 124 L 4 124 Z"
              fill="url(#nokeAreaGrad)"
            />

            {/* Primary Price Action Path */}
            <path
              d="M 4 102 L 32 95 L 58 100 L 88 82 L 118 88 L 148 68 L 178 74 L 210 54 L 238 62 L 270 42 L 302 48 L 330 28 L 356 22"
              fill="none"
              stroke="url(#nokeLineGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Signal Markers */}
            <circle cx="88" cy="82" r="3.5" fill="#10b981" />
            <circle cx="88" cy="82" r="7" fill="#10b981" fillOpacity="0.18" />

            <circle cx="210" cy="54" r="3.5" fill="#10b981" />
            <circle cx="210" cy="54" r="7" fill="#10b981" fillOpacity="0.18" />

            <circle cx="330" cy="28" r="3.5" fill="#f59e0b" />
            <circle cx="330" cy="28" r="7.5" fill="#f59e0b" fillOpacity="0.2" />
          </svg>

          {/* Chart Legend Strip */}
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.05] font-mono text-[10px] text-neutral-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-0.5 bg-emerald-400 inline-block" />
              Price Series (yfinance)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-0.5 bg-amber-400/70 inline-block" />
              Signal Overlay
            </span>
          </div>
        </div>

        {/* Analytical Pillar Grid */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          {ANALYSIS_MODULES.map((mod) => (
            <div
              key={mod.label}
              className="px-3 py-2.5 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between gap-2"
            >
              <span className="text-xs font-medium text-neutral-200 truncate">
                {mod.label}
              </span>
              <span className="font-mono text-[10px] text-neutral-400 shrink-0">
                {mod.tag}
              </span>
            </div>
          ))}
        </div>

        {/* Gemini Research Synthesis Footer */}
        <div className="p-3 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-xs font-medium text-neutral-100">
              Gemini Research Brief
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px]">
            <span className="inline-flex items-center gap-1 text-neutral-300">
              <Database className="w-3 h-3 text-emerald-400" />
              Cached
            </span>
            <span className="text-neutral-600">•</span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <ShieldCheck className="w-3 h-3" />
              Reliability Verdict
            </span>
            <span className="text-neutral-600 hidden sm:inline">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-neutral-400">
              <Activity className="w-3 h-3" />
              FastAPI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
