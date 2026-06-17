import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta oficial KAMI CO. — Brandbook 2024
        brand: {
          50:  '#FFF0F2',
          100: '#FFD6DB',
          400: '#F03554',  // vermelho secundário
          500: '#E8103A',
          600: '#E2042A',  // vermelho principal — cor primária da marca
          700: '#B8021F',
          900: '#7A0114',
        },
        charcoal: {
          DEFAULT: '#463E3F',  // chumbo — cor secundária da marca
          light:   '#6B6263',
          dark:    '#2E2829',
        },
        cream: {
          DEFAULT: '#EFEEE8',  // off-white — fundo claro oficial
          dark:    '#E0DED7',
        },
      },
      fontFamily: {
        // Tipografia oficial KAMI CO. — Brandbook 2024
        display: ['Ramabhadra', 'system-ui', 'sans-serif'],  // títulos e logo
        sans:    ['Poppins', 'system-ui', 'sans-serif'],      // corpo de texto
      },
    },
  },
  plugins: [],
}
export default config
