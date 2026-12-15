/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#f5f1e8',
          light: '#fbf9f4',
          deep: '#ece6d9',
          dark: '#e3dccd',
        },
        ink: {
          DEFAULT: '#1b2524',
          soft: '#34403e',
          muted: '#66706b',
          faint: '#8b928d',
        },
        teal: {
          DEFAULT: '#0f5f5a',
          deep: '#0a4542',
          bright: '#1b7f77',
          soft: '#dfece7',
          wash: '#edf4f0',
        },
        rust: {
          DEFAULT: '#b0512b',
          deep: '#8c3c1d',
          soft: '#f3e5da',
          wash: '#faf1ea',
        },
        sand: {
          DEFAULT: '#c8b78f',
          light: '#e8dfc9',
          deep: '#9d8a5f',
        },
        hairline: 'rgba(27, 37, 36, 0.14)',
      },
      fontFamily: {
        display: ['Newsreader Variable', 'Songti SC', 'Noto Serif SC', 'STSong', 'Georgia', 'serif'],
        serif: ['Newsreader Variable', 'Songti SC', 'Noto Serif SC', 'STSong', 'Georgia', 'serif'],
        sans: ['Inter Variable', 'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'sans-serif'],
        ui: ['Inter Variable', 'PingFang SC', 'Noto Sans SC', 'sans-serif'],
      },
      maxWidth: {
        reading: '46rem',
        wide: '72rem',
      },
      boxShadow: {
        paper: '0 1px 2px rgba(27, 37, 36, 0.04), 0 12px 32px rgba(27, 37, 36, 0.06)',
        lift: '0 2px 8px rgba(27, 37, 36, 0.06), 0 24px 48px rgba(27, 37, 36, 0.1)',
      },
    },
  },
  plugins: [],
};
