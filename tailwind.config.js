/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        'void-2': '#0a0a0f',
        'void-3': '#0f0f18',
        'neon-blue': '#4d7cff',
      },
    },
  },
  plugins: [],
}
