import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { run } from '../src/lib/playground/engine.js';

const { results } = JSON.parse(readFileSync(new URL('./fixtures/ruby-liquid.json', import.meta.url), 'utf8'));

// liquidjs leaves out the line breaks Shopify puts between table rows. They don't show in HTML.
const rows = (/** @type {string} */ html) => html.replace(/\n*(<\/?tr[^>]*>)\n*/g, '$1');

// The playground should print what Shopify prints, and refuse what Shopify refuses.
for (const [source, expected] of Object.entries(results)) {
	test(source.replace(/\s+/g, ' '), () => {
		const actual = run(source);
		if (expected.error) assert.ok(actual.error, `Shopify rejects this, the playground printed: ${actual.html}`);
		else assert.equal(actual.html && rows(actual.html), rows(expected.output), actual.error);
	});
}
