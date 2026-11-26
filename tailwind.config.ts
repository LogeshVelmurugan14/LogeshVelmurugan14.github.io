import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    extend: {
      colors: {
        bg: "#0D0C0B",        // page background (near-black, warm)
        surface: "#151412",   // raised surfaces
        surface2: "#1C1A17",
        line: "rgba(240,234,224,0.10)",
        paper: "#F0EAE0",     // warm white text
        muted: "#A29B90",     // secondary text
        accent: "#F59A3C",    // amber-orange accent (used sparingly)
        accent2: "#FFB66B",
      },
      fontFamily: {
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      screens: { xs: "420px" },
    },
  },
  plugins: [],
};
export default config;
