/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'luxury-black': '#0B0B0B',
        'charcoal': '#151515',
        'graphite': '#232323',
        'silver': '#C0C0C0',
        'gold': '#D4AF37',
        'amber': '#FFB800',
        'emerald': '#22C55E',
        'crimson': '#DC2626',
      },
      fontFamily: {
        luxury: ['Inter', 'Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #FFB800 100%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0) 100%)',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.2)',
        'silver-glow': '0 0 20px rgba(192, 192, 192, 0.1)',
      }
    },
  },
  plugins: [],
}
