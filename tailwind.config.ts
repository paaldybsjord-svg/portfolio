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
        navy: '#0f1e3d',
        ink: '#081127',
        charcoal: '#334155',
        accent: '#2563eb',
        'accent-light': '#3b82f6',
        'accent-dark': '#1d4ed8',
        offwhite: '#eef2f8',
        muted: '#64748b',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
