export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#050E1F', 900: '#0A1A33', 800: '#10264A', 700: '#183564' },
        sky: { 50: '#F4F9FF', 100: '#E4F0FD', 200: '#C8E1FA', 300: '#9CC8F5', 400: '#5FA6EC' },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
