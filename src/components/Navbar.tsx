import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      <div className={`transition-all duration-500 flex items-center justify-between px-6 py-3 rounded-full ${
        scrolled ? 'bg-neutral-900/80 backdrop-blur-xl border border-white/10 shadow-2xl w-full max-w-3xl' : 'bg-transparent w-full max-w-7xl'
      }`}>
        <div className="text-lg font-extrabold tracking-tight">
          <span className="text-white">A.</span>
          <span className="text-accent">D.W</span>
        </div>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-neutral-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#aura" className="hover:text-white transition-colors">AURA</a>
          <a href="#noke" className="hover:text-white transition-colors">NOKE</a>
          <a href="#builder" className="hover:text-white transition-colors">Builder</a>
          <a href="#connect" className="hover:text-white transition-colors">Contact</a>
        </div>
        <a 
          href="https://aurachat.ai.studio/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-5 py-2.5 rounded-full bg-accent text-black text-xs font-bold uppercase tracking-widest hover:bg-amber-400 transition-colors"
        >
          Try AURA
        </a>
      </div>
    </motion.nav>
  );
}
