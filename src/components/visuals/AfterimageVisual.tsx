import { useState } from 'react';
import {
  Gamepad2,
  History,
  Keyboard,
  Layers,
  Palette,
  Radio,
  Sparkles,
  User,
} from 'lucide-react';
import { AFTERIMAGE_PROJECT } from '../../data/portfolioData';

// Set to '/afterimage-preview.png' after adding a real gameplay screenshot in public/
const SCREENSHOT_SRC: string | null = null;

const ECHO_STEPS = [
  {
    id: 'record',
    step: '01',
    timeRange: '0.0s — 5.0s',
    title: 'Record Movement',
    detail:
      'Capture up to five seconds of keyboard-controlled movement across platforms, jumps, and switches.',
    icon: Radio,
    activeSegments: 5,
  },
  {
    id: 'replay',
    step: '02',
    timeRange: 'Replay Active',
    title: 'Ghost Echo Replay',
    detail:
      'Replay the recorded sequence as a translucent cyan ghost-like echo while you move freely in real time.',
    icon: History,
    activeSegments: 4,
  },
  {
    id: 'solve',
    step: '03',
    timeRange: 'Coordinated Action',
    title: 'Switches & Pressure Plates',
    detail:
      'Coordinate your live character and echo simultaneously to trigger switches, hold pressure plates, and bypass traps.',
    icon: Layers,
    activeSegments: 3,
  },
  {
    id: 'portal',
    step: '04',
    timeRange: 'Stage Clear',
    title: 'Portal Progression',
    detail:
      'Unlock portal pathways to advance through interconnected levels across the multi-level adventure campaign.',
    icon: Sparkles,
    activeSegments: 5,
  },
] as const;

export default function AfterimageVisual() {
  const [activeStepId, setActiveStepId] = useState<(typeof ECHO_STEPS)[number]['id']>('record');
  const [screenshotAvailable, setScreenshotAvailable] = useState(
    Boolean(SCREENSHOT_SRC)
  );

  const activeStep =
    ECHO_STEPS.find((s) => s.id === activeStepId) ?? ECHO_STEPS[0];
  const ActiveIcon = activeStep.icon;

  return (
    <div className="rounded-3xl bg-[#050C1B] border border-cyan-400/20 overflow-hidden shadow-[0_28px_70px_-30px_rgba(0,0,0,0.95)]">
      {/* Top Stage Header: Actual Screenshot Slot OR Purely Conceptual Midnight-Blue Echo Art */}
      <div className="relative h-52 sm:h-60 overflow-hidden border-b border-cyan-400/15 bg-[#040915]">
        {screenshotAvailable && SCREENSHOT_SRC ? (
          <img
            src={SCREENSHOT_SRC}
            alt="AFTERIMAGE gameplay screenshot"
            loading="lazy"
            onError={() => setScreenshotAvailable(false)}
            className="w-full h-full object-cover"
          />
        ) : (
          /* Abstract Conceptual Atmospheric Echo Waves (Explicitly NOT a fake gameplay screenshot) */
          <div className="relative w-full h-full">
            <div className="absolute -top-16 left-1/4 w-72 h-72 rounded-full bg-cyan-400/12 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-20 right-1/4 w-80 h-80 rounded-full bg-blue-600/18 blur-[90px] pointer-events-none" />

            <svg
              viewBox="0 0 720 240"
              className="w-full h-full"
              role="img"
              aria-label="Abstract midnight-blue and cyan echo light trails representing the five-second replay mood"
            >
              <defs>
                <linearGradient id="afterimageArc1" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
                  <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="afterimageArc2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
                  <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="afterimageArc3" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
                  <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Subtle Architectural Pixel Grid */}
              {[48, 96, 144, 192].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="720"
                  y2={y}
                  stroke="rgba(34,211,238,0.06)"
                />
              ))}

              {/* Three Layered Temporal Echo Trails */}
              <path
                d="M 40 165 C 180 70, 320 205, 480 110 S 630 140, 690 82"
                fill="none"
                stroke="url(#afterimageArc3)"
                strokeWidth="2.5"
                transform="translate(-36, 16)"
              />
              <path
                d="M 40 165 C 180 70, 320 205, 480 110 S 630 140, 690 82"
                fill="none"
                stroke="url(#afterimageArc2)"
                strokeWidth="2.5"
                transform="translate(-18, 8)"
              />
              <path
                d="M 40 165 C 180 70, 320 205, 480 110 S 630 140, 690 82"
                fill="none"
                stroke="url(#afterimageArc1)"
                strokeWidth="2.8"
              />

              {/* Three Abstract Geometric Echo Silhouettes (Player -> Echo 1 -> Echo 2) */}
              <rect x="444" y="96" width="16" height="28" rx="3" fill="#22D3EE" fillOpacity="0.18" stroke="#22D3EE" strokeOpacity="0.35" />
              <rect x="470" y="90" width="16" height="28" rx="3" fill="#22D3EE" fillOpacity="0.4" stroke="#22D3EE" strokeOpacity="0.6" />
              <rect x="496" y="84" width="16" height="28" rx="3" fill="#E0F2FE" stroke="#22D3EE" strokeWidth="1.5" />

              {/* Subtle Portal Ring Abstraction */}
              <ellipse cx="628" cy="112" rx="18" ry="34" fill="none" stroke="#22D3EE" strokeOpacity="0.55" strokeWidth="1.5" />
              <ellipse cx="628" cy="112" rx="10" ry="22" fill="#22D3EE" fillOpacity="0.12" />
            </svg>
          </div>
        )}

        {/* Top Spec Overlay */}
        <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#040A18]/85 backdrop-blur-md border border-cyan-400/25 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
            <Gamepad2 className="w-3.5 h-3.5" />
            Conceptual Art Direction
          </span>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#040A18]/85 backdrop-blur-md border border-white/12 font-mono text-[10px] text-slate-200">
              <Keyboard className="w-3 h-3 text-cyan-400" />
              {AFTERIMAGE_PROJECT.platform}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#040A18]/85 backdrop-blur-md border border-white/12 font-mono text-[10px] text-slate-200">
              <User className="w-3 h-3 text-cyan-400" />
              {AFTERIMAGE_PROJECT.type}
            </span>
          </div>
        </div>

        {/* Bottom Caption */}
        <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
          <span>Midnight Blue + Cyan Visual Identity</span>
          <span>Screenshot Slot Ready</span>
        </div>
      </div>

      {/* Interactive 5-Second Echo Loop Explorer */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
            Interactive Mechanic Explorer — 5s Echo Loop
          </p>
          <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
            {activeStep.timeRange}
          </span>
        </div>

        {/* Clickable 4-Step Selector */}
        <div
          role="tablist"
          aria-label="AFTERIMAGE echo mechanic steps"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
        >
          {ECHO_STEPS.map((item) => {
            const selected = item.id === activeStep.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveStepId(item.id)}
                className={`text-left p-3 rounded-xl border transition-all duration-200 ${
                  selected
                    ? 'bg-cyan-400/12 border-cyan-400/40 text-white'
                    : 'bg-white/[0.025] border-white/[0.08] text-slate-400 hover:text-slate-200 hover:border-white/15'
                }`}
              >
                <span className="block font-mono text-[10px] text-cyan-300 mb-1">
                  {item.step}
                </span>
                <span className="block text-xs font-semibold leading-snug">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Box + 5-Second Buffer Meter */}
        <div className="rounded-2xl bg-[#081327] border border-cyan-400/15 p-4 space-y-3.5">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-400/12 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0">
              <ActiveIcon className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">
                {activeStep.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed mt-1">
                {activeStep.detail}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5 pt-2 border-t border-white/[0.07]">
            {['1s', '2s', '3s', '4s', '5s'].map((label, idx) => (
              <div key={label} className="space-y-1">
                <div
                  className={`h-1.5 rounded-full transition-colors duration-300 ${
                    idx < activeStep.activeSegments
                      ? 'bg-cyan-400'
                      : 'bg-white/10'
                  }`}
                />
                <span className="block font-mono text-[9px] text-center text-slate-500">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Art Direction Palette & Traits */}
        <div className="pt-2 border-t border-white/[0.08] space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
              <Palette className="w-3.5 h-3.5 text-cyan-400" />
              Art Direction
            </span>
            <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#0C1F3F] border border-blue-400/40" />
                Midnight Blue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
                Cyan
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {AFTERIMAGE_PROJECT.artDirection.map((trait) => (
              <span
                key={trait}
                className="px-2.5 py-1 rounded-lg bg-cyan-400/[0.07] border border-cyan-400/15 text-[11px] text-slate-200"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
