<script>
	import About from '#lib/About.svelte';
	import Banner from '#lib/Banner.svelte';
	import Seo from '#lib/Seo.svelte';
	import StickyBar from '#lib/StickyBar.svelte';
	import FilterInput from '#lib/FilterInput.svelte';
	import SectionLinks from '#lib/SectionLinks.svelte';
	import Callout from '#lib/Callout.svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Pour from '#lib/diagrams/Pour.svelte';
	import Anatomy from '#lib/diagrams/Anatomy.svelte';
	import FilterChain from '#lib/diagrams/FilterChain.svelte';
	import EvalOrder from '#lib/diagrams/EvalOrder.svelte';
	import Loop from '#lib/diagrams/Loop.svelte';
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell, Badge } from 'flowbite-svelte';
	import { about } from '#lib/about.js';
	import { examples } from '#lib/examples.js';
	import { tagGroups } from '#lib/tags.js';
	import { filterCount } from '#lib/filters.js';
	import { resolve } from '$app/paths';

	let query = $state('');
	let term = $derived(query.trim().toLowerCase());
	const strip = (/** @type {string} */ s) => s.replace(/<[^>]+>/g, '');
	let groups = $derived(
		tagGroups
			.map((g) => ({ ...g, shown: g.tags.filter((t) => !term || strip([t.name, t.desc, t.code].join(' ')).toLowerCase().includes(term)) }))
			.filter((g) => g.shown.length)
	);
	const total = tagGroups.reduce((n, g) => n + g.tags.length, 0);
	let shown = $derived(groups.reduce((n, g) => n + g.shown.length, 0));

	const links = /** @type {Array<[string, string]>} */ ([
		['what-and-why', 'What & why'], ['syntax', 'Syntax'], ['truth', 'True or false'], ['operators', 'Operators'], ['loops', 'Loops'], ['whitespace', 'Whitespace'],
		...tagGroups.map((g) => /** @type {[string, string]} */ ([g.id, g.short ?? g.title])), ['gotchas', 'Gotchas']
	]);

	/** @type {Array<[string, boolean, boolean, boolean]>} value, truthy, == blank, == empty */
	const truth = [
		['true', true, false, false],
		['false', false, true, false],
		['nil', false, true, false],
		["'ink'", true, false, false],
		["'' (empty string)", true, true, true],
		["'  ' (only spaces)", true, true, false],
		['0', true, false, false],
		['[] (empty array)', true, true, true]
	];

	const operators = [
		['==', 'Equal'], ['!=', 'Not equal'], ['> <', 'Greater, less'], ['>= <=', 'Or equal'],
		['and', 'Both'], ['or', 'Either'], ['contains', 'Text in a string, or a string in an array of strings']
	];

	const gotchas = [
		{
			title: 'A filter can’t go in an if',
			why: 'Conditions take plain values. Work it out first, then compare.',
			bad: `{% if product.tags | size > 3 %}`,
			good: `{% assign tag_count = product.tags | size %}\n{% if tag_count > 3 %}…{% endif %}`
		},
		{
			title: 'You can’t assign a comparison',
			why: 'assign takes a value and filters, not and, or, or >.',
			bad: `{% assign on_sale = was > price %}`,
			good: `{% assign on_sale = false %}\n{% if was > price %}\n  {% assign on_sale = true %}\n{% endif %}`
		},
		{
			title: 'There’s no not, && or ||',
			why: 'Use the words, and unless for “not”.',
			bad: `{% if !product.available && on_sale %}`,
			good: `{% if product.available == false and on_sale %}…{% endif %}`
		},
		{
			title: 'An empty string is true',
			why: 'Blank settings are often empty strings, so a bare if lets them through.',
			bad: `{% if section.settings.heading %}`,
			good: `{% if section.settings.heading != blank %}…{% endif %}`
		},
		{
			title: 'Integer division drops the remainder',
			why: 'Two whole numbers divide to a whole number. Bring one decimal along.',
			bad: `{{ 10 | divided_by: 4 }}`,
			good: `{{ 10 | divided_by: 4.0 }}`
		},
		{
			title: 'Loops stop at 50',
			why: 'A for loop runs 50 times at most, without an error. Paginate for more.',
			bad: `{% for product in collection.products %}`,
			good: `{% paginate collection.products by 100 %}\n  {% for product in collection.products %}…{% endfor %}\n{% endpaginate %}`
		}
	];
</script>

<Seo title="Liquid Cheat Sheet" description="Shopify’s Liquid templating language on one page: syntax, tags, truthiness, loops and gotchas, with runnable examples and diagrams." />

<Banner title="Liquid Cheat Sheet">
	Shopify’s templating language, minus the forty open tabs. Look up a tag, copy a recipe, or break things in the
	<a href={resolve('/playground')}>playground</a>.
	{#snippet extra()}<Pour />{/snippet}
</Banner>

<StickyBar>
	<FilterInput bind:value={query} placeholder="Find a tag: for, render, schema…" label="Find a tag" count={term ? `${shown} of ${total}` : `${total} tags`} />
	<SectionLinks {links} />
</StickyBar>

<main id="main" class="wrap">
	<div hidden={!!term}>
		<section class="section" id="what-and-why">
			<h2>{about.title}</h2>
			<About />
		</section>

		<section class="section" id="syntax">
			<h2>Syntax in one minute</h2>
			<Anatomy />
			<FilterChain />
			<div class="trio">
				<div class="stack"><h3>Dots and brackets</h3><CodeBlock {...examples.dot} tryIt /></div>
				<div class="stack"><h3>Items by position</h3><CodeBlock {...examples.index} tryIt /></div>
				<div class="stack"><h3>A variable’s name in a variable</h3><CodeBlock {...examples.self} tryIt /></div>
			</div>
			<p>Want them all? There are <a href={resolve('/filters')}>{filterCount} filters</a>, each with an example.</p>
		</section>

		<section class="section" id="truth">
			<h2>What counts as true</h2>
			<p class="intro">Only <code>nil</code> and <code>false</code> are false. To ask “is there anything in here?”, compare with <code>blank</code>.</p>
			<div class="truth">
				<table>
					<thead><tr><th scope="col">Value</th><th scope="col"><code>if</code></th><th scope="col"><code>== blank</code></th><th scope="col"><code>== empty</code></th></tr></thead>
					<tbody>
						{#each truth as [value, ...cells] (value)}
							<tr>
								<th scope="row"><code>{value}</code></th>
								{#each cells as yes, i (i)}<td class={{ yes }}>{yes ? 'true' : 'false'}</td>{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		</section>

		<section class="section" id="operators">
			<h2>Operators, and the order they run in</h2>
			<div class="pair">
				<Table classes={{ div: 'ref-table' }} hoverable={false}>
					<TableHead><TableHeadCell>Operator</TableHeadCell><TableHeadCell>Meaning</TableHeadCell></TableHead>
					<TableBody>
						{#each operators as [op, meaning] (op)}
							<TableBodyRow><TableBodyCell class="font-mono font-semibold text-logic">{op}</TableBodyCell><TableBodyCell>{meaning}</TableBodyCell></TableBodyRow>
						{/each}
					</TableBody>
				</Table>
				<div class="stack">
					<EvalOrder />
					<CodeBlock {...examples.contains} tryIt />
				</div>
			</div>
		</section>

		<section class="section" id="loops">
			<h2>Inside a loop</h2>
			<Loop />
			<div class="trio">
				<CodeBlock {...examples.for} tryIt />
				<CodeBlock {...examples.forParams} tryIt />
				<CodeBlock {...examples.breakContinue} tryIt />
			</div>
		</section>

		<section class="section" id="whitespace">
			<h2>Whitespace</h2>
			<p class="intro">Tags leave blank lines behind. A hyphen inside a delimiter eats the whitespace on that side.</p>
			<div class="pair">
				<CodeBlock {...examples.whitespaceOff} file="Without hyphens" tryIt />
				<CodeBlock {...examples.whitespaceOn} file="With hyphens" tryIt />
			</div>
		</section>
	</div>

	{#each groups as group (group.id)}
		<section class="section" id={group.id}>
			<h2>{group.title}</h2>
			<p class="intro">{@html group.intro}</p>
			<div class="tags">
				{#each group.shown as tag (tag.name)}
					<article>
						<div class="stack">
							<h3 class="flex flex-wrap items-center gap-2"><code class="name">{tag.name}</code>{#if tag.badge}<Badge color={tag.badge === 'Deprecated' ? 'red' : 'gray'} rounded>{tag.badge}</Badge>{/if}</h3>
							<p>{@html tag.desc}</p>
						</div>
						<CodeBlock code={tag.code} output={tag.output} tryIt={tag.output !== undefined} />
					</article>
				{/each}
			</div>
		</section>
	{/each}

	{#if term && !shown}
		<p class="empty">No tag matches “{query}”. It might be a <a href="{resolve('/filters')}?q={encodeURIComponent(query)}">filter</a> or an <a href={resolve('/objects')}>object</a>.</p>
	{/if}

	<div hidden={!!term}>
		<section class="section" id="gotchas">
			<h2>Things that will bite you</h2>
			<div class="pair">
				{#each gotchas as g (g.title)}
					<div class="stack">
						<h3>{g.title}</h3>
						<p>{g.why}</p>
						<CodeBlock code={g.bad} file="Doesn’t do what you want" />
						<CodeBlock code={g.good} file="Do this" />
					</div>
				{/each}
			</div>
			<Callout kind="warn" title="Shopify now enforces strict parsing">
				<p>
					Since January 2026, sloppy syntax that Liquid used to forgive is an error, and Shopify rewrites old theme files that still have it. If you find
					a comment in your theme about a rewrite, that’s why. Shopify’s
					<a href="https://shopify.dev/docs/storefronts/themes/tools/strict-liquid-migration" target="_blank" rel="noopener">migration guide</a> lists every case.
				</p>
			</Callout>
		</section>
	</div>
</main>

<style>
	.truth { overflow-x: auto; }
	.truth table { border-collapse: separate; border-spacing: 5px; width: 100%; }
	.truth th { text-align: left; font-weight: 500; font-size: 14px; padding: 4px 10px 4px 0; }
	.truth thead th + th { text-align: center; padding: 4px; }
	.truth tbody th code { background: none; padding: 0; white-space: pre; }
	.truth td { text-align: center; font-family: var(--font-mono); font-size: 14px; background: var(--chip); color: var(--muted); border-radius: 8px; padding: 7px; }
	.truth td.yes { background: var(--accent); color: var(--bg); font-weight: 650; }
	.tags { display: grid; gap: 28px; }
	.tags article { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr); gap: 12px 32px; }
	.name { background: none; padding: 0; font-size: 20px; font-weight: 650; color: var(--logic); }
	@media (max-width: 560px) { .truth table { border-spacing: 3px; } .truth th, .truth td { font-size: 12.5px; } .truth tbody th { padding-right: 4px; } }
	@media (max-width: 760px) { .tags article { grid-template-columns: minmax(0, 1fr); } }
</style>
