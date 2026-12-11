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
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        obsidian: "#090B0E",
        surface: "#121212",
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(circle at 50% 0%, rgba(125, 211, 252, 0.12), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
