import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { defineConfig } from 'vite';

// Absolute site origin for canonical URLs, Open Graph tags and the sitemap.
// Set SITE_URL to pin a custom domain; on Vercel it falls back to the production domain.
const siteUrl = (
	process.env.SITE_URL ||
	(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')
).replace(/\/+$/, '');

export default defineConfig({
	define: {
		__SITE_URL__: JSON.stringify(siteUrl)
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			// Fully prerendered static site: ./build, or .vercel/output on Vercel
			adapter: adapter(),
			prerender: {
				// "Try it" links carry their code in the hash, so it never matches an id on the playground page.
				handleMissingId: ({ path, id, message }) => {
					if (path !== '/playground') throw new Error(`${message} (#${id})`);
				}
			}
		})
	]
});
