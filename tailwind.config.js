/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors:{
        "navy":"#0B2545",
        "brand":"#1F4E9A",
        "accent":"#29ABE2",
        "mainRed":"#0066AA",
       ' darkRed':"#981815",
       "dark-cl":"#1F4E9A",
       "primary-clr":"primary-clr",
       "pink":"#29ABE2",
       "dark-pink":"#0066AA",
       "blue-dark":"#0066AA"
       },
       fontFamily: {
        // unified, modern type system (old class names kept so every page picks it up)
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'display': ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        'poppins': ['Inter', 'system-ui', 'sans-serif'],
        'Oswald': ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        'Roboto': ['Inter', 'system-ui', 'sans-serif'],
        'exo': ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        'heading': ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        'text-font': ['Inter', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
          "footerBg":"linear-gradient(120deg, #0B2545 0%, #12356b 60%, #1F4E9A 100%)"
      },
      boxShadow:{
        headerShadow:"0 1px 0 rgba(15,23,42,.06), 0 4px 16px rgba(15,23,42,.06)",
        iconShadow:"0 0 12px 1px #00a82d",
        boxshadow:"0 1px 2px rgba(16,24,40,.06), 0 8px 24px rgba(16,24,40,.08)",
        soft:"0 1px 2px rgba(16,24,40,.05), 0 4px 12px rgba(16,24,40,.06)"
      }
    },
  },
  plugins: [],
}
