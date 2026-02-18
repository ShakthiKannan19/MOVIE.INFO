/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
    colors:{
      primary: "#030014",
      secondary: "#151312",
      light:{
        100:"#D6D6FF",
        200:"#A8B5DB",
        300:"#9CA4AB"
      },
      gray:{
        100:"#ededee",
        200:"#c6d5da",
      },
      dark:{
        100:"#221f3d",
        200:"#0f0D23",
      },
      accent:"#AB8BFF",
      white:"#FFFFFF",
      red:"#gf5f55"
    }
  },
  plugins: [],
}