import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Cloud,
  Github,
  Smartphone,
  Sparkles,
  Music,
  Film,
  Box,
  Check,
  Terminal,
} from 'lucide-react';
import {
  NOKE_MARKETS,
  AURA_PROJECT,
  AFTERIMAGE_PROJECT,
  OMNIWIRE_PROJECT,
  AI_STUDIO_EXPERIMENTS,
  EARLIER_PROJECT_NOKE_AI,
  type ExperimentalProject,
} from '../data/portfolioData';
import NokeMarketsVisual from './visuals/NokeMarketsVisual';
import AuraVisual from './visuals/AuraVisual';
import AfterimageVisual from './visuals/AfterimageVisual';

function ExperimentIcon({ kind }: { kind: ExperimentalProject['icon'] }) {
  switch (kind) {
    case 'music':
      return <Music className="w-4 h-4 text-amber-400" />;
    case 'video':
      return <Film className="w-4 h-4 text-amber-400" />;
    case 'webgl':
      return <Box className="w-4 h-4 text-amber-400" />;
  }
}

export default function Projects() {
  return (
    <section
      id="projects"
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
            02 / Selected Work
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.02]">
            Featured <span className="text-gradient">Projects.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-neutral-400 max-w-md font-light leading-relaxed">
          From Gemini-powered market intelligence and cross-platform messaging to
          Android apps and creative browser experiments.
        </p>
      </motion.div>

      <div className="space-y-8 sm:space-y-10">
        {/* ============================================================
            PROJECT 01 — NOKE MARKETS (Primary Featured Project)
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="group relative rounded-[2rem] bg-gradient-to-br from-neutral-900/75 via-neutral-900/50 to-[#081210]/70 backdrop-blur-md border border-emerald-500/20 hover:border-emerald-400/35 transition-all duration-500 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-emerald-400 font-semibold">
                  {NOKE_MARKETS.number}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-emerald-300 font-mono text-[11px] uppercase tracking-wider font-medium">
                  {NOKE_MARKETS.status}
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  {NOKE_MARKETS.date}
                </span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
                  {NOKE_MARKETS.name}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
                  {NOKE_MARKETS.description}
                </p>
              </div>

              {/* Verified Features */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 mb-3">
                  Key Capabilities
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {NOKE_MARKETS.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs sm:text-sm text-neutral-200"
                    >
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deployment & Tech Stack */}
              <div className="space-y-3 pt-1">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs text-neutral-300">
                  <Cloud className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-mono text-[11px]">
                    Deployed: {NOKE_MARKETS.deployment}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {NOKE_MARKETS.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-neutral-950/70 border border-white/10 font-mono text-[11px] text-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions & Disclaimer */}
              <div className="pt-2 space-y-3">
                <a
                  href={NOKE_MARKETS.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 text-neutral-950 font-bold text-xs uppercase tracking-[0.14em] hover:bg-emerald-400 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <p className="text-[11px] text-neutral-500 leading-relaxed">
                  {NOKE_MARKETS.disclaimer}
                </p>
              </div>
            </div>

            {/* Fintech Visual Column */}
            <div className="lg:col-span-6">
              <NokeMarketsVisual />
            </div>
          </div>
        </motion.article>

        {/* ============================================================
            PROJECT 02 — AURA (Second Featured Project)
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="group relative rounded-[2rem] bg-gradient-to-br from-neutral-900/75 via-neutral-900/50 to-[#141009]/70 backdrop-blur-md border border-amber-500/20 hover:border-amber-400/35 transition-all duration-500 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Visual Column (Left on Desktop for Editorial Rhythm) */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <AuraVisual />
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-amber-400 font-semibold">
                  {AURA_PROJECT.number}
                </span>
                <span className="px-3 py-1 rounded-full bg-amber-500/12 border border-amber-500/25 text-amber-300 font-mono text-[11px] uppercase tracking-wider font-medium">
                  {AURA_PROJECT.status}
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  {AURA_PROJECT.date}
                </span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-3">
                  {AURA_PROJECT.name}
                </h3>
                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
                  {AURA_PROJECT.description}
                </p>
              </div>

              {/* Verified Features */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 mb-3">
                  Core Features
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AURA_PROJECT.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs sm:text-sm text-neutral-200"
                    >
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {AURA_PROJECT.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full bg-neutral-950/70 border border-white/10 font-mono text-[11px] text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Preserved Live Link */}
              <div className="pt-1">
                <a
                  href={AURA_PROJECT.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500 text-neutral-950 font-bold text-xs uppercase tracking-[0.14em] hover:bg-amber-400 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Open AURA</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.article>

        {/* ============================================================
            PROJECT 03 — AFTERIMAGE (Prominent Game Development Project)
           ============================================================ */}
        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="group relative rounded-[2rem] bg-gradient-to-br from-[#081224]/85 via-neutral-900/60 to-[#061824]/75 backdrop-blur-md border border-cyan-400/20 hover:border-cyan-300/35 transition-all duration-500 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.95)] overflow-hidden"
        >
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-cyan-400 font-semibold">
                  {AFTERIMAGE_PROJECT.number}
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-400/12 border border-cyan-400/25 text-cyan-300 font-mono text-[11px] uppercase tracking-wider font-medium">
                  {AFTERIMAGE_PROJECT.category}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {AFTERIMAGE_PROJECT.genre}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                  {AFTERIMAGE_PROJECT.name}
                </h3>
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed font-light">
                  {AFTERIMAGE_PROJECT.summary}
                </p>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                  {AFTERIMAGE_PROJECT.mechanicDetail}
                </p>
              </div>

              {/* Core Gameplay Features */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-cyan-300/80 mb-3">
                  Core Gameplay Features
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {AFTERIMAGE_PROJECT.coreFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs sm:text-sm text-neutral-200"
                    >
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Game Development Highlights */}
              <div className="pt-1">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400 mb-3">
                  Game Development Highlights
                </p>
                <ul className="space-y-2">
                  {AFTERIMAGE_PROJECT.developmentHighlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 font-light"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Classification Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3 py-1 rounded-full bg-neutral-950/75 border border-cyan-400/20 font-mono text-[11px] text-cyan-200">
                  {AFTERIMAGE_PROJECT.status}
                </span>
                <span className="px-3 py-1 rounded-full bg-neutral-950/75 border border-white/10 font-mono text-[11px] text-neutral-200">
                  {AFTERIMAGE_PROJECT.platform}
                </span>
                <span className="px-3 py-1 rounded-full bg-neutral-950/75 border border-white/10 font-mono text-[11px] text-neutral-200">
                  {AFTERIMAGE_PROJECT.type}
                </span>
              </div>
            </div>

            {/* Midnight-Blue & Cyan Visual Showcase Column */}
            <div className="lg:col-span-6">
              <AfterimageVisual />
            </div>
          </div>
        </motion.article>

        {/* ============================================================
            PROJECT 04 (OMNIWIRE GLOBAL) & PROJECT 05 (AI STUDIO EXPERIMENTS)
           ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* PROJECT 03 — OMNIWIRE GLOBAL */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-4 glass-panel p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-white/15 transition-colors"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-amber-400 font-semibold">
                  {OMNIWIRE_PROJECT.number}
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  {OMNIWIRE_PROJECT.date}
                </span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-400">
                <Smartphone className="w-5 h-5" />
              </div>

              <div>
                <h3 className="text-2xl font-bold tracking-tight text-white mb-2.5">
                  {OMNIWIRE_PROJECT.name}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed font-light">
                  {OMNIWIRE_PROJECT.description}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-neutral-300">
                {OMNIWIRE_PROJECT.platform}
              </span>
            </div>
          </motion.article>

          {/* PROJECT 04 — AI STUDIO EXPERIMENTAL APPS */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="lg:col-span-8 glass-panel p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-white/15 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-amber-400 font-semibold">
                    {AI_STUDIO_EXPERIMENTS.number}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-neutral-300">
                    <Sparkles className="w-3 h-3 text-amber-400" />
                    Experimental Collection
                  </span>
                </div>
                <span className="font-mono text-xs text-neutral-400">
                  {AI_STUDIO_EXPERIMENTS.date}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
                  {AI_STUDIO_EXPERIMENTS.name}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed font-light max-w-2xl">
                  {AI_STUDIO_EXPERIMENTS.description}
                </p>
              </div>
            </div>

            {/* Three Experiments Sub-Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {AI_STUDIO_EXPERIMENTS.experiments.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="p-4 sm:p-5 rounded-2xl bg-neutral-950/65 border border-white/[0.07] hover:border-amber-500/25 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                        <ExperimentIcon kind={exp.icon} />
                      </div>
                      <span className="font-mono text-[10px] text-neutral-500">
                        EXP 0{idx + 1}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-white leading-snug">
                      {exp.title}
                    </h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>

        {/* Preserved Earlier Open-Source Project (Compact Row) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="glass-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-300 shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h4 className="text-base font-semibold text-white">
                  {EARLIER_PROJECT_NOKE_AI.name}
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                  {EARLIER_PROJECT_NOKE_AI.tag}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 font-light">
                {EARLIER_PROJECT_NOKE_AI.description}
              </p>
            </div>
          </div>

          <a
            href={EARLIER_PROJECT_NOKE_AI.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-medium text-neutral-200 transition-colors shrink-0 self-start sm:self-center"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
