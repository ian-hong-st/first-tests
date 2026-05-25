/** Mirrors design-system/tokens.md. Update tokens.md FIRST, then sync here. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        status: {
          normal: "#1F8A3B",
          advisory: "#1E6FD9",
          caution: "#D9A21E",
          warning: "#E36B1F",
          alert: "#D9251E",
          lost: "#7A4DD9",
        },
        surface: {
          0: "#0F1115",
          1: "#171A21",
          2: "#1F232C",
        },
        text: {
          primary: "#F2F4F8",
          secondary: "#A8B0BD",
          disabled: "#5C6370",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      transitionDuration: {
        fast: "120ms",
        DEFAULT: "200ms",
        emphasized: "320ms",
      },
    },
  },
  plugins: [],
};
