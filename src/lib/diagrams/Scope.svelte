<!-- What a snippet can see with render, compared with the old include. -->
<figure class="diagram">
	<svg viewBox="0 0 860 270" role="img" aria-label="With render, a snippet only sees global objects and the values you pass. With include, it can read and change every variable of the file that called it.">
		<defs>
			<marker id="scope-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke" /></marker>
		</defs>
		<g font-family="var(--font-display)" font-weight="700" font-size="19" fill="var(--fg)">
			<text x="0" y="22">render</text>
			<text x="450" y="22">include <tspan font-size="15" font-weight="500" font-family="var(--font-sans)" fill="var(--warn)">deprecated</tspan></text>
		</g>
		<g fill="var(--chip)" stroke="var(--rule)" stroke-width="2">
			<rect x="1" y="44" width="170" height="150" rx="16" /><rect x="239" y="44" width="170" height="150" rx="16" stroke="var(--filter)" stroke-dasharray="3 5" />
			<rect x="451" y="44" width="170" height="150" rx="16" /><rect x="689" y="44" width="170" height="150" rx="16" stroke="var(--filter)" stroke-dasharray="3 5" />
		</g>
		<g font-family="var(--font-sans)" font-size="14" fill="var(--muted)">
			<text x="18" y="70">Section</text><text x="256" y="70">Snippet</text><text x="468" y="70">Section</text><text x="706" y="70">Snippet</text>
		</g>
		<g font-family="var(--font-mono)" font-size="14" fill="var(--fg)">
			<text x="18" y="104">size = 'big'</text><text x="18" y="134">color = 'red'</text>
			<text x="256" y="104">size = 'big'</text><text x="256" y="134" fill="var(--muted)">color = nil</text>
			<text x="468" y="104">size = 'big'</text><text x="468" y="134">color = 'red'</text>
			<text x="706" y="104">size = 'big'</text><text x="706" y="134">color = 'red'</text><text x="706" y="164" fill="var(--warn)">oops = true</text>
			<text x="468" y="164" fill="var(--warn)">oops = true</text>
		</g>
		<g fill="none" stroke-width="2.5">
			<path d="M175 100H232" stroke="var(--output)" marker-end="url(#scope-arrow)" />
			<path d="M632 119H680" stroke="var(--warn)" marker-start="url(#scope-arrow)" marker-end="url(#scope-arrow)" />
			<path d="M324 238V202" stroke="var(--logic)" marker-end="url(#scope-arrow)" /><path d="M774 238V202" stroke="var(--logic)" marker-end="url(#scope-arrow)" />
		</g>
		<text x="203" y="84" text-anchor="middle" font-family="var(--font-mono)" font-size="13" fill="var(--output)">size:</text>
		<g font-family="var(--font-sans)" font-size="14" text-anchor="middle" fill="var(--logic)">
			<text x="324" y="260">Globals: product, cart, settings…</text><text x="774" y="260" text-anchor="end" dx="84">Globals: product, cart, settings…</text>
		</g>
	</svg>
	<figcaption>
		<code>render</code> passes in only what you name, and nothing leaks back out. <code>include</code> shares every variable both ways, which is
		why a theme that uses it gets hard to follow.
	</figcaption>
</figure>

<style>
	svg { width: 100%; min-width: 760px; height: auto; display: block; }
</style>
