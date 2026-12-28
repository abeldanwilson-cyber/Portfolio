import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/portfolioData';

const DARK_SECTIONS = new Set(['about', 'experience', 'connect']);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDarkTone = DARK_SECTIONS.has(activeSection);

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 36);

      const scrollMarker = window.scrollY + Math.min(window.innerHeight * 0.35, 260);
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto transition-all duration-500 flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full border ${
          scrolled || mobileMenuOpen
            ? isDarkTone
              ? 'bg-[#0C0D10]/88 backdrop-blur-xl border-white/12 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.75)] max-w-5xl text-[#F5F4F0]'
              : 'bg-[#F7F5F0]/88 backdrop-blur-xl border-[#121316]/10 shadow-[0_14px_38px_-18px_rgba(18,19,22,0.22)] max-w-5xl text-[#121316]'
            : 'bg-[#F7F5F0]/60 backdrop-blur-md border-[#121316]/[0.07] max-w-7xl text-[#121316]'
        }`}
      >
        {/* Editorial Brand Mark */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="flex items-center gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D95D39] rounded-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#D95D39]" />
          <span className="text-sm font-bold tracking-tight">
            <span className="hidden sm:inline">Abel Dan Wilson</span>
            <span className="sm:hidden">A.D.W</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors ${
                  isActive
                    ? isDarkTone
                      ? 'text-white'
                      : 'text-[#121316]'
                    : isDarkTone
                      ? 'text-neutral-400 hover:text-white'
                      : 'text-[#52555E] hover:text-[#121316]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="editorial-nav-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    className={`absolute inset-0 rounded-full -z-10 ${
                      isDarkTone
                        ? 'bg-white/12 border border-white/12'
                        : 'bg-[#121316]/[0.07] border border-[#121316]/[0.08]'
                    }`}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Action + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#connect"
            className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 shrink-0 ${
              isDarkTone
                ? 'bg-[#F5F4F0] text-[#0C0D10] hover:bg-[#D95D39] hover:text-white'
                : 'bg-[#121316] text-[#F7F5F0] hover:bg-[#D95D39] hover:text-white'
            }`}
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
              isDarkTone
                ? 'bg-white/8 border-white/12 text-white hover:bg-white/15'
                : 'bg-[#121316]/[0.05] border-[#121316]/12 text-[#121316] hover:bg-[#121316]/10'
            }`}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:hidden mt-2.5 mx-auto max-w-5xl rounded-3xl border shadow-2xl p-4 backdrop-blur-2xl ${
              isDarkTone
                ? 'bg-[#0C0D10]/96 border-white/12 text-[#F5F4F0]'
                : 'bg-[#F7F5F0]/96 border-[#121316]/12 text-[#121316]'
            }`}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                      isActive
                        ? 'bg-[#D95D39]/14 text-[#D95D39] border border-[#D95D39]/30'
                        : isDarkTone
                          ? 'text-neutral-300 hover:bg-white/8 hover:text-white border border-transparent'
                          : 'text-[#52555E] hover:bg-[#121316]/[0.05] hover:text-[#121316] border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39]" />
                    )}
                  </a>
                );
              })}
            </div>

            <div
              className={`mt-3 pt-3 border-t sm:hidden ${
                isDarkTone ? 'border-white/10' : 'border-[#121316]/10'
              }`}
            >
              <a
                href="#connect"
                onClick={handleNavClick}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-[#D95D39] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#c54e2b] transition-colors"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
