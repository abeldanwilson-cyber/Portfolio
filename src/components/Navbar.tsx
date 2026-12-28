import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const marker = window.scrollY + Math.min(window.innerHeight * 0.32, 240);
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= marker) {
          current = item.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F6F4EF]/94 backdrop-blur-md border-b border-[#141413]/12'
          : 'bg-[#F6F4EF] border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-6"
      >
        {/* Plain Authoritative Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="text-sm sm:text-[15px] font-semibold tracking-[-0.02em] text-[#141413] hover:text-[#0E7490] transition-colors shrink-0"
        >
          Abel Dan Wilson
        </a>

        {/* Clean Horizontal Text Links (No Floating Pill) */}
        <div className="hidden md:flex items-center gap-7 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 text-[13px] transition-colors ${
                  isActive
                    ? 'text-[#141413] font-medium'
                    : 'text-[#575652] hover:text-[#141413]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0E7490]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Minimal Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden text-xs font-medium tracking-wide text-[#141413] py-1.5 px-2 -mr-2"
        >
          {mobileOpen ? 'Close' : 'Menu'}
        </button>
      </nav>

      {/* Calm Editorial Mobile Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#F6F4EF] border-b border-[#141413]/12"
          >
            <div className="px-5 py-6 flex flex-col divide-y divide-[#141413]/10">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-3.5 text-base flex items-center justify-between transition-colors ${
                      isActive
                        ? 'text-[#0E7490] font-medium'
                        : 'text-[#141413]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="font-mono text-[11px] text-[#0E7490]">
                        Current
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
