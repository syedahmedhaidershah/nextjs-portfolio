/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}'],
  corePlugins: { preflight: false },
  theme: {
    colors: {
      transparent: 'transparent',
      bg: 'var(--bg)',
      fg: 'var(--fg)',
      muted: 'var(--muted)',
      accent: 'var(--accent)',
    },
    // The only allowed sizes: 13, 15, 18, 22, 32, 56, 96 px.
    fontSize: {
      xs: '0.8125rem',
      sm: '0.9375rem',
      base: '1.125rem',
      lg: '1.375rem',
      xl: '2rem',
      '2xl': '3.5rem',
      '3xl': '6rem',
    },
    extend: {},
  },
  plugins: [],
};
