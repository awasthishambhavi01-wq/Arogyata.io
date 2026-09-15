/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1C2321",
        canvas: "#F5F6F2",
        surface: "#FFFFFF",
        line: "#E3E4DC",
        primary: {
          50: "#EBF5F3",
          100: "#D2E7E3",
          300: "#7BAFA6",
          500: "#1F5F5B",
          600: "#1A4F4C",
          700: "#153F3D",
          900: "#0D2726",
        },
        accent: {
          100: "#F3E3D1",
          400: "#C4832F",
          500: "#B8722A",
          600: "#9C5F22",
        },
        danger: {
          100: "#F6DEDA",
          500: "#B3423A",
          600: "#96352E",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      borderRadius: {
        DEFAULT: "10px",
      },
    },
  },
  plugins: [],
};
