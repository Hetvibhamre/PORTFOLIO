import { motion } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { ACCENT_STYLES } from '../lib/accents';
import { SectionHeading } from './ui/SectionHeading';

export function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic foundation in"
          highlight="technology & science."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical timeline connector */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[1.15rem] top-4 hidden w-px bg-gradient-to-b from-violet-400/50 via-blue-400/40 to-cyan-400/30 sm:block"
          />

          <div className="space-y-6">
            {EDUCATION.map((item, index) => {
              const accent = ACCENT_STYLES[item.accent];

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative sm:pl-14"
                >
                  {/* Timeline node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-[0.55rem] top-8 hidden h-5 w-5 items-center justify-center rounded-full border border-obsidian-900 bg-obsidian-800 ring-2 sm:flex ${accent.ring}`}
                  >
                    <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                  </div>

                  <div
                    className={`glass-surface glass-surface-hover relative overflow-hidden rounded-3xl p-6 sm:p-7 ${accent.borderHover}`}
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-4 sm:items-center sm:gap-5">
                        {item.logo ? (
                          /* White padded container preserves the original NMIMS logo ratio without distortion or cropping */
                          <div className="flex h-20 w-[4.75rem] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 bg-white p-2 shadow-md sm:h-24 sm:w-[5.5rem] sm:p-2.5">
                            <img
                              src={item.logo}
                              alt={item.logoAlt ?? `${item.institution} logo`}
                              className="h-full w-full object-contain"
                              loading="lazy"
                              decoding="async"
                            />
                          </div>
                        ) : (
                          <div
                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${accent.iconBox}`}
                          >
                            <GraduationCap className="h-5 w-5" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <h3 className="font-display text-lg font-semibold leading-snug text-white sm:text-xl">
                            {item.institution}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-slate-300 sm:text-[0.95rem]">
                            {item.qualification}
                          </p>
                          <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                            <span className="inline-flex items-center gap-1.5 font-mono">
                              <Calendar className="h-3.5 w-3.5 text-slate-500" />
                              {item.duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Score badge */}
                      <div
                        className={`inline-flex shrink-0 self-start rounded-2xl border px-4 py-2.5 sm:self-center ${accent.badge}`}
                      >
                        <div className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-0.5">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-80">
                            {item.scoreLabel}
                          </span>
                          <span className="font-display text-lg font-semibold text-white">
                            {item.scoreValue}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
