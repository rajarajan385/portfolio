import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Braces,
  Briefcase,
  Code2,
  Database,
  FileCode2,
  FileSpreadsheet,
  Flame,
  GitMerge,
  Globe,
  Layers,
  Layout,
  Palette,
  Terminal,
  Workflow,
} from 'lucide-react';
import { SKILL_CATEGORIES, SKILL_GROUPS } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';

const ICON_MAP = {
  Terminal,
  Code2,
  Braces,
  Globe,
  FileCode2,
  Palette,
  Layers,
  Database,
  Flame,
  Briefcase,
  FileSpreadsheet,
  Workflow,
  Layout,
  GitMerge,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleGroups =
    activeCategory === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeCategory);

  return (
    <section id="skills" className="relative overflow-hidden py-24 md:py-32">
      {/* Background radial accent */}
      <div className="pointer-events-none absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-[#9b111e]/20 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            kicker="Technical Arsenal"
            title="Skills &"
            accent="Technologies."
            subtitle="Core languages, web markup tools, database integration, software, and development concepts I work with."
          />

          {/* Interactive category filter bar */}
          <div className="mb-14 flex flex-wrap gap-2 lg:mb-20">
            {SKILL_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'border-transparent text-white'
                      : 'border-white/10 bg-white/[0.03] text-[#c7b4b9] hover:border-[#ff2a4b]/35 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#ff2a4b]/60 bg-[#e11d48]/25 shadow-[0_0_22px_rgba(225,29,72,0.3)]"
                    />
                  )}
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Skill Dashboard Grid */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => {
              const GroupIcon = ICON_MAP[group.icon] || Code2;
              const isWide = group.id === 'web' && activeCategory === 'all';

              return (
                <motion.div
                  key={group.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={isWide ? 'md:col-span-2 lg:col-span-2' : ''}
                >
                  <SpotlightCard className="h-full rounded-3xl p-6 sm:p-7">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff2a4b]/35 bg-gradient-to-br from-[#e11d48]/25 to-[#3d0814] text-[#ff4d6d] shadow-[0_0_24px_rgba(225,29,72,0.2)]">
                          <GroupIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff4d6d]">
                            Category {group.index}
                          </p>
                          <h3 className="font-display text-xl font-bold text-white">
                            {group.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mb-6 text-sm leading-relaxed text-[#c7b4b9]">
                      {group.description}
                    </p>

                    <div
                      className={`grid gap-3 ${
                        isWide ? 'sm:grid-cols-3' : 'grid-cols-1'
                      }`}
                    >
                      {group.items.map((skill) => {
                        const ItemIcon = ICON_MAP[skill.icon] || Code2;
                        return (
                          <motion.div
                            key={skill.name}
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.2 }}
                            className="group/item flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0205]/70 p-4 transition-colors hover:border-[#ff2a4b]/45 hover:bg-[#1e060d]/85"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#ff6b81] transition-colors group-hover/item:border-[#ff2a4b]/50 group-hover/item:bg-[#e11d48]/20 group-hover/item:text-white">
                                <ItemIcon className="h-4 w-4" />
                              </div>
                              <span className="rounded-full border border-[#ff2a4b]/25 bg-[#e11d48]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#ff8a9d]">
                                {skill.tag}
                              </span>
                            </div>
                            <div className="mt-4">
                              <p className="font-display text-base font-bold text-white">
                                {skill.name}
                              </p>
                              <p className="mt-1 text-xs leading-relaxed text-[#b7a0a6]">
                                {skill.note}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
