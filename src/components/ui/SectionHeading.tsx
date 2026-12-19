import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 sm:mb-14 lg:mb-16 ${isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="text-cyan-300">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-violet-400/70 via-blue-400/50 to-transparent" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
        {title}{' '}
        {highlight && <span className="text-signal">{highlight}</span>}
      </h2>

      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-[1.0625rem]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
