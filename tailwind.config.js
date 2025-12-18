/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#1a2b4b",    // The deep blue from your screenshot
          blue: "#3b82f6",    // The vibrant action blue
          electric: "#60a5fa",// The light highlight blue
          ink: "#0f172a",     // Dark text color
          mist: "#f8fafc",    // Page background
        },
      },
      boxShadow: {
        'premium': '0 20px 50px -12px rgba(26, 43, 75, 0.12)',
        'soft': '0 10px 30px -5px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        '5xl': '3rem',
      },
    },
  },
  plugins: [],
};