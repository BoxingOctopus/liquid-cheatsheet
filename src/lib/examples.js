// Small runnable templates shown on the cheat sheet, each with its real output.
// Outputs are checked by tests/examples.test.js.

/** @typedef {{ id: string, code: string, output: string }} Example */

/** @type {Record<string, { code: string, output: string }>} */
export const examples = {
	assign: { code: `{% assign ink = 'Squid' %}\n{{ ink }}`, output: 'Squid' },
	capture: { code: `{% capture label %}\n  {{ product.title }} ({{ product.tags.first }})\n{% endcapture %}\n{{ label }}`, output: 'Midnight Squid (blue)' },
	increment: { code: `{% increment n %} {% increment n %} {% increment n %}`, output: '0 1 2' },
	decrement: { code: `{% decrement n %} {% decrement n %}`, output: '-1 -2' },
	if: { code: `{% if product.price > 5000 %}\n  Fancy\n{% elsif product.available %}\n  In stock\n{% else %}\n  Sold out\n{% endif %}`, output: 'In stock' },
	unless: { code: `{% unless product.available %}\n  Sold out\n{% else %}\n  Ready to ship\n{% endunless %}`, output: 'Ready to ship' },
	case: { code: `{% case product.type %}\n  {% when 'Pen' %}\n    Writes\n  {% when 'Bottled ink', 'Cartridge' %}\n    Spills\n  {% else %}\n    Unknown\n{% endcase %}`, output: 'Spills' },
	for: { code: `{% for tag in product.tags %}\n  {{ forloop.index }}. {{ tag }}\n{% endfor %}`, output: '1. blue\n2. bestseller\n3. fountain-pen' },
	forElse: { code: `{% for tag in product.nope %}\n  {{ tag }}\n{% else %}\n  Nothing here\n{% endfor %}`, output: 'Nothing here' },
	forParams: { code: `{% for i in (1..9) limit: 2 offset: 5 %}\n  {{ i }}\n{% endfor %}\n{% for i in (1..2) reversed %}\n  {{ i }}\n{% endfor %}`, output: '6\n7\n2\n1' },
	breakContinue: { code: `{% for i in (1..9) %}\n  {% if i > 3 %}{% break %}{% endif %}\n  {{ i }}\n{% endfor %}`, output: '1\n2\n3' },
	cycle: { code: `{% for p in collection.products %}\n  {% cycle 'odd', 'even' %}\n{% endfor %}`, output: 'odd\neven\nodd\neven' },
	tablerow: { code: `<table>\n{% tablerow i in (1..3) cols: 2 %}{{ i }}{% endtablerow %}\n</table>`, output: '<table>\n<tr class="row1">\n<td class="col1">1</td><td class="col2">2</td></tr>\n<tr class="row2"><td class="col1">3</td></tr>\n</table>' },
	liquid: { code: `{% liquid\n  assign saved = product.compare_at_price | minus: product.price\n  if saved > 0\n    echo 'Save '\n    echo saved | divided_by: 100\n  endif\n%}`, output: 'Save 6' },
	comment: { code: `{% # A quick note to self %}\n{% comment %}\n  Longer notes. {{ product.title }} won't print.\n{% endcomment %}\nInk`, output: 'Ink' },
	raw: { code: `{% raw %}{{ handlebars.go.here }}{% endraw %}`, output: '{{ handlebars.go.here }}' },
	dot: { code: `{{ product.title }}\n{{ product['title'] }}\n{% assign key = 'title' %}\n{{ product[key] }}`, output: 'Midnight Squid\nMidnight Squid\nMidnight Squid' },
	index: { code: `{{ product.tags[0] }}\n{{ product.tags[-1] }}\n{{ product.tags.size }} tags`, output: 'blue\nfountain-pen\n3 tags' },
	self: { code: `{% assign name = 'shop' %}\n{{ self[name].name }}`, output: 'Octopus Ink Co.' },
	contains: { code: `{% if product.tags contains 'blue' %}Tag{% endif %}\n{% if product.title contains 'Squid' %}Text{% endif %}`, output: 'Tag\nText' },
	order: { code: `{% if false and false or true %}yes{% else %}no{% endif %}`, output: 'no' },
	whitespaceOff: { code: `<b>\n  {% if true %}\n  ink\n  {% endif %}\n</b>`, output: '<b>\n  \n  ink\n  \n</b>' },
	whitespaceOn: { code: `<b>\n  {%- if true -%}\n  ink\n  {%- endif -%}\n</b>`, output: '<b>ink</b>' }
};

/** Outputs are compared line by line, without blank lines or indentation, unless whitespace is the point. */
export const exactWhitespace = ['whitespaceOff', 'whitespaceOn'];
