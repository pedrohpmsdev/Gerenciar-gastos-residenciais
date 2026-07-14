/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1F2933",
        paper: "#F7F5F2",
        receita: "#2F8F6B",
        despesa: "#C4523B",
        accent: "#3D5A80"
      }
    }
  },
  plugins: []
}
