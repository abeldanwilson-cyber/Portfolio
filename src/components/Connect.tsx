import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_LINKS, FOOTER_COMMUNITY_NOTES } from '../data/portfolioData';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: CONTACT_LINKS.github },
  { label: 'LinkedIn', href: CONTACT_LINKS.linkedin },
  { label: 'X', href: CONTACT_LINKS.x },
  { label: 'Instagram', href: CONTACT_LINKS.instagram },
];

export default function Connect() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#111214] text-[#F6F4EF] pt-24 sm:pt-32 pb-14 px-5 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Confident, Personal Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-20 sm:pb-24 border-b border-white/12 items-end"
        >
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
              Contact
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[-0.035em] leading-[1.05] text-white">
              Get in touch.
            </h2>
            <p className="font-serif-editorial italic text-xl sm:text-2xl text-[#A8A69E] max-w-xl leading-snug">
              If you&apos;d like to talk about a project, collaborate on software, or
              compare notes on AI and games, send me an email.
            </p>

            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-3 pt-2">
              <a
                href={`mailto:${CONTACT_LINKS.email}`}
                className="text-lg sm:text-2xl font-medium text-white border-b border-white/35 pb-1 hover:text-[#38BDF8] hover:border-[#38BDF8] transition-colors break-all"
              >
                {CONTACT_LINKS.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="font-mono text-xs text-[#9C9A92] hover:text-white transition-colors"
              >
                {copied ? 'Copied' : 'Copy address'}
              </button>
            </div>
          </div>

          {/* Verified Links */}
          <div className="lg:col-span-4 flex flex-wrap lg:flex-col lg:items-end gap-x-6 gap-y-3 text-sm">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[#D1CFC7] hover:text-white transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#7E7C75] group-hover:text-[#38BDF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Refined Editorial Footer */}
        <div className="pt-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-xs text-[#8D8B83]">
          <div className="md:col-span-5 space-y-1">
            <p className="text-sm font-medium text-[#F6F4EF]">Abel Dan Wilson</p>
            <p>Independent Builder · AI Explorer · Creative Developer</p>
          </div>

          <div className="md:col-span-4 space-y-1">
            <p className="text-[#6E6C66]">Also active as</p>
            <p className="text-[#B5B3AB]">{FOOTER_COMMUNITY_NOTES.join(' · ')}</p>
          </div>

          <div className="md:col-span-3 md:text-right font-mono text-[11px] text-[#7E7C75]">
            <p>Bengaluru · © 2026</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
