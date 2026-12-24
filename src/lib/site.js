/* global __SITE_URL__ */
// Site-wide metadata used by the <Seo> component, sitemap and robots.txt.

export const siteName = 'Liquid Cheat Sheet';

/** Absolute origin, e.g. "https://example.vercel.app", or '' when unknown (local dev). */
export const siteUrl = __SITE_URL__;

/** Social share image, served from /static. */
export const shareImage = {
	path: '/og-image.png',
	width: 1200,
	height: 630,
	alt: 'Liquid Cheat Sheet: tags, filters, objects and theme recipes for Shopify’s templating language'
};

/** Paths of every page, for the sitemap. */
export const pages = ['/', '/filters', '/objects', '/themes', '/recipes', '/playground'];

/** @param {string} path */
export const absolute = (path) => (siteUrl ? siteUrl + path : path);
