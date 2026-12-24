<script>
	// The top of every page: title and intro on dark glass, ending in a liquid surface.
	// `children` is the intro; `extra` is optional and sits below it (the home page's diagram).
	import { asset } from '$app/paths';

	/** @type {{ title: string, children: import('svelte').Snippet, extra?: import('svelte').Snippet }} */
	let { title, children, extra } = $props();
</script>

<header class="top" data-theme="dark">
	<div class="wrap inner">
		<div class="words">
			<h1>{title}</h1>
			<p>{@render children()}</p>
		</div>
		<div class="mark">
			<img src={asset('ink-mark.svg')} alt="" width="128" height="152" />
			<p>Shopify Liquid</p>
		</div>
		{#if extra}<div class="extra">{@render extra()}</div>{/if}
	</div>
</header>
<svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
	<path d="M0 0H1440V26C1260 62 1090 50 900 30 700 9 560 4 380 26 230 44 110 48 0 30z" />
</svg>

<style>
	.inner { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 48px; row-gap: 36px; padding-block: 44px 28px; }
	.words { display: grid; gap: 18px; min-width: 0; }
	.words p { font-size: 18px; max-width: 58ch; color: #bcd6c6; }
	.mark { display: grid; justify-items: center; gap: 12px; font-size: 15px; font-weight: 550; color: #bcd6c6; white-space: nowrap; }
	.mark img { display: block; width: clamp(70px, 9vw, 104px); height: auto; }
	.extra { grid-column: 1 / -1; min-width: 0; }
	.wave { display: block; width: 100%; height: clamp(26px, 4vw, 56px); margin-top: -1px; }
	.wave path { fill: var(--glass); }
	@media (max-width: 640px) {
		.inner { column-gap: 20px; padding-block: 28px 18px; align-items: start; }
		.mark { grid-row: 1; grid-column: 1 / -1; grid-auto-flow: column; justify-content: start; align-items: center; }
		.mark img { width: 44px; }
		.words p { font-size: 16.5px; }
		.words { grid-column: 1 / -1; }
	}
</style>
