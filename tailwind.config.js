/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                gold: {
                    300: '#FDE047',
                    500: '#EAB308',
                    600: '#CA8A04',
                    700: '#A16207',
                    800: '#854D0E',
                    900: '#713F12',
                },
                'luxury-black': '#1a1a1a',
                'luxury-red': '#ef4444',
                'cream': {
                    50: '#FDFBF7',
                    100: '#F7F4EB',
                }
            },
            fontFamily: {
                serif: ['Playfair Display', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideLeft: {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(0)' },
                },
                draw: {
                    '0%': { strokeDasharray: '1000', strokeDashoffset: '1000' },
                    '100%': { strokeDasharray: '1000', strokeDashoffset: '0' },
                },
                pop: {
                    '0%': { transform: 'scale(0)', opacity: '0' },
                    '50%': { transform: 'scale(1.2)' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                }
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-out',
                'slide-up': 'slideUp 0.8s ease-out forwards',
                'slide-down': 'slideDown 0.8s ease-out forwards',
                'slide-left': 'slideLeft 0.3s ease-out forwards',
                'draw': 'draw 1.5s ease-out forwards',
                'pop': 'pop 0.3s ease-out forwards',
            }
        },
    },
    plugins: [],
}
