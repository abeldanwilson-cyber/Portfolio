import { useState } from 'react';
import { History, Layers, Radio, Sparkles } from 'lucide-react';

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
      'Replay the recorded sequence as a ghost-like echo while you continue moving freely in real time.',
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
  const [activeStepId, setActiveStepId] =
    useState<(typeof ECHO_STEPS)[number]['id']>('record');

  const activeStep =
    ECHO_STEPS.find((s) => s.id === activeStepId) ?? ECHO_STEPS[0];
  const ActiveIcon = activeStep.icon;

  return (
    <div
      aria-label="AFTERIMAGE interactive five-second echo loop explorer"
      className="h-full rounded-2xl bg-[#0A1324]/90 border border-cyan-400/15 p-5 sm:p-6 flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        {/* Console Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
              Interactive Mechanic Explorer — 5s Echo Loop
            </p>
          </div>
          <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-400/10 border border-cyan-400/25 text-cyan-300">
            {activeStep.timeRange}
          </span>
        </div>

        {/* 4-Step Interactive Selector */}
        <div
          role="tablist"
          aria-label="AFTERIMAGE echo mechanic steps"
          className="grid grid-cols-2 gap-2.5"
        >
          {ECHO_STEPS.map((item) => {
            const selected = item.id === activeStep.id;
            const StepIcon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveStepId(item.id)}
                className={`text-left p-3.5 rounded-xl border transition-all duration-200 ${
                  selected
                    ? 'bg-cyan-400/12 border-cyan-400/45 text-white shadow-[0_8px_24px_-12px_rgba(34,211,238,0.45)]'
                    : 'bg-[#060C18]/75 border-white/[0.08] text-slate-400 hover:text-slate-100 hover:border-white/15'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[10px] text-cyan-300">
                    {item.step}
                  </span>
                  <StepIcon
                    className={`w-3.5 h-3.5 ${
                      selected ? 'text-cyan-300' : 'text-slate-500'
                    }`}
                  />
                </div>
                <span className="block text-xs sm:text-sm font-semibold leading-snug">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Step Explanation + 5-Second Buffer Meter */}
      <div className="rounded-xl bg-[#050B16] border border-cyan-400/15 p-4 space-y-4">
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

        <div className="space-y-2 pt-3 border-t border-white/[0.07]">
          <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>Echo Buffer Timeline</span>
            <span className="text-cyan-300">Max 5.0 Seconds</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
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
      </div>
    </div>
  );
}
