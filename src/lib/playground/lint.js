// Catches things liquidjs accepts but Shopify's strict parser rejects, so the playground
// doesn't teach syntax that breaks in a real theme. The rules follow Shopify's strict Liquid
// migration guide: https://shopify.dev/docs/storefronts/themes/tools/strict-liquid-migration

const COMPARISON = /==|!=|<=|>=|<|>|\bcontains\b/;
const LOGIC = /\b(and|or)\b/;

/** Blank out quoted strings, keeping the length, so rules only see code. @param {string} s */
const withoutStrings = (s) => s.replace(/'[^']*'|"[^"]*"/g, (m) => '"' + '_'.repeat(m.length - 2) + '"');

/**
 * Every Liquid tag and output in the source, skipping raw, comment and doc bodies.
 * @param {string} source
 * @returns {Array<{ kind: 'tag' | 'output', name: string, body: string, line: number }>}
 */
function pieces(source) {
	/** @type {Array<{ kind: 'tag' | 'output', name: string, body: string, line: number }>} */
	const out = [];
	const re = /\{%-?([\s\S]*?)-?%\}|\{\{-?([\s\S]*?)-?\}\}/g;
	/** @type {string | null} */
	let skipUntil = null;
	for (let m; (m = re.exec(source)); ) {
		const line = source.slice(0, m.index).split('\n').length;
		if (m[1] === undefined) {
			if (!skipUntil) out.push({ kind: 'output', name: '', body: m[2], line });
			continue;
		}
		const name = /^\s*(#|\w+)/.exec(m[1])?.[1] ?? '';
		if (skipUntil) {
			if (name === skipUntil) skipUntil = null;
			continue;
		}
		if (['raw', 'comment', 'doc'].includes(name)) {
			skipUntil = 'end' + name;
		} else if (name === 'liquid') {
			const lines = m[1].split('\n');
			lines.forEach((text, i) => {
				const body = i === 0 ? text.replace(/^\s*liquid/, '') : text;
				const [, tag = '', rest = ''] = /^\s*(#|\w+)?([\s\S]*)$/.exec(body) ?? [];
				if (tag) out.push({ kind: 'tag', name: tag, body: rest, line: line + i });
			});
		} else {
			out.push({ kind: 'tag', name, body: m[1].replace(/^\s*(#|\w+)/, ''), line });
		}
	}
	return out;
}

/**
 * The first strict-parser problem in a template, or null.
 * @param {string} source
 * @returns {{ line: number, message: string } | null}
 */
export function lint(source) {
	for (const { kind, name, body, line } of pieces(source)) {
		if (name === '#') continue;
		const code = withoutStrings(body);
		const problem = (/** @type {string} */ message) => ({ line, message });

		if (/&&|\|\|/.test(code)) return problem('Liquid has no && or ||. Use and / or.');
		if (/(^|[\s,:(=])\[/.test(code)) return problem('A lookup can’t start with a bracket. Write self[key] instead of [key].');

		if (kind === 'output' || name === 'assign' || name === 'echo') {
			const value = name === 'assign' ? code.replace(/^\s*[\w-]+\s*=/, '') : code;
			if (COMPARISON.test(value) || LOGIC.test(value)) {
				return problem('Comparisons and and/or only work in if, unless and case. Set the value inside an if instead.');
			}
		}
		if (['if', 'elsif', 'unless'].includes(name)) {
			if (/(^|\s)not\s|!(?!=)/.test(code)) return problem('Liquid has no “not”. Use unless, or compare with == false.');
			if (/\((?!\s*[\w.-]+\s*\.\.)/.test(code)) return problem('Parentheses don’t group conditions in Liquid. Nest the ifs instead.');
			if (code.includes('|')) return problem('Filters don’t work inside conditions. Assign the filtered value first.');
		}
	}
	return null;
}
