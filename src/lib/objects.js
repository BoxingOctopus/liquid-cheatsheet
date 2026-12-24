// The Liquid objects worth knowing by heart. Property row: [name, type, note].
// Names and types follow Shopify's published reference data.

/** @type {Array<[string, string]>} Objects you can use in any file. */
export const globals = [
	['shop', 'The store: name, currency, policies, brand.'],
	['settings', 'Theme settings from <code>settings_schema.json</code>.'],
	['cart', 'The shopper’s cart.'],
	['customer', 'The logged-in customer, or <code>nil</code>.'],
	['request', 'The page being asked for: type, path, locale.'],
	['template', 'Which template is rendering: <code>name</code>, <code>suffix</code>, <code>directory</code>.'],
	['routes', 'Store URLs that work in every language and market. Use these, not hard-coded paths.'],
	['localization', 'Current and available countries and languages.'],
	['linklists', 'Menus, by handle: <code>linklists.main-menu.links</code>.'],
	['collections', 'Any collection, by handle.'],
	['all_products', 'Any product, by handle. Limited to 20 different products per page.'],
	['pages, blogs, articles', 'Any page, blog or article, by handle.'],
	['images', 'Uploaded files, by name: <code>images[\'octopus.png\']</code>.'],
	['metaobjects', 'Custom content, by type and handle.'],
	['closest', 'The nearest product, collection, article, blog, page or metaobject around a block.'],
	['self', 'Every variable in scope, for lookups by name: <code>self[key]</code>.'],
	['page_title, page_description, page_image', 'What goes in the document’s <code>&lt;head&gt;</code>.'],
	['canonical_url', 'The page’s one true URL.'],
	['content_for_header, content_for_layout', 'Required in <code>layout/theme.liquid</code>.']
];

/** @type {Array<[string, string]>} Template, and what it hands you. */
export const byTemplate = [
	['product', 'product'],
	['collection', 'collection, current_tags'],
	['list-collections', 'collections'],
	['cart', 'cart'],
	['search', 'search'],
	['page', 'page'],
	['blog', 'blog, current_tags'],
	['article', 'article, blog'],
	['metaobject/<type>', 'metaobject'],
	['gift_card', 'gift_card'],
	['customers/*', 'customer, order']
];

/** @typedef {{ name: string, note: string, props: Array<[string, string, string]>, code?: string }} ObjectCard */

/** @type {ObjectCard[]} */
export const objects = [
	{
		name: 'product',
		note: 'Prices are in cents, and in the shopper’s currency.',
		props: [
			['title, handle, url', 'string', ''],
			['price, compare_at_price', 'number', 'The lowest across its variants'],
			['price_varies', 'boolean', 'Time for a “From $…”'],
			['available', 'boolean', 'True if any variant can be bought'],
			['featured_image', 'image', ''],
			['media', 'array', 'Images, video and 3D models'],
			['variants', 'array', 'Up to 250, or paginate'],
			['selected_or_first_available_variant', 'variant', 'The one to show on load'],
			['options_with_values', 'array', 'For building a picker'],
			['has_only_default_variant', 'boolean', 'True when there’s nothing to pick'],
			['tags', 'array', 'Strings, in alphabetical order'],
			['type, vendor', 'string', ''],
			['metafields', 'metafields', 'Your own fields']
		],
		code: `{{ product.metafields.specs.volume.value }}`
	},
	{
		name: 'variant',
		note: 'One thing you can actually buy.',
		props: [
			['id', 'number', 'What the cart form submits'],
			['title', 'string', 'Options joined with /'],
			['sku, barcode', 'string', ''],
			['price, compare_at_price', 'number', ''],
			['available', 'boolean', ''],
			['options', 'array', 'Replaces option1, option2, option3'],
			['inventory_quantity', 'number', 'Units sold, if stock isn’t tracked'],
			['inventory_policy', 'string', 'continue or deny'],
			['image', 'image', '']
		],
		code: `{% if variant.inventory_management == 'shopify'\n  and variant.inventory_quantity < 5 %}\n  Nearly gone\n{% endif %}`
	},
	{
		name: 'collection',
		note: 'products is lazy, so loop it inside paginate.',
		props: [
			['title, handle, url', 'string', ''],
			['description', 'string', 'HTML'],
			['products', 'array', ''],
			['products_count', 'number', 'After filtering'],
			['all_products_count', 'number', 'Before filtering'],
			['filters', 'array', 'Storefront filters'],
			['sort_by, default_sort_by', 'string', 'sort_by is nil until someone sorts'],
			['sort_options', 'array', ''],
			['featured_image', 'image', 'Falls back to the first product’s']
		]
	},
	{
		name: 'cart',
		note: 'Available on every page, not just /cart.',
		props: [
			['items', 'array', 'line_item objects'],
			['item_count', 'number', 'Units, not lines'],
			['total_price', 'number', 'After discounts'],
			['original_total_price', 'number', 'Before discounts'],
			['cart_level_discount_applications', 'array', ''],
			['note, attributes', 'string', 'Extra info from the cart form'],
			['empty?', 'boolean', 'The question mark is part of the name']
		]
	},
	{
		name: 'line_item',
		note: 'price and line_price are deprecated. Say original or final.',
		props: [
			['key', 'string', 'Use this to change a line, not the variant id'],
			['product, variant', 'object', ''],
			['quantity', 'number', ''],
			['original_price, final_price', 'number', 'For one unit'],
			['original_line_price, final_line_price', 'number', 'For the whole line'],
			['properties', 'array', 'Name and value pairs. Hide names that start with _'],
			['image, url, title', 'image, string', '']
		]
	},
	{
		name: 'customer',
		note: 'nil when nobody is logged in, so check before you greet.',
		props: [
			['first_name, last_name, email', 'string', ''],
			['orders', 'array', 'Paginate it'],
			['orders_count', 'number', ''],
			['tags', 'array', ''],
			['default_address', 'address', ''],
			['b2b?', 'boolean', 'Buying for a company']
		],
		code: `{% if customer %}\n  Hi {{ customer.first_name | default: 'again' }}\n{% endif %}`
	},
	{
		name: 'image',
		note: 'Pass it to image_url. Don’t print src yourself.',
		props: [
			['alt', 'string', ''],
			['width, height', 'number', 'In pixels'],
			['aspect_ratio', 'number', ''],
			['presentation.focal_point', 'focal_point', 'Ready to use as object-position'],
			['src', 'string', '']
		]
	},
	{
		name: 'metafield',
		note: 'Your own data on any object, at object.metafields.namespace.key.',
		props: [
			['value', 'depends on type', 'For references, a real product, image and so on'],
			['type', 'string', 'e.g. single_line_text_field'],
			['list?', 'boolean', '']
		],
		code: `{% assign care = product.metafields.specs.care.value %}\n{% if care != blank %}{{ care }}{% endif %}`
	},
	{
		name: 'link',
		note: 'One entry in a menu. Menus nest up to three levels.',
		props: [
			['title, url', 'string', ''],
			['links', 'array', 'Child links'],
			['levels', 'number', 'How many levels below this one'],
			['current', 'boolean', 'This exact page'],
			['active, child_active', 'boolean', 'This page or one inside it'],
			['object', 'object', 'The product, collection… it points to']
		]
	},
	{
		name: 'section, block',
		note: 'The settings a merchant filled in.',
		props: [
			['id', 'string', 'Made up by Shopify. Don’t hard-code it'],
			['settings', 'object', 'By setting id'],
			['section.index', 'number', 'Position on the page. Handy for lazy-loading'],
			['section.location', 'string', 'template, header, footer…'],
			['block.type', 'string', ''],
			['block.shopify_attributes', 'string', 'Lets the editor select the block']
		],
		code: `<div {{ block.shopify_attributes }}>\n  {{ block.settings.text }}\n</div>`
	},
	{
		name: 'request',
		note: 'Where are we?',
		props: [
			['page_type', 'string', 'product, collection, index…'],
			['path, host, origin', 'string', ''],
			['locale', 'shop_locale', 'request.locale.iso_code for the lang attribute'],
			['design_mode', 'boolean', 'True inside the theme editor']
		]
	},
	{
		name: 'paginate',
		note: 'Exists only between paginate and endpaginate.',
		props: [
			['current_page, pages', 'number', ''],
			['items, page_size', 'number', ''],
			['previous, next', 'part', 'nil at the ends'],
			['parts', 'array', 'Each has title, url and is_link']
		]
	}
];
