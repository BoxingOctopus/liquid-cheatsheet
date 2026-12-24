<script>
	// The parts of an output and a tag, each labelled in its syntax colour.
	const rows = [
		[
			['{{', 'output', 'prints'],
			['product', '', 'object'],
			['.title', '', 'property'],
			['| truncate:', 'filter', 'filter'],
			['20', 'filter', 'argument'],
			["'…'", 'filter', 'argument'],
			['}}', 'output', '']
		],
		[
			['{%', 'logic', 'runs'],
			['for', 'logic', 'tag'],
			['tag', '', 'variable'],
			['in product.tags', '', 'array'],
			['limit: 3', '', 'parameter'],
			['%}', 'logic', '']
		]
	];
</script>

<figure class="diagram">
	{#each rows as parts, i (i)}
		<div class="line">
			{#each parts as [text, colour, label], j (j)}
				<span class="part" style:color={colour ? `var(--${colour})` : 'var(--fg)'}>
					<code>{text}{#if text === '20'},{/if}</code>
					<small>{label || '\u00a0'}</small>
				</span>
			{/each}
		</div>
	{/each}
	<figcaption>
		Double braces print something. Brace-percent does something. The colours mean the same thing in every sample on this site:
		<b style:color="var(--output)">output</b>, <b style:color="var(--logic)">logic</b>, <b style:color="var(--filter)">filters</b>.
	</figcaption>
</figure>

<style>
	.line { display: flex; gap: 10px; width: max-content; margin-bottom: 14px; }
	.part { display: grid; justify-items: center; gap: 5px; }
	.part code { background: none; padding: 0 2px 4px; font-size: clamp(16px, 2.4vw, 23px); font-weight: 550; border-bottom: 3px solid currentColor; white-space: nowrap; }
	.part small { font-size: 13px; color: var(--muted); }
	b { font-weight: 700; }
</style>
