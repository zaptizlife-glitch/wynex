/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Taken from the Wynex logo
        ink: { DEFAULT: "#031335", soft: "#14264F", line: "#22355F" },
        brand: { DEFAULT: "#1951FE", deep: "#0F3BC4", wash: "#E9EEFF" },
        mint: { DEFAULT: "#00C992", deep: "#00875F", wash: "#DDF7EE" },
        marigold: { DEFAULT: "#E3A33B", wash: "#FBF0DC" },
        paper: "#F5F7FB",
        mist: "#E1E6F0",
        slate: "#4E5B73",
      },
      fontFamily: {
        display: ['"Outfit"', "system-ui", "sans-serif"],
        sans: ['"Hanken Grotesk"', "system-ui", "sans-serif"],
      },
      maxWidth: { page: "72rem", prose: "40rem" },
      boxShadow: {
        lift: "0 12px 32px -12px rgba(3,19,53,.22)",
        bar: "0 -8px 24px -12px rgba(3,19,53,.25)",
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(18px)" }, to: { opacity: "1", transform: "none" } },
        fade: { from: { opacity: "0" }, to: { opacity: "1" } },
        pop: { "0%": { transform: "scale(0)" }, "70%": { transform: "scale(1.25)" }, "100%": { transform: "scale(1)" } },
        drift: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(4%,-6%) scale(1.08)" } },
        slideDown: { from: { opacity: "0", transform: "translateY(-8px)" }, to: { opacity: "1", transform: "none" } },
        slideUp: { from: { transform: "translateY(100%)" }, to: { transform: "none" } },
      },
      animation: {
        rise: "rise .7s cubic-bezier(.2,.7,.2,1) both",
        fade: "fade .5s ease-out both",
        pop: "pop .45s ease-out both",
        drift: "drift 16s ease-in-out infinite",
        slideDown: "slideDown .25s ease-out both",
        slideUp: "slideUp .35s cubic-bezier(.2,.7,.2,1) both",
      },
    },
  },
  plugins: [],
};
