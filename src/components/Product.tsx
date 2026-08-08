import React, { useRef } from 'react';
import { ShieldCheck, Users, KeyRound, EyeOff, ChevronDown, ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

const STAGES = 4;

export default function Product() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"]
  });

  // Stage 0: 0 to 0.25
  const opacity0 = useTransform(scrollYProgress, [0, 0.15, 0.25], [1, 1, 0]);
  const pointerEvents0 = useTransform(scrollYProgress, (v) => v < 0.25 ? 'auto' : 'none');

  // Stage 1: 0.25 to 0.5
  const opacity1 = useTransform(scrollYProgress, [0.15, 0.25, 0.4, 0.5], [0, 1, 1, 0]);
  const pointerEvents1 = useTransform(scrollYProgress, (v) => v >= 0.25 && v < 0.5 ? 'auto' : 'none');

  // Stage 2: 0.5 to 0.75
  const opacity2 = useTransform(scrollYProgress, [0.4, 0.5, 0.65, 0.75], [0, 1, 1, 0]);
  const pointerEvents2 = useTransform(scrollYProgress, (v) => v >= 0.5 && v < 0.75 ? 'auto' : 'none');

  // Stage 3: 0.75 to 1.0
  const opacity3 = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);
  const pointerEvents3 = useTransform(scrollYProgress, (v) => v >= 0.75 ? 'auto' : 'none');

  const dotWidths = [
    useTransform(scrollYProgress, v => v < 0.25 ? 24 : 8),
    useTransform(scrollYProgress, v => v >= 0.25 && v < 0.5 ? 24 : 8),
    useTransform(scrollYProgress, v => v >= 0.5 && v < 0.75 ? 24 : 8),
    useTransform(scrollYProgress, v => v >= 0.75 ? 24 : 8),
  ];

  const dotColors = [
    useTransform(scrollYProgress, v => v < 0.25 ? '#f59e0b' : 'rgba(255,255,255,0.2)'),
    useTransform(scrollYProgress, v => v >= 0.25 && v < 0.5 ? '#f59e0b' : 'rgba(255,255,255,0.2)'),
    useTransform(scrollYProgress, v => v >= 0.5 && v < 0.75 ? '#f59e0b' : 'rgba(255,255,255,0.2)'),
    useTransform(scrollYProgress, v => v >= 0.75 ? '#f59e0b' : 'rgba(255,255,255,0.2)'),
  ];
  
  const chevronOpacity = useTransform(scrollYProgress, [0.75, 0.85], [1, 0]);

  return (
    <section id="aura" className="bg-neutral-950 text-neutral-50 relative min-h-screen">
      <div className="pt-40 pb-16 px-6 text-center max-w-2xl mx-auto">
        <p className="text-amber-500 text-xs uppercase tracking-widest font-semibold mb-4">The Product</p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
          Scroll to see how AURA is built.
        </h2>
      </div>

      <div ref={wrapperRef} style={{ height: '400vh', position: 'relative' }}>
        <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center px-6">
          {/* Stage 0 — collage */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            style={{ opacity: opacity0, pointerEvents: pointerEvents0 as any }}
          >
            <p className="text-neutral-500 uppercase tracking-widest text-xs font-semibold mb-3">So private,</p>
            <h3 className="text-5xl md:text-7xl font-black tracking-tighter mb-10 text-center">it's invisible.</h3>
            <div className="flex gap-4">
              {['Group chat', 'PIN lock', 'Disappearing'].map((label, idx) => (
                <div
                  key={label}
                  className="w-28 md:w-36 rounded-3xl border border-white/10 bg-neutral-900/60 p-3"
                  style={{ transform: `rotate(${(idx - 1) * 6}deg) translateY(${idx === 1 ? -12 : 0}px)` }}
                >
                  <div className="h-40 md:h-52 rounded-2xl bg-neutral-950 border border-white/5 p-2 flex flex-col gap-1.5">
                    <div className="h-2 w-10 bg-neutral-800 rounded-full mb-1" />
                    <div className="self-start h-2 w-14 bg-neutral-800 rounded-full" />
                    <div className="self-end h-2 w-16 bg-amber-500/70 rounded-full" />
                    <div className="self-start h-2 w-10 bg-neutral-800 rounded-full" />
                    <div className="self-end h-2 w-12 bg-amber-500/70 rounded-full" />
                  </div>
                  <p className="text-xs text-neutral-500 text-center mt-2 uppercase tracking-wide">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stage 1 — blueprint */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center px-6"
            style={{ opacity: opacity1, pointerEvents: pointerEvents1 as any }}
          >
            <div className="relative flex items-center justify-center">
              <div className="rounded-full border border-amber-500/30 absolute" style={{ width: 340, height: 340 }} />
              <div className="rounded-full border border-dashed border-amber-500/20 absolute" style={{ width: 440, height: 440 }} />
              <div
                className="relative w-40 h-80 rounded-3xl border-2 border-amber-500/60"
                style={{ boxShadow: '0 0 60px rgba(245,158,11,0.15)' }}
              >
                <div className="absolute inset-2 rounded-2xl border border-amber-500/20" />
              </div>
              {[
                { label: 'E2E Encryption', pos: { top: '10%', left: '-46%' } },
                { label: 'Firebase App Check', pos: { top: '35%', right: '-52%' } },
                { label: 'PIN Lock', pos: { bottom: '28%', left: '-40%' } },
                { label: 'Disappearing Messages', pos: { bottom: '6%', right: '-58%' } },
              ].map((c) => (
                <div
                  key={c.label}
                  className="hidden md:block absolute text-xs uppercase tracking-wider text-amber-400/80 font-semibold w-32"
                  style={c.pos as React.CSSProperties}
                >
                  {c.label}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stage 2 — full-bleed statement */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              opacity: opacity2,
              pointerEvents: pointerEvents2 as any,
              backgroundImage: 'radial-gradient(circle at 30% 30%, rgba(245,158,11,0.12), transparent 60%)',
            }}
          >
            <h3 className="text-6xl md:text-8xl font-black tracking-tighter text-center uppercase leading-none px-6">
              Encrypted<br /><span className="text-amber-500">by default.</span>
            </h3>
          </motion.div>

          {/* Stage 3 — spec grid */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6"
            style={{ opacity: opacity3, pointerEvents: pointerEvents3 as any }}
          >
            <p className="text-neutral-500 uppercase tracking-widest text-xs font-semibold mb-8">Built with</p>
            <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-xl w-full mb-10">
              {[
                { icon: ShieldCheck, label: 'End-to-end encryption' },
                { icon: Users, label: 'Group chats' },
                { icon: KeyRound, label: 'PIN lock' },
                { icon: EyeOff, label: 'Disappearing messages' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-neutral-900/60 px-4 py-4">
                  <Icon className="w-5 h-5 text-amber-500 shrink-0" />
                  <span className="text-sm text-neutral-200">{label}</span>
                </div>
              ))}
            </div>
            <a href="https://aurachat.ai.studio/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-amber-500 text-neutral-950 font-bold uppercase tracking-wide text-sm px-6 py-3 rounded-full hover:bg-amber-400 transition-colors shadow-[0_0_40px_rgba(245,158,11,0.3)]">
              Get AURA <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {Array.from({ length: STAGES }).map((_, i) => (
              <motion.div
                key={i}
                className="h-1.5 rounded-full"
                style={{
                  width: dotWidths[i],
                  backgroundColor: dotColors[i],
                }}
              />
            ))}
          </div>

          <motion.div 
            style={{ opacity: chevronOpacity }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 text-neutral-600 animate-bounce"
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
