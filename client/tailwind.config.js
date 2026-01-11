/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ayur: {
                    green: '#2F5233', // Deep leafy green
                    light: '#76B947', // Fresh light green
                    earth: '#947C5C', // Earthy brown/gold
                    cream: '#F1F2EB', // Background
                }
            }
        },
    },
    plugins: [],
}
