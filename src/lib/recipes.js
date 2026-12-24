// Recipes: what each one is for, and the sample theme files that make it up.
import { themeFile } from './theme-files.js';

/** @typedef {{ id: string, title: string, what: string, notes: string[], files: Array<ReturnType<typeof themeFile>> }} Recipe */

/** @param {string} id @param {string} title @param {string} what @param {string[]} notes @param {string[]} files @returns {Recipe} */
const recipe = (id, title, what, notes, files) => ({ id, title, what, notes, files: files.map(themeFile) });

/** @type {Array<{ id: string, title: string, recipes: Recipe[] }>} */
export const recipeGroups = [
	{
		id: 'products',
		title: 'Products',
		recipes: [
			recipe('card', 'Product card', 'One tile for grids, search results and carousels.', ['Everything it needs comes in through <code>render</code>, so it works anywhere.', 'The <code>doc</code> block gives you autocomplete and catches wrong arguments.'], ['snippets/product-card.liquid']),
			recipe('price', 'Price with a sale badge', 'Shows the old price and the discount, or “From” when variants differ.', ['Multiplying by <code>100.0</code> first keeps the percentage from rounding down to 0.', '<code>was > price</code> is safely false when there’s no compare-at price.'], ['snippets/price.liquid']),
			recipe('image', 'Responsive image', 'The browser picks the smallest file that fits.', ['<code>widths</code> builds the <code>srcset</code>. <code>sizes</code> tells the browser how wide the image will be.', 'Lazy-load everything except the first image on screen.'], ['snippets/responsive-image.liquid']),
			recipe('variants', 'Variant picker', 'Options as radio buttons, with sold-out ones marked.', ['When a choice changes, the script asks Shopify to render the section again for that combination, so price, stock and the form’s <code>id</code> all stay right.', 'The hidden <code>id</code> is what ends up in the cart.'], ['snippets/variant-form.liquid', 'assets/variant-picker.js']),
			recipe('specs', 'Metafields as a spec list', 'Your own product data, skipping whatever’s blank.', ['<code>metafield_tag</code> writes suitable HTML for the type.', 'For a list of products, loop over <code>.value</code>.'], ['snippets/ink-specs.liquid'])
		]
	},
	{
		id: 'browsing',
		title: 'Collections and navigation',
		recipes: [
			recipe('collection', 'Collection page with sorting', 'Sort menu, product grid and page links.', ['The sort menu is a plain form, so it works without a script.', '<code>sort_by</code> is nil until someone sorts, hence the default.'], ['sections/main-collection.liquid', 'snippets/pagination.liquid']),
			recipe('menu', 'Nested menu', 'A snippet that renders itself for each level.', ['<code>link.levels</code> says whether there’s more below.', '<code>aria-current</code> marks the page you’re on.'], ['snippets/menu.liquid']),
			recipe('breadcrumbs', 'Breadcrumbs', 'Home, collection, product.', ['On a product page, <code>collection</code> only exists when the shopper came through one.'], ['snippets/breadcrumbs.liquid']),
			recipe('country', 'Country selector', 'Switches market, and currency with it.', ['The <code>localization</code> form replaced the old currency form.'], ['snippets/localization-form.liquid'])
		]
	},
	{
		id: 'cart-recipes',
		title: 'Cart',
		recipes: [
			recipe('cart', 'Cart page', 'Lines, properties, discounts and both buttons.', ['Properties whose names start with <code>_</code> are private by convention, so they stay hidden.', '<code>name="updates[]"</code> lets one button update every quantity.'], ['sections/main-cart.liquid']),
			recipe('shipping', 'Free shipping bar', 'How much more to spend, with a progress bar.', ['<code>at_least</code> and <code>at_most</code> stop it going below 0 or over 100%.', 'The threshold is in cents. It won’t follow currency changes by itself.'], ['snippets/free-shipping-bar.liquid']),
			recipe('refresh', 'Add to cart without a reload', 'One request adds the item and brings back fresh HTML.', ['Ask for up to five sections in <code>sections</code>. One that fails comes back as <code>null</code>.', 'Liquid stays in charge of the markup. The script only swaps it in.'], ['assets/section-refresh.js', 'snippets/cart-count.liquid'])
		]
	},
	{
		id: 'plumbing',
		title: 'Theme plumbing',
		recipes: [
			recipe('css', 'Settings to CSS variables', 'Theme settings in one place, plain CSS everywhere else.', ['Inside <code>style</code>, colour changes show up live in the theme editor.', 'Some fonts have no bold, and <code>font_modify</code> then gives nil.'], ['snippets/css-variables.liquid']),
			recipe('section', 'A complete section', 'Settings, an empty state, scoped CSS and a preset.', ['The preset is what makes it show up under “Add section”.', '<code>disabled_on</code> keeps it out of the header and footer.'], ['sections/featured-collection.liquid']),
			recipe('block', 'Theme blocks that nest', 'A group block that holds other blocks.', ['<code>@theme</code> accepts any block in the <code>blocks</code> folder.', 'Blocks nest up to eight levels deep.'], ['blocks/group.liquid', 'blocks/callout.liquid']),
			recipe('layout', 'The layout file', 'The one file a theme can’t do without.', ['<code>content_for_header</code> and <code>content_for_layout</code> are both required.'], ['layout/theme.liquid'])
		]
	}
];
export const recipeCount = recipeGroups.reduce((n, g) => n + g.recipes.length, 0);
