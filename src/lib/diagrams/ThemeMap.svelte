<!-- Which theme file wraps which, drawn as boxes inside boxes. -->
<figure class="diagram">
	<div class="box layout">
		<p><b>Layout</b> <code>layout/theme.liquid</code></p>
		<div class="box group">
			<p><b>Section group</b> <code>sections/header-group.json</code></p>
			<div class="row">
				<div class="box section"><p><b>Section</b> <code>announcement</code></p></div>
				<div class="box section"><p><b>Section</b> <code>header</code></p></div>
			</div>
		</div>
		<div class="box template">
			<p><b>Template</b> <code>templates/product.json</code> <span>prints at <code>content_for_layout</code></span></p>
			<div class="row">
				<div class="box section grow">
					<p><b>Section</b> <code>sections/main-product.liquid</code></p>
					<div class="row">
						<div class="box block">
							<p><b>Block</b> <code>blocks/group.liquid</code></p>
							<div class="box block"><p><b>Block</b> <code>blocks/callout.liquid</code></p></div>
						</div>
						<div class="box snippet"><p><b>Snippet</b> <code>snippets/price.liquid</code></p></div>
					</div>
				</div>
				<div class="box section">
					<p><b>Section</b> <code>featured-collection</code></p>
					<div class="box snippet"><p><b>Snippet</b> <code>product-card</code></p></div>
				</div>
			</div>
		</div>
		<div class="box group"><p><b>Section group</b> <code>sections/footer-group.json</code></p></div>
	</div>
	<figcaption>
		A product page, inside out. Merchants can add, remove and reorder the <b class="s">sections</b> and <b class="b">blocks</b>. Layouts and
		<b class="n">snippets</b> only change in code.
	</figcaption>
</figure>

<style>
	.box { border: 2px solid var(--rule); border-radius: 14px; padding: 12px; display: grid; gap: 10px; align-content: start; min-width: 0; }
	p { font-size: 14px; }
	p code { font-size: 12.5px; background: none; padding: 0; color: var(--muted); }
	p span { color: var(--muted); font-size: 13px; }
	.row { display: flex; flex-wrap: wrap; gap: 10px; align-items: stretch; }
	.row > * { flex: 1 1 200px; }
	.row > .grow { flex-grow: 2.4; }
	.template { border-style: dashed; border-color: var(--muted); }
	.section { border-color: var(--logic); }
	.section > p b, .s { color: var(--logic); }
	.block { border-color: var(--output); }
	.block > p b, .b { color: var(--output); }
	.snippet { border-color: var(--filter); border-style: dotted; }
	.snippet > p b, .n { color: var(--filter); }
</style>
