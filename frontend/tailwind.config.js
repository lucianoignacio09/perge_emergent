/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        // PERGE brand system — single source of truth for the palette.
        brand: {
          DEFAULT: "#005CE6",
          hover: "#004BBF",
          soft: "rgba(0,92,230,0.15)",
        },
        cyan: {
          DEFAULT: "#00E6FF",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          1: "#121212",
          2: "#1A1A1A",
          3: "#242424",
        },
      },
      fontFamily: {
        display: ['"Cabinet Grotesk"', '"IBM Plex Sans"', "system-ui", "sans-serif"],
        sans: ['"IBM Plex Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      keyframes: {
        dash: { to: { strokeDashoffset: "-100" } },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        dash: "dash 3s linear infinite",
      },
    },
  },
  plugins: [],
};
