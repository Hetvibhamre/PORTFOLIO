/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#05050A',
          900: '#07070D',
          850: '#0B0B14',
          800: '#10101D',
          700: '#161627',
          600: '#212138',
        },
        accent: {
          violet: '#8B5CF6',
          violetSoft: '#A78BFA',
          blue: '#3B82F6',
          blueSoft: '#60A5FA',
          cyan: '#06B6D4',
          cyanSoft: '#22D3EE',
          indigo: '#6366F1',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'signal-gradient': 'linear-gradient(120deg, #A78BFA 0%, #60A5FA 52%, #22D3EE 100%)',
        'glass-stroke': 'linear-gradient(145deg, rgba(255,255,255,0.14), rgba(255,255,255,0.03) 50%, rgba(139,92,246,0.18))',
      },
      boxShadow: {
        'glow-violet': '0 0 40px -12px rgba(139, 92, 246, 0.45)',
        'glow-blue': '0 0 40px -12px rgba(59, 130, 246, 0.45)',
        'glow-cyan': '0 0 40px -12px rgba(6, 182, 212, 0.45)',
        'glass': '0 20px 60px -24px rgba(0, 0, 0, 0.75)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '33%': { transform: 'translate3d(18px, -24px, 0) scale(1.04)' },
          '66%': { transform: 'translate3d(-16px, 14px, 0) scale(0.97)' },
        },
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite',
        'drift-slow': 'drift 26s ease-in-out infinite reverse',
      },
    },
  },
  plugins: [],
};
