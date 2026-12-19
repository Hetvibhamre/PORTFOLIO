import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

const roleDotColors = [
  'bg-blue-400',
  'bg-cyan-400',
  'bg-violet-400',
  'bg-indigo-400',
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-x-clip pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-32"
    >
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-obsidian-800/75 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-300">
                {PERSONAL_INFO.fullName}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-[2.25rem] font-semibold leading-[1.09] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.45rem] xl:text-[3.75rem]"
            >
              Building{' '}
              <span className="text-signal">Intelligent Experiences</span>{' '}
              Through Code &amp; Design.
            </motion.h1>

            {/* Equal-weight role matrix */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 flex flex-wrap gap-2.5"
              aria-label="Professional roles"
            >
              {PERSONAL_INFO.roles.map((role, index) => (
                <span
                  key={role}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.035] px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm sm:text-[0.8125rem]"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${roleDotColors[index % roleDotColors.length]}`}
                  />
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-[1.75] text-slate-400 sm:text-[1.0625rem]"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Primary & secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-glow-blue transition duration-300 hover:-translate-y-0.5 hover:shadow-glow-cyan"
              >
                View My Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-white/[0.08]"
              >
                <Mail className="h-4 w-4 text-violet-300" />
                Let&apos;s Connect
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/[0.08] px-5 py-3 text-sm font-semibold text-cyan-200 backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-500/[0.14] hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </motion.div>

            {/* Social profiles */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                Profiles
              </span>
              <span className="h-px w-8 bg-white/10" />
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Hetvi Bhamre on GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-violet-400/45 hover:bg-violet-500/10 hover:text-white"
                >
                  <Github className="h-[18px] w-[18px]" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Hetvi Bhamre on LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-blue-500/10 hover:text-white"
                >
                  <Linkedin className="h-[18px] w-[18px]" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right portrait showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto w-full max-w-[22rem] sm:max-w-[24rem] lg:col-span-5 lg:max-w-[26rem]"
          >
            <div className="relative">
              {/* Soft tri-tone backdrop halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-violet-500/25 via-blue-500/15 to-cyan-400/25 opacity-70 blur-2xl"
              />

              {/* Subtle offset frame line */}
              <div
                aria-hidden="true"
                className="absolute -right-2.5 -top-2.5 bottom-4 left-4 rounded-[1.75rem] border border-white/[0.08] bg-gradient-to-br from-violet-500/[0.06] to-cyan-500/[0.04]"
              />

              {/* Main portrait card */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-obsidian-800/80 p-2.5 shadow-glass backdrop-blur-xl">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-obsidian-950">
                  <img
                    src={PERSONAL_INFO.photoUrl}
                    alt={PERSONAL_INFO.photoAlt}
                    className="h-full w-full object-cover object-[50%_72%] transition duration-700 hover:scale-[1.03]"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Gentle bottom vignette to integrate photograph seamlessly into dark theme */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian-950/85 via-obsidian-950/25 to-transparent"
                  />

                  <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between rounded-xl border border-white/12 bg-obsidian-900/70 px-3.5 py-2.5 backdrop-blur-md">
                    <div>
                      <p className="font-display text-sm font-semibold leading-tight text-white">
                        {PERSONAL_INFO.displayName}
                      </p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-300/90">
                        B.Tech IT · NMIMS
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-violet-400 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
