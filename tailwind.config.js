// filepath: c:\Users\HP\OneDrive\Desktop\project\weather-dashboard\tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"], // Ensure all relevant files are included
  darkMode: "class", // Enable dark mode via the "dark" class
  theme: {
    extend: {
      colors: {
        primary: "#2563EB", // Blue
        secondary: "#60A5FA", // Light Blue
        accent: "#FBBF24", // Amber
        background: "#F3F4F6", // Light Gray
        darkBackground: "#1F2937", // Dark Gray
        error: "#EF4444", // Red for errors
      },
      fontFamily: {
        sans: ["Inter", "Roboto", "sans-serif"], // Ensure "Inter" is imported in your project
      },
      borderRadius: {
        xl: "1.5rem", // Extra-large border radius
      },
      animation: {
        fadeIn: "fadeIn 1s ease-in-out", // Custom fade-in animation
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/typography"), // Plugin for rich text styling
  ],
};