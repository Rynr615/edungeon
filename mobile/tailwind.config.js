// mobile/tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        sans: ["SourceCodePro_400Regular", "monospace"],
        mono: ["SourceCodePro_400Regular", "monospace"],
        "source-regular": ["SourceCodePro_400Regular", "monospace"],
        "source-medium": ["SourceCodePro_500Medium", "monospace"],
        "source-semibold": ["SourceCodePro_600SemiBold", "monospace"],
        "source-bold": ["SourceCodePro_700Bold", "monospace"],
        dmsans: ["DMSans_700Bold", "sans-serif"],
        "dmsans-bold": ["DMSans_700Bold", "sans-serif"],
        "dmsans-regular": ["DMSans_400Regular", "sans-serif"],
        poppins: ["Poppins_400Regular", "sans-serif"],
        "poppins-medium": ["Poppins_500Medium", "sans-serif"],
        "poppins-semibold": ["Poppins_600SemiBold", "sans-serif"],
        "poppins-bold": ["Poppins_700Bold", "sans-serif"],
        "poppins-extrabold": ["Poppins_800ExtraBold", "sans-serif"],
      },
      colors: {
        // [TOKEN TEMA EDUNGEON: LIGHT ACADEMY THEME - HARMONIS DENGAN PROFILE & CHALLENGE]
        background: "#ffffff",
        surface: "#ffffff",
        "surface-alt": "#dde3ea",
        "surface-light": "#f8fafc",
        border: "#e2e8f0",
        "border-strong": "#cbd5e1",

        text: "#111827",
        subtext: "#64748b",
        "text-muted": "#64748b",

        primary: "#0284c7",
        "primary-dark": "#0369a1",
        "accent-gold": "#ca8a04",
        secondary: "#475569",

        success: "#16a34a",
        danger: "#dc2626",
        warning: "#d97706",
        locked: "#94a3b8",

        // [TOKEN BELAJAR SPESIFIK - MATEMATIKA NYAMAN DIBACA PADA LATAR TERANG]
        "reading-bg": "#ffffff",
        "formula-bg": "#f8fafc",
        "formula-border": "#e2e8f0",
        "callout-tip": "#0284c7",
        "callout-warn": "#d97706",
        "callout-info": "#6366f1",

        // [TOKEN GAMIFIKASI BERSAMA - ROGUELIKE DUNGEON]
        hp: "#e53557",
        exp: "#ca8a04",
        boss: "#9333ea",
        shield: "#0284c7",
        mana: "#06b6d4",
        dodge: "#16a34a",
      },
    },
  },
  plugins: [],
};
