// Every filter in Shopify's Liquid reference, grouped by what it works on.
// Row: [name, arguments, what it does, example, output, flags]
//
// Rows in the groups marked `core` run in open-source Liquid too. Their outputs are checked by
// tests/examples.test.js. The rest need a real store, so their outputs show the shape to expect.

/**
 * @typedef {{ name: string, args: string, desc: string, example: string, output: string, deprecated?: string }} FilterRow
 * @typedef {{ id: string, title: string, intro: string, core?: boolean, rows: FilterRow[] }} FilterGroup
 */

/** @param {string} name @param {string} args @param {string} desc @param {string} example @param {string} output @param {string} [deprecated] @returns {FilterRow} */
const f = (name, args, desc, example, output, deprecated) => ({ name, args, desc, example, output, deprecated });

/** @type {FilterGroup[]} */
export const filterGroups = [
	{
		id: 'string',
		title: 'Strings',
		core: true,
		intro: 'Every string filter returns a new value. The original variable never changes unless you assign over it.',
		rows: [
			f('append', 'string', 'Adds text to the end.', `{{ 'ink' | append: '.jpg' }}`, 'ink.jpg'),
			f('prepend', 'string', 'Adds text to the start.', `{{ 'ink' | prepend: 'squid-' }}`, 'squid-ink'),
			f('capitalize', '', 'Uppercases the first letter and lowercases everything else.', `{{ 'HELLO World' | capitalize }}`, 'Hello world'),
			f('upcase', '', 'All uppercase.', `{{ 'ink' | upcase }}`, 'INK'),
			f('downcase', '', 'All lowercase.', `{{ 'INK' | downcase }}`, 'ink'),
			f('replace', 'find, with', 'Replaces every match.', `{{ 'a-b-a' | replace: 'a', 'X' }}`, 'X-b-X'),
			f('replace_first', 'find, with', 'Replaces the first match only.', `{{ 'a-b-a' | replace_first: 'a', 'X' }}`, 'X-b-a'),
			f('replace_last', 'find, with', 'Replaces the last match only.', `{{ 'a-b-a' | replace_last: 'a', 'X' }}`, 'a-b-X'),
			f('remove', 'string', 'Deletes every match.', `{{ 'a-b-a' | remove: 'a' }}`, '-b-'),
			f('remove_first', 'string', 'Deletes the first match only.', `{{ 'a-b-a' | remove_first: 'a-' }}`, 'b-a'),
			f('remove_last', 'string', 'Deletes the last match only.', `{{ 'a-b-a' | remove_last: '-a' }}`, 'a-b'),
			f('split', 'separator', 'Turns a string into an array. The only way to build an array by hand.', `{% assign tags = 'red,blue' | split: ',' %}{{ tags[1] }}`, 'blue'),
			f('slice', 'start, length', 'Cuts out a piece, counting from 0. A negative start counts from the end.', `{{ 'liquid' | slice: 1, 3 }}`, 'iqu'),
			f('truncate', 'length, ending', 'Shortens to a length that includes the ellipsis.', `{{ 'Midnight Squid' | truncate: 11 }}`, 'Midnight...'),
			f('truncatewords', 'count, ending', 'Keeps the first few words.', `{{ 'one two three' | truncatewords: 2 }}`, 'one two...'),
			f('strip', '', 'Trims whitespace from both ends.', `[{{ '  ink  ' | strip }}]`, '[ink]'),
			f('lstrip', '', 'Trims whitespace from the start.', `[{{ '  ink ' | lstrip }}]`, '[ink ]'),
			f('rstrip', '', 'Trims whitespace from the end.', `[{{ ' ink  ' | rstrip }}]`, '[ ink]'),
			f('strip_html', '', 'Removes HTML tags and keeps the text.', `{{ '<b>Bold</b> ink' | strip_html }}`, 'Bold ink'),
			f('strip_newlines', '', 'Removes line breaks.', `{% capture t %}a\nb{% endcapture %}{{ t | strip_newlines }}`, 'ab'),
			f('newline_to_br', '', 'Puts a <br> at each line break.', `{% capture t %}a\nb{% endcapture %}{{ t | newline_to_br }}`, 'a<br />\nb'),
			f('escape', '', 'Makes text safe to print inside HTML. Use it on anything a person typed.', `{{ '<b>&' | escape }}`, '&lt;b&gt;&amp;'),
			f('escape_once', '', 'Escapes, but leaves existing entities alone.', `{{ '&lt; & >' | escape_once }}`, '&lt; &amp; &gt;'),
			f('url_encode', '', 'Encodes text for a URL. Spaces become +.', `{{ 'ink & pen' | url_encode }}`, 'ink+%26+pen'),
			f('url_decode', '', 'Reverses url_encode.', `{{ 'ink+%26+pen' | url_decode }}`, 'ink & pen'),
			f('base64_encode', '', 'Encodes to Base64.', `{{ 'ink' | base64_encode }}`, 'aW5r'),
			f('base64_decode', '', 'Decodes from Base64.', `{{ 'aW5r' | base64_decode }}`, 'ink'),
			f('base64_url_safe_encode', '', 'Base64 with - and _ in place of + and /.', `{{ 'ink??>' | base64_url_safe_encode }}`, 'aW5rPz8-'),
			f('base64_url_safe_decode', '', 'Reverses base64_url_safe_encode.', `{{ 'aW5rPz8-' | base64_url_safe_decode }}`, 'ink??>')
		]
	},
	{
		id: 'math',
		title: 'Numbers',
		core: true,
		intro: 'Prices are whole numbers of cents, so most price math is integer math. Watch divided_by: two integers give an integer.',
		rows: [
			f('plus', 'number', 'Adds.', `{{ 2400 | plus: 100 }}`, '2500'),
			f('minus', 'number', 'Subtracts.', `{{ 2400 | minus: 400 }}`, '2000'),
			f('times', 'number', 'Multiplies.', `{{ 2400 | times: 3 }}`, '7200'),
			f('divided_by', 'number', 'Divides. Rounds down when both numbers are integers; use 4.0 to keep decimals.', `{{ 10 | divided_by: 4 }} or {{ 10 | divided_by: 4.0 }}`, '2 or 2.5'),
			f('modulo', 'number', 'The remainder.', `{{ 10 | modulo: 4 }}`, '2'),
			f('round', 'decimals', 'Rounds to the nearest integer, or to some decimals.', `{{ 3.14159 | round: 2 }}`, '3.14'),
			f('ceil', '', 'Rounds up.', `{{ 4.2 | ceil }}`, '5'),
			f('floor', '', 'Rounds down.', `{{ 4.8 | floor }}`, '4'),
			f('abs', '', 'Drops the minus sign.', `{{ -5 | abs }}`, '5'),
			f('at_least', 'minimum', 'Never goes below the minimum.', `{{ -300 | at_least: 0 }}`, '0'),
			f('at_most', 'maximum', 'Never goes above the maximum.', `{{ 140 | at_most: 100 }}`, '100')
		]
	},
	{
		id: 'array',
		title: 'Arrays',
		core: true,
		intro: 'The property filters (where, map, sum and friends) save a loop. These examples run on the sample shop’s collection.',
		rows: [
			f('size', '', 'Number of items, or characters in a string.', `{{ collection.products | size }}`, '4'),
			f('first', '', 'The first item. Also works as .first.', `{{ product.tags | first }}`, 'blue'),
			f('last', '', 'The last item. Also works as .last.', `{{ product.tags | last }}`, 'fountain-pen'),
			f('join', 'separator', 'Glues items into a string. The default separator is a space.', `{{ product.tags | join: ', ' }}`, 'blue, bestseller, fountain-pen'),
			f('map', 'property', 'Pulls one property out of every item.', `{{ collection.products | map: 'handle' | join: ' ' }}`, 'midnight-squid kelp-forest coral-blush glass-dip-pen'),
			f('where', 'property, value', 'Keeps the items that match. Without a value, keeps items where the property is truthy.', `{{ collection.products | where: 'type', 'Pen' | map: 'title' }}`, 'Glass Dip Pen'),
			f('reject', 'property, value', 'Drops the items that match.', `{{ collection.products | reject: 'available' | map: 'title' }}`, 'coral blush'),
			f('find', 'property, value', 'The first matching item, or nil.', `{% assign p = collection.products | find: 'handle', 'kelp-forest' %}{{ p.title }}`, 'Kelp Forest'),
			f('find_index', 'property, value', 'The position of the first match, counting from 0.', `{{ collection.products | find_index: 'handle', 'coral-blush' }}`, '2'),
			f('has', 'property, value', 'Whether any item matches.', `{{ collection.products | has: 'type', 'Pen' }}`, 'true'),
			f('sum', 'property', 'Adds up numbers, or one property across items.', `{{ cart.items | sum: 'quantity' }}`, '3'),
			f('sort', 'property', 'Sorts, with capitals before lowercase.', `{{ collection.products | sort: 'title' | map: 'title' | join: ', ' }}`, 'Glass Dip Pen, Kelp Forest, Midnight Squid, coral blush'),
			f('sort_natural', 'property', 'Sorts and ignores case. Usually the one you want for text.', `{{ collection.products | sort_natural: 'title' | map: 'title' | join: ', ' }}`, 'coral blush, Glass Dip Pen, Kelp Forest, Midnight Squid'),
			f('reverse', '', 'Flips the order.', `{{ product.tags | reverse | join: ' ' }}`, 'fountain-pen bestseller blue'),
			f('uniq', '', 'Removes duplicates.', `{{ collection.products | map: 'vendor' | uniq | join: ', ' }}`, 'Octopus Ink Co., Tentacle Tools'),
			f('compact', '', 'Removes nil items.', `{{ collection.products | map: 'compare_at_price' | compact | size }}`, '1'),
			f('concat', 'array', 'Joins two arrays end to end.', `{% assign more = 'a,b' | split: ',' %}{{ product.tags | concat: more | size }}`, '5')
		]
	},
	{
		id: 'default',
		title: 'Defaults and dates',
		core: true,
		intro: 'The two filters you’ll reach for in every theme.',
		rows: [
			f('default', 'fallback, allow_false', 'Uses the fallback for nil, false or an empty value. Pass allow_false: true to keep a real false.', `{{ customer.first_name | default: 'friend' }}`, 'friend'),
			f('date', 'format', 'Formats a date with strftime codes. Use ‘now’ for the time of rendering, which can be cached.', `{{ '2026-12-24' | date: '%B %-d, %Y' }}`, 'December 24, 2026')
		]
	},
	{
		id: 'money',
		title: 'Money',
		intro: 'Give these filters a price in cents. The store’s currency settings decide the format.',
		rows: [
			f('money', '', 'The store’s standard price format.', `{{ product.price | money }}`, '$24.00'),
			f('money_with_currency', '', 'Adds the currency code.', `{{ product.price | money_with_currency }}`, '$24.00 CAD'),
			f('money_without_currency', '', 'Leaves out the symbol.', `{{ product.price | money_without_currency }}`, '24.00'),
			f('money_without_trailing_zeros', '', 'Drops .00 but keeps other cents.', `{{ product.price | money_without_trailing_zeros }}`, '$24'),
			f('money_amount', '', 'A plain decimal with no symbol or separators. Made for structured data and scripts.', `{{ 123456 | money_amount }}`, '1234.56')
		]
	},
	{
		id: 'media',
		title: 'Images and media',
		intro: 'image_url sizes the file, image_tag writes the HTML. You’ll almost always chain them.',
		rows: [
			f('image_url', 'width, height, crop, format, pad_color, quality', 'CDN URL for an image at a given size. Needs a width or a height.', `{{ product | image_url: width: 400 }}`, '//shop.example/cdn/shop/files/ink.jpg?v=1&width=400'),
			f('image_tag', 'width, height, sizes, widths, srcset, preload, alt', 'An <img> with srcset, width and height. Extra arguments become attributes.', `{{ product | image_url: width: 400 | image_tag: loading: 'lazy' }}`, '<img src="…&width=400" srcset="…" loading="lazy" …>'),
			f('media_tag', '', 'The right tag for any product media: image, video or 3D model.', `{{ product.featured_media | media_tag }}`, '<img src="…"> or <video …>'),
			f('video_tag', '', 'A <video> for Shopify-hosted video.', `{{ media | video_tag: controls: true }}`, '<video playsinline controls …>'),
			f('external_video_tag', '', 'A YouTube or Vimeo <iframe>.', `{{ media | external_video_tag }}`, '<iframe src="https://www.youtube.com/embed/…">'),
			f('external_video_url', 'attribute: value', 'Sets player options on an external video.', `{{ media | external_video_url: color: 'white' | external_video_tag }}`, '<iframe src="…?color=white">'),
			f('model_viewer_tag', '', 'A <model-viewer> for a 3D model.', `{{ media | model_viewer_tag }}`, '<model-viewer src="…">'),
			f('img_url', 'size', 'The old image URL filter.', `{{ product | img_url: '400x' }}`, '…/ink_400x.jpg', 'image_url'),
			f('img_tag', 'alt, class, size', 'The old image tag filter.', `{{ product | img_tag }}`, '<img src="…">', 'image_tag'),
			f('product_img_url', 'size', 'Old image URL for products.', `{{ image | product_img_url }}`, '…/ink_small.jpg', 'image_url'),
			f('collection_img_url', 'size', 'Old image URL for collections.', `{{ image | collection_img_url }}`, '…/ink_small.jpg', 'image_url'),
			f('article_img_url', 'size', 'Old image URL for articles.', `{{ image | article_img_url }}`, '…/ink_small.jpg', 'image_url')
		]
	},
	{
		id: 'html',
		title: 'Assets and HTML',
		intro: 'URLs for theme files, and tags to load them with.',
		rows: [
			f('asset_url', '', 'CDN URL for a file in the theme’s assets folder.', `{{ 'base.css' | asset_url }}`, '//shop.example/cdn/shop/t/1/assets/base.css?v=1'),
			f('stylesheet_tag', 'preload, media', 'A stylesheet <link>.', `{{ 'base.css' | asset_url | stylesheet_tag }}`, '<link href="…/base.css" rel="stylesheet" type="text/css" media="all" />'),
			f('script_tag', '', 'A plain <script>, which blocks rendering. Prefer your own tag with defer or type="module".', `{{ 'theme.js' | asset_url | script_tag }}`, '<script src="…/theme.js" type="text/javascript"></script>'),
			f('preload_tag', 'as', 'Preloads a Shopify-hosted file.', `{{ 'theme.js' | asset_url | preload_tag: as: 'script' }}`, '<link href="…" as="script" rel="preload">'),
			f('inline_asset_content', '', 'Prints an SVG, JS or CSS asset straight into the page.', `{{ 'icon-cart.svg' | inline_asset_content }}`, '<svg …>…</svg>'),
			f('asset_img_url', 'size', 'CDN URL for an image in the assets folder.', `{{ 'logo.png' | asset_img_url: '300x' }}`, '…/assets/logo_300x.png'),
			f('file_url', '', 'CDN URL for something uploaded under Content, Files.', `{{ 'care-guide.pdf' | file_url }}`, '//shop.example/cdn/shop/files/care-guide.pdf'),
			f('file_img_url', 'size', 'CDN URL for an image uploaded under Content, Files.', `{{ 'octopus.png' | file_img_url: '300x' }}`, '…/files/octopus_300x.png'),
			f('global_asset_url', '', 'CDN URL for one of Shopify’s shared legacy assets.', `{{ 'lightbox.js' | global_asset_url }}`, '//shop.example/cdn/s/global/lightbox.js'),
			f('shopify_asset_url', '', 'CDN URL for a script Shopify hosts for every theme.', `{{ 'option_selection.js' | shopify_asset_url }}`, '//shop.example/cdn/shopifycloud/…/option_selection.js'),
			f('placeholder_svg_tag', 'class', 'Shopify’s grey placeholder art, for empty settings.', `{{ 'product-1' | placeholder_svg_tag }}`, '<svg class="placeholder-svg" …>'),
			f('link_to', 'url, title', 'An <a> tag.', `{{ 'Shop ink' | link_to: '/collections/all' }}`, '<a href="/collections/all">Shop ink</a>'),
			f('time_tag', 'format', 'A <time> tag with a machine-readable datetime.', `{{ article.created_at | time_tag: '%b %d, %Y' }}`, '<time datetime="2026-12-24T12:00:00Z">Dec 24, 2026</time>'),
			f('highlight', 'search term', 'Wraps matches in <strong class="highlight">.', `{{ item.title | highlight: search.terms }}`, 'Midnight <strong class="highlight">Squid</strong>')
		]
	},
	{
		id: 'format',
		title: 'Handles, translations and data',
		intro: 'Shopify’s own string helpers, plus everything for turning objects into JSON.',
		rows: [
			f('handleize', '', 'Turns text into a URL-friendly handle. handle is the same filter.', `{{ '100% Squid Ink!' | handleize }}`, '100-squid-ink'),
			f('camelize', '', 'CamelCase from a hyphenated string.', `{{ 'squid-ink' | camelize }}`, 'SquidInk'),
			f('pluralize', 'one, many', 'Picks a word by number. For translated stores, use plural keys with t.', `{{ cart.item_count | pluralize: 'bottle', 'bottles' }}`, 'bottles'),
			f('translate', 'key: value', 'Looks up a locale string. Everyone writes the short form, t.', `{{ 'products.bottles' | t: count: 2 }}`, '2 bottles'),
			f('json', '', 'JSON for a value or object, quotes included.', `{{ product.title | json }}`, '"Midnight Squid"'),
			f('structured_data', '', 'schema.org JSON-LD for a product or article.', `{{ product | structured_data }}`, '{"@context":"http://schema.org/",…}'),
			f('standard_event_data', 'event, context', 'The payload for a standard storefront “view” event.', `{{ product | standard_event_data: 'view', context: 'page' }}`, '{…}'),
			f('url_escape', '', 'Escapes unsafe characters in a whole URL.', `{{ '/search?q=red ink' | url_escape }}`, '/search?q=red%20ink'),
			f('url_param_escape', '', 'Escapes one parameter, & included.', `{{ 'pen & ink' | url_param_escape }}`, 'pen%20%26%20ink'),
			f('weight_with_unit', 'unit', 'A variant’s weight with its unit.', `{{ variant.weight | weight_with_unit }}`, '0.2 kg'),
			f('unit_price_with_measurement', 'measurement', 'A unit price with its reference amount.', `{{ variant.unit_price | unit_price_with_measurement: variant.unit_price_measurement }}`, '$8.00/100ml'),
			f('format_address', '', 'An address laid out for its country.', `{{ shop.address | format_address }}`, '<p>…<br>…</p>'),
			f('metafield_tag', '', 'Renders a metafield as HTML that suits its type.', `{{ product.metafields.specs.volume | metafield_tag }}`, '<span class="metafield-volume">30 ml</span>'),
			f('metafield_text', '', 'Renders a metafield as plain text.', `{{ product.metafields.specs.volume | metafield_text }}`, '30 ml'),
			f('applicable_disclosures', '', 'Keeps the product disclosures that apply where the buyer is.', `{% assign shown = disclosures | applicable_disclosures %}`, 'an array')
		]
	},
	{
		id: 'color',
		title: 'Colour',
		intro: 'For theme settings that feed CSS. Percentages run from 0 to 100, alpha from 0 to 1.',
		rows: [
			f('color_to_rgb', '', 'Converts to rgb().', `{{ '#7ab55c' | color_to_rgb }}`, 'rgb(122, 181, 92)'),
			f('color_to_hex', '', 'Converts to a six-digit hex.', `{{ 'rgb(122, 181, 92)' | color_to_hex }}`, '#7ab55c'),
			f('color_to_hsl', '', 'Converts to hsl().', `{{ '#7ab55c' | color_to_hsl }}`, 'hsl(100, 38%, 54%)'),
			f('color_to_oklch', '', 'Converts to oklch().', `{{ settings.ink_color | color_to_oklch }}`, 'oklch(…)'),
			f('color_lighten', 'percent', 'Lightens.', `{{ settings.ink_color | color_lighten: 20 }}`, 'a lighter colour'),
			f('color_darken', 'percent', 'Darkens.', `{{ settings.ink_color | color_darken: 20 }}`, 'a darker colour'),
			f('color_saturate', 'percent', 'More saturated.', `{{ settings.ink_color | color_saturate: 20 }}`, 'a stronger colour'),
			f('color_desaturate', 'percent', 'Less saturated.', `{{ settings.ink_color | color_desaturate: 20 }}`, 'a greyer colour'),
			f('color_mix', 'colour, percent', 'Blends two colours.', `{{ '#000000' | color_mix: '#ffffff', 50 }}`, 'a mid grey'),
			f('color_modify', 'component, value', 'Sets one channel, such as alpha.', `{{ '#7ab55c' | color_modify: 'alpha', 0.5 }}`, 'rgba(122, 181, 92, 0.5)'),
			f('color_extract', 'component', 'Reads one channel.', `{{ '#7ab55c' | color_extract: 'red' }}`, '122'),
			f('color_brightness', '', 'Perceived brightness, 0 to 255. Handy for picking black or white text.', `{{ '#7ab55c' | color_brightness }}`, '153.21'),
			f('color_contrast', 'colour', 'Contrast ratio against another colour. 4.5 and up passes WCAG AA for body text.', `{{ '#000000' | color_contrast: '#ffffff' }}`, '21.0'),
			f('color_difference', 'colour', 'How far apart two colours are.', `{{ '#000000' | color_difference: '#ffffff' }}`, '765'),
			f('brightness_difference', 'colour', 'Difference in perceived brightness.', `{{ '#000000' | brightness_difference: '#ffffff' }}`, '255.0'),
			f('hex_to_rgba', 'alpha', 'The old hex converter.', `{{ '#7ab55c' | hex_to_rgba: 0.5 }}`, 'rgba(122,181,92,0.5)', 'color_to_rgb')
		]
	},
	{
		id: 'font',
		title: 'Fonts',
		intro: 'These take a font from a font_picker setting.',
		rows: [
			f('font_face', 'font_display', 'A full @font-face rule.', `{{ settings.heading_font | font_face: font_display: 'swap' }}`, '@font-face { font-family: … }'),
			f('font_modify', 'property, value', 'Another weight or style of the same font, or nil if there isn’t one.', `{{ settings.heading_font | font_modify: 'weight', 'bold' | font_face }}`, '@font-face { … font-weight: 700; … }'),
			f('font_url', 'format', 'The font file’s URL, woff2 by default.', `{{ settings.heading_font | font_url }}`, '//shop.example/cdn/fonts/….woff2')
		]
	},
	{
		id: 'collection',
		title: 'Collections, tags and cart',
		intro: 'Links and lookups for browsing.',
		rows: [
			f('within', 'collection', 'Product URL that remembers its collection.', `{{ product.url | within: collection }}`, '/collections/all/products/midnight-squid'),
			f('sort_by', 'order', 'Collection URL with a sort order. Give it collection.url.', `{{ collection.url | sort_by: 'best-selling' }}`, '/collections/all?sort_by=best-selling'),
			f('url_for_type', '', 'URL listing every product of a type.', `{{ 'Pen' | url_for_type }}`, '/collections/types?q=Pen'),
			f('url_for_vendor', '', 'URL listing every product from a vendor.', `{{ 'Tentacle Tools' | url_for_vendor }}`, '/collections/vendors?q=Tentacle%20Tools'),
			f('link_to_type', '', 'An <a> to a product type.', `{{ 'Pen' | link_to_type }}`, '<a href="/collections/types?q=Pen" title="Pen">Pen</a>'),
			f('link_to_vendor', '', 'An <a> to a vendor.', `{{ product.vendor | link_to_vendor }}`, '<a href="/collections/vendors?q=…">…</a>'),
			f('link_to_tag', '', 'An <a> that filters by one tag.', `{{ 'blue' | link_to_tag: 'blue' }}`, '<a href="/collections/all/blue" …>blue</a>'),
			f('link_to_add_tag', '', 'Adds a tag to the current filter.', `{{ 'new' | link_to_add_tag: 'new' }}`, '<a href="/collections/all/blue+new" …>new</a>'),
			f('link_to_remove_tag', '', 'Removes a tag from the current filter.', `{{ 'new' | link_to_remove_tag: 'new' }}`, '<a href="/collections/all/blue" …>new</a>'),
			f('highlight_active_tag', '', 'Wraps a tag in <span class="active"> if it’s in use.', `{{ tag | highlight_active_tag }}`, '<span class="active">blue</span>'),
			f('item_count_for_variant', 'variant id', 'How many of a variant are in the cart.', `{{ cart | item_count_for_variant: variant.id }}`, '2'),
			f('line_items_for', 'product or variant', 'Cart lines holding a product or variant.', `{% assign lines = cart | line_items_for: product %}`, 'an array of line items')
		]
	},
	{
		id: 'store',
		title: 'Forms, customers and payment',
		intro: 'Shopify writes the HTML for these.',
		rows: [
			f('payment_button', '', 'Shop Pay and other express buttons. Use it on form, inside a product form.', `{{ form | payment_button }}`, '<div data-shopify="payment-button" …>'),
			f('payment_terms', '', 'The Shop Pay Installments banner. Also goes on form.', `{{ form | payment_terms }}`, '<shopify-payment-terms …>'),
			f('payment_type_svg_tag', 'class', 'An icon for a payment type.', `{{ 'visa' | payment_type_svg_tag }}`, '<svg …>'),
			f('payment_type_img_url', '', 'The URL of that icon.', `{{ 'visa' | payment_type_img_url }}`, '//shop.example/cdn/…/visa-….svg'),
			f('default_errors', '', 'Standard error messages for a form.', `{{ form.errors | default_errors }}`, '<div class="errors"><ul>…</ul></div>'),
			f('default_pagination', 'next, previous, anchor', 'Ready-made page links. Use it on paginate.', `{{ paginate | default_pagination }}`, '<span class="page current">1</span> …'),
			f('customer_login_link', '', 'Link to the login page.', `{{ 'Log in' | customer_login_link }}`, '<a href="/account/login" id="customer_login_link">Log in</a>'),
			f('customer_logout_link', '', 'Link that logs the customer out.', `{{ 'Log out' | customer_logout_link }}`, '<a href="/account/logout" …>Log out</a>'),
			f('customer_register_link', '', 'Link to the sign-up page.', `{{ 'Join' | customer_register_link }}`, '<a href="/account/register" …>Join</a>'),
			f('avatar', '', 'The customer’s avatar, if they have one.', `{{ customer | avatar }}`, 'avatar HTML'),
			f('login_button', 'action', 'Sign in with Shop, or follow the shop in the Shop app.', `{{ shop | login_button }}`, '<shop-login-button …>'),
			f('currency_selector', '', 'The old currency dropdown.', `{{ form | currency_selector }}`, '<select name="currency">…</select>', 'the localization form')
		]
	},
	{
		id: 'hash',
		title: 'Hashes',
		intro: 'For cache keys and integrations. Shopify recommends blake3 over the older ones.',
		rows: [
			f('blake3', '', 'Fast, modern hash.', `{{ customer.email | blake3 }}`, '64 hex characters'),
			f('sha256', '', 'SHA-256 hash.', `{{ 'ink' | sha256 }}`, '64 hex characters'),
			f('hmac_sha256', 'secret', 'Signed SHA-256. Theme code is readable, so don’t hard-code a secret worth stealing.', `{{ customer.id | hmac_sha256: shop.metafields.app.key }}`, '64 hex characters'),
			f('hmac_sha1', 'secret', 'Signed SHA-1, for old integrations.', `{{ 'ink' | hmac_sha1: 'key' }}`, '40 hex characters'),
			f('sha1', '', 'SHA-1 hash. Not safe any more.', `{{ 'ink' | sha1 }}`, '40 hex characters'),
			f('md5', '', 'MD5 hash. Not safe any more.', `{{ 'ink' | md5 }}`, '32 hex characters')
		]
	}
];

export const filterCount = filterGroups.reduce((n, g) => n + g.rows.length, 0);
