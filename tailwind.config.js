const config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // <-- MAKE SURE THIS LINE EXISTS
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",        // Added just in case you use a src folder
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#F1EFE7',
        tarantino: '#FFB800',
        noir: '#1A1A1A',
        burnt: '#C2410C',
      },
    },
  },
  plugins: [],
};
export default config;