<script>
	import Banner from '#lib/Banner.svelte';
	import Seo from '#lib/Seo.svelte';
	import StickyBar from '#lib/StickyBar.svelte';
	import FilterInput from '#lib/FilterInput.svelte';
	import SectionLinks from '#lib/SectionLinks.svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Callout from '#lib/Callout.svelte';
	import ObjectGraph from '#lib/diagrams/ObjectGraph.svelte';
	import { Card, Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';
	import { globals, byTemplate, objects } from '#lib/objects.js';

	let query = $state('');
	let term = $derived(query.trim().toLowerCase());
	let shownObjects = $derived(objects.filter((o) => !term || [o.name, o.note, ...o.props.flat()].join(' ').toLowerCase().includes(term)));
	let shownGlobals = $derived(globals.filter((g) => !term || g.join(' ').toLowerCase().includes(term)));
	/** Highlight a property row while searching. @param {string[]} prop */
	const hit = (prop) => !!term && prop.join(' ').toLowerCase().includes(term);
</script>

<Seo title="Objects" description="The Shopify Liquid objects you use every day: product, variant, cart, metafields and more, with their properties and how they connect." />

<Banner title="Objects">What Shopify hands your template, what’s inside, and how to get from one to the next.</Banner>

<StickyBar>
	<FilterInput bind:value={query} placeholder="Find a property: price, handle, metafields…" label="Find an object or property" count={term ? `${shownObjects.length + shownGlobals.length} found` : `${objects.length} objects`} />
	<SectionLinks links={[['map', 'Map'], ['globals', 'Everywhere'], ['templates', 'By template'], ['properties', 'Properties'], ['metafields', 'Metafields']]} />
</StickyBar>

<main id="main" class="wrap">
	<section class="section" id="map" hidden={!!term}>
		<h2>How they connect</h2>
		<ObjectGraph />
	</section>

	{#if shownGlobals.length}
		<section class="section" id="globals">
			<h2>Available everywhere</h2>
			<p class="intro">These work in any file, snippets included.</p>
			<dl>
				{#each shownGlobals as [name, what] (name)}
					<div><dt><code>{name}</code></dt><dd>{@html what}</dd></div>
				{/each}
			</dl>
		</section>
	{/if}

	<section class="section" id="templates" hidden={!!term}>
		<h2>What each template adds</h2>
		<p class="intro">Outside its own template, an object like <code>product</code> is <code>nil</code>. Look one up by handle, or take it from a setting.</p>
		<Table classes={{ div: 'ref-table' }} hoverable={false}>
			<TableHead><TableHeadCell>Template</TableHeadCell><TableHeadCell>Objects</TableHeadCell></TableHead>
			<TableBody>
				{#each byTemplate as [template, gives] (template)}
					<TableBodyRow><TableBodyCell class="font-mono text-logic">{template}</TableBodyCell><TableBodyCell class="font-mono">{gives}</TableBodyCell></TableBodyRow>
				{/each}
			</TableBody>
		</Table>
	</section>

	{#if shownObjects.length}
		<section class="section" id="properties">
			<h2>Properties you’ll use</h2>
			<p class="intro">Not every property, just the useful ones. Shopify’s <a href="https://shopify.dev/docs/api/liquid/objects" target="_blank" rel="noopener">reference</a> has the full lists.</p>
			<div class="objects">
				{#each shownObjects as object (object.name)}
					<Card>
						<h3 class="font-mono text-output">{object.name}</h3>
						<p class="text-[15px]">{object.note}</p>
						<ul>
							{#each object.props as prop (prop[0])}
								<li class={{ hit: hit(prop) }}>
									<span><code>{prop[0]}</code> <small>{prop[1]}</small></span>
									{#if prop[2]}<span class="hint">{prop[2]}</span>{/if}
								</li>
							{/each}
						</ul>
						{#if object.code}<CodeBlock code={object.code} />{/if}
					</Card>
				{/each}
			</div>
		</section>
	{/if}

	{#if term && !shownObjects.length && !shownGlobals.length}
		<p class="empty">Nothing here matches “{query}”. Shopify’s <a href="https://shopify.dev/docs/api/liquid/objects" target="_blank" rel="noopener">full reference</a> might have it.</p>
	{/if}

	<section class="section" id="metafields" hidden={!!term}>
		<h2>Reading a metafield</h2>
		<div class="pair">
			<CodeBlock
				file="Text, numbers, dates"
				code={`{{ product.metafields.specs.volume.value }}\n\n{% comment %} Or let Shopify write the HTML {% endcomment %}\n{{ product.metafields.specs.volume | metafield_tag }}`}
			/>
			<CodeBlock
				file="Lists and references"
				code={`{% assign pairings = product.metafields.specs.pairs_with.value %}\n{% for item in pairings %}\n  <a href="{{ item.url }}">{{ item.title }}</a>\n{% endfor %}`}
			/>
		</div>
		<Callout kind="warn" title="Don’t forget .value">
			<p>Without it you’re holding the metafield, not what’s in it. A loop over the metafield itself won’t give you its items.</p>
		</Callout>
	</section>
</main>

<style>
	dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 0 36px; }
	dl div { display: grid; grid-template-columns: 170px minmax(0, 1fr); gap: 14px; padding-block: 11px; border-bottom: 1px solid var(--rule); font-size: 15px; }
	dt code { background: none; padding: 0; color: var(--output); font-weight: 600; }
	.objects { columns: 2; column-gap: 18px; }
	.objects > :global(*) { break-inside: avoid; margin-bottom: 18px; width: 100%; }
	ul { display: grid; margin-top: 4px; }
	li { display: grid; gap: 1px; padding-block: 7px; border-top: 1px solid var(--rule); font-size: 14.5px; }
	li code { background: none; padding: 0; font-weight: 600; }
	li small { color: var(--muted); font-size: 13px; }
	li.hit { background: var(--chip); margin-inline: -10px; padding-inline: 10px; border-radius: 8px; }
	.hint { color: var(--muted); }
	@media (max-width: 860px) { .objects { columns: 1; } }
	@media (max-width: 480px) { dl div { grid-template-columns: minmax(0, 1fr); gap: 2px; } }
</style>
