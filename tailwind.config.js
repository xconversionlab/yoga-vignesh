/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F7F5EF',
          soft: '#FBFAF6',
          deep: '#EFECE2',
        },
        forest: {
          DEFAULT: '#183C32',
          deep: '#0F2A22',
          soft: '#234E42',
          pale: '#2E5D4F',
        },
        sage: {
          light: '#C9D2C5',
          DEFAULT: '#9AAE9A',
          deep: '#6E8472',
        },
        charcoal: {
          DEFAULT: '#262625',
          soft: '#4A4A46',
        },
        clay: {
          DEFAULT: '#B08968',
          deep: '#8C6A4F',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
        widest3: '0.32em',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
  plugins: [],
};
