import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-body)', 'Arial', 'Helvetica', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-body)', 'Arial', 'sans-serif'],
      },
      colors: {
        // "Deep ocean" palette. Contrast (WCAG) is measured against ocean-950.
        ocean: {
          950: '#07131C', // page background
          900: '#0E2230', // cards / sections
          800: '#1E3A4C', // card borders, dividers
          DEFAULT: '#3AA0C8', // accent: labels, links, borders (6.3:1)
          light: '#7CC4E0' // accent for small text on cards, focus rings (9.7:1)
        },
        // Orange is reserved for booking actions only, so "orange = book".
        action: {
          DEFAULT: '#F15A24', // button background, black text on it (6.2:1)
          hover: '#FF6A3A'
        }
      }
    }
  },
  plugins: []
};

export default config;
