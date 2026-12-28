import { motion } from 'motion/react';
import { Award, Calendar, CheckCircle2, MapPin, Sparkles, Users } from 'lucide-react';
import { ONGOING_COMMUNITIES, TIMELINE_EVENTS_2026 } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative charcoal-surface py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-12 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid-dark opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Index Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-10 border-b border-white/10 font-mono text-xs uppercase tracking-[0.18em] text-[#9DA1AC]"
        >
          <span className="text-[#D95D39]">03 / Experience &amp; Events</span>
          <span>2026 Chronology</span>
        </motion.div>

        {/* Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03] text-[#F5F4F0]">
            Developer Journey{' '}
            <span className="font-editorial italic font-normal text-[#E67856]">
              — 2026.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#9DA1AC] max-w-md font-light leading-relaxed">
            Sprints, technical sessions, workshops, and ongoing community
            participation across the Google and GitHub ecosystems.
          </p>
        </motion.div>

        {/* Architectural Chronological Timeline */}
        <div className="divide-y divide-white/10 border-y border-white/10">
          {TIMELINE_EVENTS_2026.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className="py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
            >
              {/* Left Date & Location Column */}
              <div className="lg:col-span-3 space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F4F0]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      event.featured ? 'bg-[#D95D39]' : 'bg-neutral-500'
                    }`}
                  />
                  <span>{event.date}</span>
                </div>

                {event.location && (
                  <p className="flex items-center gap-1.5 font-mono text-xs text-[#9DA1AC] pl-4">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    {event.location}
                  </p>
                )}
              </div>

              {/* Right Event Content Column */}
              <div className="lg:col-span-9">
                <div
                  className={`p-5 sm:p-7 rounded-2xl border transition-colors ${
                    event.featured
                      ? 'bg-[#171920] border-[#D95D39]/35'
                      : 'bg-[#121419] border-white/[0.08] hover:border-white/15'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                        {event.title}
                      </h3>
                      {event.organisers && (
                        <p className="text-xs sm:text-sm text-[#E67856] font-medium mt-1">
                          Organisers: {event.organisers}
                        </p>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider shrink-0 self-start ${
                        event.featured
                          ? 'bg-[#D95D39]/15 border border-[#D95D39]/35 text-[#F08A65]'
                          : 'bg-white/[0.05] border border-white/10 text-neutral-300'
                      }`}
                    >
                      {event.featured ? (
                        <Sparkles className="w-3 h-3" />
                      ) : (
                        <Award className="w-3 h-3 text-[#E67856]" />
                      )}
                      {event.badge}
                    </span>
                  </div>

                  {event.description && (
                    <p className="text-sm text-[#B5B9C4] font-light leading-relaxed">
                      {event.description}
                    </p>
                  )}

                  {event.highlights && (
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {event.highlights.map((item) => (
                        <li
                          key={item}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#0C0D10] border border-white/10 text-xs sm:text-sm text-[#F5F4F0]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D95D39] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {event.topics && (
                    <div className="mt-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9DA1AC] mb-2">
                        Topics
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {event.topics.map((topic) => (
                          <span
                            key={topic}
                            className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 text-xs text-neutral-200"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Participation Strip */}
        <div className="mt-14 sm:mt-16">
          <div className="flex items-center gap-2.5 mb-6 font-mono text-xs uppercase tracking-[0.18em] text-[#9DA1AC]">
            <Users className="w-4 h-4 text-[#D95D39]" />
            <span>Community Participation</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {ONGOING_COMMUNITIES.map((community, idx) => (
              <motion.div
                key={community.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className="editorial-card-dark p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#E67856] mb-2.5">
                    <Calendar className="w-3 h-3" />
                    {community.role}
                  </span>
                  <h4 className="text-lg font-bold text-white mb-1.5">
                    {community.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#9DA1AC] font-light leading-relaxed">
                    {community.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
