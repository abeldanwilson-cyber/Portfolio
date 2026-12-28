import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap, Calendar } from 'lucide-react';
import {
  CERTIFICATIONS_AND_PROGRAMS,
  EDUCATION_INFO,
} from '../data/portfolioData';

export default function CertificationsEducation() {
  return (
    <section
      id="certifications"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="section-divider h-px w-full mb-20 sm:mb-24" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="mb-14 sm:mb-16"
      >
        <p className="text-amber-500 font-mono text-xs uppercase tracking-[0.2em] font-semibold mb-3">
          04 / Academic &amp; Verified Credentials
        </p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.02]">
          Certifications <span className="text-neutral-600">&amp;</span>{' '}
          <span className="text-gradient">Education.</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left Column: Certifications & Programs */}
        <div className="lg:col-span-7 space-y-5">
          {CERTIFICATIONS_AND_PROGRAMS.map((item, idx) => {
            const isScore = item.highlightLabel === 'Score';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="glass-panel p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-white/15 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[10px] uppercase tracking-wider text-neutral-300">
                      {isScore ? (
                        <Award className="w-3 h-3 text-amber-400" />
                      ) : (
                        <BookOpen className="w-3 h-3 text-amber-400" />
                      )}
                      {item.type}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-400">
                      <Calendar className="w-3 h-3 text-neutral-500" />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                    {item.title}
                  </h3>

                  <p className="text-sm text-neutral-400 font-light leading-relaxed max-w-lg">
                    {item.detail}
                  </p>
                </div>

                {/* Highlight Metric / Milestone Pill */}
                <div
                  className={`shrink-0 rounded-2xl px-5 py-4 border text-left sm:text-center min-w-[140px] ${
                    isScore
                      ? 'bg-amber-500/10 border-amber-500/25'
                      : 'bg-white/[0.03] border-white/[0.08]'
                  }`}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400 mb-1">
                    {item.highlightLabel}
                  </p>
                  <p
                    className={`font-bold tracking-tight ${
                      isScore
                        ? 'text-3xl text-amber-400 font-mono'
                        : 'text-sm text-neutral-100'
                    }`}
                  >
                    {item.highlightValue}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Right Column: Ongoing Education */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-5 glass-panel p-6 sm:p-8 flex flex-col justify-between gap-8 relative overflow-hidden"
        >
          <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-amber-500/[0.08] rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/12 border border-amber-500/25 font-mono text-[11px] uppercase tracking-wider text-amber-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                {EDUCATION_INFO.status}
              </span>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 mb-2">
                Education
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-white leading-snug">
                {EDUCATION_INFO.institution}
              </h3>
            </div>

            <div className="space-y-3 pt-2">
              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-1">
                  Program
                </p>
                <p className="text-sm font-medium text-neutral-100">
                  {EDUCATION_INFO.program}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-1">
                  Elective
                </p>
                <p className="text-sm font-medium text-neutral-100">
                  {EDUCATION_INFO.elective}
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-4 border-t border-white/[0.07] flex items-center justify-between font-mono text-xs text-neutral-400">
            <span>Academic Period</span>
            <span className="text-white font-semibold">{EDUCATION_INFO.period}</span>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
