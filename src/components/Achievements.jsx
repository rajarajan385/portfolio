import { motion } from 'framer-motion';
import { Award, Cpu, FolderCheck, Presentation, Radio } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  FolderCheck,
  Presentation,
  Cpu,
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute right-[-8%] top-20 h-[460px] w-[460px] rounded-full bg-[#e11d48]/14 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          kicker="Recognition & Milestones"
          title="Key"
          accent="Achievements."
          subtitle="Academic presentations, completed project work, and practical milestones in software development."
        />

        {/* Featured International Conference Paper Presentation */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <SpotlightCard className="relative rounded-[2rem] border-[#ff2a4b]/30 p-7 sm:p-10 lg:p-12">
            {/* Subtle concentric wireless signal rings */}
            <div className="pointer-events-none absolute -right-24 -top-24 hidden h-80 w-80 items-center justify-center md:flex">
              <div className="absolute h-80 w-80 rounded-full border border-[#ff2a4b]/15" />
              <div className="absolute h-56 w-56 rounded-full border border-[#ff2a4b]/20" />
              <div className="absolute h-32 w-32 rounded-full border border-[#ff2a4b]/30 bg-[#e11d48]/10" />
              <Radio className="h-10 w-10 text-[#ff4d6d]/60" />
            </div>

            <div className="relative z-10 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#ff2a4b]/45 bg-[#e11d48]/18 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#ff8a9d]">
                <Award className="h-3.5 w-3.5" />
                {ACHIEVEMENTS.featured.eyebrow}
              </div>

              <h3 className="mt-6 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
                &ldquo;{ACHIEVEMENTS.featured.title}&rdquo;
              </h3>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#d7c6ca] sm:text-lg">
                {ACHIEVEMENTS.featured.description}
              </p>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Additional Achievements Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.additional.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Award;
            return (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
              >
                <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff2a4b]/35 bg-[#e11d48]/15 text-[#ff4d6d]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#8b7178]">{item.index}</span>
                  </div>
                  <h4 className="mt-6 font-display text-xl font-bold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c7b4b9]">
                    {item.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
