import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      primary: "Orbitron",
      secondary: "Rajdhani",
      tertiary: "Aldrich",
    },
    container: {
      padding: {
        DEFAULT: "15px",
      },
    },
    screens: {
      xsm: "480px",
      sm: "640px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },
    extend: {
      animation: {
        "scroll-right": "scroll-right 20s linear infinite",
        "scroll-left": "scroll-left 15s linear infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        "scroll-right": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        "scroll-left": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      colors: {
        primary: "#0a0a0a",
        accent: "#B809C3",
        maroon: "#730202",
        red: "#ff0000",
        grays: "#9a9a9a",
        dark: "#222222",
        dark100: "#131313",
        background: "#0e1326",
        secondary: "#10121e",
        bootstrap: "#4c0bce",
        blender: "#f57900",
        reactjs: "#0e4bef",
        tailwindcss: "#38bdf8",
        realdrum: "#375CA6",
        greendays: "#008000",
        coffee: "#562e19",
      },
      zIndex: {
        50: "50",
        60: "60",
        70: "70",
        100: "100",
      },
      dropShadow: {
        xs: "1px 1px 2px #000",
        xsw: "1px 1px 2px #fff",
      },
      boxShadow: {
        custom: "0px 24px 48px rgba(0, 0, 0, 255)",
        backend: "0rem 1.5rem 3rem rgba(0, 0, 0, 255)",
      },
      transitionDuration: {
        400: "400ms",
      },
      inset: {
        17: "68px",
      },
    },
  },
  plugins: [],
} satisfies Config;
