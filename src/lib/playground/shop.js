// The pretend shop behind the playground and the worked examples: an ink store run by an octopus.
// Prices are in cents, like the real thing.

/** @param {any} p */
const product = (p) => ({
	available: true,
	compare_at_price: null,
	description: '',
	vendor: 'Octopus Ink Co.',
	type: 'Bottled ink',
	url: `/products/${p.handle}`,
	price_min: p.price,
	price_max: p.price,
	price_varies: false,
	featured_image: { src: `${p.handle}.jpg`, alt: `A bottle of ${p.title}`, width: 1600, height: 1600 },
	...p
});

export const products = [
	product({
		id: 101,
		title: 'Midnight Squid',
		handle: 'midnight-squid',
		price: 2400,
		compare_at_price: 3000,
		tags: ['blue', 'bestseller', 'fountain-pen'],
		description: '<p>A <strong>deep blue-black</strong> that dries slowly and forgives nothing.</p>',
		options_with_values: [{ name: 'Size', values: ['30 ml', '80 ml'] }],
		variants: [
			{ id: 1, title: '30 ml', price: 2400, available: true, sku: 'INK-MS-30' },
			{ id: 2, title: '80 ml', price: 4800, available: false, sku: 'INK-MS-80' }
		]
	}),
	product({ id: 102, title: 'Kelp Forest', handle: 'kelp-forest', price: 1850, tags: ['green', 'new'], variants: [{ id: 3, title: 'Default Title', price: 1850, available: true, sku: 'INK-KF' }] }),
	product({ id: 103, title: 'coral blush', handle: 'coral-blush', price: 1650, available: false, tags: ['pink'], variants: [{ id: 4, title: 'Default Title', price: 1650, available: false, sku: 'INK-CB' }] }),
	product({ id: 104, title: 'Glass Dip Pen', handle: 'glass-dip-pen', price: 3200, vendor: 'Tentacle Tools', type: 'Pen', tags: ['pen', 'new'], variants: [{ id: 5, title: 'Default Title', price: 3200, available: true, sku: 'PEN-GD' }] })
];

const lines = [
	{ product: products[0], variant: products[0].variants[0], quantity: 2 },
	{ product: products[3], variant: products[3].variants[0], quantity: 1 }
].map((l) => ({
	...l,
	title: l.product.title,
	url: l.product.url,
	original_line_price: l.quantity * (l.product.compare_at_price ?? l.variant.price),
	final_line_price: l.quantity * l.variant.price
}));

/** Everything a playground template can see. */
export const shopData = {
	shop: { name: 'Octopus Ink Co.', currency: 'CAD', money_format: '${{amount}}' },
	product: products[0],
	collection: { title: 'All Ink', handle: 'all', url: '/collections/all', products, products_count: products.length },
	cart: {
		items: lines,
		item_count: lines.reduce((n, l) => n + l.quantity, 0),
		total_price: lines.reduce((n, l) => n + l.final_line_price, 0),
		note: ''
	},
	customer: null,
	template: { name: 'product' },
	routes: { root_url: '/', cart_url: '/cart' }
};
