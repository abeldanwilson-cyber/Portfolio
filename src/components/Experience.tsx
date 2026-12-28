import { motion } from 'motion/react';
import { Calendar, MapPin, Users, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { TIMELINE_EVENTS_2026, ONGOING_COMMUNITIES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="section-divider h-px w-full mb-20 sm:mb-24" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16"
      >
        <div>
          <p className="text-amber-500 font-mono text-xs uppercase tracking-[0.2em] font-semibold mb-3">
            03 / Events &amp; Community
          </p>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.04]">
            Experience &amp; Developer Journey{' '}
            <span className="text-gradient">— 2026.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-neutral-400 max-w-md font-light leading-relaxed">
          Developer sprints, technical sessions, workshops, and ongoing participation
          across the Google and GitHub developer ecosystem.
        </p>
      </motion.div>

      {/* Vertical Chronological Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[7px] sm:before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-amber-500/60 before:via-white/15 before:to-transparent">
        {TIMELINE_EVENTS_2026.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: 0.65,
              delay: index * 0.07,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="relative"
          >
            {/* Timeline Node */}
            <span
              aria-hidden="true"
              className={`absolute -left-6 sm:-left-10 top-7 w-[15px] h-[15px] sm:w-[23px] sm:h-[23px] rounded-full border flex items-center justify-center bg-neutral-950 ${
                event.featured
                  ? 'border-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.35)]'
                  : 'border-white/25'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
                  event.featured ? 'bg-amber-400' : 'bg-neutral-400'
                }`}
              />
            </span>

            {/* Event Card */}
            <div
              className={`p-5 sm:p-7 rounded-2xl backdrop-blur-md border transition-all duration-300 ${
                event.featured
                  ? 'bg-gradient-to-br from-neutral-900/75 to-amber-950/15 border-amber-500/25 hover:border-amber-400/40'
                  : 'bg-neutral-900/40 border-white/[0.07] hover:border-white/15 hover:bg-neutral-900/60'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                      <Calendar className="w-3.5 h-3.5 text-amber-500/80" />
                      {event.date}
                    </span>
                    {event.location && (
                      <>
                        <span className="text-neutral-600">•</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-400">
                          <MapPin className="w-3 h-3 text-neutral-500" />
                          {event.location}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                    {event.title}
                  </h3>

                  {event.organisers && (
                    <p className="text-xs sm:text-sm text-amber-400/90 font-medium">
                      Organisers: {event.organisers}
                    </p>
                  )}
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider shrink-0 self-start ${
                    event.featured
                      ? 'bg-amber-500/15 border border-amber-500/30 text-amber-300 font-semibold'
                      : 'bg-white/[0.04] border border-white/10 text-neutral-300'
                  }`}
                >
                  {event.featured ? (
                    <Sparkles className="w-3 h-3" />
                  ) : (
                    <Award className="w-3 h-3 text-amber-400/80" />
                  )}
                  {event.badge}
                </span>
              </div>

              {event.description && (
                <p className="text-sm text-neutral-300 font-light leading-relaxed">
                  {event.description}
                </p>
              )}

              {event.highlights && (
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {event.highlights.map((item) => (
                    <li
                      key={item}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-neutral-950/65 border border-white/[0.08] text-xs sm:text-sm text-neutral-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {event.topics && (
                <div className="mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-2">
                    Topics Covered
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {event.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-neutral-200"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Ongoing Community Participation */}
      <div className="mt-14 sm:mt-16">
        <div className="flex items-center gap-2.5 mb-6">
          <Users className="w-4 h-4 text-amber-400" />
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-300 font-semibold">
            Ongoing Community Participation
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {ONGOING_COMMUNITIES.map((community, idx) => (
            <motion.div
              key={community.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="glass-card p-5 sm:p-6 flex flex-col justify-between gap-4 hover:-translate-y-0.5"
            >
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 font-mono text-[10px] uppercase tracking-wider text-amber-300 mb-3">
                  {community.role}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                  {community.name}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                  {community.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
