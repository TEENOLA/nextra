/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      // Colours taken from the Nextra logo.
      colors: {
        brand: "#1F5FE0", // main blue: buttons, accents
        "brand-light": "#6DB2FF", // blue used on dark backgrounds
        ink: "#1B2358", // headings and dark cards
        night: "#12163A", // darkest background (hero, footer)
        mist: "#F4F6FB", // page background
        line: "#DDE3F0", // borders
        muted: "#51606F", // body text
        eyebrow: "#1F4FC0", // small uppercase labels
      },
      fontFamily: {
        heading: ["Sora", "sans-serif"],
        body: ["Public Sans", "sans-serif"],
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out both",
        "fade-up": "fade-up 0.8s ease-out both",
      },
    },
  },
  plugins: [],
};
