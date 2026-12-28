import { motion } from 'motion/react';
import { Award, BookOpen, Calendar, GraduationCap } from 'lucide-react';
import {
  CERTIFICATIONS_AND_PROGRAMS,
  EDUCATION_INFO,
} from '../data/portfolioData';

export default function CertificationsEducation() {
  return (
    <section
      id="certifications"
      className="relative paper-surface py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-[#121316]/10 font-mono text-xs uppercase tracking-[0.18em] text-[#52555E]"
        >
          <span className="text-[#D95D39]">04 / Certifications &amp; Education</span>
          <span>Verified Academic &amp; Assessment Record</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03] text-[#121316] mb-12 sm:mb-16"
        >
          Credentials{' '}
          <span className="font-editorial italic font-normal text-[#D95D39]">
            &amp;
          </span>{' '}
          Education.
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Column: Certifications & Assessments */}
          <div className="lg:col-span-7 space-y-5">
            {CERTIFICATIONS_AND_PROGRAMS.map((item, idx) => {
              const isScore = item.highlightLabel === 'Score';
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="editorial-card-light p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFECE5] border border-[#121316]/10 font-mono text-[10px] uppercase tracking-wider text-[#121316]">
                        {isScore ? (
                          <Award className="w-3 h-3 text-[#D95D39]" />
                        ) : (
                          <BookOpen className="w-3 h-3 text-[#D95D39]" />
                        )}
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-[#52555E]">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#121316]">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#52555E] leading-relaxed max-w-md">
                      {item.detail}
                    </p>
                  </div>

                  {/* Highlight Box */}
                  <div
                    className={`shrink-0 rounded-2xl px-6 py-4 border text-left sm:text-center min-w-[150px] ${
                      isScore
                        ? 'bg-[#F7F5F0] border-[#D95D39]/30'
                        : 'bg-[#F7F5F0] border-[#121316]/10'
                    }`}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52555E] mb-1">
                      {item.highlightLabel}
                    </p>
                    <p
                      className={
                        isScore
                          ? 'font-editorial italic text-5xl text-[#D95D39] leading-none'
                          : 'text-sm font-semibold text-[#121316]'
                      }
                    >
                      {item.highlightValue}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Right Column: Contrasting Charcoal Education Card */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 rounded-3xl bg-[#0C0D10] text-[#F5F4F0] border border-[#121316]/20 p-7 sm:p-9 flex flex-col justify-between gap-8 shadow-[0_24px_60px_-28px_rgba(12,13,16,0.45)]"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div className="w-11 h-11 rounded-2xl bg-[#D95D39]/15 border border-[#D95D39]/30 flex items-center justify-center text-[#E67856]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/12 font-mono text-[10px] uppercase tracking-wider text-[#F5F4F0]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39]" />
                  {EDUCATION_INFO.status}
                </span>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9DA1AC] mb-2">
                  Education
                </p>
                <h3 className="text-2xl sm:text-[1.7rem] font-bold tracking-tight text-white leading-snug">
                  {EDUCATION_INFO.institution}
                </h3>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-[#14161B] border border-white/[0.08]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9DA1AC] mb-1">
                    Degree Program
                  </p>
                  <p className="text-sm font-medium text-[#F5F4F0]">
                    {EDUCATION_INFO.program}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#14161B] border border-white/[0.08]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9DA1AC] mb-1">
                    Elective Focus
                  </p>
                  <p className="text-sm font-medium text-[#F5F4F0]">
                    {EDUCATION_INFO.elective}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono text-xs text-[#9DA1AC]">
              <span>Academic Period</span>
              <span className="text-white font-semibold">{EDUCATION_INFO.period}</span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
