/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,ts,tsx}', // Incluye App.js o App.tsx
    './src/screens/**/*.{js,ts,tsx}', // Incluye todas las pantallas dentro de la carpeta src/screens
    './components/**/*.{js,ts,tsx}', // Si tienes una carpeta de componentes
  ],

  presets: [require('nativewind/preset')], // Asegúrate de tener el preset de NativeWind
  theme: {
    extend: {},
  },
  plugins: [],
};
