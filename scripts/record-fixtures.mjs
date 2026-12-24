// Records what Shopify's own Ruby gem prints for every example on the site and for a set of
// edge cases, so the tests can hold the site and the playground to it.
//
//   gem install liquid && node scripts/record-fixtures.mjs
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { examples } from '../src/lib/examples.js';
import { filterGroups } from '../src/lib/filters.js';
import { tagGroups } from '../src/lib/tags.js';
import { shopData } from '../src/lib/playground/shop.js';
import { edgeCases } from '../tests/edge-cases.js';

const templates = [
	...new Set([
		...Object.values(examples).map((e) => e.code),
		...tagGroups.flatMap((g) => g.tags.filter((t) => t.output !== undefined).map((t) => t.code)),
		...filterGroups.filter((g) => g.core).flatMap((g) => g.rows.map((r) => r.example)),
		...edgeCases
	])
];

const ruby = String.raw`
require 'liquid'
require 'json'
input = JSON.parse($stdin.read)
env = Liquid::Environment.build { |e| e.error_mode = :strict2 }
results = input['templates'].to_h do |source|
  template = Liquid::Template.parse(source, environment: env)
  # A fresh copy each time: increment and decrement write to the data they're given.
  output = template.render(Marshal.load(Marshal.dump(input['data'])))
  [source, template.errors.empty? ? { output: output } : { error: template.errors.first.message }]
rescue Liquid::SyntaxError => e
  [source, { error: e.message }]
end
puts JSON.pretty_generate({ gem: Liquid::VERSION, results: results })
`;

const { stdout, stderr, status } = spawnSync('ruby', ['-e', ruby], {
	input: JSON.stringify({ templates, data: shopData }),
	encoding: 'utf8'
});
if (status !== 0) throw new Error(stderr);
writeFileSync(new URL('../tests/fixtures/ruby-liquid.json', import.meta.url), stdout);
console.log(`Recorded ${templates.length} templates with liquid ${JSON.parse(stdout).gem}`);
