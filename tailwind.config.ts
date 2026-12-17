import type { Config } from 'tailwindcss'
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink: '#0A1B3D', royal: '#1646D8', sky: '#D6E4FA', mist: '#F3F7FD' },
    fontFamily: {
      display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
      sans: ['"Figtree Variable"', 'system-ui', 'sans-serif'],
    },
  } },
} satisfies Config
