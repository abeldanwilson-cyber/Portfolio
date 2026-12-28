import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  AFTERIMAGE,
  AI_STUDIO_EXPERIMENTS,
  ARCHIVE_NOKE_AI,
  AURA,
  NOKE_MARKETS,
  OMNIWIRE,
  REAL_ASSETS,
} from '../data/portfolioData';
import MediaFrame from './MediaFrame';

function ExperimentMotif({ kind }: { kind: 'notation' | 'timeline' | 'wireframe' }) {
  if (kind === 'notation') {
    return (
      <svg
        viewBox="0 0 240 84"
        className="w-full h-20 text-[#141413]"
        role="img"
        aria-label="Minimalist sheet music notation motif"
      >
        {[20, 30, 40, 50, 60].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="240"
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        ))}
        <circle cx="42" cy="50" r="4" fill="currentColor" />
        <line x1="46" y1="50" x2="46" y2="20" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="96" cy="40" r="4" fill="#0E7490" />
        <line x1="100" y1="40" x2="100" y2="12" stroke="#0E7490" strokeWidth="1.2" />
        <circle cx="148" cy="30" r="4" fill="currentColor" />
        <line x1="152" y1="30" x2="152" y2="62" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="198" cy="40" r="4" fill="currentColor" fillOpacity="0.6" />
        <line x1="46" y1="20" x2="100" y2="12" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (kind === 'timeline') {
    return (
      <svg
        viewBox="0 0 240 84"
        className="w-full h-20 text-[#141413]"
        role="img"
        aria-label="Minimalist multi-track video timeline motif"
      >
        <rect x="8" y="16" width="118" height="12" fill="currentColor" fillOpacity="0.14" />
        <rect x="134" y="16" width="94" height="12" fill="currentColor" fillOpacity="0.08" />
        <rect x="34" y="36" width="152" height="12" fill="#0E7490" fillOpacity="0.22" />
        <rect x="16" y="56" width="84" height="12" fill="currentColor" fillOpacity="0.1" />
        <rect x="108" y="56" width="108" height="12" fill="currentColor" fillOpacity="0.18" />
        <line x1="126" y1="6" x2="126" y2="78" stroke="#0E7490" strokeWidth="1.4" />
        <circle cx="126" cy="8" r="3" fill="#0E7490" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 84"
      className="w-full h-20 text-[#141413]"
      role="img"
      aria-label="Minimalist 3D wireframe polyhedron motif"
    >
      <polygon
        points="120,10 176,28 176,58 120,76 64,58 64,28"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <polyline
        points="64,28 120,46 176,28"
        fill="none"
        stroke="#0E7490"
        strokeWidth="1.2"
      />
      <line x1="120" y1="46" x2="120" y2="76" stroke="#0E7490" strokeWidth="1.2" />
      <line
        x1="120"
        y1="10"
        x2="120"
        y2="46"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeDasharray="3 3"
      />
    </svg>
  );
}

function AfterimageFeature() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Controlled scroll-linked parallax + subtle physical echo trail
  const mainY = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const echoOneX = useTransform(scrollYProgress, [0, 1], [-14, 18]);
  const echoTwoX = useTransform(scrollYProgress, [0, 1], [-28, 34]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [18, -14]);

  return (
    <div
      id="work-afterimage"
      ref={sectionRef}
      className="bg-[#081120] text-[#EFF5FC] py-24 sm:py-32 lg:py-36 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-14 sm:space-y-20">
        {/* Top Editorial Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/12 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-3"
          >
            <p className="font-mono text-xs text-[#38BDF8] tracking-wide">
              {AFTERIMAGE.index} — {AFTERIMAGE.category}
            </p>
            <h3 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-[-0.04em] leading-none text-white">
              {AFTERIMAGE.name}
            </h3>
            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#9CC5E6] pt-1">
              {AFTERIMAGE.genre}
            </p>
          </motion.div>

          <div className="lg:col-span-5 lg:text-right space-y-2 text-sm text-[#95ABC4]">
            <p>
              {AFTERIMAGE.platform} · {AFTERIMAGE.type}
            </p>
            <p className="font-serif-editorial italic text-[#6D8AA8]">
              Original game development project — in active development
            </p>
          </div>
        </div>

        {/* Wide Cinematic Visual Stage with Subtle Scroll-Driven Echo Trail */}
        <div className="relative py-4">
          {/* Subtle Echo Trail Outlines (physical nod to the 5-second echo replay) */}
          <motion.div
            style={{ x: echoTwoX }}
            aria-hidden="true"
            className="hidden sm:block absolute inset-y-6 inset-x-4 border border-[#38BDF8]/10 pointer-events-none"
          />
          <motion.div
            style={{ x: echoOneX }}
            aria-hidden="true"
            className="hidden sm:block absolute inset-y-5 inset-x-2 border border-[#38BDF8]/20 pointer-events-none"
          />

          <motion.figure style={{ y: mainY }} className="relative z-10 group">
            <MediaFrame
              src={REAL_ASSETS.afterimagePrimaryScreenshot}
              alt="AFTERIMAGE primary gameplay screenshot"
              label="AFTERIMAGE — Main Gameplay Capture"
              expectedPath="public/assets/afterimage-gameplay.png"
              aspectClass="aspect-[16/9]"
              tone="midnight"
            />
            <figcaption className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#7B98B8]">
              <span className="font-serif-editorial italic text-sm text-[#A6C4DF]">
                Midnight-blue environments, cyan highlights, and the five-second ghost echo
              </span>
              <span className="font-mono text-[11px]">16:9 Stage</span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Editorial Story & Specification Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-4">
          {/* Narrative */}
          <div className="lg:col-span-5 space-y-5">
            <p className="font-serif-editorial text-2xl sm:text-[1.7rem] leading-[1.35] text-white">
              {AFTERIMAGE.lead}
            </p>
            <p className="text-sm sm:text-base text-[#A8BFD6] leading-[1.75]">
              {AFTERIMAGE.story}
            </p>
          </div>

          {/* Structured Typographic Specifications (Zero Cards / Zero Pills) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8] pb-2 border-b border-white/12">
                Core Gameplay
              </h4>
              <ul className="space-y-2 text-sm text-[#D1E1F0]">
                {AFTERIMAGE.gameplay.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8] pb-2 border-b border-white/12">
                  Art Direction
                </h4>
                <ul className="space-y-2 text-sm text-[#D1E1F0]">
                  {AFTERIMAGE.artDirection.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#95ABC4] pb-2 border-b border-white/12">
                  Development Scope
                </h4>
                <ul className="space-y-2 text-sm text-[#A8BFD6]">
                  {AFTERIMAGE.development.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Reveal Image Slots (rendered automatically once real screenshots are supplied) */}
        {(REAL_ASSETS.afterimageSecondaryLeft ||
          REAL_ASSETS.afterimageSecondaryRight) && (
          <motion.div
            style={{ y: secondaryY }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 pt-6"
          >
            {REAL_ASSETS.afterimageSecondaryLeft && (
              <figure className="group">
                <MediaFrame
                  src={REAL_ASSETS.afterimageSecondaryLeft}
                  alt="AFTERIMAGE environment and pixel-art detail"
                  label="Environment & Pixel-Art Study"
                  expectedPath="public/assets/afterimage-environment.png"
                  aspectClass="aspect-[16/10]"
                  tone="midnight"
                />
              </figure>
            )}
            {REAL_ASSETS.afterimageSecondaryRight && (
              <figure className="group">
                <MediaFrame
                  src={REAL_ASSETS.afterimageSecondaryRight}
                  alt="AFTERIMAGE echo replay and puzzle mechanism"
                  label="Echo Replay & Switches Capture"
                  expectedPath="public/assets/afterimage-echo.png"
                  aspectClass="aspect-[16/10]"
                  tone="midnight"
                />
              </figure>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="bg-[#F6F4EF] text-[#141413]">
      {/* ============================================================
          SECTION HEADER + PROJECT 01 — NOKE MARKETS
         ============================================================ */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 pb-24 sm:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#141413]/14 mb-16 sm:mb-24"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-none">
            Selected Work
          </h2>
          <p className="font-serif-editorial italic text-base sm:text-lg text-[#575652]">
            Individual stories across AI, games, mobile, and the web
          </p>
        </motion.div>

        {/* PROJECT 01 — NOKE MARKETS (Asymmetric Product Monograph) */}
        <article
          id="work-noke-markets"
          className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left 7 Columns — Tasteful Screenshot Frame */}
          <figure className="lg:col-span-7">
            <MediaFrame
              src={REAL_ASSETS.nokeMarketsScreenshot}
              alt="NOKE Markets NSE stock market analysis web application screenshot"
              label="NOKE Markets — Application Screenshot"
              expectedPath="public/assets/noke-markets-screenshot.png"
              aspectClass="aspect-[16/10]"
              tone="dark"
            />
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7C7A73]">
              <span className="transition-opacity duration-300 opacity-75 group-hover:opacity-100">
                Deployed on {NOKE_MARKETS.deployment}
              </span>
              <span className="font-mono text-[11px]">{NOKE_MARKETS.date}</span>
            </figcaption>
          </figure>

          {/* Right 5 Columns — Editorial Story */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between text-xs text-[#575652] font-mono">
              <span className="text-[#0E7490]">{NOKE_MARKETS.index}</span>
              <span>{NOKE_MARKETS.date}</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#141413] transition-transform duration-300 group-hover:translate-x-1">
                {NOKE_MARKETS.name}
              </h3>
              <p className="font-serif-editorial text-xl text-[#141413] leading-snug">
                {NOKE_MARKETS.subtitle}
              </p>
              <p className="text-sm sm:text-[15px] text-[#575652] leading-[1.7]">
                {NOKE_MARKETS.narrative}
              </p>
            </div>

            {/* Verified Capabilities — Clean Two-Column Typographic List */}
            <div className="pt-4 border-t border-[#141413]/12">
              <p className="text-xs font-medium text-[#7C7A73] mb-3">
                Verified capabilities
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[13px] text-[#141413]">
                {NOKE_MARKETS.capabilities.map((cap) => (
                  <li key={cap} className="leading-relaxed">
                    — {cap}
                  </li>
                ))}
              </ul>
            </div>

            {/* Plain-Text Technical Stack */}
            <div className="pt-4 border-t border-[#141413]/12 space-y-1.5 text-sm">
              <p className="text-xs font-medium text-[#7C7A73]">Technical stack</p>
              <p className="text-[#141413] leading-relaxed">
                {NOKE_MARKETS.stack.join(' · ')}
              </p>
            </div>

            {/* Verified GitHub Link */}
            <div className="pt-2 space-y-3">
              <a
                href={NOKE_MARKETS.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#0E7490] hover:border-[#0E7490] transition-colors"
              >
                <span>View repository on GitHub</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <p className="text-xs text-[#7C7A73] leading-relaxed">
                {NOKE_MARKETS.note}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* ============================================================
          PROJECT 02 — AFTERIMAGE (Full-Bleed Cinematic Midnight Exhibition)
         ============================================================ */}
      <AfterimageFeature />

      {/* ============================================================
          PROJECT 03 — AURA (Quiet Linen Asymmetric Product Spread)
         ============================================================ */}
      <div id="work-aura" className="bg-[#ECEAE2] py-24 sm:py-32 px-5 sm:px-8 lg:px-12">
        <article className="max-w-7xl mx-auto group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left 5 Columns — Sparse Editorial Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between text-xs font-mono text-[#575652]">
              <span className="text-[#0E7490]">{AURA.index}</span>
              <span>{AURA.date}</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] text-[#141413] transition-transform duration-300 group-hover:translate-x-1">
                {AURA.name}
              </h3>
              <p className="font-serif-editorial text-xl sm:text-2xl text-[#141413] leading-snug">
                {AURA.subtitle}
              </p>
            </div>

            <dl className="divide-y divide-[#141413]/12 border-y border-[#141413]/12 text-sm">
              <div className="py-3.5 grid grid-cols-3 gap-4">
                <dt className="text-[#7C7A73]">Scope</dt>
                <dd className="col-span-2 text-[#141413]">
                  {AURA.features.join(', ')}
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-3 gap-4">
                <dt className="text-[#7C7A73]">Technology</dt>
                <dd className="col-span-2 text-[#141413]">
                  {AURA.stack.join(' · ')}
                </dd>
              </div>
            </dl>

            <div className="pt-1">
              <a
                href={AURA.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#0E7490] hover:border-[#0E7490] transition-colors"
              >
                <span>Open AURA</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right 7 Columns — Clean Application Screenshot Frame */}
          <figure className="lg:col-span-7">
            <MediaFrame
              src={REAL_ASSETS.auraScreenshot}
              alt="AURA real-time messaging application screenshot"
              label="AURA — Web & Android Application Screenshot"
              expectedPath="public/assets/aura-screenshot.png"
              aspectClass="aspect-[16/10]"
              tone="light"
            />
          </figure>
        </article>
      </div>

      {/* ============================================================
          PROJECT 04 — OMNIWIRE GLOBAL + PROJECT 05 — AI STUDIO EXPERIMENTS
         ============================================================ */}
      <div className="bg-[#F6F4EF] py-20 sm:py-28 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-20 sm:space-y-24">
          {/* PROJECT 04 — OMNIWIRE GLOBAL (Compact Horizontal Editorial Entry) */}
          <article
            id="work-omniwire"
            className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-baseline py-10 border-y border-[#141413]/14"
          >
            <div className="lg:col-span-1 font-mono text-xs text-[#0E7490]">
              {OMNIWIRE.index}
            </div>
            <div className="lg:col-span-4">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#141413]">
                {OMNIWIRE.name}
              </h3>
            </div>
            <div className={REAL_ASSETS.omniwireScreenshot ? 'lg:col-span-4' : 'lg:col-span-5'}>
              <p className="font-serif-editorial text-lg text-[#575652] leading-relaxed">
                {OMNIWIRE.description}
              </p>
            </div>
            <div
              className={
                REAL_ASSETS.omniwireScreenshot
                  ? 'lg:col-span-3 space-y-3'
                  : 'lg:col-span-2 lg:text-right'
              }
            >
              <p className="font-mono text-xs text-[#7C7A73]">
                {OMNIWIRE.date} · {OMNIWIRE.platform}
              </p>
              {REAL_ASSETS.omniwireScreenshot && (
                <MediaFrame
                  src={REAL_ASSETS.omniwireScreenshot}
                  alt="OmniWire Global Android application screenshot"
                  label="OmniWire Global"
                  expectedPath="public/assets/omniwire.png"
                  aspectClass="aspect-[4/3]"
                  tone="light"
                />
              )}
            </div>
          </article>

          {/* PROJECT 05 — AI STUDIO EXPERIMENTS (Collection with Distinct Fine-Line Motifs) */}
          <div id="work-experiments" className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <p className="font-mono text-xs text-[#0E7490]">
                  {AI_STUDIO_EXPERIMENTS.index} — {AI_STUDIO_EXPERIMENTS.date}
                </p>
                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#141413]">
                  {AI_STUDIO_EXPERIMENTS.name}
                </h3>
              </div>
              <p className="lg:col-span-6 text-sm sm:text-base text-[#575652] leading-relaxed">
                {AI_STUDIO_EXPERIMENTS.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#141413]/14 border-y border-[#141413]/14">
              {AI_STUDIO_EXPERIMENTS.items.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="py-8 md:py-10 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-xs font-mono text-[#7C7A73]">
                      <span>Experiment 0{idx + 1}</span>
                      <span>Browser</span>
                    </div>
                    <div className="py-2">
                      <ExperimentMotif kind={exp.motif} />
                    </div>
                    <h4 className="text-lg font-semibold tracking-[-0.02em] text-[#141413] leading-snug">
                      {exp.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#575652] leading-relaxed">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Quiet Preserved Open-Source Footnote */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-sm text-[#575652]">
              <p>
                <span className="font-medium text-[#141413]">
                  {ARCHIVE_NOKE_AI.name}:
                </span>{' '}
                {ARCHIVE_NOKE_AI.description}
              </p>
              <a
                href={ARCHIVE_NOKE_AI.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#141413] border-b border-[#141413]/35 hover:border-[#0E7490] hover:text-[#0E7490] transition-colors shrink-0 self-start sm:self-auto"
              >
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
