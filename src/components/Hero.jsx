import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Download, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import MagneticButton from './MagneticButton';
import ProfilePortrait from './ProfilePortrait';

export default function Hero({ ready }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ready) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 38,
        opacity: 0,
        duration: 0.9,
        stagger: 0.09,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-16"
    >
      {/* Dramatic dark burgundy volumetric lighting */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float-slow absolute -left-32 -top-24 h-[520px] w-[520px] rounded-full bg-[#7f0d22]/40 blur-[130px]" />
        <div className="animate-float-reverse absolute -right-24 top-1/4 h-[560px] w-[560px] rounded-full bg-[#e11d48]/22 blur-[140px]" />
        <div className="absolute bottom-[-18%] left-1/2 h-[380px] w-[820px] -translate-x-1/2 rounded-full bg-[#580818]/45 blur-[130px]" />
        <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_50%_40%,black_25%,transparent_78%)]" />
      </div>

      {/* Subtle oversized background ghost wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-6 select-none overflow-hidden text-center"
      >
        <p className="whitespace-nowrap font-display text-[17vw] font-extrabold leading-none tracking-[-0.06em] text-white/[0.022]">
          DEVELOPER
        </p>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <div className="hero-stagger mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#ff2a4b]/30 bg-[#1a050b]/80 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff2a4b] shadow-[0_0_12px_#ff2a4b]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#f0d8dd]">
                {PROFILE.subtitle}
              </span>
            </div>

            <div className="hero-stagger overflow-hidden">
              <h1 className="font-display text-[2.95rem] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-white sm:text-7xl xl:text-[5.5rem]">
                RAJARAJAN{' '}
                <span className="text-crimson-gradient inline-block">PL</span>
              </h1>
            </div>

            <p className="hero-stagger mt-5 font-mono text-xs font-medium uppercase tracking-[0.34em] text-[#ff4d6d] sm:text-sm">
              {PROFILE.role}
            </p>

            <p className="hero-stagger mt-6 max-w-xl text-xl font-light leading-snug text-[#f5ebed] sm:text-2xl md:text-[1.75rem]">
              &ldquo;{PROFILE.tagline}&rdquo;
            </p>

            <p className="hero-stagger mt-4 flex items-center gap-2 font-mono text-xs text-[#c7b4b9]">
              <MapPin className="h-3.5 w-3.5 text-[#ff2a4b]" />
              {PROFILE.location}
            </p>

            {/* Primary CTA Buttons */}
            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                as="a"
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="btn-sheen glow-crimson inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#a80f2c] via-[#e11d48] to-[#ff2a4b] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-transform hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </MagneticButton>

              <MagneticButton
                as="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#ff2a4b]/40 bg-[#1a050b]/75 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all hover:border-[#ff2a4b] hover:bg-[#e11d48]/20"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 text-[#ff4d6d]" />
              </MagneticButton>

              <MagneticButton
                as="button"
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#eadde0] transition-all hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
              >
                Contact Me
              </MagneticButton>
            </div>

            {/* Social icon row */}
            <div className="hero-stagger mt-8 flex items-center gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#8b7178]">
                Connect
              </span>
              <span className="h-[1px] w-10 bg-white/12" />
              <MagneticButton
                as="a"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                ariaLabel="LinkedIn Profile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f5ebed] transition-all hover:border-[#ff2a4b] hover:bg-[#e11d48]/20 hover:text-white hover:shadow-[0_0_20px_rgba(225,29,72,0.4)]"
              >
                <Linkedin className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={`mailto:${PROFILE.email}`}
                ariaLabel="Send Email"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f5ebed] transition-all hover:border-[#ff2a4b] hover:bg-[#e11d48]/20 hover:text-white hover:shadow-[0_0_20px_rgba(225,29,72,0.4)]"
              >
                <Mail className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Right studio portrait frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[420px]"
          >
            {/* Outer ambient orbital ring */}
            <div className="pointer-events-none absolute -inset-4 rounded-[2rem] border border-[#ff2a4b]/15" />
            <div className="pointer-events-none absolute -inset-8 hidden rounded-[2.6rem] border border-dashed border-white/8 sm:block" />

            {/* Floating factual pill top-left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-4 top-10 z-30 hidden rounded-2xl border border-[#ff2a4b]/30 bg-[#120307]/90 px-4 py-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff4d6d]">
                Education
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-white">MCA · 2025–2027</p>
            </motion.div>

            {/* Floating factual pill bottom-right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 bottom-24 z-30 hidden rounded-2xl border border-white/12 bg-[#120307]/90 px-4 py-2.5 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c7b4b9]">
                Featured Build
              </p>
              <p className="mt-0.5 font-display text-sm font-bold text-white">AGRI-INFO · 56 Days</p>
            </motion.div>

            <ProfilePortrait aspectClass="aspect-[4/5]" showBadge />
          </motion.div>
        </div>

        {/* Scroll down indicator */}
        <motion.button
          type="button"
          onClick={() => scrollTo('about')}
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mx-auto mt-14 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#a68c92] transition-colors hover:text-white lg:mt-16"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#ff2a4b]/35 bg-[#1a050b]/70 text-[#ff4d6d]"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
}
