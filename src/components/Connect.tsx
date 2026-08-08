import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Mail, Github, Linkedin, Instagram, Twitter } from 'lucide-react';

export default function Connect() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="connect" ref={ref} className="py-40 px-6 md:px-12 bg-neutral-950 overflow-hidden relative border-t border-white/5">
      <motion.div 
        style={{ scale, opacity }}
        className="max-w-6xl mx-auto text-center relative z-10"
      >
        <h2 className="text-[9vw] md:text-[7rem] font-black tracking-tighter mb-16 uppercase leading-none text-white">
          Let's build <span className="text-neutral-700">something.</span>
        </h2>
        
        <motion.a 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:abeldanwilson@gmail.com"
          className="inline-flex items-center gap-2 md:gap-3 px-6 py-4 md:px-10 md:py-5 rounded-full bg-accent text-black font-extrabold text-xs sm:text-sm md:text-xl uppercase tracking-widest transition-colors mb-24 shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)] max-w-[90vw] md:max-w-none"
        >
          <Mail className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
          <span className="truncate">abeldanwilson@gmail.com</span>
        </motion.a>

        <div className="flex justify-center gap-8 mb-32">
          <SocialLink href="https://github.com/abeldanwilson-cyber" icon={<Github className="w-6 h-6" />} label="GitHub" />
          <SocialLink href="https://www.linkedin.com/in/abel-dan-wilson-b0b043395" icon={<Linkedin className="w-6 h-6" />} label="LinkedIn" />
          <SocialLink href="https://www.instagram.com/ab_el.____" icon={<Instagram className="w-6 h-6" />} label="Instagram" />
          <SocialLink href="https://x.com/AbelDanWilson" icon={<Twitter className="w-6 h-6" />} label="X" />
        </div>
      </motion.div>
      
      <div className="absolute bottom-10 left-0 right-0 text-center text-neutral-600 text-sm font-bold tracking-[0.2em] uppercase">
        © 2026 Abel Dan Wilson
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <motion.a 
      whileHover={{ y: -5, color: '#f59e0b' }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-4 rounded-full glass-panel text-neutral-500 transition-colors border border-transparent hover:border-white/10"
    >
      {icon}
    </motion.a>
  );
}
