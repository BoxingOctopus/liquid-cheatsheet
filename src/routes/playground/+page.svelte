<script>
	import Banner from '#lib/Banner.svelte';
	import Seo from '#lib/Seo.svelte';
	import Callout from '#lib/Callout.svelte';
	import CodeBlock from '#lib/CodeBlock.svelte';
	import { Button, Tabs, TabItem, Textarea } from 'flowbite-svelte';
	import { Link, Check } from '@lucide/svelte';
	import { onMount, untrack } from 'svelte';
	import { copyText } from '#lib/copy.js';
	import { shopData } from '#lib/playground/shop.js';

	const starters = [
		{
			name: 'Product list',
			code: `<h2>{{ collection.title }}</h2>
<ul>
{% for product in collection.products %}
  <li>
    {{ product.title }}: {{ product.price | money }}
    {% unless product.available %}(sold out){% endunless %}
  </li>
{% endfor %}
</ul>`
		},
		{
			name: 'Sale price',
			code: `{% liquid
  assign was = product.compare_at_price
  assign saved = was | minus: product.price
  assign percent = saved | times: 100.0 | divided_by: was | round
%}

<h2>{{ product.title }}</h2>
{% if saved > 0 %}
  <p><s>{{ was | money }}</s> <b>{{ product.price | money }}</b></p>
  <p>You save {{ percent }}%</p>
{% endif %}`
		},
		{
			name: 'Cart total',
			code: `<p>{{ cart.item_count }} {{ cart.item_count | pluralize: 'thing', 'things' }} in your cart</p>
<ul>
{% for item in cart.items %}
  <li>{{ item.quantity }} × {{ item.title }}, {{ item.final_line_price | money }}</li>
{% endfor %}
</ul>
<p><b>{{ cart.total_price | money_with_currency }}</b></p>`
		},
		{
			name: 'Array filters',
			code: `{% assign ink = collection.products | where: 'type', 'Bottled ink' %}
{% assign cheapest = ink | sort: 'price' | first %}

<p>Cheapest ink: {{ cheapest.title }}</p>
<p>Vendors: {{ collection.products | map: 'vendor' | uniq | join: ', ' }}</p>
<p>All of it: {{ collection.products | sum: 'price' | money }}</p>`
		}
	];

	let code = $state(starters[0].code);
	/** @type {{ html?: string, error?: string }} */
	let result = $state({ html: '' });
	/** @type {typeof import('#lib/playground/engine.js').run | undefined} */
	let run = $state();
	let copied = $state(false);

	// The page around the preview. It sits in a sandboxed frame, so scripts in a template never run.
	let preview = $derived(
		`<!doctype html><meta charset="utf-8"><style>body{font:16px/1.5 system-ui,sans-serif;color:#0f2b20;margin:18px}h2{margin:0 0 12px}</style>${result.html ?? ''}`
	);

	onMount(() => {
		loadFromHash();
		// The Liquid engine is only needed here, so it loads after the page does.
		import('#lib/playground/engine.js').then((engine) => (run = engine.run));
	});

	function loadFromHash() {
		if (location.hash.length < 2) return;
		try {
			code = decodeURIComponent(location.hash.slice(1));
		} catch {
			// A mangled link: keep what's in the editor.
		}
	}

	$effect(() => {
		if (!run) return;
		const next = run(code);
		// On an error, keep the last good preview on screen. Untracked, so this only re-runs for new code.
		result = next.error === undefined ? { html: next.html } : { html: untrack(() => result.html), error: next.error };
	});

	async function share() {
		const url = `${location.origin}${location.pathname}#${encodeURIComponent(code)}`;
		history.replaceState(history.state, '', url);
		if (await copyText(url)) {
			copied = true;
			setTimeout(() => (copied = false), 1500);
		}
	}
</script>

<svelte:window onhashchange={loadFromHash} />

<Seo title="Playground" description="Write Shopify Liquid in your browser and watch it render against a sample store. No store or login needed." />

<Banner title="Playground">Type Liquid, see what comes out. It runs in your browser against a small pretend shop, so you can’t break anything.</Banner>

<main id="main" class="wrap">
	<div class="bar">
		<span class="flex flex-wrap gap-1.5">
			{#each starters as s (s.name)}
				<Button color={code === s.code ? 'primary' : 'alternative'} size="xs" class="px-3 py-1.5" onclick={() => (code = s.code)}>{s.name}</Button>
			{/each}
		</span>
		<Button color="alternative" size="xs" class="gap-1.5 px-3 py-1.5" onclick={share} aria-live="polite">
			{#if copied}<Check size={14} aria-hidden="true" /> Link copied{:else}<Link size={14} aria-hidden="true" /> Copy link{/if}
		</Button>
	</div>

	<div class="panes">
		<div class="editor" data-theme="dark">
			<label for="code">Template</label>
			<Textarea
				id="code"
				bind:value={code}
				spellcheck="false"
				autocapitalize="off"
				autocomplete="off"
				class="h-full w-full min-h-[340px] resize-none rounded-none border-0 bg-transparent p-4 font-mono text-[14px] leading-relaxed text-[#e2f3e6] focus:ring-0 dark:bg-transparent"
				classes={{ div: 'h-full w-full min-w-0' }}
			/>
			<p class={['status', result.error && 'bad']} role="status">{result.error ?? (run ? 'No errors' : 'Loading the Liquid engine…')}</p>
		</div>
		<div class="result">
			<Tabs tabStyle="pill" classes={{ content: 'mt-3 rounded-none bg-transparent p-0 dark:bg-transparent' }}>
				<TabItem open title="Page"><iframe title="Rendered page" sandbox="" srcdoc={preview}></iframe></TabItem>
				<TabItem title="HTML"><pre class="html">{result.html}</pre></TabItem>
			</Tabs>
		</div>
	</div>

	<section class="section">
		<h2>What’s in the shop</h2>
		<p class="intro">Use <code>product</code>, <code>collection.products</code>, <code>cart</code>, <code>shop</code>, <code>template</code> and <code>routes</code>. <code>customer</code> is <code>nil</code>, because octopuses don’t log in.</p>
		<div class="data"><CodeBlock lang="json" file="product" code={JSON.stringify(shopData.product, null, 2)} /></div>
	</section>

	<section class="section">
		<h2>How close is it to Shopify?</h2>
		<div class="pair">
			<Callout title="Matches">
				<p>Core tags, filters, truthiness, operator order and integer division, all tested against Shopify’s own Ruby version of Liquid. Syntax Shopify’s strict parser rejects is rejected here too.</p>
			</Callout>
			<Callout kind="warn" title="Doesn’t have">
				<p>Theme files (<code>render</code>, <code>section</code>, <code>form</code>, <code>paginate</code>), translations, colours, fonts, or the 50-pass loop limit. Money and image filters are simplified.</p>
			</Callout>
		</div>
	</section>
</main>

<style>
	.bar { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px; padding-block: 22px 14px; }
	.panes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
	.editor { display: grid; grid-template-rows: auto 1fr auto; border-radius: 18px; overflow: hidden; background: var(--glass); border: 1px solid var(--glass-rule); min-height: 460px; }
	.editor label { padding: 11px 16px 0; font-family: var(--font-mono); font-size: 12px; color: var(--glass-muted); }
	.status { max-width: none; padding: 10px 16px; font-size: 14px; background: #061d16; color: var(--hl-out); overflow-wrap: anywhere; }
	.status.bad { background: #4a1d12; color: #ffd3c2; }
	iframe { width: 100%; height: 410px; border: 1px solid var(--rule); border-radius: 18px; background: #fff; }
	.html { margin: 0; height: 410px; overflow: auto; border: 1px solid var(--rule); border-radius: 18px; background: var(--surface); padding: 16px; font-family: var(--font-mono); font-size: 13px; white-space: pre-wrap; overflow-wrap: anywhere; }
	.data :global(pre) { max-height: 360px; overflow: auto; }
	@media (max-width: 860px) { .panes { grid-template-columns: minmax(0, 1fr); } .editor { min-height: 400px; } }
</style>
