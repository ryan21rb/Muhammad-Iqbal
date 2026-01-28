// tailwind.config.js
import defaultTheme from 'tailwindcss/defaultTheme';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                masjid: {
                    50: '#f2f9f5',
                    100: '#e1f3e8',
                    500: '#52a87d',
                    800: '#1e4233',
                    900: '#153024',
                },
                sand: '#f8f5f2',
            },
            // --- TAMBAHAN ANIMASI DI SINI ---
            animation: {
                'blob': 'blob 7s infinite', // Background gerak abstrak
                'float': 'float 6s ease-in-out infinite', // Melayang naik turun
                'spin-slow': 'spin 15s linear infinite', // Muter sangaaaaat pelan
                'wiggle': 'wiggle 2s ease-in-out infinite', // Goyang dikit
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-15px)' }, // Naik 15px
                },
                wiggle: {
                    '0%, 100%': { transform: 'rotate(-6deg)' },
                    '50%': { transform: 'rotate(6deg)' },
                }
            }
        },
    },

    plugins: [require('@tailwindcss/forms')],
};