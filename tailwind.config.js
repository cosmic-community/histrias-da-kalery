/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        spiderman: {
          red: '#E23636',
          blue: '#2C3E8C',
          dark: '#1a1a2e',
        },
        venom: {
          purple: '#6B46C1',
          black: '#0F0F0F',
          gray: '#2D2D2D',
        },
        story: {
          bg: '#0a0a0f',
          card: '#16161d',
          accent: '#E23636',
          text: '#f0f0f0',
          muted: '#a0a0a0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        comic: ['Comic Sans MS', 'cursive', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'web-swing': 'webSwing 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        webSwing: {
          '0%, 100%': { transform: 'rotate(-5deg)' },
          '50%': { transform: 'rotate(5deg)' },
        },
      },
    },
  },
  plugins: [],
}