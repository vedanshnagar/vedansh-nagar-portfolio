/** @type {import("tailwindcss").Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Kanit", "sans-serif"] },
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        accent: "var(--color-accent)",
        surface: "var(--color-surface)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted-2)",
        "muted-light": "var(--color-muted)",
        "muted-mid": "var(--color-muted-1)",
        "muted-soft": "var(--color-muted-3)",
        "muted-faint": "var(--color-muted-4)",
        chip: "var(--color-chip)",
        "chip-text": "var(--color-chip-text)",
        "accent-hover": "var(--color-accent-hover)",
        "heading-start": "var(--color-heading-start)",
        "heading-end": "var(--color-heading-end)",
        "gradient-start": "var(--color-gradient-start)",
        "gradient-mid": "var(--color-gradient-mid)",
        "gradient-end": "var(--color-gradient-end)",
        "gradient-shadow": "var(--color-gradient-shadow)",
        scrollbar: "var(--color-scrollbar)",
      },
    },
  },
  plugins: [],
};
