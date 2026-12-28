import React from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Instagram, Twitter, Gamepad2, MapPin } from 'lucide-react';
import { COMMUNITY_RECOGNITION, VERIFIED_CONTACT } from '../data/portfolioData';

export default function Connect() {
  return (
    <footer
      id="connect"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-12 bg-neutral-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="section-divider h-px w-full mb-20 sm:mb-24" />

        {/* Contact CTA Area */}
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6 }}
            className="text-amber-500 font-mono text-xs uppercase tracking-[0.2em] font-semibold mb-4"
          >
            06 / Contact &amp; Collaboration
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="text-[10vw] sm:text-6xl md:text-[5.5rem] font-black tracking-tighter mb-8 sm:mb-12 uppercase leading-[0.95] text-white"
          >
            Let&apos;s build <span className="text-neutral-700">something.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.16 }}
            className="mb-12 sm:mb-14"
          >
            <a
              href={`mailto:${VERIFIED_CONTACT.email}`}
              className="inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-8 md:px-9 py-3.5 sm:py-4 rounded-full bg-amber-500 text-neutral-950 font-extrabold text-xs sm:text-base md:text-lg tracking-wide transition-all duration-300 shadow-[0_0_32px_rgba(245,158,11,0.22)] hover:shadow-[0_0_46px_rgba(245,158,11,0.38)] hover:bg-amber-400 hover:-translate-y-0.5 max-w-full"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span className="truncate">{VERIFIED_CONTACT.email}</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.22 }}
            className="flex justify-center gap-3.5 sm:gap-4 mb-16 sm:mb-20 flex-wrap"
          >
            <SocialLink
              href={VERIFIED_CONTACT.github}
              icon={<Github className="w-5 h-5" />}
              label="GitHub"
            />
            <SocialLink
              href={VERIFIED_CONTACT.linkedin}
              icon={<Linkedin className="w-5 h-5" />}
              label="LinkedIn"
            />
            <SocialLink
              href={VERIFIED_CONTACT.instagram}
              icon={<Instagram className="w-5 h-5" />}
              label="Instagram"
            />
            <SocialLink
              href={VERIFIED_CONTACT.x}
              icon={<Twitter className="w-5 h-5" />}
              label="X"
            />
          </motion.div>
        </div>

        {/* Community & Additional Recognition (Compact Footer Strip) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl mx-auto mb-12 pt-8 border-t border-white/[0.06]"
        >
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-4">
            Community &amp; Additional Recognition
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {COMMUNITY_RECOGNITION.map((badge, index) => (
              <div
                key={badge.title}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-neutral-900/55 border border-white/[0.08] text-xs text-neutral-300"
              >
                {index === 0 ? (
                  <Gamepad2 className="w-3.5 h-3.5 text-amber-400/90 shrink-0" />
                ) : (
                  <MapPin className="w-3.5 h-3.5 text-amber-400/90 shrink-0" />
                )}
                <span className="font-medium text-neutral-200">{badge.title}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="text-center text-neutral-600 text-xs font-mono tracking-[0.18em] uppercase">
          © 2026 Abel Dan Wilson
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="p-3.5 rounded-full bg-neutral-900/60 text-neutral-400 hover:text-amber-400 transition-all duration-300 border border-white/10 hover:border-amber-500/40 hover:-translate-y-1"
    >
      {icon}
    </a>
  );
}
