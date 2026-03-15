import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFDF7",
          100: "#FFF9ED",
          200: "#FFF0D6",
          300: "#FFE4B8",
          400: "#FFD492",
          DEFAULT: "#FFF9ED",
        },
        blush: {
          50: "#FFF0F3",
          100: "#FFE0E8",
          200: "#FFC2D1",
          300: "#FF9DB8",
          400: "#FF7A9E",
          500: "#F0587F",
          DEFAULT: "#FFB5C8",
        },
        terracotta: {
          50: "#FFF0EC",
          100: "#FFE0D8",
          200: "#FFBDAC",
          300: "#FF9A82",
          400: "#E8795B",
          500: "#C9583A",
          600: "#A83D22",
          DEFAULT: "#C9583A",
        },
        sage: {
          50: "#F2F6F1",
          100: "#E4EDE2",
          200: "#C8DBC5",
          300: "#ACC9A8",
          400: "#8FB78B",
          500: "#73A56E",
          600: "#5A8956",
          DEFAULT: "#8FB78B",
        },
        beige: {
          50: "#FAF8F3",
          100: "#F5F0E6",
          200: "#EBE2CD",
          300: "#DDD0AE",
          400: "#CCBA8A",
          500: "#B8A06A",
          DEFAULT: "#DDD0AE",
        },
        yarn: {
          brown: "#8B5E3C",
          gold: "#D4A853",
          rose: "#E8748A",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Lato", "system-ui", "sans-serif"],
        accent: ["Dancing Script", "cursive"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "sway": "sway 5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.7", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      backgroundImage: {
        "grain": "url('/images/grain.svg')",
        "dot-pattern": "radial-gradient(circle, #DDD0AE 1px, transparent 1px)",
      },
      boxShadow: {
        "soft": "0 4px 24px rgba(139, 94, 60, 0.08)",
        "warm": "0 8px 40px rgba(201, 88, 58, 0.12)",
        "glow": "0 0 40px rgba(255, 181, 200, 0.4)",
        "card": "0 2px 8px rgba(0,0,0,0.04), 0 8px 32px rgba(139,94,60,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
