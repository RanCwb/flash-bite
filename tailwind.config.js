/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#070816",
        panel: "rgba(255,255,255,0.06)",
        panel2: "rgba(255,255,255,0.08)",
        stroke: "rgba(255,255,255,0.10)",
      },
      boxShadow: {
        glow: "0 18px 60px rgba(0,0,0,.45)",
      },
      borderRadius: {
        xl2: "24px",
      },
    },
  },
  plugins: [],
};
