import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0d4d4d',
          light: '#165757',
          dark: '#062f2f',
        },
        gold: {
          DEFAULT: '#d4a574',
          light: '#e6c7a0',
          dark: '#b8874c',
        },
        accent: {
          orange: '#e87722',
          teal: '#2d8b8b',
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
