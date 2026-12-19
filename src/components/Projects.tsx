import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ACCENT_STYLES } from '../lib/accents';
import { SectionHeading } from './ui/SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          index="04"
          eyebrow="Featured Work"
          title="Selected projects across"
          highlight="code, mobile & AI."
          description="Practical applications built end-to-end — spanning full-stack web platforms, Android systems, and computer vision decision support."
        />

        <div className="grid gap-7 lg:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, index) => {
            const accent = ACCENT_STYLES[project.accent];

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className={`glass-surface group relative flex h-full flex-col overflow-hidden rounded-3xl transition-colors duration-300 ${accent.borderHover}`}
              >
                {/* Project visual artwork */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-obsidian-950">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  {/* Subtle gradient overlay so artwork blends smoothly into card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-900/90 via-obsidian-900/20 to-transparent"
                  />

                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-950/75 px-3 py-1 backdrop-blur-md">
                    <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-200">
                      {project.category}
                    </span>
                  </div>

                  <span className="absolute right-4 top-4 rounded-full border border-white/12 bg-obsidian-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                    {project.index}
                  </span>
                </div>

                {/* Content body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold leading-snug text-white sm:text-[1.4rem]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.75] text-slate-300 sm:text-[0.9375rem]">
                    {project.description}
                  </p>

                  {/* Key workflow tags */}
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
                    {project.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400"
                      >
                        <span className={`h-1 w-1 rounded-full ${accent.dot}`} />
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <ul
                    aria-label={`Technologies used in ${project.title}`}
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Footer CTA aligned at bottom */}
                  <div className="mt-auto pt-6">
                    <div className="flex items-center justify-between border-t border-white/[0.07] pt-5">
                      <span className="font-mono text-[11px] text-slate-500">
                        Source Repository
                      </span>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition duration-200 hover:-translate-y-0.5 sm:text-[0.8125rem] ${accent.badge} hover:text-white`}
                      >
                        <Github className="h-3.5 w-3.5" />
                        View on GitHub
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
