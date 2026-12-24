// The sample theme in /samples/theme, as text. The site shows these files as they are, and
// tests/theme.test.js runs Shopify's Theme Check on them.
const files = /** @type {Record<string, string>} */ (
	import.meta.glob('../../samples/theme/**/*.{liquid,json,js}', { query: '?raw', import: 'default', eager: true })
);

/** @param {string} path e.g. "snippets/price.liquid" */
export function themeFile(path) {
	const code = files[`../../samples/theme/${path}`];
	if (code === undefined) throw new Error(`No sample theme file at ${path}`);
	const lang = path.endsWith('.json') ? 'json' : path.endsWith('.js') ? 'js' : 'liquid';
	return { code, lang, file: path };
}
