<script>
	// Home page: the same three values followed from store data, through a template, onto the page.
	import { highlight } from '#lib/highlight.js';

	const template = `<h2>{{ product.title }}</h2>

{% if product.available %}
  <p>{{ product.price | money }}</p>
{% else %}
  <p>Sold out</p>
{% endif %}`;
	const data = `{
  "title": "Midnight Squid",
  "price": 2400,
  "available": true
}`;
</script>

<figure class="pour" aria-label="Store data plus a Liquid template makes HTML">
	<div class="step">
		<h2>Your store’s data</h2>
		<pre>{@html highlight(data, 'json')}</pre>
	</div>
	<svg class="arrow" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 12c8-9 14 9 22 0h10M28 5l8 7-8 7" /></svg>
	<div class="step wide">
		<h2>goes through Liquid</h2>
		<pre>{@html highlight(template)}</pre>
	</div>
	<svg class="arrow" viewBox="0 0 40 24" aria-hidden="true"><path d="M2 12c8-9 14 9 22 0h10M28 5l8 7-8 7" /></svg>
	<div class="step">
		<h2>and comes out as a page</h2>
		<div class="product">
			<svg viewBox="0 0 120 90" aria-hidden="true">
				<rect x="50" y="8" width="20" height="16" rx="3" fill="#0f2b20" />
				<path d="M44 24h32v8l12 12v32a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8V44l12-12z" fill="#c5dacc" />
				<path d="M32 50c10-6 18 5 28 0s18-5 28 0v26a8 8 0 0 1-8 8H40a8 8 0 0 1-8-8z" fill="#1b3a6b" />
			</svg>
			<strong>Midnight Squid</strong>
			<span>$24.00</span>
		</div>
	</div>
</figure>

<style>
	.pour { margin: 0; display: grid; grid-template-columns: minmax(0, 1fr) 40px minmax(0, 1.5fr) 40px minmax(0, 0.9fr); gap: 14px; align-items: center; }
	.step { min-width: 0; display: grid; gap: 10px; align-self: stretch; grid-template-rows: auto 1fr; }
	h2 { font-family: var(--font-sans); font-size: 15px; font-weight: 500; letter-spacing: 0; color: #bcd6c6; }
	pre { margin: 0; padding: 16px; border-radius: 16px; background: #061d16; border: 1px solid var(--glass-rule); font-family: var(--font-mono); font-size: 13px; line-height: 1.6; overflow-x: auto; font-variant-ligatures: none; }
	.arrow { width: 40px; fill: none; stroke: #b6ea6f; stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
	.product { display: grid; justify-items: center; align-content: center; gap: 2px; padding: 16px; border-radius: 16px; background: #f8fcf7; color: #0f2b20; }
	.product svg { width: 104px; margin-bottom: 6px; }
	.product strong { font-family: var(--font-display); font-size: 19px; }
	@media (max-width: 860px) {
		.pour { grid-template-columns: minmax(0, 1fr); justify-items: center; }
		.step { width: 100%; }
		.arrow { transform: rotate(90deg); }
	}
</style>
