import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
      },
      colors: {
        cyan: {
          400: '#00f5d4',
        },
        amber: {
          400: '#fca311',
        },
        lime: {
          400: '#84cc16',
        },
        fuchsia: {
          400: '#e879f9',
        },
        rose: {
          400: '#fb7185',
        },
        indigo: {
          400: '#818cf8',
        },
        // Add missing colors for team progress bars
        blue: {
          400: '#60a5fa',
        },
        orange: {
          400: '#fb923c',
        },
        green: {
          400: '#4ade80',
        },
        pink: {
          400: '#f472b6',
        },
        red: {
          400: '#f87171',
        },
        purple: {
          400: '#a78bfa',
        },
      },
    },
  },
  plugins: [],
};

export default config;
