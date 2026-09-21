import React from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Instagram, Twitter } from 'lucide-react';

export default function Connect() {
  return (
    <section id="connect" className="py-24 sm:py-36 px-4 sm:px-6 md:px-12 bg-neutral-950 overflow-hidden relative border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-amber-500 text-xs uppercase tracking-widest font-semibold mb-4"
        >
          Contact & Collaboration
        </motion.p>

        <motion.h2 
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-[10vw] sm:text-6xl md:text-[6.5rem] font-black tracking-tighter mb-10 sm:mb-14 uppercase leading-none text-white"
        >
          Let's build <span className="text-neutral-700">something.</span>
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-16 sm:mb-20"
        >
          <a 
            href="mailto:abeldanwilson@gmail.com"
            className="inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 rounded-full bg-amber-500 text-neutral-950 font-extrabold text-xs sm:text-base md:text-xl uppercase tracking-widest transition-all duration-300 shadow-[0_0_40px_rgba(245,158,11,0.3)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)] hover:scale-105"
          >
            <Mail className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 shrink-0" />
            <span className="truncate">abeldanwilson@gmail.com</span>
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex justify-center gap-4 sm:gap-6 mb-20 sm:mb-24 flex-wrap"
        >
          <SocialLink href="https://github.com/abeldanwilson-cyber" icon={<Github className="w-5 h-5 sm:w-6 sm:h-6" />} label="GitHub" />
          <SocialLink href="https://www.linkedin.com/in/abel-dan-wilson-b0b043395" icon={<Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />} label="LinkedIn" />
          <SocialLink href="https://www.instagram.com/ab_el.____" icon={<Instagram className="w-5 h-5 sm:w-6 sm:h-6" />} label="Instagram" />
          <SocialLink href="https://x.com/AbelDanWilson" icon={<Twitter className="w-5 h-5 sm:w-6 sm:h-6" />} label="X" />
        </motion.div>
      </div>
      
      <div className="text-center text-neutral-600 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
        © 2026 Abel Dan Wilson
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <a 
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-3.5 sm:p-4 rounded-full bg-neutral-900/60 text-neutral-400 hover:text-amber-400 transition-all border border-white/10 hover:border-amber-500/40 hover:-translate-y-1"
    >
      {icon}
    </a>
  );
}
