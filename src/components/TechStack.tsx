import { motion } from 'motion/react';
import { TECH_STACK } from '../data/portfolioData';

export default function TechStack() {
  return (
    <section
      id="stack"
      className="bg-[#F6F4EF] text-[#141413] px-5 sm:px-8 lg:px-12 pb-24 sm:pb-32"
    >
      <div className="max-w-7xl mx-auto border-t border-[#141413]/14 pt-20 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 Columns */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7490]">
              Stack
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight">
              Tools &amp; Technologies
            </h2>
            <p className="text-sm text-[#575652] leading-relaxed pt-1">
              Languages, cloud platforms, and security/networking tools used across
              projects and coursework.
            </p>
          </div>

          {/* Right 8 Columns — 3 Clean Typographic Columns (No Skill Bars, No Pill Clutter) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10"
          >
            {TECH_STACK.map((group) => (
              <div key={group.title} className="space-y-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#141413] pb-3 border-b border-[#141413]/14">
                  {group.title}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#575652]">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="hover:text-[#141413] transition-colors leading-relaxed"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
