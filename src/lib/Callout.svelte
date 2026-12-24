<script>
	// A Flowbite Alert in the site's colours, with a Lucide icon.
	//   tip:  practical notes (lightbulb)
	//   warn: things that break a theme (warning colours, triangle)
	//   info: credits and sources (info circle)
	import { Alert } from 'flowbite-svelte';
	import { Lightbulb, TriangleAlert, Info } from '@lucide/svelte';

	/** @type {{ kind?: 'tip' | 'warn' | 'info', title?: string, children: import('svelte').Snippet }} */
	let { kind = 'tip', title, children } = $props();

	const styles = {
		tip: 'bg-surface dark:bg-surface border border-rule dark:border-rule text-fg dark:text-fg',
		warn: 'bg-warn-bg dark:bg-warn-bg text-fg dark:text-fg',
		info: 'bg-transparent dark:bg-transparent border border-rule dark:border-rule text-fg dark:text-fg'
	};
	const icons = { tip: Lightbulb, warn: TriangleAlert, info: Info };
	const iconColour = { tip: 'text-accent', warn: 'text-warn', info: 'text-muted' };
	const Icon = $derived(icons[kind]);
</script>

<!-- role="note": these are static asides, not live alerts (Flowbite's default role) that screen readers would announce. -->
<Alert color="gray" role="note" class="items-start rounded-2xl text-[15px] {styles[kind]}">
	{#snippet icon()}
		<Icon size={18} class="mt-0.5 shrink-0 {iconColour[kind]}" aria-hidden="true" />
	{/snippet}
	<div class="grid min-w-0 gap-1.5">
		{#if title}<strong class={iconColour[kind]}>{title}</strong>{/if}
		{@render children()}
	</div>
</Alert>
