import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [react()],
	server: {
		proxy: {
			'/nyt': {
				target: 'https://api.nytimes.com',
				changeOrigin: true,
				rewrite: path => path.replace(/^\/nyt/, ''),
			},
		},
	},
})
