import { motion } from 'motion/react';
import { COMMUNITY_ITEMS, JOURNEY_2026 } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="journey"
      className="bg-[#ECEAE2] text-[#141413] py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Section Masthead */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-[#141413]/14"
        >
          <div className="lg:col-span-7 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7490]">
              Journey &amp; Events
            </p>
            <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.035em] leading-none">
              2026 in Chronology
            </h2>
          </div>
          <p className="lg:col-span-5 font-serif-editorial italic text-base sm:text-lg text-[#575652] lg:text-right">
            Sprints, developer sessions, workshops, and independent builds
          </p>
        </motion.div>

        {/* Chronological Editorial Ledger (No Boxed Cards) */}
        <ol className="divide-y divide-[#141413]/12 border-b border-[#141413]/12">
          {JOURNEY_2026.map((entry, idx) => (
            <motion.li
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: idx * 0.03 }}
              className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline"
            >
              {/* Date & Location */}
              <div className="lg:col-span-3 space-y-1">
                <p className="font-mono text-xs text-[#141413]">{entry.date}</p>
                {entry.location && (
                  <p className="text-xs text-[#7C7A73]">{entry.location}</p>
                )}
              </div>

              {/* Event Story */}
              <div className="lg:col-span-9 space-y-2">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-[#141413]">
                    {entry.title}
                  </h3>
                  {entry.context && (
                    <span className="font-serif-editorial italic text-base text-[#0E7490]">
                      {entry.context}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-[15px] text-[#575652] leading-[1.7] max-w-2xl">
                  {entry.summary}
                </p>

                {entry.details && (
                  <p className="text-xs text-[#7C7A73] pt-1">
                    Topics: {entry.details.join(' · ')}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>

        {/* Community Participation — Clean 3-Column Editorial Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-3 space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7490]">
              Community
            </h3>
            <p className="text-xs text-[#7C7A73] leading-relaxed">
              Ongoing developer groups and events attended in 2026.
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {COMMUNITY_ITEMS.map((item) => (
              <div
                key={item.name}
                className="pt-4 border-t border-[#141413]/14 space-y-1.5"
              >
                <h4 className="text-base font-semibold text-[#141413]">
                  {item.name}
                </h4>
                <p className="text-sm text-[#575652] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
