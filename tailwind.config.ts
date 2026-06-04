import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#ACD9D4',
          dark: '#2E6B66',
          mid: '#6BBDB6',
        },
        peach: {
          DEFAULT: '#FDEAE3',
          dark: '#DEA67F',
        },
        navy: {
          DEFAULT: '#4C5376',
          light: '#6B7299',
        },
        white: '#FFFFFF',
        'off-white': '#F8F7F5',
        grey: {
          light: '#F0EEEB',
          DEFAULT: '#D0CEC8',
        },
        text: {
          DEFAULT: '#2C2C2C',
          soft: '#5A5A5A',
        },
      },
      fontFamily: {
        fraunces: ['var(--font-fraunces)', 'serif'],
        source: ['var(--font-source-sans)', 'sans-serif'],
      },
      boxShadow: {
        custom: '0 4px 24px rgba(76,83,118,.12)',
        nav: '0 2px 16px rgba(0,0,0,.25)',
        dropdown: '0 8px 32px rgba(76,83,118,.18)',
        hover: '0 8px 24px rgba(0,0,0,.25)',
      },
      borderRadius: {
        'r': '14px',
        'rs': '8px',
      },
      height: {
        'nav': '64px',
      },
      spacing: {
        'nav': '64px',
      }
    },
  },
  plugins: [],
};
export default config;
