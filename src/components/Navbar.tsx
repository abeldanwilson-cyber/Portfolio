import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AURA_PROJECT, NAV_ITEMS } from '../data/portfolioData';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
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
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-4 sm:top-5 left-0 right-0 z-50 px-4 sm:px-6"
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto transition-all duration-500 flex items-center justify-between px-5 sm:px-6 py-3 rounded-full ${
          scrolled || mobileMenuOpen
            ? 'bg-neutral-900/85 backdrop-blur-xl border border-white/10 shadow-[0_16px_48px_-16px_rgba(0,0,0,0.9)] max-w-5xl'
            : 'bg-neutral-950/30 backdrop-blur-md border border-white/[0.06] max-w-7xl'
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="text-base sm:text-lg font-extrabold tracking-tight flex items-center gap-0.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
        >
          <span className="text-white">A.</span>
          <span className="text-accent">D.W</span>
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
                className={`relative px-3.5 py-2 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-neutral-400 hover:text-neutral-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/10 -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={AURA_PROJECT.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent text-neutral-950 text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-amber-400 transition-colors shrink-0"
          >
            <span>Try AURA</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-neutral-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-3 mx-auto max-w-5xl rounded-3xl bg-neutral-900/95 backdrop-blur-2xl border border-white/10 shadow-2xl p-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                        : 'text-neutral-300 hover:bg-white/[0.05] hover:text-white border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-white/[0.08] sm:hidden">
              <a
                href={AURA_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleNavClick}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl bg-accent text-neutral-950 text-xs font-bold uppercase tracking-[0.14em] hover:bg-amber-400 transition-colors"
              >
                <span>Try AURA</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
