import type { Config } from "tailwindcss";

const config: Config = {
  // ========== CONTENT - Fichiers à scanner ==========
  // C'EST TRÈS IMPORTANT - Tailwind doit scanner TOUS les fichiers JSX/TSX
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#D4AF37",
        secondary: "#003366",
        accent: "#722F37",
      },
      fontFamily: {
        sans: "var(--font-geist-sans), system-ui, -apple-system, sans-serif",
        mono: "var(--font-geist-mono), monospace",
      },
    },
  },

  plugins: [],
};

export default config;
