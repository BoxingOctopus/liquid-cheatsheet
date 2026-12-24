<script>
	// From a URL to HTML, and the shortcut for refreshing one piece of the page.
	const steps = [
		{ title: 'Someone opens a URL', code: '/products/kelp' },
		{ title: 'Shopify picks a template', code: 'product.json' },
		{ title: 'Its sections render', code: 'main-product, featured…' },
		{ title: 'The layout wraps them', code: 'theme.liquid' },
		{ title: 'The browser gets HTML', code: 'No Liquid left in it' }
	];
</script>

<figure class="diagram">
	<ol>
		{#each steps as step (step.title)}
			<li><b>{step.title}</b><code>{step.code}</code></li>
		{/each}
	</ol>
	<div class="loop">
		<svg viewBox="0 0 600 46" preserveAspectRatio="none" aria-hidden="true"><path d="M598 0v24q0 16-16 16H18Q2 40 2 24V6" /></svg>
		<p><b>Later, without a reload:</b> JavaScript asks for <code>?section_id=…</code> and only that section renders again.</p>
	</div>
	<figcaption>
		Liquid runs on Shopify’s servers, once per request. It can’t react to a click. For that you need JavaScript, which can ask Liquid to
		render a section again.
	</figcaption>
</figure>

<style>
	ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(130px, 1fr)); gap: 26px; min-width: 860px; counter-reset: s; }
	li { position: relative; background: var(--chip); border-radius: 14px; padding: 14px; display: grid; gap: 8px; align-content: space-between; font-size: 15px; line-height: 1.3; }
	li code { background: none; padding: 0; font-size: 12px; color: var(--muted); }
	li:not(:last-child)::after { content: ''; position: absolute; right: -17px; top: calc(50% - 5px); width: 9px; height: 9px; border: solid var(--logic); border-width: 2.5px 2.5px 0 0; transform: rotate(45deg); }
	.loop { min-width: 860px; padding-left: 43%; padding-right: 8%; }
	.loop svg { width: 100%; height: 40px; display: block; fill: none; stroke: var(--output); stroke-width: 2.5; margin-top: 4px; }
	.loop path { vector-effect: non-scaling-stroke; }
	.loop p { font-size: 14px; text-align: center; margin: 6px auto 0; }
</style>
