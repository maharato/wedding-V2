import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F4EDE2",
        cream: "#FAF6F0",
        sand: "#DFD7CA",
        gold: "#9E8356",
        "gold-soft": "#B8A78E",
        "gold-deep": "#9E8356",
        ink: "#3E352F",
        muted: "#6E5F4F",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        thuluth: ["var(--font-thuluth)", "Georgia", "serif"],
        quran: ["var(--font-quran)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        latin: ["var(--font-latin)", "Georgia", "serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: { xs: "0 1px 2px 0 rgb(62 53 47 / 0.07)" },
      keyframes: {
        "fade-in": { from: { opacity: "0", transform: "translateY(4px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        float: { "0%,100%": { transform: "translateY(0) rotate(0deg)" }, "50%": { transform: "translateY(-10px) rotate(1.5deg)" } },
        nudge: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(6px)" } },
      },
      animation: { "fade-in": "fade-in 400ms ease-out both", float: "float 9s ease-in-out infinite", nudge: "nudge 2.2s ease-in-out infinite" },
    },
  },
  plugins: [],
};
export default config;
