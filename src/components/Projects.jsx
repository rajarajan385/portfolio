import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Database,
  Layers,
  Smartphone,
  Sprout,
  X,
} from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolio';
import SectionHeading from './SectionHeading';
import SpotlightCard from './SpotlightCard';
import MagneticButton from './MagneticButton';

export default function Projects() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="projects" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full bg-[#e11d48]/14 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          kicker="Featured Work"
          title="Signature"
          accent="Project."
          subtitle="Hands-on academic application development combining structured UI workflows with Firebase Database integration."
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              {/* Left: Conceptual Project Preview Placeholder */}
              <div className="lg:col-span-6">
                <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#ff2a4b]/25 bg-gradient-to-br from-[#23060e] via-[#100307] to-[#060203] p-6 sm:p-8">
                  {/* Animated subtle grid & glow */}
                  <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
                  <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#e11d48]/28 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                  <div className="pointer-events-none absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-[#7f0d22]/40 blur-3xl" />

                  {/* Placeholder indicator pill */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0205]/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e8d5d9] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff2a4b]" />
                      Project Preview Placeholder
                    </span>
                    <span className="rounded-full border border-[#ff2a4b]/35 bg-[#e11d48]/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#ff8a9d]">
                      {FEATURED_PROJECT.year}
                    </span>
                  </div>

                  {/* Stylized conceptual architecture diagram */}
                  <div className="relative z-10 mt-8 flex h-[calc(100%-3rem)] flex-col items-center justify-center">
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#ff2a4b]/50 bg-gradient-to-br from-[#e11d48]/30 to-[#3a0712] text-white shadow-[0_0_45px_rgba(225,29,72,0.4)]"
                    >
                      <Sprout className="h-9 w-9 text-[#ff6b81]" strokeWidth={1.6} />
                    </motion.div>

                    <p className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                      AGRI<span className="text-[#ff3b5c]">-</span>INFO
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#c7b4b9]">
                      Conceptual Preview Frame
                    </p>

                    {/* Minimal 3-layer stack flow */}
                    <div className="mt-7 grid w-full max-w-sm grid-cols-3 gap-2.5">
                      {[
                        { label: 'UI Layer', tech: 'XML', icon: Smartphone },
                        { label: 'Logic', tech: 'Java', icon: Layers },
                        { label: 'Backend', tech: 'Firebase', icon: Database },
                      ].map(({ label, tech, icon: Icon }) => (
                        <div
                          key={label}
                          className="rounded-2xl border border-white/10 bg-[#0b0205]/80 p-3 text-center backdrop-blur-md transition-colors group-hover:border-[#ff2a4b]/35"
                        >
                          <Icon className="mx-auto h-4 w-4 text-[#ff4d6d]" />
                          <p className="mt-1.5 font-display text-xs font-bold text-white">{tech}</p>
                          <p className="font-mono text-[9px] uppercase tracking-wider text-[#9d8389]">
                            {label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Project Details */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-[#ff2a4b]/40 bg-[#e11d48]/15 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#ff6b81]">
                    {FEATURED_PROJECT.role}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 font-mono text-[11px] text-[#eadde0]">
                    <Calendar className="h-3.5 w-3.5 text-[#ff4d6d]" />
                    Completed in {FEATURED_PROJECT.duration}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {FEATURED_PROJECT.name}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ff4d6d]">
                  {FEATURED_PROJECT.category}
                </p>

                <p className="mt-5 text-base leading-relaxed text-[#d7c6ca]">
                  {FEATURED_PROJECT.description}
                </p>

                {/* Tech Badges */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {FEATURED_PROJECT.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#ff2a4b]/35 bg-[#1f060d] px-4 py-1.5 font-mono text-xs font-medium text-white shadow-[0_0_16px_rgba(225,29,72,0.16)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Highlights Grid */}
                <div className="mt-7">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#a68c92]">
                    Project Highlights
                  </p>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {FEATURED_PROJECT.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#f0e4e7]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff3b5c]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action button */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton
                    as="button"
                    onClick={() => setModalOpen(true)}
                    className="btn-sheen glow-crimson-sm inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#a80f2c] via-[#e11d48] to-[#ff2a4b] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:brightness-110"
                  >
                    View Workflow Breakdown
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                  <span className="font-mono text-[11px] text-[#9d8389]">
                    {FEATURED_PROJECT.institution}
                  </span>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Interactive Workflow Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                aria-label="Close project workflow modal"
                onClick={() => setModalOpen(false)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#ff2a4b] hover:bg-[#e11d48]/20"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#ff4d6d]">
                Workflow & Contributions
              </p>
              <h4 className="mt-2 font-display text-3xl font-extrabold text-white">
                {FEATURED_PROJECT.name}
              </h4>
              <p className="mt-1 text-sm text-[#c7b4b9]">
                {FEATURED_PROJECT.institution} · {FEATURED_PROJECT.year} · Completed in{' '}
                {FEATURED_PROJECT.duration}
              </p>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {FEATURED_PROJECT.workflowPhases.map((phase) => (
                  <div
                    key={phase.step}
                    className="rounded-2xl border border-white/10 bg-[#0b0205]/80 p-4"
                  >
                    <span className="font-mono text-[11px] text-[#ff4d6d]">
                      Phase {phase.step}
                    </span>
                    <h5 className="mt-1 font-display text-base font-bold text-white">
                      {phase.title}
                    </h5>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#c7b4b9]">
                      {phase.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 font-mono text-[11px] text-[#9d8389]">
                Note: Replace the conceptual preview frame with actual project screenshots anytime.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
