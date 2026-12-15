/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.js"],
  theme: { extend: {
    colors: { ink: "#172342", muted: "#71809e", canvas: "#f3f6fc", primary: "#2857db", wine: "#9f1832" },
    boxShadow: { soft: "0 8px 24px rgba(25, 45, 86, .08)" }
  }},
  plugins: []
}