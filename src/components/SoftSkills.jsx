import { motion } from 'framer-motion';
import { Clock, Compass, Languages, Lightbulb, Target, Users, Zap } from 'lucide-react';
import { LANGUAGES_KNOWN, PROFILE, SOFT_SKILLS } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  Users,
  Lightbulb,
  Clock,
  Compass,
  Zap,
};

export default function SoftSkills() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          kicker="Personal Strengths"
          title="Soft Skills &"
          accent="Direction."
          subtitle="Interpersonal strengths, languages, and the career objective guiding my next chapter."
        />

        {/* Soft Skills cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {SOFT_SKILLS.map((skill, idx) => {
            const Icon = ICON_MAP[skill.icon] || Zap;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
              >
                <SpotlightCard className="h-full rounded-3xl p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#ff2a4b]/30 bg-gradient-to-br from-[#e11d48]/20 to-[#3a0712] text-[#ff4d6d]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-base font-bold leading-snug text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#b7a0a6]">
                    {skill.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Languages Known + Career Objective Banner */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4"
          >
            <SpotlightCard className="flex h-full flex-col justify-center rounded-3xl p-7">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.24em] text-[#ff4d6d]">
                <Languages className="h-4 w-4" />
                Languages Known
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3.5">
                {LANGUAGES_KNOWN.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-2xl border border-white/10 bg-[#0b0205]/75 p-4 text-center"
                  >
                    <p className="font-display text-2xl font-extrabold text-crimson-gradient">
                      {lang.script}
                    </p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-white">
                      {lang.name}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-8"
          >
            <SpotlightCard className="flex h-full flex-col justify-center rounded-3xl border-[#ff2a4b]/25 p-7 sm:p-9">
              <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.24em] text-[#ff4d6d]">
                <Target className="h-4 w-4" />
                Career Objective
              </div>
              <p className="mt-4 text-lg leading-relaxed text-[#f5ebed] sm:text-xl">
                &ldquo;{PROFILE.careerObjective}&rdquo;
              </p>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
