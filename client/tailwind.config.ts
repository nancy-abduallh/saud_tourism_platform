import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 50: '#eef6ef', 100: '#d5ead7', 200: '#add5b1', 300: '#78b87f', 400: '#479850', 500: '#267a30', 600: '#196422', 700: '#125819', 800: '#0E4D13', 900: '#09380D', 950: '#052207' },
        gold: { 50: '#fff8eb', 100: '#ffedc9', 200: '#FFDCA6', 300: '#fac96b', 400: '#f7ba40', 500: '#F3AB1B', 600: '#d48c0d', 700: '#a86a08' },
      },
      fontFamily: {
        sans: ['Tajawal', 'Cairo', '"Noto Sans Arabic"', 'Arial', 'sans-serif'],
        display: ['Cairo', 'Tajawal', '"Noto Sans Arabic"', 'Arial', 'sans-serif'],
        dancing: ['"Dancing Script"', 'cursive'],
        allura: ['Allura', 'cursive'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg,#FFDCA6 0%,#f8c65c 35%,#F3AB1B 70%,#ffe6be 100%)',
        'navy-gradient': 'linear-gradient(160deg,#136119 0%,#0E4D13 50%,#052207 100%)',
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
