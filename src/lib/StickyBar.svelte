<script>
	/** Sticky search bar + section links. Publishes its height as --sticky-h so section anchors land below it. */
	/** @type {{ children: import('svelte').Snippet }} */
	let { children } = $props();
	let h = $state(0);
	let landed = false;

	// No cleanup: on client-side navigation the next page's bar sets it before this one is destroyed.
	$effect(() => {
		if (!h) return;
		document.documentElement.style.setProperty('--sticky-h', `${h}px`);

		// The browser jumps to a #link before the height is known, so land again once it is.
		if (landed) return;
		landed = true;
		requestAnimationFrame(() => {
			document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
		});
	});
</script>

<div class="sticky-bar" bind:clientHeight={h}>
	<div class="wrap">{@render children()}</div>
</div>
