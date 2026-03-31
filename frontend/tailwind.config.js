/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {

        primary: {
          DEFAULT: '#359734', 
          light: '#4CAF50', 
          dark: '#2E7D2D', 
        },
        secondary: {
          DEFAULT: '#161616',
          light: '#2C2C2C', // Para tarjetas o menús sobre fondo oscuro
        }
      },
    },
  },
  plugins: [],
}