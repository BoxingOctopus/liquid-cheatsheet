<!-- How Liquid groups a condition with no parentheses: from the right. -->
<figure class="diagram">
	<svg viewBox="0 0 560 250" role="img" aria-label="false and false or true is read as false and (false or true). false or true gives true, then false and true gives false.">
		<g font-family="var(--font-mono)" font-size="19" font-weight="600" text-anchor="middle" fill="var(--fg)">
			<text x="70" y="32">false</text>
			<text x="160" y="32" fill="var(--logic)">and</text>
			<text x="270" y="32">false</text>
			<text x="370" y="32" fill="var(--logic)">or</text>
			<text x="470" y="32">true</text>
		</g>
		<g fill="none" stroke="var(--logic)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
			<path d="M270 46v18q0 10 10 10h180q10 0 10-10V46M370 74v22" />
			<path d="M70 46v102q0 10 10 10h280q10 0 10-10v-8M220 158v22" />
		</g>
		<g font-family="var(--font-mono)" font-size="17" font-weight="600" text-anchor="middle">
			<rect x="325" y="98" width="90" height="38" rx="19" fill="var(--chip)" />
			<text x="370" y="123" fill="var(--fg)">true</text>
			<rect x="170" y="184" width="100" height="42" rx="21" fill="var(--logic)" />
			<text x="220" y="211" fill="var(--bg)">false</text>
		</g>
		<g font-family="var(--font-sans)" font-size="15" fill="var(--muted)">
			<text x="430" y="122">First</text>
			<text x="284" y="211">Then the rest</text>
		</g>
	</svg>
	<figcaption>
		Liquid reads <code>and</code> and <code>or</code> right to left, with equal weight. JavaScript would say <code>true</code> here. Liquid
		says <code>false</code>. You can’t add parentheses, so nest your <code>if</code>s when you mix them.
	</figcaption>
</figure>

<style>
	svg { width: 100%; min-width: 460px; max-width: 620px; height: auto; display: block; }
</style>
