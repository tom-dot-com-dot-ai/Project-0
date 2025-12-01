import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FAF7F2',
          light: '#FDFBF8',
        },
        charcoal: {
          DEFAULT: '#121212',
          light: '#1A1A1A',
        },
        orange: {
          DEFAULT: '#FF5A2B',
          light: '#FF7A50',
        },
        grey: {
          DEFAULT: '#C9C6C3',
        },
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
      letterSpacing: {
        wide: '0.08em',
        wider: '0.12em',
      },
      borderRadius: {
        card: '12px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(255, 90, 43, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(255, 90, 43, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}
export default config

