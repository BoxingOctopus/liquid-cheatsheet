<script>
	import { onMount } from 'svelte';
	import { Button } from 'flowbite-svelte';
	import { Sun, Moon } from '@lucide/svelte';

	// Follows the system setting until the user picks a theme; the choice is then remembered.
	let theme = $state(/** @type {'light' | 'dark'} */ ('light'));

	onMount(() => {
		const media = window.matchMedia('(prefers-color-scheme: dark)');
		const saved = document.documentElement.dataset.theme;
		theme = saved === 'light' || saved === 'dark' ? saved : media.matches ? 'dark' : 'light';

		const onSystemChange = (/** @type {MediaQueryListEvent} */ e) => {
			if (!document.documentElement.dataset.theme) theme = e.matches ? 'dark' : 'light';
		};
		media.addEventListener('change', onSystemChange);
		return () => media.removeEventListener('change', onSystemChange);
	});

	function toggle() {
		theme = theme === 'dark' ? 'light' : 'dark';
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// Storage blocked (private mode etc.): the toggle still works for this page view.
		}
	}

	let label = $derived(theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
</script>

<!-- The header is always dark, so the icon follows the page's theme from script, not a dark: variant. -->
<Button color="alternative" size="xs" class="p-2" onclick={toggle} aria-label={label} title={label}>
	{#if theme === 'dark'}<Sun size={18} aria-hidden="true" />{:else}<Moon size={18} aria-hidden="true" />{/if}
</Button>
