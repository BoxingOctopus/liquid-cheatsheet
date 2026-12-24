<script>
	import '@fontsource-variable/bricolage-grotesque';
	import '@fontsource-variable/instrument-sans';
	import '@fontsource-variable/jetbrains-mono';
	import '../app.css';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { ThemeProvider, Navbar, NavBrand, Button, Dropdown, DropdownItem, Footer } from 'flowbite-svelte';
	import { Menu, X, BookOpen, Filter, Boxes, Layers, ChefHat, FlaskConical } from '@lucide/svelte';
	import Bottle from '#lib/Bottle.svelte';
	import ThemeToggle from '#lib/ThemeToggle.svelte';
	import { theme } from '#lib/flowbite-theme.js';

	let { children } = $props();
	let menuOpen = $state(false);

	const links = /** @type {const} */ ([
		{ href: resolve('/'), label: 'Cheat Sheet', icon: BookOpen },
		{ href: resolve('/filters'), label: 'Filters', icon: Filter },
		{ href: resolve('/objects'), label: 'Objects', icon: Boxes },
		{ href: resolve('/themes'), label: 'Themes', icon: Layers },
		{ href: resolve('/recipes'), label: 'Recipes', icon: ChefHat },
		{ href: resolve('/playground'), label: 'Playground', icon: FlaskConical }
	]);

	// How far down the page you are fills the bottle in the corner.
	let scrollY = $state(0);
	let viewport = $state(0);
	let height = $state(0);
	let level = $derived(height > viewport ? scrollY / (height - viewport) : 0);
</script>

<svelte:window bind:scrollY bind:innerHeight={viewport} />

<ThemeProvider {theme}>
	<div bind:clientHeight={height}>
		<div class="top" data-theme="dark">
			<div class="wrap">
				<Navbar fluid class="bg-transparent px-0 py-3 sm:px-0 dark:bg-transparent" aria-label="Site">
					<NavBrand href={resolve('/')} class="gap-2 text-fg no-underline">
						<Bottle {level} />
						<span class="font-display text-[17px] font-bold">Liquid Cheat Sheet</span>
					</NavBrand>
					<div class="flex items-center gap-2">
						<div class="hidden items-center gap-1 lg:flex">
							{#each links.slice(1) as link (link.href)}
								<a href={link.href} class="rounded-full px-3 py-1.5 text-[15px] no-underline hover:bg-gray-700 {page.url.pathname === link.href ? 'text-accent' : 'text-fg'}" aria-current={page.url.pathname === link.href ? 'page' : undefined}>{link.label}</a>
							{/each}
						</div>
						<ThemeToggle />
						<div class="lg:hidden">
							<Button color="alternative" size="xs" class="p-2" aria-label="Menu" title="Menu" aria-haspopup="menu" aria-expanded={menuOpen}>
								{#if menuOpen}<X size={18} aria-hidden="true" />{:else}<Menu size={18} aria-hidden="true" />{/if}
							</Button>
							<Dropdown bind:isOpen={menuOpen} simple placement="bottom-end" activeUrl={page.url.pathname} class="w-56">
								{#each links as link (link.href)}
									<DropdownItem href={link.href} class="flex items-center gap-2" classes={{ active: 'flex items-center gap-2 font-semibold' }} onclick={() => (menuOpen = false)}>
										<link.icon size={16} aria-hidden="true" />
										{link.label}
									</DropdownItem>
								{/each}
							</Dropdown>
						</div>
					</div>
				</Navbar>
			</div>
		</div>

		{@render children()}

		<div class="wrap">
			<Footer class="mt-20 rounded-none border-t border-rule bg-transparent px-0 py-6 text-sm text-muted shadow-none md:block md:px-0 md:py-6 dark:border-rule dark:bg-transparent">
				<p><a href="https://boxingoctop.us" target="_blank" rel="noopener">A Boxing Octopus Creative Project</a></p>
				<div class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
					<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener" class="shrink-0">
						<img src="/cc-by-nc-sa.svg" alt="Creative Commons BY-NC-SA 4.0 license" width="120" height="42" />
					</a>
					<p>
						Licensed under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="license noopener">CC BY-NC-SA 4.0</a>, except
						for trademarks and the Creative Commons badge.<br />
						Code samples: <a href="https://github.com/BoxingOctopus/liquid-cheatsheet/blob/main/LICENSE-MIT" target="_blank" rel="noopener">MIT</a>
					</p>
				</div>
				<p class="mt-3">
					Unofficial, and not affiliated with or endorsed by Shopify. <a href="https://www.shopify.com" target="_blank" rel="noopener">Shopify</a> is a
					trademark of Shopify Inc. The official reference is <a href="https://shopify.dev/docs/api/liquid" target="_blank" rel="noopener">shopify.dev</a>.
				</p>
			</Footer>
		</div>
	</div>
</ThemeProvider>
