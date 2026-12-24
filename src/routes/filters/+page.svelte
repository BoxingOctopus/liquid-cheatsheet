<script>
	import Banner from '#lib/Banner.svelte';
	import Seo from '#lib/Seo.svelte';
	import StickyBar from '#lib/StickyBar.svelte';
	import FilterInput from '#lib/FilterInput.svelte';
	import SectionLinks from '#lib/SectionLinks.svelte';
	import { Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell, Badge } from 'flowbite-svelte';
	import { filterGroups, filterCount } from '#lib/filters.js';
	import { highlight } from '#lib/highlight.js';
	import { resolve } from '$app/paths';
	import { onMount } from 'svelte';

	let query = $state('');
	let term = $derived(query.trim().toLowerCase());
	let groups = $derived(
		filterGroups
			.map((g) => ({ ...g, shown: g.rows.filter((r) => !term || `${r.name} ${r.args} ${r.desc}`.toLowerCase().includes(term)) }))
			.filter((g) => g.shown.length)
	);
	let shown = $derived(groups.reduce((n, g) => n + g.shown.length, 0));

	// The cheat sheet links here with ?q= when a search finds no tag.
	onMount(() => (query = new URLSearchParams(location.search).get('q') ?? ''));

	const links = /** @type {Array<[string, string]>} */ (filterGroups.map((g) => [g.id, g.title.split(/,| and /)[0]]));
</script>

<Seo title="Filters" description="All {filterCount} Shopify Liquid filters with their arguments, an example and what it prints. Searchable." />

<Banner title="Filters">
	All {filterCount} of them, each with an example and what it prints. Examples use the same ink shop as the
	<a href={resolve('/playground')}>playground</a>.
</Banner>

<StickyBar>
	<FilterInput bind:value={query} placeholder="Find a filter: price, image, sort…" label="Find a filter" count={term ? `${shown} of ${filterCount}` : `${filterCount} filters`} />
	<SectionLinks {links} />
</StickyBar>

<main id="main" class="wrap">
	{#each groups as group (group.id)}
		<section class="section" id={group.id}>
			<h2>{group.title}</h2>
			<p class="intro">{group.intro}{#if !group.core}&nbsp;These need a real store, so outputs show the shape to expect.{/if}</p>
			<Table classes={{ div: 'ref-table' }} hoverable={false}>
				<TableHead>
					<TableHeadCell class="w-[34%]">Filter</TableHeadCell>
					<TableHeadCell>Example</TableHeadCell>
				</TableHead>
				<TableBody>
					{#each group.shown as row (row.name)}
						<TableBodyRow>
							<TableBodyCell>
								<div class="grid gap-1">
									<span class="font-mono text-[15px]"><b class="text-filter">{row.name}</b>{#if row.args}<span class="text-muted">: {row.args}</span>{/if}</span>
									<span class="text-[15px]">{row.desc}</span>
									{#if row.deprecated}<span><Badge color="red" rounded>Deprecated</Badge> Use {row.deprecated}.</span>{/if}
								</div>
							</TableBodyCell>
							<TableBodyCell>
								<div class="sample">
									<pre>{@html highlight(row.example)}</pre>
									<pre class="out">{row.output}</pre>
								</div>
							</TableBodyCell>
						</TableBodyRow>
					{/each}
				</TableBody>
			</Table>
		</section>
	{:else}
		<p class="empty">No filter matches “{query}”.</p>
	{/each}
</main>

<style>
	.sample { border-radius: 12px; overflow: hidden; background: var(--glass); color: var(--glass-fg); }
	pre { margin: 0; padding: 9px 14px; font-family: var(--font-mono); font-size: 13px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; font-variant-ligatures: none; }
	.out { background: #061d16; color: var(--hl-out); }
</style>
