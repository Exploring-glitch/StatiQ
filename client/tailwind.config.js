/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1E8',
        surface: '#121212',
        card: '#151515',
        ink: '#070808',
        panel: '#101111',
        panel2: '#1A1A18',
        accent: '#C9A961',
        accentHover: '#D9BE7F',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

