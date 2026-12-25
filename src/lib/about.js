// The "what and why" section on the home page. Trusted, hand-written HTML.
export const about = {
	title: 'What is Liquid, and why use it?',
	what: 'Liquid is the templating language Shopify made for its themes. You write HTML with gaps in it, and Shopify’s servers fill the gaps with products, prices and settings before the page is sent.',
	why: [
		'<strong>It’s what Shopify themes are made of.</strong> Change a product page, a section or an email, and you’re writing Liquid.',
		'<strong>It’s hard to break much.</strong> A template can only read what it’s given. It can’t run other code or touch the server, so it’s safe to let people edit one.',
		'<strong>The page arrives finished.</strong> Shoppers and search engines get plain HTML, with nothing to download first.',
		'<strong>It travels.</strong> Liquid is open source, and Jekyll uses it too, though without Shopify’s objects and some of its tags.'
	],
	not: [
		'<strong>Something happens after the page loads.</strong> Liquid has finished by then. That’s a job for <a href="https://js.cheatsheets.boxingoctopus.io">JavaScript</a>.',
		'<strong>You want to save data or call another service.</strong> Build a Shopify app. For discounts and checkout rules, there’s Shopify Functions.',
		'<strong>You want to build the whole storefront yourself.</strong> Go headless with Hydrogen or <a href="https://next.cheatsheets.boxingoctopus.io">Next.js</a>. It’s more freedom, and more to look after.'
	]
};
