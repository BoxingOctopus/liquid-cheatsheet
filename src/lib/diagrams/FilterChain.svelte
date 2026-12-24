<script>
	// One value moving through a chain of filters, left to right.
	const steps = [
		{ filter: 'product.tags', value: '["blue", "bestseller", "fountain-pen"]' },
		{ filter: '| last', value: '"fountain-pen"' },
		{ filter: "| replace: '-', ' '", value: '"fountain pen"' },
		{ filter: '| capitalize', value: '"Fountain pen"' }
	];
</script>

<figure class="diagram">
	<ol>
		{#each steps as step, i (i)}
			<li>
				<code class={i ? 'filter' : ''}>{step.filter}</code>
				<span class="value">{step.value}</span>
			</li>
		{/each}
	</ol>
	<figcaption>Filters run left to right. Each one takes the value on its left and hands on a new one, so order matters.</figcaption>
</figure>

<style>
	ol { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0; list-style: none; padding: 0; margin: 0; }
	li { position: relative; display: grid; gap: 10px; align-content: space-between; padding: 0 22px 0 0; }
	code { background: none; padding: 0; font-weight: 600; font-size: 14px; }
	.filter { color: var(--filter); }
	.value { font-family: var(--font-mono); font-size: 13px; overflow-wrap: anywhere; background: var(--chip); border-radius: 12px; padding: 10px 12px; min-height: 62px; display: grid; align-items: center; }
	li:not(:last-child)::after { content: ''; position: absolute; right: 6px; bottom: 25px; width: 10px; height: 10px; border: solid var(--filter); border-width: 2.5px 2.5px 0 0; transform: rotate(45deg); }
	@media (max-width: 720px) {
		ol { grid-template-columns: minmax(0, 1fr); gap: 26px; }
		li { padding: 0; gap: 6px; }
		.value { min-height: 0; }
		li:not(:last-child)::after { right: auto; left: 20px; bottom: -15px; transform: rotate(135deg); }
	}
</style>
