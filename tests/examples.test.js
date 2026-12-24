import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { examples, exactWhitespace } from '../src/lib/examples.js';
import { filterGroups } from '../src/lib/filters.js';
import { tagGroups } from '../src/lib/tags.js';

const { results } = JSON.parse(readFileSync(new URL('./fixtures/ruby-liquid.json', import.meta.url), 'utf8'));
const tidy = (/** @type {string} */ s) => s.split('\n').map((line) => line.trim()).filter(Boolean).join('\n');

/** @param {string} source */
function recorded(source) {
	assert.ok(results[source], 'not recorded yet: run node scripts/record-fixtures.mjs');
	assert.equal(results[source].error, undefined);
	return results[source].output;
}

for (const [id, { code, output }] of Object.entries(examples)) {
	test(`example: ${id}`, () => {
		const real = recorded(code);
		if (exactWhitespace.includes(id)) assert.equal(output, real);
		else assert.equal(tidy(output), tidy(real));
	});
}

for (const group of filterGroups.filter((g) => g.core)) {
	for (const row of group.rows) {
		test(`filter: ${row.name}`, () => assert.equal(row.output, recorded(row.example)));
	}
}

for (const tag of tagGroups.flatMap((g) => g.tags)) {
	if (tag.output === undefined || Object.values(examples).some((e) => e.code === tag.code)) continue;
	test(`tag: ${tag.name}`, () => assert.equal(tidy(/** @type {string} */ (tag.output)), tidy(recorded(tag.code))));
}
