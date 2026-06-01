import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cosmic: {
          black: "#050505",
          red: "#ff003c",
          darkred: "#8b0000",
          deeper: "#0a0a0a",
          panel: "rgba(255,255,255,0.03)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      animation: {
        "pulse-red": "pulseRed 2s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "shooting-star": "shootingStar 3s linear infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
        "spin-slow": "spin 20s linear infinite",
        "slide-up": "slideUp 0.6s ease-out",
        "fade-in": "fadeIn 0.8s ease-out",
        "counter": "counter 2s ease-out",
        "shimmer": "shimmer 2s linear infinite",
        "nebula": "nebula 15s ease-in-out infinite alternate",
        "star-twinkle": "starTwinkle 3s ease-in-out infinite",
      },
      keyframes: {
        pulseRed: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255,0,60,0.3)" },
          "50%": { boxShadow: "0 0 60px rgba(255,0,60,0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(2deg)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-30px)" },
        },
        shootingStar: {
          "0%": { transform: "translateX(-100px) translateY(-100px)", opacity: "1" },
          "70%": { opacity: "1" },
          "100%": { transform: "translateX(1500px) translateY(1500px)", opacity: "0" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(255,0,60,0.2), 0 0 20px rgba(255,0,60,0.1)" },
          "100%": { boxShadow: "0 0 20px rgba(255,0,60,0.4), 0 0 60px rgba(255,0,60,0.2)" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        nebula: {
          "0%": { transform: "scale(1) rotate(0deg)", opacity: "0.3" },
          "50%": { transform: "scale(1.2) rotate(5deg)", opacity: "0.5" },
          "100%": { transform: "scale(1) rotate(-5deg)", opacity: "0.3" },
        },
        starTwinkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.2)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
