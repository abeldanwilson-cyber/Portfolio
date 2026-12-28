import { useState } from 'react';
import {
  Activity,
  Cloud,
  Database,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

const RESEARCH_VIEWS = [
  {
    id: 'research',
    label: 'Research Brief',
    eyebrow: 'Gemini-Powered Analysis',
    summary:
      'Combines NSE historical market series, technical signals, and Gemini research synthesis into structured analytical sections.',
    modules: [
      { name: 'Price Action', tag: '1Y Chart' },
      { name: 'Fundamentals', tag: 'Evaluated' },
      { name: 'Risk Analysis', tag: 'Structured' },
      { name: 'Market Outlook', tag: 'AI Brief' },
    ],
  },
  {
    id: 'pipeline',
    label: 'System Pipeline',
    eyebrow: 'Cloud Run Architecture',
    summary:
      'FastAPI backend fetches NSE data via yfinance, applies caching to reduce redundant lookups, and returns reliability verdicts.',
    modules: [
      { name: 'yfinance Data', tag: 'NSE Feed' },
      { name: 'Data Caching', tag: 'FastAPI' },
      { name: 'Gemini API', tag: 'Synthesis' },
      { name: 'Cloud Run', tag: 'asia-south1' },
    ],
  },
] as const;

export default function NokeMarketsVisual() {
  const [activeTab, setActiveTab] = useState<'research' | 'pipeline'>('research');
  const current =
    RESEARCH_VIEWS.find((v) => v.id === activeTab) ?? RESEARCH_VIEWS[0];

  return (
    <div className="rounded-3xl bg-[#0D1216] border border-white/10 overflow-hidden shadow-[0_28px_70px_-30px_rgba(0,0,0,0.95)]">
      {/* Museum-Grade Abstract Architectural Header Artwork (Decorative — not a screenshot) */}
      <div className="relative h-48 sm:h-56 overflow-hidden border-b border-white/10">
        <img
          src="/assets/noke-editorial-art.jpg"
          alt="Abstract smoked-glass and emerald light sculpture representing structured financial research"
          loading="lazy"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1216] via-[#0D1216]/35 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B0F12]/80 backdrop-blur-md border border-white/12 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            NSE Research Engine
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B0F12]/80 backdrop-blur-md border border-emerald-500/25 font-mono text-[10px] text-emerald-300">
            <Cloud className="w-3 h-3" />
            asia-south1
          </span>
        </div>

        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300/90">
              Conceptual Visual
            </p>
            <p className="text-sm sm:text-base font-semibold text-white">
              Signal Clarity &amp; Evidence Synthesis
            </p>
          </div>

          {/* Interactive View Switcher */}
          <div
            role="tablist"
            aria-label="NOKE Markets inspection mode"
            className="inline-flex p-1 rounded-full bg-[#0B0F12]/85 backdrop-blur-md border border-white/12"
          >
            {RESEARCH_VIEWS.map((view) => {
              const selected = activeTab === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(view.id)}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors ${
                    selected
                      ? 'bg-emerald-500 text-[#07110D] font-semibold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {view.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Technical Architecture & Illustrative Signal Panel */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400">
            {current.eyebrow}
          </p>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
            {current.summary}
          </p>
        </div>

        {/* Illustrative 1-Year Signal Curve (Non-numeric, schematic) */}
        <div className="rounded-2xl bg-[#080B0E] border border-white/[0.07] p-3.5">
          <div className="flex items-center justify-between mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-200">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              One-Year Historical Signal Schematic
            </span>
            <span className="font-mono text-[10px] text-neutral-500">
              Illustrative Diagram
            </span>
          </div>

          <svg
            viewBox="0 0 360 88"
            className="w-full h-20 overflow-visible"
            role="img"
            aria-label="Illustrative one-year historical signal diagram"
          >
            <defs>
              <linearGradient id="nokeEditorialArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[18, 44, 70].map((y) => (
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
            <path
              d="M 4 72 L 42 66 L 78 58 L 116 62 L 154 44 L 194 49 L 234 32 L 274 37 L 314 21 L 356 16 L 356 84 L 4 84 Z"
              fill="url(#nokeEditorialArea)"
            />
            <path
              d="M 4 72 L 42 66 L 78 58 L 116 62 L 154 44 L 194 49 L 234 32 L 274 37 L 314 21 L 356 16"
              fill="none"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="154" cy="44" r="3.5" fill="#10B981" />
            <circle cx="234" cy="32" r="3.5" fill="#10B981" />
            <circle cx="314" cy="21" r="3.5" fill="#E67856" />
          </svg>
        </div>

        {/* Dynamic Module Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          {current.modules.map((mod) => (
            <div
              key={mod.name}
              className="px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between gap-2"
            >
              <span className="text-xs font-medium text-neutral-100 truncate">
                {mod.name}
              </span>
              <span className="font-mono text-[10px] text-emerald-300/90 shrink-0">
                {mod.tag}
              </span>
            </div>
          ))}
        </div>

        {/* Status Strip */}
        <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-neutral-400">
          <span className="inline-flex items-center gap-1.5 text-neutral-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Gemini API
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Database className="w-3 h-3 text-emerald-400/80" />
            Data Caching
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3 h-3 text-emerald-400/80" />
            Reliability Verdicts
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-emerald-400/80" />
            FastAPI
          </span>
        </div>
      </div>
    </div>
  );
}
