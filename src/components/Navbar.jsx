import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div
            className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
              scrolled
                ? 'border border-[#ff2a4b]/20 bg-[#0d0306]/82 shadow-[0_18px_45px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl'
                : 'border border-white/8 bg-[#0b0205]/45 backdrop-blur-md'
            }`}
          >
            {/* Brand Wordmark */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="group flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ff2a4b]/50 bg-gradient-to-br from-[#e11d48]/30 to-[#3d0814] font-display text-xs font-extrabold text-white shadow-[0_0_16px_rgba(225,29,72,0.35)] transition-transform duration-300 group-hover:scale-105">
                RP
              </span>
              <span className="font-display text-sm font-bold tracking-[0.06em] text-white sm:text-base">
                RAJARAJAN<span className="text-[#ff2a4b]">.</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`relative rounded-full px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-white' : 'text-[#c7b4b9] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#ff2a4b]/40 bg-[#e11d48]/20 shadow-[0_0_20px_rgba(225,29,72,0.28)]"
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right action + Mobile trigger */}
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="hidden items-center gap-1.5 rounded-full border border-[#ff2a4b]/45 bg-[#e11d48]/15 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-all hover:bg-[#e11d48] hover:shadow-[0_0_24px_rgba(225,29,72,0.5)] sm:inline-flex"
              >
                Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#ff2a4b]/50 hover:bg-[#e11d48]/20 lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Hairline scroll progress bar */}
        <div className="pointer-events-none fixed inset-x-0 top-0 h-[2px] bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-[#7f0d22] via-[#e11d48] to-[#ff4d6d] shadow-[0_0_12px_rgba(255,42,75,0.85)] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Fullscreen Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#070204]/96 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(225,29,72,0.2),transparent_50%)]" />

            <nav className="relative z-10 flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => {
                const isActive = activeId === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.045, duration: 0.35 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`flex items-center justify-between border-b border-white/8 py-4 font-display text-3xl font-bold tracking-tight transition-colors ${
                      isActive ? 'text-[#ff3b5c]' : 'text-white hover:text-[#ff3b5c]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-[#8b7178]">0{i + 1}</span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="relative z-10 flex flex-col gap-4">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b50f2e] via-[#e11d48] to-[#ff2a4b] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-white shadow-[0_0_25px_rgba(225,29,72,0.45)]"
              >
                Download Resume
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-[#c7b4b9]">
                {PROFILE.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
