/** @type {import('tailwindcss').Config} */
export default {
 content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
 theme: {
  extend: {
    fontFamily: {
        inter: ['Inter', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        roboto: ['Roboto', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
    },
    animation: {
      slide: 'slide 50s linear infinite',
      slideTwo: 'slideTwo 50s linear infinite',
      scrollX: 'scrollX 35s linear infinite',
    },
    keyframes: {
      slide: {
      '0%': { transform: 'translateX(0%)' },
      '100%': { transform: 'translateX(-50%)' },
    },
      slideTwo: {
      '0%': { transform: 'translateX(-50%)' },
      '100%': { transform: 'translateX(0%)' },
    },
      scrollX: {
        '0%': { transform: 'translateX(100%)' },
        '100%': { transform: 'translateX(-100%)' },
      },
    },
  },
},
  plugins: [require('@tailwindcss/line-clamp')],
}

