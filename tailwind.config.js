/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', 'Segoe UI', 'sans-serif'],
        display: ['Fraunces', 'Iowan Old Style', 'Palatino', 'serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#161a17',
          soft: '#2c332e',
        },
        hero: '#121614',
        paper: {
          DEFAULT: '#f3f0e8',
          card: '#fffcf8',
          deep: '#e7e1d6',
        },
        spruce: {
          DEFAULT: '#0f5c40',
          dark: '#0c4933',
          soft: '#e7f3ec',
        },
        brass: {
          light: '#f6e7d0',
        },
        muted: '#4a453e',
        line: '#e0d9cc',
      },
      boxShadow: {
        card: '0 1px 2px rgba(22, 26, 23, 0.04), 0 16px 40px rgba(22, 26, 23, 0.05)',
      },
      maxWidth: {
        shell: '72rem',
      },
    },
  },
  plugins: [],
}
