/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class", // 🌙 permite alternar entre claro/escuro
    content: [
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    theme: {
        extend: {

            colors: {
                slateGlass: "rgba(255,255,255,0.1)",
                slateBorder: "rgba(255,255,255,0.2)",
            },
            backgroundImage: {
                "gradient-violet": "linear-gradient(to right, #7c3aed, #9333ea)",
                "gradient-emerald": "linear-gradient(to right, #10b981, #14b8a6)",
                "gradient-purple": "linear-gradient(to right, #9333ea, #db2777)",
                "gradient-yellow": "linear-gradient(to right, #f59e0b, #f97316)",
            },
            boxShadow: {
                neon: "0 0 20px rgba(139,92,246,0.3)",
                glow: "0 0 30px rgba(16,185,129,0.6)",
            },
            borderRadius: {
                xl2: "1rem",
            },
            transitionProperty: {
                'theme': 'background-color, color, border-color, fill, stroke',
            },
        },
    },
    plugins: [],
};
