import { useState } from 'react';
import { motion } from 'motion/react';

export default function HeroArtComposition() {
  const [imageLoaded, setImageLoaded] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.12 }}
      aria-label="Original studio architectural sculpture composition"
      className="group relative w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] rounded-[2rem] bg-[#EFECE5] border border-[#121316]/10 overflow-hidden shadow-[0_28px_70px_-34px_rgba(18,19,22,0.26)]"
    >
      {imageLoaded ? (
        <img
          src="/assets/hero-editorial-sculpture.jpg"
          alt="Minimalist architectural sculpture of matte charcoal rings, frosted glass slabs, and a glowing terracotta prism on warm alabaster"
          onError={() => setImageLoaded(false)}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full bg-[#EFECE5] flex items-center justify-center">
          <span className="font-editorial italic text-5xl text-[#121316]/30">
            A.W
          </span>
        </div>
      )}

      {/* Subtle Edge Scrims for Crisp Editorial Corner Metadata */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#121316]/[0.06] via-transparent to-[#121316]/[0.1] pointer-events-none" />

      {/* Top Editorial Corner Coordinates */}
      <div className="absolute top-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#3E4047] z-10 pointer-events-none">
        <span className="px-2.5 py-1 rounded-full bg-[#F7F5F0]/75 backdrop-blur-md border border-[#121316]/[0.08]">
          Studio Study / 26
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F7F5F0]/75 backdrop-blur-md border border-[#121316]/[0.08]">
          AI • Apps • Games
        </span>
      </div>

      {/* Bottom Subtle Caption */}
      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#3E4047] z-10 pointer-events-none">
        <span className="px-2.5 py-1 rounded-full bg-[#F7F5F0]/75 backdrop-blur-md border border-[#121316]/[0.08]">
          Bengaluru, IN
        </span>
        <span className="px-2.5 py-1 rounded-full bg-[#F7F5F0]/75 backdrop-blur-md border border-[#121316]/[0.08]">
          Conceptual Sculpture
        </span>
      </div>
    </motion.div>
  );
}
