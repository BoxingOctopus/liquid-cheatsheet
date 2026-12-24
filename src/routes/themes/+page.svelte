<script>
	import Banner from '#lib/Banner.svelte';
	import Seo from '#lib/Seo.svelte';
	import StickyBar from '#lib/StickyBar.svelte';
	import SectionLinks from '#lib/SectionLinks.svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import Callout from '#lib/Callout.svelte';
	import ThemeMap from '#lib/diagrams/ThemeMap.svelte';
	import Request from '#lib/diagrams/Request.svelte';
	import Scope from '#lib/diagrams/Scope.svelte';
	import { Card, Table, TableHead, TableHeadCell, TableBody, TableBodyRow, TableBodyCell } from 'flowbite-svelte';
	import { themeFile } from '#lib/theme-files.js';
	import { resolve } from '$app/paths';

	const folders = [
		['layout/', 'The outer HTML: head, header, footer. Only theme.liquid is required.'],
		['templates/', 'One per page type. JSON files list sections, Liquid files are code.'],
		['sections/', 'Page modules with settings. Section groups live here too, as JSON.'],
		['blocks/', 'Theme blocks that any section or block can hold.'],
		['snippets/', 'Small reusable pieces for you, invisible to merchants.'],
		['assets/', 'CSS, JavaScript, images. No subfolders.'],
		['config/', 'settings_schema.json defines theme settings, settings_data.json stores them.'],
		['locales/', 'Translations, for the t filter and the theme editor.']
	];

	const choose = [
		{ q: 'Should a merchant place it on a page?', a: 'Section', why: 'It gets settings and a spot in the theme editor.' },
		{ q: 'Should it move around inside a section?', a: 'Block', why: 'Merchants can add it, reorder it and nest it.' },
		{ q: 'Is it only there so you don’t repeat code?', a: 'Snippet', why: 'It takes parameters and stays out of the editor.' },
		{ q: 'Is it on every page?', a: 'Section group', why: 'Header and footer, rendered from the layout.' }
	];

	const attributes = [
		['name', 'What merchants see. 25 characters at most.'],
		['settings', 'Fields to fill in. Read them at section.settings.id.'],
		['blocks', 'Blocks it accepts. Use @theme and @app to accept any.'],
		['max_blocks', 'A lower cap than the usual 50.'],
		['presets', 'Puts it under “Add section”, with starting values.'],
		['limit', 'How many times it can be added to one template or section group.'],
		['tag, class', 'The wrapper element, and extra classes for it.'],
		['enabled_on, disabled_on', 'Where it’s allowed, by template or group. Use one or the other.'],
		['locales', 'Translations that travel with the section.'],
		['default', 'Starting values for a section you place with the section tag.']
	];

	const settingTypes = [
		['Text', 'text, textarea, inline_richtext, richtext, html, liquid'],
		['Choices', 'checkbox, radio, select, range, number, text_alignment'],
		['Media', 'image_picker, video, video_url'],
		['Style', 'color, color_background, color_scheme, color_scheme_group, color_palette, font_picker'],
		['Store content', 'product, collection, page, blog, article, metaobject, link_list, url'],
		['Lists', 'product_list, collection_list, article_list, metaobject_list']
	];

	const limits = [
		['50', 'passes through a for loop'],
		['250', 'items per paginate page'],
		['25', 'sections per JSON template'],
		['50', 'blocks per section'],
		['1,250', 'blocks per JSON template'],
		['8', 'levels of nested blocks'],
		['5', 'sections per Section Rendering request'],
		['256 KB', 'per Liquid file']
	];
</script>

<Seo title="Themes" description="How a Shopify theme fits together: layouts, templates, sections, blocks and snippets, with diagrams, a schema reference and the limits." />

<Banner title="Themes">Liquid never runs alone. This is where your files go, which one wraps which, and what each is for.</Banner>

<StickyBar>
	<SectionLinks links={[['nesting', 'What wraps what'], ['folders', 'Folders'], ['choose', 'Where to put code'], ['request', 'When Liquid runs'], ['scope', 'Snippets and scope'], ['schema', 'Schema'], ['settings', 'Setting types'], ['json', 'JSON templates'], ['new', 'New in 2026'], ['limits', 'Limits']]} />
</StickyBar>

<main id="main" class="wrap">
	<section class="section" id="nesting">
		<h2>What wraps what</h2>
		<ThemeMap />
	</section>

	<section class="section" id="folders">
		<h2>The folders</h2>
		<div class="tree">
			{#each folders as [folder, what] (folder)}
				<div><code>{folder}</code><span>{what}</span></div>
			{/each}
		</div>
	</section>

	<section class="section" id="choose">
		<h2>Where should this code go?</h2>
		<div class="trio choose">
			{#each choose as c (c.a)}
				<Card>
					<p class="text-[15px] text-muted">{c.q}</p>
					<h3>{c.a}</h3>
					<p class="text-[15px]">{c.why}</p>
				</Card>
			{/each}
		</div>
	</section>

	<section class="section" id="request">
		<h2>When Liquid runs</h2>
		<Request />
		<p>The <a href="{resolve('/recipes')}#refresh">add-to-cart recipe</a> uses that shortcut.</p>
	</section>

	<section class="section" id="scope">
		<h2>What a snippet can see</h2>
		<Scope />
		<CodeBlock
			file="Passing things in"
			code={`{% render 'price', product: product %}\n{% render 'icon', name: 'cart', size: 24 %}\n\n{% comment %} Once per item. Inside, use product and forloop. {% endcomment %}\n{% render 'product-card' for collection.products as product %}`}
		/>
		<Callout kind="warn" title="Arguments are plain values">
			<p>No filters and no <code>or</code> in a <code>render</code> argument. Assign the value first, then pass the variable.</p>
		</Callout>
	</section>

	<section class="section" id="schema">
		<h2>Section schema</h2>
		<p class="intro">JSON at the bottom of a section or block that tells the theme editor what it is.</p>
		<div class="pair">
			<Table classes={{ div: 'ref-table' }} hoverable={false}>
				<TableHead><TableHeadCell>Attribute</TableHeadCell><TableHeadCell>What it does</TableHeadCell></TableHead>
				<TableBody>
					{#each attributes as [name, what] (name)}
						<TableBodyRow><TableBodyCell class="font-mono text-logic">{name}</TableBodyCell><TableBodyCell>{what}</TableBodyCell></TableBodyRow>
					{/each}
				</TableBody>
			</Table>
			<CodeBlock {...themeFile('sections/featured-collection.liquid')} />
		</div>
	</section>

	<section class="section" id="settings">
		<h2>Setting types</h2>
		<div class="tree">
			{#each settingTypes as [kind, types] (kind)}
				<div><b>{kind}</b><span class="font-mono text-sm">{types}</span></div>
			{/each}
		</div>
		<Callout>
			<p>An empty setting might be <code>nil</code>, an empty string or <code>blank</code>, depending on its type. <code>!= blank</code> catches all three.</p>
		</Callout>
	</section>

	<section class="section" id="json">
		<h2>JSON templates and section groups</h2>
		<p class="intro">The theme editor writes these files too, so expect your edits and the merchant’s to meet here.</p>
		<div class="pair">
			<CodeBlock {...themeFile('templates/product.json')} />
			<CodeBlock {...themeFile('sections/header-group.json')} />
		</div>
	</section>

	<section class="section" id="new">
		<h2>New in 2026: block and partial</h2>
		<p>
			Templates can now be written in Liquid from theme blocks, with regions that JavaScript refreshes. Both tags arrived in the July 2026
			<a href="https://shopify.dev/changelog/posts/developer-preview-liquid-block-and-partial-tags" target="_blank" rel="noopener">developer preview</a>.
			Shopify staff have since <a href="https://community.shopify.dev/t/partial-tag-is-it-safe-to-use-on-a-live-store/38820" target="_blank" rel="noopener">said partials are released</a>.
			Check the docs before you build a live store on <code>block</code>.
		</p>
		<div class="pair">
			<CodeBlock
				file="templates/collection.liquid"
				code={`{% block 'container', tag: 'header' %}\n  <h1>{{ collection.title }}</h1>\n{% endblock %}\n\n{% partial 'product-grid' %}\n  {% paginate collection.products by 24 %}\n    {% for product in collection.products %}\n      {% render 'product-card', product: product %}\n    {% endfor %}\n  {% endpaginate %}\n{% endpartial %}`}
			/>
			<CodeBlock
				lang="js"
				file="Refreshing the grid"
				code={`import { partials } from '@shopify/partial-rendering';\n\nconst url = new URL(window.location.href);\nurl.searchParams.set('sort_by', 'price-ascending');\n\nconst update = await partials.fetch('product-grid', {\n  url: url.toString()\n});\npartials.apply(update);`}
			/>
		</div>
	</section>

	<section class="section" id="limits">
		<h2>Limits</h2>
		<div class="limits">
			{#each limits as [n, what] (what)}
				<div><b>{n}</b><span>{what}</span></div>
			{/each}
		</div>
		<p>From Shopify’s <a href="https://shopify.dev/docs/storefronts/themes/architecture/limits" target="_blank" rel="noopener">theme limits</a> page, as of December 2026.</p>
	</section>
</main>

<style>
	.tree { border: 1px solid var(--rule); border-radius: 18px; background: var(--surface); padding: 6px 20px; }
	.tree div { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 16px; padding-block: 12px; align-items: baseline; }
	.tree div + div { border-top: 1px solid var(--rule); }
	.tree code { background: none; padding: 0; color: var(--logic); font-weight: 600; font-size: 15px; }
	.choose { grid-template-columns: repeat(auto-fit, minmax(min(100%, 215px), 1fr)); align-items: stretch; }
	.limits { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(46%, 220px), 1fr)); gap: 22px 28px; }
	.limits div { display: grid; border-top: 3px solid var(--accent); padding-top: 10px; }
	.limits b { font-family: var(--font-display); font-size: 34px; line-height: 1.1; letter-spacing: -0.02em; }
	@media (max-width: 560px) { .tree div { grid-template-columns: minmax(0, 1fr); gap: 2px; } }
</style>
