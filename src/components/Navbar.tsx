import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Always highlight the last section (Contact) when scrolled near the bottom.
      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const probeY = scrollY + Math.min(viewportHeight * 0.35, 280);
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const sectionTop = el.getBoundingClientRect().top + scrollY;
        if (sectionTop <= probeY) {
          current = id;
        } else {
          break;
        }
      }

      setActiveId(current);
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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    setActiveId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-obsidian-900/75 py-3 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="section-container flex items-center justify-between gap-4">
        {/* Brand mark */}
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="group inline-flex shrink-0 items-center gap-3 focus-visible:outline-none"
          aria-label="Hetvi Adhikar Bhamre — Home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-obsidian-800/90 font-display text-sm font-bold text-white shadow-glass transition group-hover:border-cyan-400/50">
            <span className="text-signal">{PERSONAL_INFO.initials}</span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide text-slate-100 sm:inline">
            Hetvi <span className="text-slate-400 font-normal">Bhamre</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 rounded-full border border-white/[0.08] bg-obsidian-850/70 p-1.5 backdrop-blur-xl lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-gradient-to-r from-violet-500/25 via-blue-500/20 to-cyan-500/20"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-obsidian-800/80 text-slate-200 backdrop-blur-lg transition hover:border-violet-400/40 hover:text-white lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="section-container mt-3 lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="glass-surface grid grid-cols-2 gap-1.5 rounded-2xl p-3 sm:grid-cols-4"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-center text-sm font-medium transition ${
                      isActive
                        ? 'border border-cyan-400/30 bg-gradient-to-r from-violet-500/20 via-blue-500/15 to-cyan-500/20 text-white'
                        : 'border border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
