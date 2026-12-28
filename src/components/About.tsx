import { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Cpu, Compass, Users } from 'lucide-react';

const FOCUS_PILLARS = [
  {
    icon: Cpu,
    label: 'What I Build',
    value: 'Web apps, Android apps, AI-powered tools, and experimental software',
  },
  {
    icon: Compass,
    label: 'Core Interests',
    value: 'AI development, Google technologies, cloud platforms, software engineering & cybersecurity fundamentals',
  },
  {
    icon: Users,
    label: 'Community',
    value: 'Active participant in developer communities, workshops, and technical learning programs',
  },
];

// Set to '/portrait.jpg' after placing your portrait photo in public/portrait.jpg
const PORTRAIT_SRC: string | null = null;

export default function About() {
  const [portraitAvailable, setPortraitAvailable] = useState(Boolean(PORTRAIT_SRC));

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="section-divider h-px w-full mb-20 sm:mb-24" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Portrait / Identity Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="lg:col-span-5"
        >
          <div className="h-[420px] sm:h-[500px] lg:h-[560px] rounded-[2rem] overflow-hidden glass-panel group relative">
            {portraitAvailable && PORTRAIT_SRC ? (
              <div className="absolute inset-0 bg-neutral-900">
                <img
                  src={PORTRAIT_SRC}
                  alt="Abel Dan Wilson"
                  onError={() => setPortraitAvailable(false)}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
              </div>
            ) : (
              /* Refined Architectural Fallback when /portrait.jpg is absent */
              <div className="absolute inset-0 bg-neutral-950 flex flex-col justify-between p-7 sm:p-9">
                <div className="absolute inset-0 bg-subtle-grid opacity-50 pointer-events-none" />
                <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/[0.12] rounded-full blur-[90px] pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/[0.08] rounded-full blur-[90px] pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                    Profile / 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 font-mono text-[11px]">
                    BCA 2025–2028
                  </span>
                </div>

                <div className="relative z-10 my-auto py-8">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-neutral-900/90 border border-white/10 shadow-2xl flex items-center justify-center mb-6">
                    <span className="text-3xl sm:text-4xl font-black tracking-tighter">
                      <span className="text-white">A.</span>
                      <span className="text-amber-500">DW</span>
                    </span>
                  </div>
                  <p className="font-mono text-xs text-neutral-400 uppercase tracking-[0.18em] mb-2">
                    Koshys Institute of Management
                  </p>
                  <p className="text-sm text-neutral-300 leading-relaxed max-w-xs">
                    Bachelor of Computer Applications with an Internet of Things (IoT) elective.
                  </p>
                </div>

                <div className="relative z-10 h-16" />
              </div>
            )}

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 z-10">
              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-950/75 backdrop-blur-md border border-white/10">
                <p className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Abel Dan Wilson
                </p>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 mt-1 text-xs sm:text-sm text-neutral-300">
                  <span className="inline-flex items-center gap-1.5 text-amber-400 font-medium">
                    <GraduationCap className="w-4 h-4 shrink-0" />
                    BCA (IoT Elective)
                  </span>
                  <span className="text-neutral-600">•</span>
                  <span>Bengaluru</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Narrative & Verified Highlights */}
        <div className="lg:col-span-7 space-y-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55 }}
              className="text-amber-500 font-mono text-xs uppercase tracking-[0.2em] font-semibold mb-3"
            >
              01 / Background
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: 0.06 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter mb-6 leading-[1.02]"
            >
              About <span className="text-gradient">Me.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="space-y-4 text-base sm:text-lg text-neutral-300 leading-relaxed font-light"
            >
              <p>
                I&apos;m a <span className="text-white font-medium">Bachelor of Computer Applications (BCA)</span> student
                with an <span className="text-white font-medium">Internet of Things (IoT)</span> elective,
                studying at <span className="text-white font-medium">Koshys Institute of Management, Bengaluru</span> (2025–2028).
              </p>
              <p>
                Outside the classroom, I learn by building — shipping web applications,
                Android applications, AI-powered tools, and experimental browser software.
                My curiosity centers on AI development, Google technologies, cloud platforms,
                software engineering, and cybersecurity fundamentals.
              </p>
              <p className="text-neutral-400">
                I also stay closely involved in developer communities and technical learning
                programs, collaborating with peers and exploring how modern cloud and AI
                tooling come together in real projects.
              </p>
            </motion.div>
          </div>

          {/* Structured Focus Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
          >
            {FOCUS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.label}
                  className="glass-card p-4 sm:p-5 flex flex-col gap-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                    {pillar.label}
                  </p>
                  <p className="text-sm text-neutral-200 leading-relaxed font-normal">
                    {pillar.value}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
