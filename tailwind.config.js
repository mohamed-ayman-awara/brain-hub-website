/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // Ensure Tailwind scans all relevant files
    theme: {
        extend: {
        colors: {
            mainColor: "#ff5757",
            secColor: "#004aad",
            bgColor : "#004bad85",
        },
        },
    },
    plugins: [],
};
