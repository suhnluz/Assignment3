/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Earth-tone color palette as per PRD
                earth: {
                    50: '#f5f3f0',
                    100: '#e8e0d6',
                    200: '#d4c4b0',
                    300: '#bda388',
                    400: '#a6896f',
                    500: '#8f7359',
                    600: '#7a614d',
                    700: '#654f41',
                    800: '#544237',
                    900: '#473a30',
                },
                // Risk level colors for map
                risk: {
                    low: '#90EE90',
                    medium: '#FFD700',
                    high: '#FF6347',
                    critical: '#8B0000',
                },
            },
        },
    },
    plugins: [],
}


