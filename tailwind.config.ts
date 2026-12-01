import type { Config } from 'tailwindcss';

// Palette IB Club : orange clair (couleur de l'asso) + neutres chauds.
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff7ef', 100: '#ffecd9', 200: '#ffd7b0', 300: '#ffbd80', 400: '#ffa557',
          500: '#ff7900', 600: '#e0721c', 700: '#b45614', 800: '#8c4212', 900: '#5c2d0e',
        },
        // Neutres chauds à la place des gris bleutés
        slate: {
          50: '#faf7f4', 100: '#f3eee9', 200: '#e7dfd7', 300: '#d6cabf', 400: '#ab9d91',
          500: '#85776c', 600: '#665a51', 700: '#4d433c', 800: '#342d28', 900: '#211c18',
        },
        ink: { DEFAULT: '#221c17', soft: '#6b5f56', faint: '#9c8f85' },
        night: { DEFAULT: '#1d1814', soft: '#2a231e', line: '#3a312a' },
        paper: '#fbf8f4',
      },
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"Inter"', 'ui-sans-serif', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(60,35,15,.05), 0 8px 24px -12px rgba(60,35,15,.12)',
        glow: '0 10px 30px -10px rgba(248,140,52,.55)',
      },
    },
  },
  plugins: [],
};
export default config;
