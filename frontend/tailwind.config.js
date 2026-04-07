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
      borderRadius: {
        'card': '12px',
        'button': '8px',
        'pill': '20px'
      }
    },
  },
  plugins: [],
}
