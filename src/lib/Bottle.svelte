<script>
	// The site's mark: an ink bottle. It fills up as you scroll down the page.
	/** @type {{ level?: number, size?: number }} */
	let { level = 0.6, size = 26 } = $props();
	const id = $props.id();
	let top = $derived(28 - 15 * Math.min(1, Math.max(0.22, level)));
</script>

<svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
	<clipPath {id}><path d="M12 5h8v5.5l5.2 5A5 5 0 0 1 27 19v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5a5 5 0 0 1 1.8-3.5l5.2-5z" /></clipPath>
	<rect clip-path="url(#{id})" x="0" y={top} width="32" height="32" fill="#b6ea6f" />
	<path d="M12 5h8v5.5l5.2 5A5 5 0 0 1 27 19v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5a5 5 0 0 1 1.8-3.5l5.2-5z" fill="none" stroke="#e2f3e6" stroke-width="2" stroke-linejoin="round" />
	<path d="M10.5 4.5h11" stroke="#e2f3e6" stroke-width="3" stroke-linecap="round" />
</svg>
