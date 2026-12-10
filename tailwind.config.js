/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Archivo', 'sans-serif'],
        body: ['"Public Sans"', 'sans-serif'],
      },
      colors: {
        primary: '#0F2942',
        'primary-alt': '#1B3A5C',
        accent: '#B4471A',
        'accent-hover': '#963A14',
        paper: '#F7F6F2',
        line: '#E4E1D8',
      },
    },
  },
  plugins: [],
}
