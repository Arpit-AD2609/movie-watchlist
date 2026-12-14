import { defineConfig } from "vite"

// Two pages: Vite builds only index.html unless every page is listed here.
export default defineConfig({
	build: {
		rollupOptions: {
			input: {
				main: "index.html",
				watchlist: "watchlist.html",
			},
		},
	},
})
