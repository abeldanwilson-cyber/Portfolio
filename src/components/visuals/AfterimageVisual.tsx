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

// Set to '/afterimage-preview.png' after adding an actual gameplay screenshot in public/
const SCREENSHOT_SRC: string | null = null;

const ECHO_LOOP_STEPS = [
  {
    step: '01',
    title: 'Record Movement',
    detail: 'Capture up to 5 seconds of live player input and pathing.',
    icon: Radio,
  },
  {
    step: '02',
    title: 'Echo Replay',
    detail: 'Spawn a ghost-like echo that replays the recorded sequence.',
    icon: History,
  },
  {
    step: '03',
    title: 'Activate & Solve',
    detail: 'Coordinate with your echo on switches, plates, and traps.',
    icon: Layers,
  },
  {
    step: '04',
    title: 'Portal Progression',
    detail: 'Unlock routes across interconnected multi-level stages.',
    icon: Sparkles,
  },
];

export default function AfterimageVisual() {
  const [screenshotAvailable, setScreenshotAvailable] = useState(
    Boolean(SCREENSHOT_SRC)
  );

  if (screenshotAvailable && SCREENSHOT_SRC) {
    return (
      <div className="relative rounded-2xl bg-[#060d1c] border border-cyan-400/25 overflow-hidden shadow-[0_24px_60px_-24px_rgba(6,182,212,0.28)]">
        <img
          src={SCREENSHOT_SRC}
          alt="AFTERIMAGE gameplay screenshot"
          onError={() => setScreenshotAvailable(false)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-label="AFTERIMAGE gameplay mechanic and art direction overview"
      className="relative rounded-2xl bg-[#050c1a]/95 border border-cyan-400/20 overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)]"
    >
      {/* Midnight-Blue & Cyan Ambient Lighting */}
      <div className="absolute -top-24 -right-20 w-64 h-64 bg-cyan-400/[0.11] rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-20 w-64 h-64 bg-blue-600/[0.14] rounded-full blur-[90px] pointer-events-none" />

      {/* Header Spec Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b border-cyan-400/15 bg-[#09152b]/70">
        <div className="flex items-center gap-2 min-w-0">
          <Gamepad2 className="w-4 h-4 text-cyan-400 shrink-0" />
          <span className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-white truncate">
            AFTERIMAGE
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/25 font-mono text-[10px] text-cyan-300">
            <Keyboard className="w-2.5 h-2.5" />
            {AFTERIMAGE_PROJECT.platform}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] text-slate-300">
            <User className="w-2.5 h-2.5 text-cyan-400" />
            {AFTERIMAGE_PROJECT.type}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-4 sm:p-5 space-y-4">
        {/* 5-Second Recording Window Visual Bar */}
        <div className="rounded-xl bg-[#071124]/90 border border-cyan-400/15 p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300/90">
              Time-Recording Mechanic
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
              5.0s Echo Buffer
            </span>
          </div>

          {/* Segmented 5-Second Timeline */}
          <div className="grid grid-cols-5 gap-1.5 mb-2">
            {['1s', '2s', '3s', '4s', '5s'].map((sec, idx) => (
              <div key={sec} className="space-y-1">
                <div
                  className={`h-2 rounded-sm ${
                    idx < 4
                      ? 'bg-gradient-to-r from-cyan-500/75 to-cyan-400/90'
                      : 'bg-cyan-300/35 border border-cyan-400/40'
                  }`}
                />
                <span className="block font-mono text-[9px] text-slate-400 text-center">
                  {sec}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-300 pt-1.5 border-t border-white/[0.06]">
            <span>Player Path</span>
            <span className="font-mono text-[10px] text-cyan-300">
              → Ghost Echo Replay
            </span>
          </div>
        </div>

        {/* 4-Step Gameplay Loop Architecture */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {ECHO_LOOP_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="p-3 rounded-xl bg-white/[0.025] border border-cyan-400/10 hover:border-cyan-400/25 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="text-xs font-semibold text-white">
                      {item.title}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">
                    {item.step}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>

        {/* Art Direction Spec Card */}
        <div className="rounded-xl bg-[#071226]/90 border border-white/[0.08] p-3.5 sm:p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Palette className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300">
                Art Direction
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#0c1e3d] border border-blue-400/40" />
                Midnight Blue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
                Cyan Highlights
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {AFTERIMAGE_PROJECT.artDirection.map((trait) => (
              <span
                key={trait}
                className="px-2.5 py-1 rounded-lg bg-cyan-400/[0.06] border border-cyan-400/15 text-[11px] text-slate-200"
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
