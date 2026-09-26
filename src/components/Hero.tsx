import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] md:min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 bg-neutral-950 pt-20">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[500px] md:w-[600px] h-80 sm:h-[500px] md:h-[600px] bg-amber-500/15 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      <div className="z-10 text-center max-w-6xl mx-auto py-12">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-[12vw] md:text-[7.5rem] lg:text-[8.5rem] font-black tracking-tighter leading-[0.88] mb-6 uppercase text-white"
        >
          Abel Dan Wilson
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.15 }}
          className="flex flex-col items-center gap-6 mt-6 md:mt-10"
        >
          <p className="text-lg sm:text-2xl md:text-3xl text-neutral-300 font-light tracking-tight max-w-3xl mx-auto px-4">
            Building AURA & NOKE — privacy-first apps and AI
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-2.5 sm:gap-3 text-neutral-400 uppercase tracking-widest text-[11px] sm:text-xs font-semibold">
            <span>AI App Developer</span>
            <span className="text-amber-500">•</span>
            <span>Google Build with AI</span>
            <span className="text-amber-500">•</span>
            <span>Bengaluru, India</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 sm:mt-8">
            <a 
              href="#aura" 
              className="px-7 sm:px-8 py-3.5 sm:py-4 bg-amber-500 text-neutral-950 font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:bg-amber-400 transition-colors shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:scale-105"
            >
              See AURA
            </a>
            <a 
              href="#connect" 
              className="px-7 sm:px-8 py-3.5 sm:py-4 bg-white/10 text-white border border-white/10 font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:bg-white/20 transition-colors"
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
