import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Box,
  Check,
  Cloud,
  Film,
  Gamepad2,
  Github,
  Keyboard,
  Music,
  Palette,
  Smartphone,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';
import {
  AFTERIMAGE_PROJECT,
  AI_STUDIO_EXPERIMENTS,
  AURA_PROJECT,
  EARLIER_PROJECT_NOKE_AI,
  NOKE_MARKETS,
  OMNIWIRE_PROJECT,
  type ExperimentalProject,
} from '../data/portfolioData';
import NokeMarketsVisual from './visuals/NokeMarketsVisual';
import AfterimageVisual from './visuals/AfterimageVisual';
import AuraVisual from './visuals/AuraVisual';

function ExperimentIcon({ kind }: { kind: ExperimentalProject['icon'] }) {
  switch (kind) {
    case 'music':
      return <Music className="w-4 h-4 text-[#D95D39]" />;
    case 'video':
      return <Film className="w-4 h-4 text-[#D95D39]" />;
    case 'webgl':
      return <Box className="w-4 h-4 text-[#D95D39]" />;
  }
}

export default function Projects() {
  return (
    <section
      id="projects"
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
          <span className="text-[#D95D39]">02 / Featured Project Showcase</span>
          <span>Bespoke Presentations</span>
        </motion.div>

        {/* Editorial Headline & Quick Jump Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-18"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.02] text-[#121316]">
              Selected{' '}
              <span className="font-editorial italic font-normal text-[#D95D39]">
                Work.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#52555E] font-normal leading-relaxed mt-4">
              Each major project is presented in its own environment — spanning
              AI-powered market research, original game mechanics, real-time
              messaging, and browser experiments.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            <a
              href="#project-noke-markets"
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#121316]/12 text-[#121316] hover:border-[#121316]/35 transition-colors"
            >
              01 NOKE Markets
            </a>
            <a
              href="#project-afterimage"
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#121316]/12 text-[#121316] hover:border-[#121316]/35 transition-colors"
            >
              02 AFTERIMAGE
            </a>
            <a
              href="#project-aura"
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#121316]/12 text-[#121316] hover:border-[#121316]/35 transition-colors"
            >
              03 AURA
            </a>
            <a
              href="#project-other"
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#121316]/12 text-[#121316] hover:border-[#121316]/35 transition-colors"
            >
              04–05 Gallery
            </a>
          </div>
        </motion.div>

        <div className="space-y-12 sm:space-y-16">
          {/* ============================================================
              FEATURED PROJECT 01 — NOKE MARKETS (Dark Fintech Studio Chapter)
             ============================================================ */}
          <motion.article
            id="project-noke-markets"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="scroll-mt-24 rounded-[2.25rem] bg-[#0B0F12] text-[#F5F4F0] border border-[#121316]/15 shadow-[0_32px_80px_-34px_rgba(11,15,18,0.55)] overflow-hidden"
          >
            <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Narrative & Capabilities */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-emerald-400">
                    {NOKE_MARKETS.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/25 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                    {NOKE_MARKETS.status}
                  </span>
                  <span className="font-mono text-xs text-neutral-400">
                    {NOKE_MARKETS.date}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-[-0.03em] leading-tight text-white mb-3">
                    {NOKE_MARKETS.name}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                    {NOKE_MARKETS.description}
                  </p>
                </div>

                {/* Verified Capabilities */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-3">
                    Verified Capabilities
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

                {/* Deployment & Technology Stack */}
                <div className="space-y-3 pt-1">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 font-mono text-[11px] text-neutral-200">
                    <Cloud className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Deployed: {NOKE_MARKETS.deployment}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {NOKE_MARKETS.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Verified GitHub Link & Disclaimer */}
                <div className="pt-2 space-y-3">
                  <a
                    href={NOKE_MARKETS.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-[#06110C] font-bold text-xs uppercase tracking-[0.14em] hover:bg-emerald-400 transition-all duration-300 hover:-translate-y-0.5"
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

              {/* Right Financial Research Visual */}
              <div className="lg:col-span-6">
                <NokeMarketsVisual />
              </div>
            </div>
          </motion.article>

          {/* ============================================================
              FEATURED PROJECT 02 — AFTERIMAGE (Full-Width Cinematic Key-Art Showcase)
             ============================================================ */}
          <motion.article
            id="project-afterimage"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="group scroll-mt-24 rounded-[2.25rem] bg-[#060C18] text-[#F0F7FF] border border-cyan-400/20 shadow-[0_36px_90px_-34px_rgba(4,9,20,0.75)] overflow-hidden"
          >
            {/* Full-Bleed Widescreen 16:9 Key Art Stage */}
            <div className="relative aspect-[16/9] w-full bg-[#050911] overflow-hidden">
              <img
                src="/assets/afterimage-key-art.jpg"
                alt="AFTERIMAGE key art depicting a runner leaving three ghost-like echoes across a stone bridge"
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.018]"
              />

              {/* Subtle Top & Bottom Atmospheric Vignettes (keeps runner & title crystal clear) */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#060C18]/40 via-transparent to-[#060C18] pointer-events-none" />

              {/* Desktop Corner Spec Pills (lg+ only — keeps key art unobstructed on mobile & tablet) */}
              <div className="hidden lg:flex absolute top-5 left-6 right-6 items-center justify-between gap-3 pointer-events-none">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#060C18]/75 backdrop-blur-md border border-white/15">
                  <span className="font-mono text-xs font-semibold text-cyan-400">
                    {AFTERIMAGE_PROJECT.number}
                  </span>
                  <span className="text-white/25">/</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-100">
                    {AFTERIMAGE_PROJECT.category}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#060C18]/75 backdrop-blur-md border border-white/15 font-mono text-[11px] text-slate-200">
                    <Keyboard className="w-3.5 h-3.5 text-cyan-400" />
                    {AFTERIMAGE_PROJECT.platform}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#060C18]/75 backdrop-blur-md border border-white/15 font-mono text-[11px] text-slate-200">
                    <User className="w-3.5 h-3.5 text-cyan-400" />
                    {AFTERIMAGE_PROJECT.type}
                  </span>
                </div>
              </div>
            </div>

            {/* Theatrical Body Seamlessly Melting From the Key Art */}
            <div className="relative z-10 px-6 sm:px-10 lg:px-12 pb-8 sm:pb-12 pt-5 sm:pt-7 space-y-10">
              {/* Title & Primary Action Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-cyan-400/15">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 lg:hidden">
                    <span className="font-mono text-xs font-semibold text-cyan-400">
                      {AFTERIMAGE_PROJECT.number}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/12 border border-cyan-400/25 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                      {AFTERIMAGE_PROJECT.category}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className="text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-none text-white">
                      {AFTERIMAGE_PROJECT.name}
                    </h3>
                    <p className="font-editorial italic text-xl sm:text-2xl text-cyan-300">
                      {AFTERIMAGE_PROJECT.genre}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/25 font-mono text-[11px] text-cyan-200">
                      {AFTERIMAGE_PROJECT.status}
                    </span>
                    <span className="lg:hidden px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] text-slate-200">
                      {AFTERIMAGE_PROJECT.platform}
                    </span>
                    <span className="lg:hidden px-3 py-1 rounded-full bg-white/[0.05] border border-white/10 font-mono text-[11px] text-slate-200">
                      {AFTERIMAGE_PROJECT.type}
                    </span>
                  </div>
                </div>

                <a
                  href={AFTERIMAGE_PROJECT.playUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-cyan-400 text-[#050C1B] font-bold text-xs uppercase tracking-[0.14em] hover:bg-cyan-300 transition-all duration-300 shadow-[0_14px_34px_-12px_rgba(34,211,238,0.45)] hover:-translate-y-0.5 shrink-0 self-start md:self-end"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Play on Unity Play</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Story + Art Direction & Interactive 5-Second Echo Loop Explorer */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">
                      Concept &amp; Core Mechanic
                    </p>
                    <p className="text-base sm:text-lg text-slate-100 font-light leading-relaxed">
                      {AFTERIMAGE_PROJECT.summary}
                    </p>
                    <p className="text-sm text-slate-400 font-light leading-relaxed">
                      {AFTERIMAGE_PROJECT.mechanicDetail}
                    </p>
                  </div>

                  {/* In-Game Art Direction Specification */}
                  <div className="rounded-2xl bg-[#0A1324]/85 border border-white/[0.08] p-5 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300">
                        <Palette className="w-3.5 h-3.5 text-cyan-400" />
                        In-Game Art Direction
                      </span>
                      <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#0C1F3F] border border-blue-400/40" />
                          Midnight Blue
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
                          Cyan
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {AFTERIMAGE_PROJECT.artDirection.map((trait) => (
                        <span
                          key={trait}
                          className="px-2.5 py-1 rounded-lg bg-cyan-400/[0.07] border border-cyan-400/15 text-[11px] text-slate-200"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <AfterimageVisual />
                </div>
              </div>

              {/* Bottom Structured Breakdown: Core Features + Development Highlights */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-cyan-400/15">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300 mb-4">
                    Verified Gameplay Features
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                    {AFTERIMAGE_PROJECT.coreFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                      >
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-4">
                    Development Highlights
                  </p>
                  <ul className="space-y-2.5">
                    {AFTERIMAGE_PROJECT.developmentHighlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-light"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ============================================================
              FEATURED PROJECT 03 — AURA (Crisp Gallery-White Product Showcase)
             ============================================================ */}
          <motion.article
            id="project-aura"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="scroll-mt-24 rounded-[2.25rem] bg-white text-[#121316] border border-[#121316]/12 shadow-[0_24px_60px_-32px_rgba(18,19,22,0.18)] overflow-hidden"
          >
            <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Interactive Messaging Visual */}
              <div className="lg:col-span-6 order-2 lg:order-1">
                <AuraVisual />
              </div>

              {/* Right Editorial Story */}
              <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-indigo-600">
                    {AURA_PROJECT.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 font-mono text-[11px] uppercase tracking-wider text-indigo-700">
                    {AURA_PROJECT.status}
                  </span>
                  <span className="font-mono text-xs text-[#52555E]">
                    {AURA_PROJECT.date}
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold tracking-[-0.03em] text-[#121316] mb-3">
                    {AURA_PROJECT.name}
                  </h3>
                  <p className="text-sm sm:text-base text-[#52555E] leading-relaxed">
                    {AURA_PROJECT.description}
                  </p>
                </div>

                {/* Verified Features */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#52555E] mb-3">
                    Verified Features
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {AURA_PROJECT.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F7F5F0] border border-[#121316]/[0.08] text-xs sm:text-sm font-medium text-[#121316]"
                      >
                        <Check className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technology Badges */}
                <div className="flex flex-wrap gap-2">
                  {AURA_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1 rounded-full bg-[#EFECE5] border border-[#121316]/10 font-mono text-[11px] text-[#121316]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Preserved Live Web App Link */}
                <div className="pt-1">
                  <a
                    href={AURA_PROJECT.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#121316] text-[#F7F5F0] font-semibold text-xs uppercase tracking-[0.14em] hover:bg-indigo-600 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Open AURA</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.article>

          {/* ============================================================
              OTHER PROJECTS — OMNIWIRE GLOBAL & EXPERIMENTAL GALLERY
             ============================================================ */}
          <div id="project-other" className="scroll-mt-24 space-y-6 pt-2">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#52555E]">
                Other Projects &amp; Experimental Gallery
              </p>
              <span className="h-px flex-1 bg-[#121316]/10 hidden sm:block" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* 04 — OmniWire Global */}
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-4 editorial-card-light p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-xs text-[#52555E]">
                    <span className="text-[#D95D39] font-semibold">
                      {OMNIWIRE_PROJECT.number}
                    </span>
                    <span>{OMNIWIRE_PROJECT.date}</span>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#EFECE5] border border-[#121316]/10 flex items-center justify-center text-[#121316]">
                    <Smartphone className="w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-[#121316] mb-2">
                      {OMNIWIRE_PROJECT.name}
                    </h3>
                    <p className="text-sm text-[#52555E] leading-relaxed">
                      {OMNIWIRE_PROJECT.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#121316]/[0.08]">
                  <span className="px-3 py-1 rounded-full bg-[#EFECE5] border border-[#121316]/10 font-mono text-[11px] text-[#121316]">
                    {OMNIWIRE_PROJECT.platform}
                  </span>
                </div>
              </motion.article>

              {/* 05 — AI Studio Experimental Apps Gallery */}
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: 0.06 }}
                className="lg:col-span-8 rounded-3xl bg-[#EFECE5] border border-[#121316]/10 p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#D95D39]">
                        {AI_STUDIO_EXPERIMENTS.number}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-[#121316]/10 font-mono text-[10px] uppercase tracking-wider text-[#121316]">
                        <Sparkles className="w-3 h-3 text-[#D95D39]" />
                        Experimental Technology Gallery
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#52555E]">
                      {AI_STUDIO_EXPERIMENTS.date}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#121316]">
                    {AI_STUDIO_EXPERIMENTS.name}
                  </h3>
                  <p className="text-sm text-[#52555E] leading-relaxed max-w-2xl">
                    {AI_STUDIO_EXPERIMENTS.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  {AI_STUDIO_EXPERIMENTS.experiments.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className="p-5 rounded-2xl bg-white border border-[#121316]/[0.09] hover:border-[#D95D39]/40 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="w-9 h-9 rounded-xl bg-[#F7F5F0] border border-[#121316]/10 flex items-center justify-center">
                            <ExperimentIcon kind={exp.icon} />
                          </div>
                          <span className="font-mono text-[10px] text-[#52555E]">
                            EXP 0{idx + 1}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-[#121316] leading-snug">
                          {exp.title}
                        </h4>
                      </div>
                      <p className="text-xs text-[#52555E] leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.article>
            </div>

            {/* Preserved Earlier Open-Source Project Footnote */}
            <div className="rounded-2xl bg-white border border-[#121316]/10 px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#EFECE5] border border-[#121316]/10 flex items-center justify-center text-[#121316] shrink-0">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-bold text-[#121316]">
                      {EARLIER_PROJECT_NOKE_AI.name}
                    </h4>
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#EFECE5] text-[#52555E]">
                      {EARLIER_PROJECT_NOKE_AI.tag}
                    </span>
                  </div>
                  <p className="text-xs text-[#52555E] mt-0.5">
                    {EARLIER_PROJECT_NOKE_AI.description}
                  </p>
                </div>
              </div>

              <a
                href={EARLIER_PROJECT_NOKE_AI.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#121316] text-[#F7F5F0] hover:bg-[#D95D39] text-xs font-medium transition-colors shrink-0 self-start sm:self-center"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
