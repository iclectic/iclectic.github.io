/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme')

const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    screens: { sm: '640px', md: '820px', lg: '1080px', xl: '1320px' },
    extend: {
      fontFamily: { sans: ['var(--font-sans)', ...fontFamily.sans] },
      colors: {
        ground: token('ground'),
        table: token('table'),
        sheet: token('sheet'),
        ink: token('ink'),
        soft: token('soft'),
        line: token('line'),
        red: token('red'),
        yellow: token('yellow'),
        green: token('green'),
        blue: token('blue'),
      },
      fontSize: {
        display: ['clamp(2.5rem, 1.5rem + 4.2vw, 5rem)', { lineHeight: '0.98', letterSpacing: '-0.035em', fontWeight: '600' }],
        title: ['clamp(1.75rem, 1.35rem + 1.6vw, 2.75rem)', { lineHeight: '1.06', letterSpacing: '-0.028em', fontWeight: '600' }],
        heading: ['1.375rem', { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' }],
        lead: ['clamp(1.1875rem, 1.1rem + 0.4vw, 1.4375rem)', { lineHeight: '1.42', letterSpacing: '-0.008em' }],
        base: ['1.0625rem', { lineHeight: '1.6' }],
        small: ['0.9375rem', { lineHeight: '1.5' }],
      },
      maxWidth: { page: '1280px', read: '65ch' },
    },
  },
  plugins: [],
}
