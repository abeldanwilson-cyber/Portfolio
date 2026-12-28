import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { HERO_FEATURED_PREVIEWS, VERIFIED_CONTACT } from '../data/portfolioData';
import HeroArtComposition from './visuals/HeroArtComposition';

export default function Hero() {
  const [selectedPreview, setSelectedPreview] = useState(HERO_FEATURED_PREVIEWS[0].id);

  return (
    <section
      id="home"
      className="relative paper-surface pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 md:px-10 lg:px-12 overflow-hidden"
    >
      {/* Subtle Paper Grid Texture */}
      <div className="absolute inset-0 bg-editorial-grid-light opacity-55 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_25%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Top Editorial Meta Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 sm:mb-14 border-b border-[#121316]/10 font-mono text-[11px] uppercase tracking-[0.16em] text-[#52555E]"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#D95D39]" />
            <span>Personal Technology Portfolio</span>
            <span className="hidden sm:inline text-[#121316]/25">/</span>
            <span className="hidden sm:inline">2026 Edition</span>
          </div>
          <div className="flex items-center gap-3">
            <span>BCA (IoT) • Bengaluru</span>
            <a
              href={VERIFIED_CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#121316] hover:text-[#D95D39] transition-colors font-semibold"
            >
              <Github className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Main 12-Column Editorial Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14 sm:mb-20">
          {/* Left Typography & Actions */}
          <div className="lg:col-span-7 space-y-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#D95D39]"
            >
              Abel Dan Wilson
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[2.65rem] sm:text-6xl xl:text-[4.5rem] font-extrabold tracking-[-0.035em] leading-[1.02] text-[#121316]"
            >
              Independent Builder.{' '}
              <span className="font-editorial italic font-normal text-[#D95D39] tracking-[-0.01em]">
                AI Explorer.
              </span>{' '}
              Creative Developer.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="text-base sm:text-lg md:text-xl text-[#52555E] font-normal leading-relaxed max-w-2xl"
            >
              I explore emerging technologies and build applications, intelligent tools
              and interactive experiences. From AI-powered software to experimental
              games, I enjoy turning ideas into something real.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#121316] text-[#F7F5F0] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#D95D39] transition-all duration-300 shadow-[0_14px_30px_-14px_rgba(18,19,22,0.45)] hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#connect"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#121316] border border-[#121316]/15 text-xs sm:text-sm font-semibold tracking-wide hover:border-[#121316]/35 hover:bg-[#EFECE5] transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Contact</span>
              </a>
            </motion.div>
          </div>

          {/* Right Editorial Sculpture Composition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <HeroArtComposition />
          </motion.div>
        </div>

        {/* Interactive Featured Work Preview Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="pt-8 border-t border-[#121316]/10"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#52555E]">
              Featured Work Preview
            </span>
            <a
              href="#projects"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#121316] hover:text-[#D95D39] transition-colors inline-flex items-center gap-1"
            >
              <span>All Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {HERO_FEATURED_PREVIEWS.map((item) => {
              const isSelected = selectedPreview === item.id;
              return (
                <a
                  key={item.id}
                  href={item.anchor}
                  onMouseEnter={() => setSelectedPreview(item.id)}
                  onFocus={() => setSelectedPreview(item.id)}
                  className={`group p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-white border-[#121316]/20 shadow-[0_14px_34px_-20px_rgba(18,19,22,0.22)] -translate-y-0.5'
                      : 'bg-[#EFECE5]/65 border-[#121316]/[0.08] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.accent }}
                      />
                      <span className="font-mono text-[11px] text-[#52555E]">
                        {item.index} / {item.category}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#52555E] group-hover:text-[#121316] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>

                  <div>
                    <h2 className="text-lg font-bold tracking-tight text-[#121316] mb-1">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#52555E] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
