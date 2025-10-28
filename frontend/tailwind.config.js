/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    container: {
      padding: {
        md: "5rem"
      }
    },
    extend: {
      screens: {
        'xs': '480px',  // Breakpoint tùy chỉnh cho màn hình nhỏ hơn
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      }
    }
  },
  plugins: [],
}

