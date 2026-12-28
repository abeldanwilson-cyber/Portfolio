import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 bg-neutral-950 pt-24 pb-16"
    >
      {/* Subtle Architectural Grid & Controlled Ambient Light */}
      <div className="absolute inset-0 bg-subtle-grid opacity-55 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_45%,#000_25%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[520px] md:w-[640px] h-80 sm:h-[520px] md:h-[640px] bg-amber-500/[0.11] rounded-full blur-[120px] sm:blur-[150px] pointer-events-none" />

      <div className="z-10 text-center max-w-5xl mx-auto py-8 sm:py-12">
        {/* Refined Identity Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-pill text-neutral-300 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase mb-7 sm:mb-9"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span>BCA Student</span>
          <span className="text-neutral-600">/</span>
          <span>Independent Builder</span>
          <span className="hidden sm:inline text-neutral-600">/</span>
          <span className="hidden sm:inline">Bengaluru</span>
        </motion.div>

        {/* Primary Display Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.06 }}
          className="text-[11.5vw] sm:text-7xl md:text-[6.25rem] lg:text-[7.5rem] font-black tracking-tighter leading-[0.9] mb-7 uppercase text-white"
        >
          Abel Dan Wilson
        </motion.h1>

        {/* Positioning Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.16 }}
          className="flex flex-col items-center gap-7"
        >
          <p className="text-base sm:text-xl md:text-2xl text-neutral-300 font-light leading-relaxed tracking-tight max-w-3xl mx-auto px-2">
            A Computer Applications student and independent technology builder exploring
            artificial intelligence, cloud computing, full-stack development, and
            experimental software.
          </p>

          {/* Subtle Focus Areas */}
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-2 text-neutral-400 uppercase tracking-[0.16em] text-[10px] sm:text-xs font-semibold">
            <span>AI &amp; Cloud</span>
            <span className="text-amber-500/80">•</span>
            <span>Web &amp; Android Apps</span>
            <span className="text-amber-500/80">•</span>
            <span>GDG Bengaluru Participant</span>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 mt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 bg-amber-500 text-neutral-950 font-bold uppercase tracking-[0.14em] text-xs sm:text-sm rounded-full hover:bg-amber-400 transition-all duration-300 shadow-[0_0_28px_rgba(245,158,11,0.22)] hover:shadow-[0_0_38px_rgba(245,158,11,0.35)] hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#connect"
              className="inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 bg-white/[0.05] text-white border border-white/12 font-semibold uppercase tracking-[0.14em] text-xs sm:text-sm rounded-full hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Get in Touch</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden sm:inline-flex flex-col items-center gap-1.5 text-neutral-500 hover:text-neutral-300 transition-colors"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.22em]">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
