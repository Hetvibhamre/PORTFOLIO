import type { AccentTone } from '../types/portfolio';

export interface AccentStyle {
  text: string;
  dot: string;
  badge: string;
  borderHover: string;
  glow: string;
  softBg: string;
  line: string;
  iconBox: string;
  ring: string;
}

export const ACCENT_STYLES: Record<AccentTone, AccentStyle> = {
  violet: {
    text: 'text-violet-300',
    dot: 'bg-violet-400',
    badge: 'bg-violet-500/10 text-violet-200 border-violet-400/25',
    borderHover: 'hover:border-violet-400/40',
    glow: 'from-violet-500/22 via-violet-500/5 to-transparent',
    softBg: 'bg-violet-500/[0.06]',
    line: 'from-violet-400/80 via-violet-500/30 to-transparent',
    iconBox: 'bg-violet-500/12 border-violet-400/25 text-violet-300',
    ring: 'ring-violet-400/30',
  },
  blue: {
    text: 'text-blue-300',
    dot: 'bg-blue-400',
    badge: 'bg-blue-500/10 text-blue-200 border-blue-400/25',
    borderHover: 'hover:border-blue-400/40',
    glow: 'from-blue-500/22 via-blue-500/5 to-transparent',
    softBg: 'bg-blue-500/[0.06]',
    line: 'from-blue-400/80 via-blue-500/30 to-transparent',
    iconBox: 'bg-blue-500/12 border-blue-400/25 text-blue-300',
    ring: 'ring-blue-400/30',
  },
  cyan: {
    text: 'text-cyan-300',
    dot: 'bg-cyan-400',
    badge: 'bg-cyan-500/10 text-cyan-200 border-cyan-400/25',
    borderHover: 'hover:border-cyan-400/40',
    glow: 'from-cyan-500/22 via-cyan-500/5 to-transparent',
    softBg: 'bg-cyan-500/[0.06]',
    line: 'from-cyan-400/80 via-cyan-500/30 to-transparent',
    iconBox: 'bg-cyan-500/12 border-cyan-400/25 text-cyan-300',
    ring: 'ring-cyan-400/30',
  },
  indigo: {
    text: 'text-indigo-300',
    dot: 'bg-indigo-400',
    badge: 'bg-indigo-500/10 text-indigo-200 border-indigo-400/25',
    borderHover: 'hover:border-indigo-400/40',
    glow: 'from-indigo-500/22 via-indigo-500/5 to-transparent',
    softBg: 'bg-indigo-500/[0.06]',
    line: 'from-indigo-400/80 via-indigo-500/30 to-transparent',
    iconBox: 'bg-indigo-500/12 border-indigo-400/25 text-indigo-300',
    ring: 'ring-indigo-400/30',
  },
};
