import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "Helvetica", "sans-serif"],
        condensed: [
          "var(--font-barlow-condensed)",
          "Arial Narrow",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        tapo: {
          bg: "#EFEFEF",
          panel: "#FFFFFF",
          border: "#D4D4D8",
          divider: "#E5E7EB",
          nav: "#1F2328",
          accent: "#D94E1F",
          link: "#1B5E9E",
          win: "#2E7D32",
          loss: "#B91C1C",
        },
      },
    },
  },
  plugins: [],
};

export default config;
