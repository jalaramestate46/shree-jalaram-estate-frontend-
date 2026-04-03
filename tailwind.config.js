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
				center: 'true',
				padding: '1rem'
			},
			zIndex: {
				'100': '100',
				'1030': '1030'
			},
			colors: {
				widget: '#ABBC73ff',
				primary: '#99BC3Aff',
				secondary: '#65BB04ff'
			}
		},
	},
	plugins: [],
}