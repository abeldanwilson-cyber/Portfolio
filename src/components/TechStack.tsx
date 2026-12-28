import { motion } from 'motion/react';
import { Cloud, Code2, Shield } from 'lucide-react';
import { TECH_STACK_CATEGORIES } from '../data/portfolioData';

function CategoryIcon({ id }: { id: string }) {
  switch (id) {
    case 'ai-cloud':
      return <Cloud className="w-5 h-5 text-amber-400" />;
    case 'development':
      return <Code2 className="w-5 h-5 text-amber-400" />;
    default:
      return <Shield className="w-5 h-5 text-amber-400" />;
  }
}

export default function TechStack() {
  return (
    <section
      id="tech-stack"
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
            05 / Tools &amp; Technologies
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[1.02]">
            Tech <span className="text-gradient">Stack.</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-neutral-400 max-w-md font-light leading-relaxed">
          Technologies, cloud platforms, programming languages, and networking tools
          used across my projects and coursework.
        </p>
      </motion.div>

      {/* Three Organized Category Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {TECH_STACK_CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{
              duration: 0.65,
              delay: idx * 0.08,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="glass-panel p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-white/15 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <CategoryIcon id={category.id} />
                </div>
                <span className="font-mono text-xs text-neutral-500">
                  {category.number}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight text-white mb-1.5">
                  {category.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                  {category.subtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
              {category.items.map((tech) => (
                <span
                  key={tech}
                  className="px-3.5 py-1.5 rounded-xl bg-neutral-950/75 border border-white/[0.08] hover:border-amber-500/35 hover:text-white text-xs font-medium text-neutral-200 transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
