import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#0B0B0F",
          soft: "#111118",
          card: "#15151D",
          elev: "#1B1B25",
        },
        ink: {
          DEFAULT: "#F5F5F7",
          mute: "#A1A1AA",
          dim: "#6B6B75",
        },
        line: "#23232E",
        brand: {
          DEFAULT: "#FC8019", // Swiggy orange
          soft: "#FFB37A",
          deep: "#E2660B",
        },
        accent: {
          mint: "#5EE7B7",
          plum: "#B794F4",
          rose: "#F472B6",
          amber: "#FBBF24",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(252,128,25,0.18), 0 20px 60px -20px rgba(252,128,25,0.45)",
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px -16px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "brand-grad":
          "linear-gradient(135deg, #FC8019 0%, #FF5A1F 55%, #E2660B 100%)",
        "mesh":
          "radial-gradient(60% 40% at 20% 0%, rgba(252,128,25,0.18) 0%, transparent 60%), radial-gradient(50% 40% at 100% 20%, rgba(94,231,183,0.12) 0%, transparent 60%), radial-gradient(40% 30% at 50% 100%, rgba(183,148,244,0.10) 0%, transparent 60%)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        floaty: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        shimmer: "shimmer 2.4s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
