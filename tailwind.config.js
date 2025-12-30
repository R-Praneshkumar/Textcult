// tailwind.config.js
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        auth: {
          bg: "#191919",
          card: "rgba(255, 255, 255, 0.05)",
          input: "rgba(255, 255, 255, 0.05)",
          text: "#f2f2f2",
          placeholder: "#a6a6a6",
          border: "#333333",
          btn: "#f2f2f2",
          "btn-text": "#191919",
        },
      },
      fontFamily: {
        sans: ["Manrope", "System", "sans-serif"],
        manrope: ["Manrope", "System", "sans-serif"]
      },
    },
  },
  plugins: [],
}
