import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { themeCheckRun } from '@shopify/theme-check-node';

// The recipes on the site are files from this theme, so it has to pass Shopify's linter.
test('the sample theme passes Theme Check', async () => {
	const { offenses } = await themeCheckRun(fileURLToPath(new URL('../samples/theme', import.meta.url)));
	assert.deepEqual(offenses.map((o) => `${o.uri.split('/theme/')[1]}:${o.start.line + 1} ${o.check}: ${o.message}`), []);
});
