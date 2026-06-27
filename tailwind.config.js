/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    fontFamily:{
      'montserrat':['Montserrat','sans-serif']
    },
    extend: {
      animation:{
        fadeIn:'fadeIn 0.3s ease-in-out'
      },
      keyframes:{
        fadeIn:{
          '0%':{ocapity:0},
          '100%':{ocapity:1},
        }
      }
    },
  },
   plugins: [
    require('daisyui'),
  ],
  daisyui:{
    themes:['night']
  }
}

