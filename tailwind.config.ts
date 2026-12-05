import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { navy: '#0B1E3A', red: '#E63946', ink: '#101827' }, fontFamily: { sans: ['var(--font-inter)', 'Arial', 'sans-serif'] } } },
  plugins: [],
}
export default config

