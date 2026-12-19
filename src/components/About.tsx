import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Layout, Palette } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const PILLARS = [
  {
    title: 'Software Development',
    note: 'Structured logic, backend APIs & databases',
    icon: Code2,
    accent: 'text-blue-300 border-blue-400/25 bg-blue-500/10',
  },
  {
    title: 'Artificial Intelligence',
    note: 'Computer vision, OCR & practical AI systems',
    icon: BrainCircuit,
    accent: 'text-cyan-300 border-cyan-400/25 bg-cyan-500/10',
  },
  {
    title: 'UI/UX Design',
    note: 'Wireframes, prototyping & user-centric flows',
    icon: Palette,
    accent: 'text-violet-300 border-violet-400/25 bg-violet-500/10',
  },
  {
    title: 'Frontend Development',
    note: 'Responsive React, TypeScript & Tailwind interfaces',
    icon: Layout,
    accent: 'text-indigo-300 border-indigo-400/25 bg-indigo-500/10',
  },
];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Where engineering meets"
          highlight="intelligence & design."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial bio card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="glass-surface relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-violet-500/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl"
            />

            <div className="relative space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-violet-300">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                Multidisciplinary Profile
              </div>

              {PERSONAL_INFO.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-[1.8] text-slate-300 sm:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-300">
                  B.Tech – Information Technology
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-slate-300">
                  MPSTME, NMIMS University
                </span>
              </div>
            </div>
          </motion.div>

          {/* 4-pillar visual matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-surface glass-surface-hover flex items-center gap-4 rounded-2xl p-4 sm:p-5"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${pillar.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400 sm:text-[0.8125rem]">
                      {pillar.note}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
