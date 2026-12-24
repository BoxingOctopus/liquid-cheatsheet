# Liquid Cheat Sheet

A static reference for [Liquid](https://shopify.dev/docs/api/liquid), Shopify's templating language:

- **Cheat Sheet** (`/`): syntax, every tag, truthiness, loops and gotchas, with a live search.
- **Filters** (`/filters`): all 154 filters, each with an example and its output.
- **Objects** (`/objects`): a map of the main objects and the properties worth knowing.
- **Themes** (`/themes`): how layouts, templates, sections, blocks and snippets fit together, plus schema and limits.
- **Recipes** (`/recipes`): copy-and-paste files from the sample theme in `samples/theme`.
- **Playground** (`/playground`): write Liquid in the browser against a pretend ink shop.

Shopify is a trademark of Shopify Inc. This is an unofficial reference.

## Development

Built with SvelteKit, Tailwind CSS 4, [Flowbite Svelte](https://flowbite-svelte.com) and `@sveltejs/adapter-static`. Every page is prerendered.

```bash
npm install
npm run dev      # local dev server
npm run check    # type-check
npm test         # check the samples and the playground
npm run build    # static output in ./build
npm run preview  # serve the build locally
```

## How the samples are checked

- **Example outputs** come from Shopify's own Ruby gem, in its strictest parsing mode. They're recorded in
  `tests/fixtures/ruby-liquid.json`, and `npm test` compares the site against them.
- **The playground** uses [liquidjs](https://liquidjs.com), adjusted to match that same recording
  (`src/lib/playground/engine.js`).
- **Recipes** are real files in `samples/theme`, linted with Shopify's Theme Check.
- Outputs of Shopify-only filters (money, images, colours…) are written by hand, because they need a real store.

After changing an example, record the outputs again. This needs Ruby:

```bash
gem install liquid
node scripts/record-fixtures.mjs
```

## Deploying

Import the repo into Vercel. It detects SvelteKit and needs no settings.

Canonical URLs, Open Graph tags, `robots.txt` and the sitemap need the site's absolute address. On Vercel it comes from
the production domain automatically; set `SITE_URL` (for example `https://liquid.example.com`) to use a custom domain.

## License

[![CC BY-NC-SA 4.0](static/cc-by-nc-sa.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)

- **Code samples** are under the [MIT License](LICENSE-MIT), so you can paste them into a commercial theme. That covers
  every Liquid, HTML, CSS, JavaScript and JSON sample shown on the site, and everything in `samples/`.
- **Everything else** is under
  [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International](LICENSE).

The Shopify name and the Creative Commons badge belong to their owners and aren't covered by either license.

---

[A Boxing Octopus Creative Project](https://boxingoctop.us).
