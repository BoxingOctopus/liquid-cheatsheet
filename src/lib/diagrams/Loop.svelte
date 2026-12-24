<script>
	// The forloop object across a four-item loop.
	const items = ['Midnight Squid', 'Kelp Forest', 'Coral Blush', 'Glass Dip Pen'];
	const n = items.length;
	/** @type {Array<[string, (i: number) => string | number]>} */
	const rows = [
		['index', (i) => i + 1],
		['index0', (i) => i],
		['rindex', (i) => n - i],
		['rindex0', (i) => n - i - 1],
		['first', (i) => String(i === 0)],
		['last', (i) => String(i === n - 1)],
		['length', () => n]
	];
</script>

<figure class="diagram">
	<table>
		<thead>
			<tr><td></td>{#each items as item (item)}<th scope="col">{item}</th>{/each}</tr>
		</thead>
		<tbody>
			{#each rows as [name, value] (name)}
				<tr>
					<th scope="row"><code>forloop.{name}</code></th>
					{#each items as item, i (item)}
						<td class={{ yes: value(i) === 'true', no: value(i) === 'false' }}>{value(i)}</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
	<figcaption>
		Every <code>for</code> comes with a <code>forloop</code>. In a nested loop, reach the outer one with <code>forloop.parentloop</code>.
	</figcaption>
</figure>

<style>
	table { border-collapse: separate; border-spacing: 5px; width: 100%; min-width: 620px; }
	thead th { font-family: var(--font-display); font-weight: 650; font-size: 15px; background: var(--glass); color: var(--glass-fg); border-radius: 12px 12px 4px 4px; padding: 12px 8px; }
	tbody th { text-align: left; font-weight: 500; padding-right: 10px; }
	tbody th code { background: none; padding: 0; color: var(--logic); }
	td { text-align: center; font-family: var(--font-mono); font-size: 14px; }
	tbody td { background: var(--chip); border-radius: 6px; padding: 6px; }
	td.yes { background: var(--output); color: var(--bg); font-weight: 650; }
	td.no { color: var(--muted); }
</style>
