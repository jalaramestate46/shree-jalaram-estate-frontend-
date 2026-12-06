/** @type {import('tailwindcss').Config} */
export default {
	content: [
		"./index.html",
		"./src/**/*.{js,ts,jsx,tsx}",
	],
	darkMode: "class",
	theme: {
		extend: {
			container: {
				center: true,
				padding: '1rem'
			},
			fontFamily: {
				sans: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
				serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
			},
			zIndex: {
				'100': '100',
				'1030': '1030'
			},
			colors: {
				widget: '#ABBC73ff',
				primary: '#99BC3Aff',
				secondary: '#65BB04ff',
				forest: {
					950: '#101b20',
					900: '#182419',
					800: '#263624',
					700: '#354632',
					600: '#43563d',
				},
				sage: {
					50: '#f7f8f4',
					100: '#eef2e6',
					200: '#dce4cd',
					300: '#c7d99a',
					400: '#a6c85c',
					500: '#718352',
					600: '#526640',
				},
				ivory: {
					50: '#fbfaf7',
					100: '#f7f6f1',
					200: '#edece3',
				}
			}
		},
	},
	plugins: [],
}
