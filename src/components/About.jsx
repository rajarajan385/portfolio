import { motion } from 'framer-motion';
import { Compass, GraduationCap, MapPin, Sparkles, Target } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import ProfilePortrait from './ProfilePortrait';
import SpotlightCard from './SpotlightCard';

export default function About() {
  const marqueeItems = [
    'PYTHON',
    'HTML',
    'CSS',
    'XML',
    'JAVA',
    'FIREBASE DATABASE',
    'FRONT-END DEVELOPMENT',
    'BACK-END INTEGRATION',
    '6G WIRELESS NETWORKS',
  ];

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle burgundy marquee ticker separating Hero & About */}
      <div className="mb-20 overflow-hidden border-y border-[#ff2a4b]/15 bg-[#130307]/75 py-4 backdrop-blur-sm md:mb-24">
        <div className="animate-marquee flex items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10">
              <span className="font-display text-sm font-bold tracking-[0.22em] text-[#eadde0]/85 md:text-base">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff2a4b] shadow-[0_0_10px_#ff2a4b]" />
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          kicker="About Me"
          title="Grounded In"
          accent="Code & Curiosity."
          subtitle="An overview of my academic journey, technical focus, and aspiration as a software developer."
        />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Portrait + Quick Profile Details */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-md lg:col-span-5"
          >
            <ProfilePortrait aspectClass="aspect-[4/5]" showBadge={false} />

            <div className="mt-5 grid grid-cols-2 gap-3.5">
              <div className="glass-panel rounded-2xl p-4">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff4d6d]">
                  <MapPin className="h-3.5 w-3.5" />
                  Location
                </p>
                <p className="mt-1.5 text-sm font-medium text-white">Coimbatore, TN</p>
              </div>
              <div className="glass-panel rounded-2xl p-4">
                <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff4d6d]">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Program
                </p>
                <p className="mt-1.5 text-sm font-medium text-white">MCA (2025–2027)</p>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Structured Cards */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
            >
              <SpotlightCard className="rounded-3xl p-7 sm:p-9">
                <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-[#ff4d6d]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Professional Introduction
                </div>
                <p className="text-lg leading-relaxed text-[#f2e8ea] sm:text-[1.22rem]">
                  &ldquo;{PROFILE.intro}&rdquo;
                </p>
              </SpotlightCard>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2">
              {/* Educational Background */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.08 }}
              >
                <SpotlightCard className="h-full rounded-3xl p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ff2a4b]/30 bg-[#e11d48]/15 text-[#ff4d6d]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Educational Background
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {EDUCATION.slice(0, 2).map((edu) => (
                      <li key={edu.id} className="border-l border-[#ff2a4b]/40 pl-3.5">
                        <p className="text-sm font-semibold text-white">{edu.degree}</p>
                        <p className="mt-0.5 text-xs text-[#c7b4b9]">{edu.institution}</p>
                        <p className="mt-1 font-mono text-[11px] text-[#ff6b81]">
                          {edu.period}
                          {edu.badge ? ` · ${edu.badge}` : ''}
                        </p>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>

              {/* Technical Interests */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.14 }}
              >
                <SpotlightCard className="h-full rounded-3xl p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ff2a4b]/30 bg-[#e11d48]/15 text-[#ff4d6d]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Technical Interests
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {PROFILE.technicalInterests.map((interest) => (
                      <span
                        key={interest}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 font-mono text-[11px] text-[#eadde0] transition-colors hover:border-[#ff2a4b]/50 hover:bg-[#e11d48]/15 hover:text-white"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            </div>

            {/* Career Objective */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              <SpotlightCard className="rounded-3xl p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#ff2a4b]/40 bg-gradient-to-br from-[#e11d48]/25 to-[#4f0816] text-[#ff4d6d]">
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Career Objective
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#d7c6ca] sm:text-base">
                      {PROFILE.careerObjective}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
