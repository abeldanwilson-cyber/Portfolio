import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-6 bg-neutral-950">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] opacity-60 pointer-events-none" />

      <motion.div style={{ y, opacity }} className="z-10 text-center max-w-6xl mx-auto mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[12vw] md:text-[8rem] font-black tracking-tighter leading-[0.85] mb-8 uppercase text-white"
        >
          Abel Dan Wilson
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex flex-col items-center gap-6 mt-12"
        >
          <p className="text-xl md:text-3xl text-neutral-300 font-light tracking-tight max-w-3xl mx-auto">
            Founder & CEO, AURA — building private, modern messaging
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-3 text-neutral-500 uppercase tracking-widest text-xs font-semibold">
            <span>AI App Developer</span>
            <span className="text-accent">•</span>
            <span>Google Build with AI</span>
            <span className="text-accent">•</span>
            <span>Bengaluru, India</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a 
              href="#aura" 
              className="px-8 py-4 bg-accent text-black font-bold uppercase tracking-widest text-sm rounded-full hover:bg-amber-400 transition-colors shadow-[0_0_30px_rgba(245,158,11,0.2)]"
            >
              See AURA
            </a>
            <a 
              href="#connect" 
              className="px-8 py-4 bg-white/10 text-white border border-white/10 font-bold uppercase tracking-widest text-sm rounded-full hover:bg-white/20 transition-colors"
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
