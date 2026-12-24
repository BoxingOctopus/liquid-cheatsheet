// Runs Liquid in the browser with liquidjs, adjusted to match Shopify where the two differ.
// tests/engine.test.js holds it to output recorded from Shopify's own Ruby gem.
import { Liquid, Drop, Tag } from 'liquidjs';
import { lint } from './lint.js';
import { shopData } from './shop.js';

/** `self` reads any variable in scope by name: self['product'], self[key]. */
class SelfDrop extends Drop {
	/** @param {string} key @param {any} context */
	liquidMethodMissing(key, context) {
		return context.getSync([key]);
	}
}

/** `{% doc %}` holds LiquidDoc annotations and prints nothing. */
class DocTag extends Tag {
	/** @param {any} token @param {any[]} rest @param {any} liquid */
	constructor(token, rest, liquid) {
		super(token, rest, liquid);
		while (rest.length) {
			if (rest.shift().name === 'enddoc') return;
		}
		throw new Error('{% doc %} is never closed');
	}
	render() {}
}

/**
 * JavaScript can't tell 4 from 4.0, but Liquid can, and it changes how division rounds.
 * Results of float maths are wrapped in this so the next filter in the chain still knows.
 */
class Float extends Number {
	toString() {
		return Number.isInteger(this.valueOf()) ? `${this.valueOf()}.0` : String(this.valueOf());
	}
}

/** @param {unknown} v */
const isFloat = (v) => v instanceof Float || (typeof v === 'number' ? !Number.isInteger(v) : /^\s*-?\d+\.\d/.test(String(v)));

/** @param {(a: number, b: number) => number} op */
const arithmetic = (op) => (/** @type {unknown} */ a, /** @type {unknown} */ b) => {
	const result = op(Number.parseFloat(String(a)) || 0, Number.parseFloat(String(b)) || 0);
	return isFloat(a) || isFloat(b) ? new Float(result) : result;
};

/** Quote literals like 4.0 before they lose the .0, both as a filter's argument and as its input. @param {string} source */
const keepFloats = (source) =>
	source
		.replace(/(\|\s*(?:plus|minus|times|divided_by)\s*:\s*)(-?\d+\.\d+)/g, "$1'$2'")
		.replace(/((?:\{\{-?|=)\s*)(-?\d+\.\d+)(?=\s*\|)/g, "$1'$2'");

/** @param {unknown} cents @param {number} [digits] */
const amount = (cents, digits = 2) =>
	(Number(cents) / 100).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** @param {unknown} s */
const escapeHtml = (s) =>
	String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] ?? c);

/** @param {unknown} s */
const handleize = (s) =>
	String(s ?? '')
		.toLowerCase()
		.replace(/['"()[\]]/g, '')
		.replace(/[^\p{L}\p{N}]+/gu, '-')
		.replace(/^-+|-+$/g, '');

/** @param {any} image @param {...[string, unknown]} args */
function imageUrl(image, ...args) {
	const options = Object.fromEntries(args.filter(Array.isArray));
	if (!options.width && !options.height) throw new Error('image_url needs a width or a height');
	const src = image?.featured_image?.src ?? image?.src ?? image;
	const query = Object.entries(options).map(([k, v]) => `${k}=${v}`).join('&');
	return `//your-shop.example/cdn/shop/files/${src}?v=1&${query}`;
}

/** Shopify-only filters, simplified to what the sample shop needs. */
const shopifyFilters = {
	money: (/** @type {unknown} */ v) => `$${amount(v)}`,
	money_with_currency: (/** @type {unknown} */ v) => `$${amount(v)} CAD`,
	money_without_currency: (/** @type {unknown} */ v) => amount(v),
	money_without_trailing_zeros: (/** @type {unknown} */ v) => `$${amount(v, Number(v) % 100 === 0 ? 0 : 2)}`,
	handleize,
	handle: handleize,
	camelize: (/** @type {unknown} */ s) => String(s ?? '').split(/[\s_-]+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(''),
	pluralize: (/** @type {unknown} */ n, /** @type {string} */ one, /** @type {string} */ many) => (Number(n) === 1 ? one : many),
	link_to: (/** @type {unknown} */ text, /** @type {string} */ url) => `<a href="${escapeHtml(url)}">${text}</a>`,
	image_url: imageUrl,
	image_tag: (/** @type {string} */ url) => `<img src="${url.replace(/&/g, '&amp;')}" alt="">`
};

const engine = new Liquid({ strictFilters: true, ownPropertyOnly: true });
engine.registerTag('doc', DocTag);
for (const [name, filter] of Object.entries(shopifyFilters)) engine.registerFilter(name, /** @type {any} */ (filter));

engine.registerFilter('plus', arithmetic((a, b) => a + b));
engine.registerFilter('minus', arithmetic((a, b) => a - b));
engine.registerFilter('times', arithmetic((a, b) => a * b));
// Two whole numbers divide to a whole number, rounded down, as in Ruby.
engine.registerFilter('divided_by', (a, b) => {
	if (Number(b) === 0 && !isFloat(b)) throw new Error('divided by 0');
	return arithmetic((x, y) => (isFloat(a) || isFloat(b) ? x / y : Math.floor(x / y)))(a, b);
});

/** @param {(s: string) => string} swap */
const base64 = (swap) => (/** @type {unknown} */ s) => swap(String(s ?? ''));
engine.registerFilter('base64_url_safe_encode', base64((s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_')));
engine.registerFilter('base64_url_safe_decode', base64((s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)))));

/**
 * Render a template against the sample shop (or the given data).
 * @param {string} source
 * @param {Record<string, unknown>} [data]
 * @returns {{ html: string, error?: undefined } | { html?: undefined, error: string }}
 */
export function run(source, data = shopData) {
	const problem = lint(source);
	if (problem) return { error: `Line ${problem.line}: ${problem.message}` };
	try {
		return { html: engine.parseAndRenderSync(keepFloats(source), structuredClone(data), { globals: { self: new SelfDrop() }, renderLimit: 500 }) };
	} catch (error) {
		// liquidjs appends a code frame after the first line; the message is enough here.
		return { error: /** @type {Error} */ (error).message.split('\n')[0] };
	}
}
