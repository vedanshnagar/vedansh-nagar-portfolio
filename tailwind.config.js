/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Kanit", "sans-serif"] },
      boxShadow: { nav: "var(--shadow-navbar)" },
      colors: {
        background: "rgb(var(--color-background-rgb) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground-rgb) / <alpha-value>)",
        white: "rgb(var(--color-white-rgb) / <alpha-value>)",
        muted: "rgb(var(--color-muted-rgb) / <alpha-value>)",
        "muted-light": "rgb(var(--color-muted-rgb) / <alpha-value>)",
        accent: "rgb(var(--color-accent-rgb) / <alpha-value>)",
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
