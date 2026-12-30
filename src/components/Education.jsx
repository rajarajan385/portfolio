import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef(null);
  const beamRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !beamRef.current || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        beamRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="education" ref={sectionRef} className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          kicker="Academic Journey"
          title="Education"
          accent="Timeline."
          subtitle="My academic foundation across computer applications, computer science, and higher secondary education."
          align="center"
        />

        <div className="relative mx-auto mt-10 max-w-4xl">
          {/* Base timeline rail */}
          <div className="absolute bottom-0 left-5 top-0 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          {/* Scroll-animated glowing crimson beam */}
          <div
            ref={beamRef}
            className="absolute bottom-0 left-5 top-0 w-[2px] origin-top bg-gradient-to-b from-[#ff2a4b] via-[#e11d48] to-[#7f0d22] shadow-[0_0_16px_rgba(255,42,75,0.8)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {EDUCATION.map((item, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative grid items-center md:grid-cols-2 md:gap-12"
                >
                  {/* Glowing timeline node */}
                  <div className="absolute left-5 top-8 z-20 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#ff2a4b] bg-[#0d0306] shadow-[0_0_18px_rgba(255,42,75,0.85)] md:left-1/2 md:top-1/2 md:-translate-y-1/2">
                    <span className="h-2 w-2 rounded-full bg-[#ff4d6d]" />
                  </div>

                  {/* Card wrapper positioned alternating on desktop */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -28 : 28 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`pl-14 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
                    }`}
                  >
                    <SpotlightCard className="rounded-3xl p-6 sm:p-7">
                      <div
                        className={`flex flex-wrap items-center gap-2.5 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff2a4b]/35 bg-[#e11d48]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#ff6b81]">
                          <GraduationCap className="h-3.5 w-3.5" />
                          {item.period}
                        </span>
                        {item.badge && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[11px] font-semibold text-white">
                            <Award className="h-3.5 w-3.5 text-[#ff4d6d]" />
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                        {item.degree}
                      </h3>
                      <p className="mt-2 text-sm font-medium text-[#eadde0]">
                        {item.institution}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#b7a0a6]">
                        {item.detail}
                      </p>
                    </SpotlightCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
