/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                'template-purple': '#5267DF',
                'template-red': '#FA5959',
                'template-blue': '#242A45',
                'template-grey': '#9194A2',
                'template-white': '#f7f7f7',
                'template-dark-card': '#4b5563', // gray-600
                cyan: {
                    500: '#06b6d4',
                    600: '#0891b2',
                },
                blue: {
                    500: '#3b82f6',
                    600: '#2563eb',
                },
            },
            fontFamily: {
                Poppins: ['Poppins, sans-serif'], // برگردوندن از نسخه قدیمی
            },
            container: {
                center: true,
                padding: '1rem',
                screens: {
                    lg: '1124px',
                    xl: '1124px',
                    '2xl': '1124px',
                },
            },
        },
    },
    plugins: [],
};