import { ArrowUp, Linkedin, Mail, Phone } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';
import MagneticButton from './MagneticButton';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#ff2a4b]/15 bg-[#050102] pt-20 pb-10">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#4a0815]/30 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/8 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#ff4d6d]">
              {PROFILE.location}
            </p>
            <h2 className="mt-3 font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-white sm:text-7xl">
              RAJARAJAN <span className="text-crimson-gradient">PL</span>
            </h2>
          </div>

          <MagneticButton
            as="button"
            onClick={scrollToTop}
            ariaLabel="Back to top"
            className="flex h-14 w-14 items-center justify-center rounded-full border border-[#ff2a4b]/45 bg-[#e11d48]/15 text-white shadow-[0_0_24px_rgba(225,29,72,0.28)] transition-all hover:bg-[#e11d48]"
          >
            <ArrowUp className="h-5 w-5" />
          </MagneticButton>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b7a0a6] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#eadde0] transition-colors hover:border-[#ff2a4b] hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#eadde0] transition-colors hover:border-[#ff2a4b] hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`tel:${PROFILE.phoneHref}`}
              aria-label="Phone"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#eadde0] transition-colors hover:border-[#ff2a4b] hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="mt-8 text-center font-mono text-[11px] text-[#7d646b] sm:text-left">
          © {new Date().getFullYear()} RAJARAJAN PL. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
