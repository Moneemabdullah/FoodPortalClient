import type { Config } from "tailwindcss";
import daisyui from "daisyui";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ff6b6b",
        secondary: "#4ecdc4",
        accent: "#ffe66d",
        neutral: "#2d3436",
        "base-100": "#ffffff",
        "base-200": "#f8f9fa",
        "base-300": "#e9ecef",
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["light", "dark"],
  },
} satisfies Config;
