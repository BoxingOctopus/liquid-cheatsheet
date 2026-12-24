<script>
	// How the main objects lead to each other. Boxes are objects; labels on the lines are properties.
	/** @type {Array<{ id: string, x: number, y: number, w?: number, main?: boolean }>} */
	const nodes = [
		{ id: 'collection', x: 20, y: 140, main: true },
		{ id: 'product', x: 300, y: 140, main: true },
		{ id: 'variant', x: 600, y: 140 },
		{ id: 'image', x: 600, y: 30 },
		{ id: 'metafield', x: 300, y: 30 },
		{ id: 'cart', x: 20, y: 270, main: true },
		{ id: 'line_item', x: 300, y: 270 },
		{ id: 'customer', x: 20, y: 380, main: true },
		{ id: 'order', x: 300, y: 380 },
		{ id: 'address', x: 600, y: 380 }
	];
	const W = 130, H = 46;
	const lines = [
		{ d: 'M150 163H296', label: '.products', x: 223, y: 153 },
		{ d: 'M430 163H596', label: '.variants', x: 513, y: 153 },
		{ d: 'M430 150C510 140 520 60 596 54', label: '.images', x: 500, y: 84 },
		{ d: 'M365 140V80', label: '.metafields', x: 418, y: 116 },
		{ d: 'M665 140V80', label: '.image', x: 696, y: 116 },
		{ d: 'M150 293H296', label: '.items', x: 223, y: 283 },
		{ d: 'M365 270V190', label: '.product', x: 408, y: 236 },
		{ d: 'M430 293C540 290 620 270 660 190', label: '.variant', x: 604, y: 284 },
		{ d: 'M150 403H296', label: '.orders', x: 223, y: 393 },
		{ d: 'M365 380V320', label: '.line_items', x: 420, y: 354 },
		{ d: 'M100 426C200 470 540 470 640 430', label: '.addresses', x: 370, y: 448 }
	];
</script>

<figure class="diagram">
	<svg viewBox="0 0 760 470" role="img" aria-label="Object map: collection has products; product has variants, images and metafields; cart has items, each with a product and variant; customer has orders and addresses; orders have line items.">
		<defs>
			<marker id="graph-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--logic)" /></marker>
		</defs>
		<g fill="none" stroke="var(--logic)" stroke-width="2">
			{#each lines as l (l.label + l.x)}<path d={l.d} marker-end="url(#graph-arrow)" />{/each}
		</g>
		<g font-family="var(--font-mono)" font-size="13" text-anchor="middle" fill="var(--logic)" stroke="var(--surface)" stroke-width="5" paint-order="stroke">
			{#each lines as l (l.label + l.x)}<text x={l.x} y={l.y}>{l.label}</text>{/each}
		</g>
		{#each nodes as n (n.id)}
			<rect x={n.x} y={n.y} width={W} height={H} rx="14" fill={n.main ? 'var(--glass)' : 'var(--chip)'} stroke={n.main ? 'var(--glass-rule)' : 'none'} />
			<text x={n.x + W / 2} y={n.y + 29} text-anchor="middle" font-family="var(--font-mono)" font-weight="600" font-size="15" fill={n.main ? 'var(--hl-out)' : 'var(--fg)'}>{n.id}</text>
		{/each}
	</svg>
	<figcaption>Dark boxes are objects a page hands you directly. Follow the arrows for the rest: <code>cart.items</code>, then <code>item.product.metafields</code>.</figcaption>
</figure>

<style>
	svg { width: 100%; min-width: 640px; height: auto; display: block; }
</style>
