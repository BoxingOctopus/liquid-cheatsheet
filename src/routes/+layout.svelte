<script>
	import '../app.css';
	import { resolve } from '$app/paths';
	import { ThemeProvider } from 'flowbite-svelte';
	import Bottle from '#lib/Bottle.svelte';
	import SiteHeader from '#lib/SiteHeader.svelte';
	import { theme } from '#lib/flowbite-theme.js';

	let { children } = $props();

	const links = [
		{ href: resolve('/filters'), label: 'Filters' },
		{ href: resolve('/objects'), label: 'Objects' },
		{ href: resolve('/themes'), label: 'Themes' },
		{ href: resolve('/recipes'), label: 'Recipes' },
		{ href: resolve('/playground'), label: 'Playground' }
	];

	// How far down the page you are fills the bottle in the corner.
	let scrollY = $state(0);
	let viewport = $state(0);
	let height = $state(0);
	let level = $derived(height > viewport ? scrollY / (height - viewport) : 0);
</script>

<svelte:window bind:scrollY bind:innerHeight={viewport} />

<ThemeProvider {theme}>
	<div class="site" bind:clientHeight={height}>
		<a class="skip-link" href="#main">Skip to content</a>

		<SiteHeader name="Liquid Cheat Sheet" {links}>
			{#snippet mark()}<Bottle {level} />{/snippet}
		</SiteHeader>

		{@render children()}

		<footer class="site-footer">
			<div class="wrap">
				<div>
					<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">
						<img src="/cc-by-nc-sa.svg" alt="CC BY-NC-SA 4.0" width="100" height="35" />
					</a>
					<p>
						<a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a>.
						Licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">CC BY-NC-SA 4.0</a>, except for trademarks and the Creative Commons badge.
						Code samples: <a href="/LICENSE-MIT.txt" target="_blank" rel="noopener">MIT</a>.
					</p>
				</div>
				<p class="trademark">
					Unofficial, and not affiliated with or endorsed by Shopify. <a href="https://www.shopify.com" target="_blank" rel="noopener">Shopify</a> is a
					trademark of Shopify Inc. The official reference is <a href="https://shopify.dev/docs/api/liquid" target="_blank" rel="noopener">shopify.dev</a>.
				</p>
			</div>
		</footer>
	</div>
</ThemeProvider>
