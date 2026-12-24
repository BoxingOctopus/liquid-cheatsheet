<script>
	import Banner from '#lib/Banner.svelte';
	import Seo from '#lib/Seo.svelte';
	import StickyBar from '#lib/StickyBar.svelte';
	import SectionLinks from '#lib/SectionLinks.svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import { Tabs, TabItem } from 'flowbite-svelte';
	import { recipeGroups, recipeCount } from '#lib/recipes.js';

	const links = /** @type {Array<[string, string]>} */ (recipeGroups.map((g) => [g.id, g.title]));
</script>

<Seo title="Recipes" description="{recipeCount} copy-and-paste Shopify Liquid recipes: product cards, variant pickers, pagination, cart pages, metafields and more. All pass Theme Check." />

<Banner title="Recipes">
	{recipeCount} pieces of a working theme, ready to copy. They come from one sample theme that passes Shopify’s own Theme Check.
</Banner>

<StickyBar><SectionLinks {links} label="Recipes" /></StickyBar>

<main class="wrap">
	{#each recipeGroups as group (group.title)}
		<div class="group" id={group.id}>
			<h2>{group.title}</h2>
			<SectionLinks links={group.recipes.map((r) => [r.id, r.title])} label="{group.title} recipes" />
		</div>
		{#each group.recipes as recipe (recipe.id)}
			<section id={recipe.id}>
				<div class="recipe">
					<div class="about">
						<h3>{recipe.title}</h3>
						<p>{recipe.what}</p>
						<ul>{#each recipe.notes as note (note)}<li>{@html note}</li>{/each}</ul>
					</div>
					<div class="min-w-0">
						{#if recipe.files.length > 1}
							<Tabs tabStyle="pill" classes={{ content: 'mt-3 rounded-none bg-transparent p-0 dark:bg-transparent' }}>
								{#each recipe.files as file, i (file.file)}
									<TabItem open={i === 0} title={file.file.split('/')[1]}><CodeBlock {...file} /></TabItem>
								{/each}
							</Tabs>
						{:else}
							<CodeBlock {...recipe.files[0]} />
						{/if}
					</div>
				</div>
			</section>
		{/each}
	{/each}
</main>

<style>
	.group { margin-top: 64px; scroll-margin-top: calc(var(--sticky-h, 60px) + 20px); }
	.group h2 { font-size: 34px; }
	section { padding-top: 26px; }
	.recipe { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 18px 36px; align-items: start; }
	.about { display: grid; gap: 10px; }
	h3 { font-size: 21px; }
	ul { list-style: disc; padding-left: 18px; display: grid; gap: 8px; color: var(--muted); font-size: 15px; }
	@media (min-width: 861px) { .about { position: sticky; top: calc(var(--sticky-h, 100px) + 20px); } }
	@media (max-width: 860px) { .recipe { grid-template-columns: minmax(0, 1fr); } }
</style>
