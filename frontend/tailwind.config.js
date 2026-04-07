/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1B5E3B",
        secondary: "#2E7D52",
        cta: "#F5A623",
        alert: "#E8593C",
        bg: "#F5F5F0",
        module: {
          food: "#4C8C4A",
          ai: "#5B4BDB",
          habit: "#F59E0B",
          health: "#0EA5E9",
          waste: "#B45309"
        }
      },
      backgroundImage: {
        'gradient-forest': "linear-gradient(135deg, #1B5E3B 0%, #2E7D52 100%)",
        'gradient-sun': "linear-gradient(135deg, #F5A623 0%, #FF8C00 100%)",
        'gradient-indigo': "linear-gradient(135deg, #5B4BDB 0%, #4032A8 100%)",
        'gradient-sage': "linear-gradient(135deg, #4C8C4A 0%, #3D703B 100%)",
        'gradient-amber': "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
        'gradient-cerulean': "linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)",
        'gradient-clay': "linear-gradient(135deg, #B45309 0%, #92400E 100%)"
      },
      borderRadius: {
        'card': '24px',
        'button': '12px',
        'pill': '32px'
      },
      boxShadow: {
        'premium': "0 10px 40px rgba(0, 0, 0, 0.08)",
        'soft': "0 8px 30px rgba(0, 0, 0, 0.04)"
      }
    },
  },
  plugins: [],
}
