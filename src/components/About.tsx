import { motion } from 'motion/react';
import { EDUCATION, INTERESTS } from '../data/portfolioData';

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#F6F4EF] text-[#141413] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24"
    >
      <div className="max-w-7xl mx-auto border-t border-[#141413]/14 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 Columns — Academic Coordinates */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7490]">
              About
            </h2>

            <div className="space-y-1.5 text-sm text-[#575652]">
              <p className="font-medium text-[#141413]">{EDUCATION.degree}</p>
              <p>{EDUCATION.institution}</p>
              <p className="font-mono text-xs text-[#7C7A73] pt-1">
                {EDUCATION.period} · {EDUCATION.status}
              </p>
            </div>
          </div>

          {/* Right 8 Columns — Editorial Narrative & Interests */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 space-y-8"
          >
            <p className="font-serif-editorial text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.35] tracking-[-0.015em] text-[#141413]">
              I am a Computer Applications student in Bengaluru who learns by building —
              moving between AI tools, cloud deployments, mobile apps, and original game
              mechanics to turn technical curiosity into working software.
            </p>

            <p className="text-base text-[#575652] leading-[1.8] max-w-2xl">
              Currently pursuing a Bachelor of Computer Applications with an Internet of
              Things (IoT) elective at Koshys Institute of Management (2025–2028), I
              spend my time outside coursework building independent projects and learning
              alongside developer communities in Bengaluru.
            </p>

            {/* Unboxed Typographic Interests List */}
            <div className="pt-8 border-t border-[#141413]/12 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
              <p className="sm:col-span-3 text-xs font-medium text-[#7C7A73]">
                Interests
              </p>
              <p className="sm:col-span-9 text-sm sm:text-[15px] text-[#141413] leading-[1.8]">
                {INTERESTS.join(' · ')}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
