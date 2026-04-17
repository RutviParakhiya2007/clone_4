/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#ff6b00',
        'primary-hover': '#ff8533',
        'secondary': '#000000',
        'text-primary': '#333333',
        'light-gray': '#f5f5f5',
        'border-color': '#e0e0e0',
        'defence-dark': '#0a0a0a',
        'defence-card': '#1a1a1a',
        'defence-border': '#2a2a2a',
        'defence-text': '#b0b0b0',
      },
      fontFamily: {
        'sans': ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out',
      },
      keyframes: {
        fadeInUp: {
          'from': { opacity: '0', transform: 'translateY(30px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}