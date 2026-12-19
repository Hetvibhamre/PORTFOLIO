import { motion } from 'framer-motion';
import { Award, BadgeCheck, Sparkles, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolio';
import { ACCENT_STYLES } from '../lib/accents';
import type { AchievementItem } from '../types/portfolio';
import { SectionHeading } from './ui/SectionHeading';

const TYPE_ICONS: Record<AchievementItem['type'], typeof Award> = {
  Hackathon: Trophy,
  Badge: BadgeCheck,
  Workshop: Sparkles,
  Certification: Award,
};

export function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          index="06"
          eyebrow="Achievements & Certifications"
          title="Continuous learning &"
          highlight="recognition."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = TYPE_ICONS[item.type];
            const accent = ACCENT_STYLES[item.accent];
            const isHackathonWinner = item.id === 'intra-college-winner';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className={`glass-surface glass-surface-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 ${accent.borderHover} ${
                  isHackathonWinner ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br ${accent.glow} opacity-50 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.iconBox}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${accent.badge}`}
                  >
                    {item.type}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-[1.05rem] font-semibold leading-snug text-white">
                  {item.title}
                </h3>

                <p className="relative mt-auto pt-3 text-xs font-medium text-slate-400">
                  {item.issuer}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
