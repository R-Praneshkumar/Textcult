// tailwind.config.js
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#137fec",
        "background-light": "#f6f7f8",
        "background-dark": "#101922",
        "text-light-primary": "#0f172a",
        "text-light-secondary": "#475569",
        "text-dark-primary": "#f1f5f9",
        "text-dark-secondary": "#94a3b8",
        "card-light": "#ffffff",
        "card-dark": "#334155",
        // From landing page
        "landing-primary": "#f7f5f3",
        "landing-bg-light": "#f7f7f7",
        "landing-text-light": "#6b7280",
        "landing-text-dark": "#111827",
        // From forgot password
        "soft-cream": "#F9F5F0",
        "pastel-pink": "#FEECE9",
        "mint": "#E3F4F4",
        "deep-violet": "#513B56",
        "coral": "#FF6B6B",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Inter", "sans-serif"],
        logo: ["Playfair Display", "serif"],
        manrope: ["Manrope", "sans-serif"]
      },
    },
  },
  plugins: [],
}