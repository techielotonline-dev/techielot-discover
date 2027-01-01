/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#090B10',
        graphite: '#11151D',
        charcoal: '#171D28',
        'electric-blue': '#2563EB',
        cyan: '#22D3EE',
        'spark-purple': '#6C63FF',
        'soft-white': '#F8FAFC',
        'muted-slate': '#94A3B8',
        'subtle-border': '#263244',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 0 rgba(255,255,255,0.03) inset, 0 12px 32px rgba(0,0,0,0.35)',
        elevated: '0 1px 0 rgba(255,255,255,0.05) inset, 0 24px 64px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'subtle-grid':
          'linear-gradient(to right, rgba(38,50,68,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(38,50,68,0.22) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-sm': '48px 48px',
      },
      maxWidth: {
        editorial: '1240px',
      },
    },
  },
  plugins: [],
};
