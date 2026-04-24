/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kashmir: {
          maroon: '#5B132F',
          saffron: '#D88B23',
          cream: '#F7EFE0',
          walnut: '#3B2B20',
          gold: '#D6B46D',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Lora"', 'serif'],
      },
      boxShadow: {
        premium: '0 15px 45px -15px rgba(59, 43, 32, 0.35)',
      },
      backgroundImage: {
        'kashmir-pattern':
          'radial-gradient(circle at 20% 20%, rgba(214, 180, 109, 0.18), transparent 45%), radial-gradient(circle at 80% 10%, rgba(216, 139, 35, 0.14), transparent 35%), radial-gradient(circle at 50% 80%, rgba(91, 19, 47, 0.12), transparent 40%)',
      },
    },
  },
  plugins: [],
}

