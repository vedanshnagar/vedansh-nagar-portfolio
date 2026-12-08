/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Kanit", "sans-serif"] },
      boxShadow: { nav: "var(--shadow-navbar)" },
      colors: {
        white: "rgb(var(--color-white-rgb) / <alpha-value>)",
        background: "rgb(var(--color-background-rgb) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground-rgb) / <alpha-value>)",
        accent: "rgb(var(--color-accent-rgb) / <alpha-value>)",
        surface: "rgb(var(--color-surface-rgb) / <alpha-value>)",
        ink: "rgb(var(--color-ink-rgb) / <alpha-value>)",
        muted: "rgb(var(--color-muted-2-rgb) / <alpha-value>)",
        "muted-light": "rgb(var(--color-muted-rgb) / <alpha-value>)",
        "muted-mid": "rgb(var(--color-muted-1-rgb) / <alpha-value>)",
        "muted-soft": "rgb(var(--color-muted-3-rgb) / <alpha-value>)",
        "muted-faint": "rgb(var(--color-muted-4-rgb) / <alpha-value>)",
        chip: "rgb(var(--color-chip-rgb) / <alpha-value>)",
        "chip-text": "rgb(var(--color-chip-text-rgb) / <alpha-value>)",
        "accent-hover": "rgb(var(--color-accent-hover-rgb) / <alpha-value>)",
        "heading-start": "rgb(var(--color-heading-start-rgb) / <alpha-value>)",
        "heading-end": "rgb(var(--color-heading-end-rgb) / <alpha-value>)",
        "gradient-start": "rgb(var(--color-gradient-start-rgb) / <alpha-value>)",
        "gradient-mid": "rgb(var(--color-gradient-mid-rgb) / <alpha-value>)",
        "gradient-end": "rgb(var(--color-gradient-end-rgb) / <alpha-value>)",
        "gradient-shadow": "rgb(var(--color-gradient-shadow-rgb) / <alpha-value>)",
        scrollbar: "rgb(var(--color-scrollbar-rgb) / <alpha-value>)",
      },
    },
  },
  plugins: [],
};
