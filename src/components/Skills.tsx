import { motion } from 'framer-motion';
import {
  Cpu,
  Database,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { ACCENT_STYLES } from '../lib/accents';
import { SectionHeading } from './ui/SectionHeading';

const CATEGORY_ICONS = {
  languages: Terminal,
  frontend: Layers,
  backend: Server,
  databases: Database,
  'ai-ml': Cpu,
  tools: Wrench,
} as const;

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          index="03"
          eyebrow="Technical Skills"
          title="A cohesive toolkit built for"
          highlight="modern products."
          description="Organized across languages, frontend, backend, databases, AI & machine learning, and the platforms I use every day."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ??
              Terminal;
            const accent = ACCENT_STYLES[category.accent];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`glass-surface glass-surface-hover group relative flex flex-col rounded-2xl p-6 ${accent.borderHover}`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${accent.iconBox}`}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
