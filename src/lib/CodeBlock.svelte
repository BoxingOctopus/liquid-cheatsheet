<script>
	import { Copy, Check, FlaskConical } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { copyText } from './copy.js';
	import { highlight } from './highlight.js';

	/**
	 * `file` labels the block with a theme path. `output` adds what the code prints underneath.
	 * `tryIt` adds a link that opens the code in the playground.
	 * @type {{ code: string, lang?: string, file?: string, output?: string, tryIt?: boolean }}
	 */
	let { code, lang = 'liquid', file, output, tryIt = false } = $props();
	/** @type {HTMLElement | undefined} */
	let pre = $state();
	let copied = $state(false);
	let text = $derived(code.replace(/^\n+|\s+$/g, ''));

	async function copy() {
		if (await copyText(text, pre)) {
			copied = true;
			setTimeout(() => (copied = false), 1200);
		}
	}
</script>

<!-- data-theme: code sits in dark glass in both themes, buttons included. -->
<div class="card panel" data-theme="dark">
	<div class="card-head">
		<span class="file">{file ?? lang}</span>
		<span class="flex shrink-0 gap-2">
			{#if tryIt}
				<a href="{resolve('/playground')}#{encodeURIComponent(text)}" class="copy">
					<FlaskConical size={15} aria-hidden="true" /> Try it
				</a>
			{/if}
			<button type="button" class="copy" onclick={copy} aria-label={copied ? 'Copied' : `Copy ${file ?? 'code'}`}>
				{#if copied}<Check size={15} aria-hidden="true" /> Copied{:else}<Copy size={15} aria-hidden="true" /> Copy{/if}
			</button>
		</span>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (scrollable, so it needs keyboard focus) -->
	<pre bind:this={pre} class="code" tabindex="0"><code>{@html highlight(text, lang)}</code></pre>
	{#if output !== undefined}
		<div class="prints">
			<span>Prints</span>
			<pre>{output}</pre>
		</div>
	{/if}
</div>

<style>
	.prints { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 14px; padding: 10px 16px; border-top: 1px solid var(--glass-rule); background: #061d16; }
	.prints span { font-size: 12px; line-height: 1.75; color: var(--glass-muted); }
	.prints pre { font: 400 13.5px/1.6 var(--font-mono); font-variant-ligatures: none; color: var(--hl-out); white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
