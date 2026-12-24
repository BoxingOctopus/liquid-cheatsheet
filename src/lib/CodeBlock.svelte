<script>
	import { Button } from 'flowbite-svelte';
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
<div class="code" data-theme="dark">
	<div class="bar">
		<span class="truncate">{file ?? lang}</span>
		<span class="flex shrink-0 gap-1">
			{#if tryIt}
				<Button href="{resolve('/playground')}#{encodeURIComponent(text)}" color="alternative" size="xs" class="gap-1.5 border-transparent bg-transparent px-2.5 py-1 dark:border-transparent dark:bg-transparent">
					<FlaskConical size={13} aria-hidden="true" /> Try it
				</Button>
			{/if}
			<Button color="alternative" size="xs" class="gap-1.5 border-transparent bg-transparent px-2.5 py-1 dark:border-transparent dark:bg-transparent" onclick={copy} aria-live="polite">
				{#if copied}<Check size={13} aria-hidden="true" /> Copied{:else}<Copy size={13} aria-hidden="true" /> Copy{/if}
			</Button>
		</span>
	</div>
	<!-- svelte-ignore a11y_no_noninteractive_tabindex (scrollable, so it needs keyboard focus) -->
	<pre bind:this={pre} tabindex="0"><code>{@html highlight(text, lang)}</code></pre>
	{#if output !== undefined}
		<div class="prints">
			<span>Prints</span>
			<pre>{output}</pre>
		</div>
	{/if}
</div>

<style>
	.code { min-width: 0; overflow: hidden; border-radius: 16px; border: 1px solid var(--glass-rule); background: var(--glass); color: var(--glass-fg); }
	.bar { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 40px; padding: 4px 6px 4px 16px; font-family: var(--font-mono); font-size: 12px; color: var(--glass-muted); }
	pre { margin: 0; overflow-x: auto; padding: 4px 16px 16px; font-family: var(--font-mono); font-size: 13px; line-height: 1.65; tab-size: 2; font-variant-ligatures: none; }
	pre code { font-size: inherit; }
	.prints { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 14px; padding: 10px 16px; border-top: 1px solid var(--glass-rule); background: #061d16; }
	.prints span { font-size: 12px; line-height: 1.75; color: var(--glass-muted); }
	.prints pre { padding: 0; color: var(--hl-out); white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
