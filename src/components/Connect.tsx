import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
} from 'lucide-react';
import { VERIFIED_CONTACT } from '../data/portfolioData';

const SOCIAL_PROFILES = [
  { label: 'GitHub', handle: '@abeldanwilson-cyber', href: VERIFIED_CONTACT.github, icon: Github },
  { label: 'LinkedIn', handle: 'Abel Dan Wilson', href: VERIFIED_CONTACT.linkedin, icon: Linkedin },
  { label: 'X / Twitter', handle: '@AbelDanWilson', href: VERIFIED_CONTACT.x, icon: Twitter },
  { label: 'Instagram', handle: '@ab_el.____', href: VERIFIED_CONTACT.instagram, icon: Instagram },
];

export default function Connect() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(VERIFIED_CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="connect"
      className="relative charcoal-surface pt-24 sm:pt-32 pb-14 px-4 sm:px-6 md:px-10 lg:px-12 overflow-hidden"
    >
      <div className="absolute inset-0 bg-editorial-grid-dark opacity-45 pointer-events-none" />
      <div className="absolute -bottom-36 left-1/2 -translate-x-1/2 w-[560px] h-72 bg-[#D95D39]/[0.12] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-12 border-b border-white/10 font-mono text-xs uppercase tracking-[0.18em] text-[#9DA1AC]">
          <span className="text-[#D95D39]">06 / Contact</span>
          <span>Open to Collaborations &amp; Conversations</span>
        </div>

        {/* Main Editorial Closing Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-16 sm:pb-20 border-b border-white/10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#E67856]">
              Always learning. Always building.
            </p>
            <h2 className="text-4xl sm:text-6xl md:text-[4.25rem] font-extrabold tracking-[-0.035em] leading-[1.0] text-[#F5F4F0]">
              Let&apos;s build something meaningful together.
            </h2>
            <p className="text-sm sm:text-base text-[#9DA1AC] max-w-xl font-light leading-relaxed">
              Interested in collaborating on an AI project, web or Android app,
              experimental prototype, or community initiative? Reach out directly.
            </p>

            {/* Email Action Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${VERIFIED_CONTACT.email}`}
                className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#D95D39] text-white font-semibold text-xs sm:text-sm tracking-wide hover:bg-[#e66c47] transition-all duration-300 hover:-translate-y-0.5 max-w-full"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{VERIFIED_CONTACT.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/[0.06] border border-white/12 text-xs sm:text-sm font-medium text-[#F5F4F0] hover:bg-white/12 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#9DA1AC]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Verified Social Directory */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {SOCIAL_PROFILES.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-2xl bg-[#14161B] border border-white/[0.09] hover:border-[#D95D39]/45 transition-all duration-300 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#F5F4F0] group-hover:text-[#E67856] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">
                        {social.label}
                      </p>
                      <p className="font-mono text-[10px] text-[#9DA1AC] truncate">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#6E7382] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom Editorial Colophon */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6E7382]">
          <div className="flex items-center gap-2 text-[#9DA1AC]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39]" />
            <span>Abel Dan Wilson</span>
          </div>
          <span>Bengaluru, India</span>
          <span>© 2026 Abel Dan Wilson</span>
        </div>
      </div>
    </footer>
  );
}
