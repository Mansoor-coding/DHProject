import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        bg:      "#0F0F0D",
        card:    "#1A1A17",
        raised:  "#222220",
        stone:   "#C8B89A",
        sage:    "#8FAF8C",
        prim:    "#EDE8DF",
        muted:   "#8A8478",
      },
    },
  },
  plugins: [],
};

export default config;