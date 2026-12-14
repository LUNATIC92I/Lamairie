import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", xl: "2.5rem" }, screens: { "2xl": "1360px" } },
    extend: {
      // Charte issue du logo de la Commune : bleu du sceau, vert de la terre, blanc.
      colors: {
        royal: {
          DEFAULT: "#124091",
          50: "#F0F4FB",
          100: "#DFE8F7",
          200: "#BED0EE",
          300: "#8EABDD",
          400: "#5C86CC",
          500: "#3466BB",
          600: "#1F52A8",
          700: "#124091",
          800: "#10357E",
          900: "#0D2A68",
          950: "#0A2154",
        },
        leaf: {
          DEFAULT: "#21A039",
          50: "#EFFAF1",
          100: "#DAF2DF",
          200: "#B1E3BC",
          300: "#7DCE8E",
          400: "#47B75D",
          500: "#21A039",
          600: "#1A8434",
          700: "#156E2D",
          800: "#115A26",
          900: "#0D441D",
        },
        // Réservé aux mentions « contenu provisoire » (ne pas confondre avec un statut validé)
        amber: { 100: "#FDF0D5", 600: "#B7791F", 700: "#8A5300" },
        mist: { DEFAULT: "#F5F8FC", 200: "#E9EFF7" },
        stone: { DEFAULT: "#E6ECF5", 300: "#CFD8E6", 500: "#5F6E86", 700: "#45526A" },
        ink: "#0B1B33",
      },
      fontFamily: {
        // Times New Roman ; Tinos (métriquement identique, licence libre) pour les appareils qui n'en disposent pas.
        sans: ["'Times New Roman'", "Tinos", "Times", "'Liberation Serif'", "serif"],
        serif: ["'Times New Roman'", "Tinos", "Times", "'Liberation Serif'", "serif"],
      },
      fontSize: {
        "display": ["clamp(2.8rem, 7vw, 6.2rem)", { lineHeight: "0.95", letterSpacing: "-0.025em" }],
        "title": ["clamp(2.2rem, 4.4vw, 3.8rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
      },
      letterSpacing: { label: "0.18em" },
      boxShadow: {
        soft: "0 1px 2px rgba(18,64,145,.06), 0 8px 24px -12px rgba(18,64,145,.18)",
        lift: "0 2px 4px rgba(18,64,145,.06), 0 24px 48px -20px rgba(18,64,145,.35)",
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
