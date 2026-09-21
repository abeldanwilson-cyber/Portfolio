import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { ShieldCheck, Users, KeyRound, EyeOff, ArrowRight } from 'lucide-react';

export default function Product() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress within the 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Apply a spring to the scroll progress for buttery-smooth interpolation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001
  });

  // Background Phone Outline Animation
  const phoneOpacity = useTransform(smoothProgress, [0, 0.1, 0.9, 1], [0.1, 0.6, 0.6, 0.1]);
  const phoneScale = useTransform(smoothProgress, [0, 0.2], [0.85, 1]);

  // STAGE 1: "Scroll to see..."
  const stage1Opacity = useTransform(smoothProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const stage1Y = useTransform(smoothProgress, [0, 0.2], [0, -40]);

  // STAGE 2: "So private, it's invisible"
  const stage2Opacity = useTransform(smoothProgress, [0.15, 0.25, 0.45, 0.55], [0, 1, 1, 0]);
  const stage2Scale = useTransform(smoothProgress, [0.15, 0.25], [0.9, 1]);

  // STAGE 3: "Encrypted by default"
  const stage3Opacity = useTransform(smoothProgress, [0.5, 0.6, 0.75, 0.85], [0, 1, 1, 0]);
  const stage3Scale = useTransform(smoothProgress, [0.5, 0.6], [0.9, 1]);

  // STAGE 4: Features & Call to Action
  const stage4Opacity = useTransform(smoothProgress, [0.8, 0.9, 1], [0, 1, 1]);
  const stage4Y = useTransform(smoothProgress, [0.8, 0.9], [40, 0]);

  return (
    <section id="aura" ref={containerRef} className="relative h-[400vh] bg-neutral-950 border-t border-white/5">
      {/* Sticky Container - locks to viewport while scrolling */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center">

        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        {/* Wireframe Phone Graphic */}
        <motion.div
          style={{ opacity: phoneOpacity, scale: phoneScale }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[320px] h-[550px] sm:h-[650px] rounded-[3rem] border-2 border-amber-500/20 bg-neutral-950/50 shadow-[0_0_50px_rgba(245,158,11,0.05)] pointer-events-none flex flex-col items-center justify-center gap-6 z-0"
        >
          {/* Fake Phone Notch */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-6 bg-neutral-900 rounded-full border border-white/5" />
          
          {/* Skeleton UI lines inside phone */}
          <div className="w-16 h-16 rounded-3xl bg-neutral-900/80 border border-white/5 mb-2 mt-12" />
          <div className="w-40 h-2 bg-neutral-800 rounded-full" />
          <div className="w-32 h-2 bg-amber-500/30 rounded-full" />
          <div className="w-48 h-2 bg-neutral-800 rounded-full" />
        </motion.div>

        {/* ================= STAGE 1 ================= */}
        <motion.div
          style={{ opacity: stage1Opacity, y: stage1Y }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none"
        >
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-2xl">
            Scroll to see how<br />AURA is built.
          </h2>
        </motion.div>

        {/* ================= STAGE 2 ================= */}
        <motion.div
          style={{ opacity: stage2Opacity, scale: stage2Scale }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none"
        >
          <p className="text-amber-500 text-xs sm:text-sm uppercase tracking-[0.3em] font-bold mb-4 drop-shadow-lg">
            So private,
          </p>
          <h3 className="text-5xl sm:text-7xl font-black tracking-tighter text-white drop-shadow-2xl">
            it's invisible.
          </h3>
        </motion.div>

        {/* ================= STAGE 3 ================= */}
        <motion.div
          style={{ opacity: stage3Opacity, scale: stage3Scale }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center z-10 pointer-events-none bg-neutral-950/40 backdrop-blur-[2px]"
        >
          <p className="text-neutral-400 text-xs sm:text-sm uppercase tracking-[0.3em] font-bold mb-3 drop-shadow-lg">
            it's invisible.
          </p>
          <h3 className="text-[12vw] sm:text-7xl lg:text-[7rem] font-black tracking-tighter uppercase leading-[0.9] drop-shadow-2xl">
            <span className="text-neutral-200">Encrypted</span><br />
            <span className="text-amber-500">by default.</span>
          </h3>
        </motion.div>

        {/* ================= STAGE 4 ================= */}
        <motion.div
          style={{ opacity: stage4Opacity, y: stage4Y }}
          className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 text-center z-20 bg-neutral-950/60 backdrop-blur-sm"
        >
          <p className="text-amber-500 text-xs sm:text-sm uppercase tracking-[0.2em] font-bold mb-4 sm:mb-6 pointer-events-none">
            So private, built with
          </p>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white mb-10 sm:mb-16 pointer-events-none drop-shadow-xl">
            it's invisible.
          </h3>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl w-full mb-10 sm:mb-14">
             {[
               { icon: ShieldCheck, label: "End-to-end\nencryption" },
               { icon: Users, label: "Group\nchats" },
               { icon: KeyRound, label: "PIN\nlock" },
               { icon: EyeOff, label: "Disappearing\nmessages" }
             ].map((feat, idx) => (
               <div key={idx} className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3 sm:gap-4 bg-neutral-900/90 border border-white/10 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-md">
                 <feat.icon className="w-6 h-6 sm:w-7 sm:h-7 text-amber-500 shrink-0" />
                 <span className="font-semibold text-white text-xs sm:text-sm whitespace-pre-line">{feat.label}</span>
               </div>
             ))}
          </div>

          <a
            href="https://aurachat.ai.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-amber-500 text-neutral-950 font-extrabold uppercase tracking-wider text-xs sm:text-sm px-8 py-4 sm:px-10 sm:py-5 rounded-full hover:bg-amber-400 transition-all shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:scale-105"
          >
            Get AURA <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
