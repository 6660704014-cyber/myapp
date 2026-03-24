// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // ตรวจสอบให้แน่ใจว่าบรรทัดนี้ครอบคลุมไฟล์ .jsx
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}