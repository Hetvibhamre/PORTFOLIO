import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  MonitorSmartphone,
  PenTool,
} from 'lucide-react';
import { EXPERTISE_AREAS } from '../data/portfolio';
import { ACCENT_STYLES } from '../lib/accents';
import { SectionHeading } from './ui/SectionHeading';

const ICONS = {
  'software-development': Code2,
  'artificial-intelligence': BrainCircuit,
  'ui-ux-design': PenTool,
  'frontend-development': MonitorSmartphone,
} as const;

export function Expertise() {
  return (
    <section id="expertise" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          index="02"
          eyebrow="Expertise"
          title="Four core disciplines,"
          highlight="equal craft."
          description="Focused across backend engineering, applied AI, human-centered UI/UX design, and responsive frontend development."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EXPERTISE_AREAS.map((area, index) => {
            const Icon =
              ICONS[area.id as keyof typeof ICONS] ?? Code2;
            const accent = ACCENT_STYLES[area.accent];

            return (
              <motion.article
                key={area.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className={`glass-surface group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-colors duration-300 sm:p-8 ${accent.borderHover}`}
              >
                {/* Unique soft top-corner gradient aura per discipline */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${accent.glow} opacity-80 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
                />

                {/* Subtle top edge highlight line */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent.line}`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accent.iconBox} transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs tracking-[0.2em] text-slate-500">
                    {area.index}
                  </span>
                </div>

                <h3 className="relative mt-6 font-display text-2xl font-semibold text-white">
                  {area.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-slate-400">
                  {area.subtitle}
                </p>

                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {area.skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${accent.badge}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
