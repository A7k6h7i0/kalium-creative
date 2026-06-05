import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#f6f2ea",
        moss: "#73816f",
        coral: "#ee6f57",
        citron: "#d6df57"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(17, 17, 17, 0.12)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-space)", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
