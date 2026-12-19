import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 50: '#eef6ef', 100: '#d5ead7', 200: '#add5b1', 300: '#78b87f', 400: '#479850', 500: '#267a30', 600: '#196422', 700: '#125819', 800: '#125C18', 900: '#0E4D13', 950: '#0A3B0E' },
        gold: { 50: '#fff9ed', 100: '#ffefd1', 200: '#FFDCA6', 300: '#fad17e', 400: '#F3AB1B', 500: '#F3AB1B', 600: '#d48c0d', 700: '#a86a08' },
      },
      fontFamily: {
        sans: ['Tajawal', 'Cairo', '"Noto Sans Arabic"', 'Arial', 'sans-serif'],
        display: ['Cairo', 'Tajawal', '"Noto Sans Arabic"', 'Arial', 'sans-serif'],
        dancing: ['"Dancing Script"', 'cursive'],
        allura: ['Allura', 'cursive'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg,#FFDCA6 0%,#F3AB1B 50%,#FFDCA6 100%)',
        'navy-gradient': 'linear-gradient(160deg,#136119 0%,#0E4D13 55%,#0A3B0E 100%)',
      },
      boxShadow: {
        gold: '0 10px 30px -10px rgba(243,171,27,.55)',
        goldlg: '0 18px 40px -10px rgba(243,171,27,.65)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        ring: { '0%': { transform: 'scale(1)', opacity: '.6' }, '100%': { transform: 'scale(1.8)', opacity: '0' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 45s linear infinite',
        ring: 'ring 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
