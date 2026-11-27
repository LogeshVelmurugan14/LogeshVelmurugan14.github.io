import type { Config } from "tailwindcss";

// Tokens: see MASTER.md / design-dna.json. Strict palette.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",       // Obsidian Black
        graphite: "#1C1C1C",  // Graphite
        gold: "#D6A85F",      // Champagne Gold
        softgold: "#E8C98D",  // Soft Gold
        ivory: "#F5F0E8",     // Warm Ivory
        stone: "#A6A29C",     // Muted Grey
        line: "rgba(245,240,232,0.12)",
      },
      fontFamily: {
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      transitionTimingFunction: { expo: "cubic-bezier(0.16, 1, 0.3, 1)" },
    },
  },
  plugins: [],
};
export default config;
