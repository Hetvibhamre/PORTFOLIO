import { Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-obsidian-950/70">
      <div className="section-container py-10 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-base font-semibold text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-obsidian-800 text-xs font-bold">
                <span className="text-signal">{PERSONAL_INFO.initials}</span>
              </span>
              {PERSONAL_INFO.displayName}
            </a>
            <p className="mt-2 max-w-md text-sm text-slate-400">
              Software Developer · AI Enthusiast · UI/UX Designer · Frontend Developer
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
            {NAV_ITEMS.filter((item) =>
              ['about', 'expertise', 'projects', 'education', 'contact'].includes(item.id)
            ).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-violet-400/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-blue-400/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Send email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.fullName}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-slate-500">
            Built with React, TypeScript, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
