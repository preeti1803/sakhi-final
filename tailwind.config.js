/** @type {import('tailwindcss').Config} */
module.exports = {
  // CRITICAL: This 'content' array tells NativeWind/Tailwind where to look 
  // for all your 'className' usages. 
  content: [
    // This pattern scans all files in the current directory and subdirectories
    // that end in .js, .jsx, .ts, or .tsx.
    "./App.{js,jsx,ts,tsx}",
    "./<your-source-directory>/**/*.{js,jsx,ts,tsx}",
    // If your project files are in a specific folder like 'src', use:
    // "./src/**/*.{js,jsx,ts,tsx}",
    // If your project files are in the 'app' directory as per your stack trace:
    // "./app/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
