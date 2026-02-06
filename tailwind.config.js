/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/renderer/**/*.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {},
  },
  //dev:specify the plugin for tsilwindcss typogra[phy ]
  plugins: [require('@tailwindcss/typography')],
};
