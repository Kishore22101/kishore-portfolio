/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#02050b",
        abyss: "#040a16",
        navy: {
          950: "#050d1c",
          900: "#071426",
          800: "#0b1e36",
          700: "#122b4a",
        },
        ice: {
          200: "#c8f6fa",
          300: "#8eeaf0",
          400: "#5fd1db",
          500: "#4ab9c4",
          600: "#2e8b99",
        },
        steel: {
          100: "#f1f6f9",
          200: "#d6e2ec",
          300: "#a9bccd",
          400: "#788ea3",
          500: "#50657a",
          700: "#1f3045",
          800: "#111f31",
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', "system-ui", "sans-serif"],
        sans: ['"DM Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"IBM Plex Mono"', "ui-monospace", "monospace"],
      },
      animation: {
        "spin-slow": "spin 24s linear infinite",
      },
    },
  },
  plugins: [],
};
