import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CONTACT_LINKS, REAL_ASSETS } from '../data/portfolioData';
import MediaFrame from './MediaFrame';

export default function Hero() {
  return (
    <section
      id="home"
      className="bg-[#F6F4EF] text-[#141413] pt-12 sm:pt-16 lg:pt-20 pb-20 sm:pb-28 lg:pb-36 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 7 Columns — Commanding Editorial Typography */}
          <div className="lg:col-span-7 lg:pt-4 space-y-8 sm:space-y-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif-editorial italic text-base sm:text-lg text-[#575652]"
            >
              Bengaluru — Portfolio, 2026
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <p className="text-sm sm:text-base font-semibold tracking-[0.14em] uppercase text-[#0E7490]">
                Abel Dan Wilson
              </p>

              <h1 className="text-[2.75rem] sm:text-6xl xl:text-[4.75rem] font-semibold tracking-[-0.04em] leading-[1.01] text-[#141413]">
                Independent Builder.
                <br />
                AI Explorer.
                <br />
                <span className="font-serif-editorial italic font-normal tracking-[-0.015em] text-[#141413]">
                  Creative Developer.
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg md:text-[1.15rem] text-[#575652] leading-[1.7] max-w-xl font-normal"
            >
              I explore emerging technologies and build applications, intelligent tools
              and interactive experiences. From AI-powered software to experimental
              games, I enjoy turning ideas into something real.
            </motion.p>

            {/* Restrained Actions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-7 gap-y-4 pt-2"
            >
              <a
                href="#work"
                className="group inline-flex items-center gap-2.5 px-6 py-3 bg-[#141413] text-[#F6F4EF] text-sm font-medium tracking-[-0.01em] hover:bg-[#0E7490] transition-colors duration-300"
              >
                <span>Selected Work</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="text-sm font-medium text-[#141413] border-b border-[#141413]/35 pb-0.5 hover:border-[#0E7490] hover:text-[#0E7490] transition-colors"
              >
                Get in touch
              </a>

              <a
                href={CONTACT_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm text-[#575652] hover:text-[#141413] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Right 5 Columns — Honest Editorial Portrait Frame */}
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 group"
          >
            <MediaFrame
              src={REAL_ASSETS.portrait}
              alt="Portrait of Abel Dan Wilson"
              label="Personal Portrait"
              expectedPath="public/portrait.jpg"
              aspectClass="aspect-[4/4.8]"
              tone="light"
              eager
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-[#7C7A73]">
              <span className="font-serif-editorial italic text-sm text-[#575652]">
                Fig. 01 — Abel Dan Wilson
              </span>
              <span>BCA (IoT), Bengaluru</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
