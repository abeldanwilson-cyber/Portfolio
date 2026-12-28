import { useState } from 'react';
import { motion } from 'motion/react';
import { Cloud, Code2, Gamepad2, MapPin, Shield } from 'lucide-react';
import {
  COMMUNITY_RECOGNITION,
  TECH_STACK_CATEGORIES,
} from '../data/portfolioData';

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case 'ai-cloud':
      return <Cloud className="w-5 h-5 text-[#D95D39]" />;
    case 'development':
      return <Code2 className="w-5 h-5 text-[#D95D39]" />;
    default:
      return <Shield className="w-5 h-5 text-[#D95D39]" />;
  }
}

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? TECH_STACK_CATEGORIES
      : TECH_STACK_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="tech-stack"
      className="relative stone-surface py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-12 border-t border-[#121316]/[0.08]"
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
          <span className="text-[#D95D39]">05 / Technology Stack</span>
          <span>Tools &amp; Platforms</span>
        </motion.div>

        {/* Headline + Interactive Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.035em] leading-[1.03] text-[#121316]">
              Technology{' '}
              <span className="font-editorial italic font-normal text-[#D95D39]">
                Stack.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#52555E] mt-3 max-w-xl leading-relaxed">
              Languages, cloud platforms, frameworks, and networking tools across my
              projects and studies.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter technology categories"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#121316] text-[#F7F5F0] border-[#121316]'
                  : 'bg-white text-[#52555E] border-[#121316]/12 hover:text-[#121316]'
              }`}
            >
              All
            </button>
            {TECH_STACK_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-[#121316] text-[#F7F5F0] border-[#121316]'
                    : 'bg-white text-[#52555E] border-[#121316]/12 hover:text-[#121316]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Category Cards Grid */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visibleCategories.length === 1 ? 'lg:grid-cols-1 max-w-3xl' : 'lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.06 }}
              className="editorial-card-light p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-[#F7F5F0] border border-[#121316]/10 flex items-center justify-center">
                    <CategoryIcon id={category.id} />
                  </div>
                  <span className="font-mono text-xs text-[#52555E]">
                    {category.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#121316] mb-1.5">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52555E] leading-relaxed">
                    {category.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-5 border-t border-[#121316]/[0.08]">
                {category.items.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-xl bg-[#F7F5F0] border border-[#121316]/[0.09] hover:border-[#D95D39]/45 hover:bg-white text-xs font-semibold text-[#121316] transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Community Recognition — Compact Polished Editorial Band */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="mt-16 pt-10 border-t border-[#121316]/12 flex flex-col md:flex-row md:items-center justify-between gap-5"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D95D39] mb-1">
              Community Recognition
            </p>
            <p className="text-sm text-[#52555E]">
              Additional verified community roles outside software development.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {COMMUNITY_RECOGNITION.map((item, idx) => (
              <div
                key={item.title}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#121316]/12 text-xs sm:text-sm font-semibold text-[#121316] shadow-sm"
              >
                {idx === 0 ? (
                  <Gamepad2 className="w-4 h-4 text-[#D95D39] shrink-0" />
                ) : (
                  <MapPin className="w-4 h-4 text-[#D95D39] shrink-0" />
                )}
                <span>{item.title}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
