import { motion } from 'motion/react';
import { CREDENTIALS } from '../data/portfolioData';

export default function CertificationsEducation() {
  return (
    <section
      id="credentials"
      className="bg-[#F6F4EF] text-[#141413] py-24 sm:py-32 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 4 Columns */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E7490]">
              Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight">
              Certifications &amp; Assessments
            </h2>
            <p className="text-sm text-[#575652] leading-relaxed pt-1">
              Verified certifications, assessment milestones, and lab badges earned in
              2026.
            </p>
          </div>

          {/* Right 8 Columns — Clean Horizontal Editorial Ledger */}
          <div className="lg:col-span-8 divide-y divide-[#141413]/14 border-y border-[#141413]/14">
            {CREDENTIALS.map((cred, idx) => (
              <motion.article
                key={cred.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
              >
                <div className="sm:col-span-3 font-mono text-xs text-[#7C7A73]">
                  {cred.date}
                </div>
                <div className="sm:col-span-6 space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#141413]">
                    {cred.title}
                  </h3>
                  <p className="text-sm text-[#575652] leading-relaxed">
                    {cred.note}
                  </p>
                </div>
                <div className="sm:col-span-3 sm:text-right">
                  <span
                    className={
                      cred.outcome.includes('100%')
                        ? 'font-serif-editorial italic text-2xl sm:text-3xl text-[#0E7490]'
                        : 'text-xs font-medium text-[#141413]'
                    }
                  >
                    {cred.outcome}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
