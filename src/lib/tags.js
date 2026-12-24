// Every tag in Shopify's Liquid reference. Tags that run anywhere reuse a checked example with its
// output; the ones that need a store have code only.
import { examples } from './examples.js';

/**
 * @typedef {{ name: string, desc: string, code: string, output?: string, badge?: string }} TagRow
 * @typedef {{ id: string, title: string, short?: string, intro: string, tags: TagRow[] }} TagGroup
 */

/** @type {TagGroup[]} */
export const tagGroups = [
	{
		id: 'variables',
		title: 'Variables',
		intro: 'Naming a variable after a Liquid object, like <code>product</code>, hides the object. Pick another name.',
		tags: [
			{ name: 'assign', desc: 'Sets a variable. Filters are fine here, comparisons aren’t.', ...examples.assign },
			{ name: 'capture', desc: 'Sets a variable to everything printed between the tags. Always a string.', ...examples.capture },
			{ name: 'increment', desc: 'Prints a counter, then adds one. Starts at 0. The counter is separate from any <code>assign</code> with the same name.', ...examples.increment },
			{ name: 'decrement', desc: 'Takes one off, then prints. Starts at -1, and shares its counters with <code>increment</code>.', ...examples.decrement }
		]
	},
	{
		id: 'conditions',
		title: 'Conditions',
		intro: 'Three ways to branch.',
		tags: [
			{ name: 'if', desc: 'With <code>elsif</code> and <code>else</code>. Note the missing e in <code>elsif</code>.', ...examples.if },
			{ name: 'unless', desc: 'Runs when the condition is false. The closest thing Liquid has to “not”.', ...examples.unless },
			{ name: 'case', desc: 'Compares one value with several. Separate alternatives with commas or <code>or</code>.', ...examples.case }
		]
	},
	{
		id: 'iteration',
		title: 'Iteration',
		intro: 'A loop runs 50 times at most. Past that, use <code>paginate</code>.',
		tags: [
			{ name: 'for', desc: 'Loops over an array or a range. Takes <code>limit</code>, <code>offset</code> and <code>reversed</code>. An <code>else</code> runs when there’s nothing to loop over.', ...examples.forElse },
			{ name: 'break', desc: 'Leaves the loop. Outside a loop, it stops the rest of the file, which makes a handy early return.', ...examples.breakContinue },
			{ name: 'continue', desc: 'Skips to the next item.', code: `{% for i in (1..3) %}{% if i == 2 %}{% continue %}{% endif %}{{ i }} {% endfor %}`, output: '1 3' },
			{ name: 'cycle', desc: 'Takes turns through a list of strings, one per pass.', ...examples.cycle },
			{ name: 'tablerow', desc: 'Writes the <code>&lt;tr&gt;</code> and <code>&lt;td&gt;</code> tags for a table. Bring your own <code>&lt;table&gt;</code>.', ...examples.tablerow },
			{
				name: 'paginate',
				desc: 'Splits a long array into pages of 1 to 250 items, up to the 25,000th item. The <code>for</code> goes inside it.',
				code: `{% paginate collection.products by 24 %}\n  {% for product in collection.products %}\n    {% render 'product-card', product: product %}\n  {% endfor %}\n  {{ paginate | default_pagination }}\n{% endpaginate %}`
			}
		]
	},
	{
		id: 'writing',
		title: 'Writing Liquid',
		intro: 'Tags that change how Liquid itself is read.',
		tags: [
			{ name: 'liquid', desc: 'Many tags in one block, one per line, with no delimiters.', ...examples.liquid },
			{ name: 'echo', desc: 'Prints a value. Same as <code>{{ }}</code>, but works inside <code>{% liquid %}</code>.', code: `{% echo product.title | upcase %}`, output: 'MIDNIGHT SQUID' },
			{ name: 'comment', desc: 'Never printed, never run. For one line, <code>{% # … %}</code> is shorter.', ...examples.comment },
			{ name: 'raw', desc: 'Prints Liquid as text. For templates that run in the browser.', ...examples.raw },
			{
				name: 'doc',
				desc: 'Documents a snippet’s parameters, so editors can autocomplete them and Theme Check can catch mistakes.',
				code: `{% doc %}\n  @param {product} product - The product to show\n  @param {string} [class] - Extra CSS classes\n\n  @example\n  {% render 'product-card', product: product %}\n{% enddoc %}`
			}
		]
	},
	{
		id: 'theme-tags',
		title: 'Theme files',
		intro: `These pull one theme file into another, so they only work in a Shopify theme.`,
		tags: [
			{ name: 'render', desc: 'Prints a snippet. It sees global objects and what you pass, nothing else. Use <code>for</code> to render it once per item.', code: `{% render 'price', product: product %}\n{% render 'product-card' for collection.products as product %}` },
			{ name: 'content_for', desc: 'Prints theme blocks: either all the ones a merchant added, or one fixed block.', code: `{% content_for 'blocks' %}\n{% content_for 'block', type: 'callout', id: 'shipping-note' %}` },
			{ name: 'section', desc: 'Prints one section in a fixed place.', code: `{% section 'newsletter' %}` },
			{ name: 'sections', desc: 'Prints a section group, such as the header or footer. Goes in a layout.', code: `{% sections 'header-group' %}` },
			{ name: 'layout', desc: 'Picks another layout file for a Liquid template, or none at all.', code: `{% layout 'landing' %}\n{% layout none %}` },
			{ name: 'schema', desc: 'JSON that describes a section or block to the theme editor. One per file. Liquid doesn’t run inside it.', code: `{% schema %}\n{\n  "name": "Callout",\n  "settings": [\n    { "type": "text", "id": "heading", "label": "Heading" }\n  ],\n  "presets": [{ "name": "Callout" }]\n}\n{% endschema %}` },
			{ name: 'block', badge: 'New in 2026', desc: 'Renders a theme block straight from a template or layout, with parameters and content. The block prints that content with <code>{{ content }}</code>.', code: `{% block 'container', class: 'hero' %}\n  <h1>{{ product.title }}</h1>\n{% endblock %}` },
			{ name: 'partial', badge: 'New in 2026', desc: 'Names a region that JavaScript can refresh from the server without a full reload.', code: `{% partial 'product-grid' %}\n  {% for product in collection.products %}\n    {% render 'product-card', product: product %}\n  {% endfor %}\n{% endpartial %}` },
			{ name: 'include', badge: 'Deprecated', desc: 'The old <code>render</code>. It shares every variable with the snippet, both ways.', code: `{% include 'price' %}` }
		]
	},
	{
		id: 'html-tags',
		short: 'Forms and assets',
		title: 'Forms, CSS and JavaScript',
		intro: 'Tags that write HTML for you.',
		tags: [
			{ name: 'form', desc: 'A <code>&lt;form&gt;</code> with the right action and hidden fields. Types include <code>product</code>, <code>contact</code>, <code>customer_login</code> and <code>localization</code>.', code: `{% form 'contact' %}\n  {% if form.posted_successfully? %}<p>Thanks!</p>{% endif %}\n  {{ form.errors | default_errors }}\n  <input type="email" name="contact[email]" required>\n  <button>Send</button>\n{% endform %}` },
			{ name: 'style', desc: 'A <code>&lt;style&gt;</code> tag that can use Liquid. Colour settings in it update live in the theme editor.', code: `{% style %}\n  #shopify-section-{{ section.id }} {\n    background: {{ section.settings.background }};\n  }\n{% endstyle %}` },
			{ name: 'stylesheet', desc: 'Plain CSS that belongs to a section, block or snippet. One per file, and no Liquid inside.', code: `{% stylesheet %}\n  .callout { padding: 1rem; }\n{% endstylesheet %}` },
			{ name: 'javascript', desc: 'Plain JavaScript that belongs to a section, block or snippet. One per file, and no Liquid inside.', code: `{% javascript %}\n  console.log('Hello from this section');\n{% endjavascript %}` }
		]
	}
];
