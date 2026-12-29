import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { ABOUT_INTERESTS, EDUCATION_INFO } from '../data/portfolioData';

const PORTRAIT_SRC: string | null = '/portrait.jpg';

export default function About() {
  const [portraitAvailable, setPortraitAvailable] = useState(Boolean(PORTRAIT_SRC));

  return (
    <section
      id="about"
      className="relative charcoal-surface py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-12 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid-dark opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Index Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-12 sm:mb-16 border-b border-white/10 font-mono text-xs uppercase tracking-[0.18em] text-[#9DA1AC]"
        >
          <span className="text-[#D95D39]">01 / About Me</span>
          <span>Student &amp; Independent Builder</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-[2rem] bg-[#14161B] border border-white/10 overflow-hidden shadow-2xl">
              {/* Portrait Aspect Stage */}
              <div className="relative aspect-[4/3] bg-[#101217] overflow-hidden">
                {portraitAvailable && PORTRAIT_SRC ? (
                  <>
                    <img
                      src={PORTRAIT_SRC}
                      alt="Abel Dan Wilson at a Google Cloud developer event"
                      loading="lazy"
                      onError={() => setPortraitAvailable(false)}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14161B] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-base sm:text-lg font-bold tracking-tight text-white">
                          Abel Dan Wilson
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#E67856]">
                          Bengaluru, India
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  /* Editorial Portrait Frame Placeholder (no generated person) */
                  <div className="absolute inset-0 p-7 sm:p-9 flex flex-col justify-between">
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D95D39]/14 rounded-full blur-[85px] pointer-events-none" />
                    <div className="absolute -bottom-24 -left-16 w-64 h-64 bg-sky-500/8 rounded-full blur-[85px] pointer-events-none" />

                    {/* Studio Viewfinder Corners */}
                    <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#9DA1AC]">
                      <span>Portrait Frame</span>
                      <span>Bengaluru, IN</span>
                    </div>

                    <div className="relative z-10 my-auto flex flex-col items-center text-center py-6">
                      <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border border-white/15 bg-[#181B22] flex items-center justify-center mb-6 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)]">
                        <div className="absolute inset-2 rounded-full border border-dashed border-white/10" />
                        <span className="font-editorial italic text-5xl sm:text-6xl text-[#F5F4F0] tracking-tight">
                          A<span className="text-[#D95D39]">.</span>W
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-white tracking-tight">
                        Abel Dan Wilson
                      </p>
                      <p className="font-mono text-[11px] text-[#9DA1AC] mt-1">
                        Portrait placeholder — ready for real photo
                      </p>
                    </div>

                    <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.16em] text-[#9DA1AC]">
                      <span>BCA • IoT Elective</span>
                      <span>2025–2028</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Verified Academic Meta Bar */}
              <div className="p-5 sm:p-6 bg-[#14161B] border-t border-white/[0.08] space-y-2.5">
                <div className="flex items-start gap-2.5 text-sm text-[#F5F4F0]">
                  <GraduationCap className="w-4 h-4 text-[#D95D39] shrink-0 mt-0.5" />
                  <span className="font-medium leading-snug">
                    {EDUCATION_INFO.program} ({EDUCATION_INFO.elective})
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#9DA1AC]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    {EDUCATION_INFO.institution}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    {EDUCATION_INFO.period}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative & Interests Index */}
          <div className="lg:col-span-7 space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#F5F4F0]">
                Building across{' '}
                <span className="font-editorial italic font-normal text-[#E67856]">
                  software, AI, and interactive worlds.
                </span>
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-[#B5B9C4] font-light leading-relaxed">
                <p>
                  I am a Bachelor of Computer Applications (BCA) student pursuing an
                  Internet of Things (IoT) elective at{' '}
                  <span className="text-[#F5F4F0] font-medium">
                    Koshys Institute of Management, Bengaluru
                  </span>{' '}
                  (2025–2028).
                </p>
                <p>
                  As an independent technology builder, I spend my time learning by
                  shipping — from Gemini-powered financial research software on Google
                  Cloud Run and real-time Web/Android apps to original 2D puzzle
                  platformer mechanics and experimental browser prototypes.
                </p>
                <p>
                  Alongside my studies, I participate actively in developer communities,
                  technical sessions, and AI agent workshops to stay close to how modern
                  software is designed and built.
                </p>
              </div>
            </motion.div>

            {/* Structured Interests Index */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="pt-8 border-t border-white/10"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9DA1AC] mb-5">
                Areas of Exploration &amp; Interest
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
                {ABOUT_INTERESTS.map((interest, idx) => (
                  <div
                    key={interest}
                    className="flex items-center justify-between py-2.5 border-b border-white/[0.07] group"
                  >
                    <span className="text-sm sm:text-base text-[#E4E6EC] group-hover:text-white transition-colors">
                      {interest}
                    </span>
                    <span className="font-mono text-[11px] text-[#6E7382] group-hover:text-[#D95D39] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
