/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFB5A7",
        "primary-dark": "#FF9B8A",
        secondary: "#B8E0D2",
        "secondary-dark": "#9DD4C2",
        accent: "#D4A5FF",
        "accent-dark": "#C48AFF",
        background: "#FFF9F5",
        "background-alt": "#FFF0E8",
        text: "#5D4E4E",
        "text-light": "#8B7676",
      },
      fontFamily: {
        sans: ["Nunito", "sans-serif"],
      },
    },
  },
  plugins: [],
};
