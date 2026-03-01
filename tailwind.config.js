/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        mine: {
          bg: "#0a101b",
          card: "#111a2e",
          border: "#1d2a43",
          text: "#eaf1ff",
          muted: "#95a7c7",
          ok: "#2ecc71",
          danger: "#ff4d4f",
          accent: "#2fa8ff"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.25)",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0px rgba(255,77,79,0.2)" },
          "50%": { boxShadow: "0 0 25px rgba(255,77,79,0.45)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 1.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};