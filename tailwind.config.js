/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
   theme: {
    extend: {
     colors: {
    mainbg: "#020617",     // main background
    sidebar: "#020c1b",    // sidebar panel
    card: "#061427",       // task cards
    accent: "#00ff9f",     // neon green
    hoverblue: "#0a2540"   // hover shade
  },
    },
  },
  plugins: [],
}