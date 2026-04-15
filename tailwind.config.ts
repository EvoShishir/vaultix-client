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
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "serif"],
      },
      colors: {
        bg: "#F3F8F5",
        bgAlt: "#E8F2EC",
        surface: "#FFFFFF",
        surfaceAlt: "#EDF5F0",
        border: "#C8E6D8",
        borderStrong: "#9DD1B8",
        accent: "#0BA86E",
        accentDark: "#087A50",
        accentLight: "#f1fff8",
        textMain: "#0B1F16",
        textMid: "#284035",
        muted: "#517A65",
        mutedLight: "#7EA898",
        gold: "#ECA824",
        red: "#E35252",
      },
      boxShadow: {
        card: "0 2px 12px rgba(11,168,110,0.07), 0 1px 3px rgba(0,0,0,0.04)",
        cardHov:
          "0 16px 48px rgba(11,168,110,0.14), 0 4px 12px rgba(0,0,0,0.06)",
        hero: "0 32px 90px rgba(11,168,110,0.15), 0 6px 20px rgba(0,0,0,0.06)",
        green: "0 4px 20px rgba(11,168,110,0.35)",
        cta: "0 20px 70px rgba(11,168,110,0.18)",
      },
      animation: {
        "marquee-fwd": "marquee-fwd 30s linear infinite",
        "marquee-rev": "marquee-rev 26s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        "marquee-fwd": {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-rev": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
