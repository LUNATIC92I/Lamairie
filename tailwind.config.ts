import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", xl: "2.5rem" }, screens: { "2xl": "1360px" } },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#12345A",
          950: "#0A1D33",
          900: "#0E2947",
          800: "#12345A",
          700: "#1C4775",
          600: "#2A5C93",
          100: "#DCE5F0",
          50: "#EEF3F9",
        },
        gold: { DEFAULT: "#D6A642", 700: "#9A7420", 600: "#B88A2C", 500: "#D6A642", 300: "#E8C985", 100: "#F6EBD0" },
        ivory: { DEFAULT: "#F8F7F2", 200: "#EFEDE4" },
        stone: { DEFAULT: "#E9EDF1", 300: "#D3DAE2", 500: "#8A96A6", 700: "#4E5B6C" },
        sahel: { DEFAULT: "#287A58", 700: "#1D5C42", 100: "#DCEEE5" },
        ink: "#16202C",
      },
      fontFamily: {
        sans: ["'Manrope Variable'", "Manrope", "system-ui", "sans-serif"],
        serif: ["'Source Serif 4 Variable'", "Georgia", "serif"],
      },
      fontSize: {
        "display": ["clamp(2.6rem, 6.4vw, 5.6rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "title": ["clamp(2rem, 4vw, 3.4rem)", { lineHeight: "1.05", letterSpacing: "-0.015em" }],
      },
      letterSpacing: { label: "0.18em" },
      boxShadow: {
        soft: "0 1px 2px rgba(18,52,90,.06), 0 8px 24px -12px rgba(18,52,90,.18)",
        lift: "0 2px 4px rgba(18,52,90,.06), 0 24px 48px -20px rgba(18,52,90,.35)",
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        "draw": { from: { strokeDashoffset: "1" }, to: { strokeDashoffset: "0" } },
      },
      animation: { "fade-up": "fade-up .7s cubic-bezier(.2,.7,.2,1) both" },
    },
  },
  plugins: [typography],
};
export default config;
