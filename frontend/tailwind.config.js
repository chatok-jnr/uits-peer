/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Primary Brand ──────────────────────────────
        brand: {
          50:  '#f0f4ff',
          100: '#dce6ff',
          200: '#b9ccff',
          300: '#8aa9ff',
          400: '#5a80ff',
          500: '#3358f4',   // primary action
          600: '#2340d6',
          700: '#1c31aa',
          800: '#1a2c85',
          900: '#1a2966',
          950: '#111740',
        },
        // ── Neutral (editorial feel) ───────────────────
        ink: {
          50:  '#f8f8f8',
          100: '#f0f0f0',
          200: '#e4e4e4',
          300: '#c8c8c8',
          400: '#a0a0a0',
          500: '#737373',
          600: '#525252',
          700: '#3a3a3a',
          800: '#242424',
          900: '#141414',
          950: '#0a0a0a',
        },
        // ── Accent ────────────────────────────────────
        accent: {
          DEFAULT: '#f59b00',
          light:   '#fec944',
          dark:    '#c27a00',
        },
        // ── Premium Dark Surfaces ─────────────────────
        dark: {
          base: '#0a0a0b',
          elevated: '#111113',
          surface: '#17171c',
          overlay: '#1f2028',
          code: '#13131a',
        },
        // ── Dark Mode Text Tones ─────────────────────
        text: {
          primary: '#f0eff2',
          secondary: '#a09fb0',
          muted: '#6b6a7a',
          disabled: '#4d4c58',
        },
        // ── Brand Adapted For Dark Context ───────────
        brandDark: {
          DEFAULT: '#7c6af5',
          dim: '#7c6af526',
          border: '#7c6af533',
        },
      },
      fontFamily: {
        display: ['"Montserrat"', 'sans-serif'],
        body:    ['"Inter"', '"Lato"', 'sans-serif'],
        mono:    ['ui-monospace', 'monospace'],
      },
      fontSize: {
        '2xs': '0.65rem',
      },
    },
  },
  plugins: [],
}
