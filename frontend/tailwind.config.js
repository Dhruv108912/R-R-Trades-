/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--bg-main, #f8fafc)',
        foreground: 'var(--text-dark, #0f172a)',
        muted: {
          DEFAULT: '#f1f5f9',
          foreground: '#64748b'
        }
      }
    },
  },
  plugins: [],
}
