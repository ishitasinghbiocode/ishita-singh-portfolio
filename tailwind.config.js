/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0a3028',
          2: '#0b2b24',
          3: '#0d3a30',
        },
        cyan: {
          DEFAULT: '#8fd4b8',
          soft: '#6fbf9e',
        },
        mint: {
          DEFAULT: '#a8e6cf',
          soft: '#7dd9b0',
        },
        'warm-white': {
          DEFAULT: '#f3ebdd',
          dim: '#c9d0c8',
          muted: '#7a8a7e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '100rem',
      },
    },
  },
  plugins: [],
};
