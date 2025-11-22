


/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // This is the crucial part for Next.js App Router
    './app/**/*.{js,ts,jsx,tsx,mdx}', 
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}