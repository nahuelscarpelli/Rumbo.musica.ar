import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0a0a0a",
        surface: "#362A22",
        border: "#533F2D",
        accent: "#B08968",
        "accent-2": "#D6BFA6",
        text: "#FFF8E6",
        muted: "#A09078",
        "show-bg": "#0a0a14",
      },
      fontFamily: {
        display: ["var(--font-display)", "Oswald", "Impact", "Arial Narrow", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        wider2: "0.18em",
        widest2: "0.28em",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "scroll-hint": "scrollHint 1.6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scrollHint: {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
