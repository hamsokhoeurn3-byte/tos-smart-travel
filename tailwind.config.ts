import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0A2342', 800: '#10325C', 700: '#1A4578' },
        emerald: { DEFAULT: '#0F9D74', dark: '#0B7A5A', light: '#D8F3EA' },
        gold: { DEFAULT: '#E0A93B', 400: '#EDBE5C' },
        mist: '#F2F5F8',
        ink: '#14202E',
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-khmer)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'var(--font-khmer)', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        rise: {
          '0%': { transform: 'translateY(90px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: { rise: 'rise 1.6s cubic-bezier(.2,.7,.2,1) both' },
    },
  },
  plugins: [],
};
export default config;
