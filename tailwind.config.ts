import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effaff",
          100: "#dff4ff",
          500: "#0098cc",
          600: "#007eaa",
          700: "#016fc0",
          900: "#07324a"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
