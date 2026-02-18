/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./app/pages/**/*.html",
        "./app/src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#FF0000',
            },
        },
    },
    plugins: [],
}
