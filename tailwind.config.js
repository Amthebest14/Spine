import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#30e8c9",
        "primary-dark": "#25bba2",
        "background-light": "#f6f8f8",
        "background-dark": "#11211e",
        "surface-light": "#ffffff",
        "surface-dark": "#1a2c29",
        "neutral-soft": "#e7f3f1",
        "text-main": "#0e1b19",
        "text-secondary": "#4e978b",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"],
        "sans": ["Inter", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "2xl": "1.5rem",
        "full": "9999px"
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(48, 232, 201, 0.15)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
        'soft-teal': '0 20px 40px -10px rgba(48, 232, 201, 0.2)',
      }
    },
  },
  plugins: [
    forms,
    containerQueries,
  ],
}
