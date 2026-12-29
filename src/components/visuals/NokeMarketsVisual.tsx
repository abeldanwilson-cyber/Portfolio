import { useState } from 'react';
import {
  Activity,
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
    <div className="h-full rounded-2xl bg-[#10161B]/95 border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-5">
      <div className="space-y-5">
        {/* Console Header & Interactive Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-400">
              {current.eyebrow}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="NOKE Markets inspection mode"
            className="inline-flex p-1 rounded-full bg-[#080B0E] border border-white/12"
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

        <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-light">
          {current.summary}
        </p>

        {/* Illustrative 1-Year Signal Curve (Non-numeric schematic) */}
        <div className="rounded-xl bg-[#080B0E] border border-white/[0.07] p-4">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-200">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              One-Year Historical Signal Schematic
            </span>
            <span className="font-mono text-[10px] text-neutral-500">
              Illustrative Diagram
            </span>
          </div>

          <svg
            viewBox="0 0 360 92"
            className="w-full h-24 overflow-visible"
            role="img"
            aria-label="Illustrative one-year historical signal diagram"
          >
            <defs>
              <linearGradient id="nokeEditorialArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[20, 46, 72].map((y) => (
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
              d="M 4 74 L 42 68 L 78 60 L 116 64 L 154 46 L 194 51 L 234 34 L 274 39 L 314 23 L 356 18 L 356 88 L 4 88 Z"
              fill="url(#nokeEditorialArea)"
            />
            <path
              d="M 4 74 L 42 68 L 78 60 L 116 64 L 154 46 L 194 51 L 234 34 L 274 39 L 314 23 L 356 18"
              fill="none"
              stroke="#10B981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="154" cy="46" r="3.5" fill="#10B981" />
            <circle cx="234" cy="34" r="3.5" fill="#10B981" />
            <circle cx="314" cy="23" r="3.5" fill="#E67856" />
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
      </div>

      {/* Status Strip */}
      <div className="pt-3.5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-neutral-400">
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
  );
}
