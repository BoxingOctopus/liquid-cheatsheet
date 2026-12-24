// Tiny syntax highlighter for Liquid templates, JSON and JavaScript.
// Returns HTML: the input is escaped, then wrapped in <span class="hl-…"> tokens.
//
// In a template the Liquid carries the colour and the HTML around it is dimmed:
// hl-out ({{ }}), hl-tag ({% %} and tag names), hl-filter, hl-str, hl-num, hl-html, hl-com.

/** @param {string} s */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** @param {string} cls @param {string} text */
const tok = (cls, text) => (cls && text ? `<span class="hl-${cls}">${esc(text)}</span>` : esc(text));

/**
 * Colour text with a list of [class, regex] rules; the first rule that matches wins.
 * @param {string} text
 * @param {Array<[string, RegExp]>} rules
 */
function scan(text, rules) {
	const re = new RegExp(rules.map(([, r]) => `(${r.source})`).join('|'), 'g');
	let html = '';
	let at = 0;
	for (const m of text.matchAll(re)) {
		const which = rules.findIndex((_, i) => m[i + 1] !== undefined);
		html += esc(text.slice(at, m.index)) + tok(rules[which][0], m[0]);
		at = m.index + m[0].length;
	}
	return html + esc(text.slice(at));
}

/** @type {Array<[string, RegExp]>} */
const valueRules = [
	['str', /'[^']*'|"[^"]*"/],
	['filter', /\|\s*[a-z_]\w*/],
	['tag', /\b(?:and|or|contains|in|by)\b/],
	['num', /\b(?:\d+(?:\.\d+)?|true|false|nil|blank|empty)\b/]
];

/** @type {Array<[string, RegExp]>} */
const jsonRules = [
	['tag', /"[^"\n]*"(?=\s*:)/],
	['str', /"[^"\n]*"/],
	['num', /\b(?:-?\d+(?:\.\d+)?|true|false|null)\b/]
];

/** @type {Array<[string, RegExp]>} */
const jsRules = [
	['com', /\/\/[^\n]*/],
	['str', /`[^`]*`|'[^'\n]*'|"[^"\n]*"/],
	['tag', /\b(?:const|let|if|return|await|async|new|import|from|null)\b/],
	['num', /\b\d+\b/]
];

/** One line inside {% liquid %}: the first word is the tag. @param {string} line */
function liquidLine(line) {
	const m = /^(\s*)(#.*|\w+)?([\s\S]*)$/.exec(line);
	if (!m) return esc(line);
	const [, space, word = '', rest] = m;
	return space + tok(word.startsWith('#') ? 'com' : 'tag', word) + scan(rest, valueRules);
}

/** @param {string} open @param {string} body @param {string} close */
function tag(open, body, close) {
	const [, space, name, rest] = /** @type {RegExpExecArray} */ (/^(\s*)(#|\w*)([\s\S]*)$/.exec(body));
	if (name === '#') return tok('com', open + body + close);
	const inside = name === 'liquid' ? rest.split('\n').map((line, i) => (i ? liquidLine(line) : esc(line))).join('\n') : scan(rest, valueRules);
	return tok('tag', open) + space + tok('tag', name) + inside + tok('tag', close);
}

/** @param {string} code */
function liquid(code) {
	// Blocks whose contents aren't Liquid, then outputs, tags, and HTML tags or comments.
	const re =
		/(\{%-?\s*(schema|doc|comment|stylesheet|raw)\s*-?%\})([\s\S]*?)(\{%-?\s*end\2\s*-?%\})|(\{\{-?)([\s\S]*?)(-?\}\})|(\{%-?)([\s\S]*?)(-?%\})|(<!--[\s\S]*?-->|<\/?[a-z!][\w-]*|\/?>)/gi;
	let html = '';
	let at = 0;
	for (const m of code.matchAll(re)) {
		html += esc(code.slice(at, m.index));
		at = m.index + m[0].length;
		if (m[1]) {
			const body = m[2] === 'schema' ? scan(m[3], jsonRules) : tok(m[2] === 'doc' || m[2] === 'comment' ? 'com' : 'html', m[3]);
			html += tok('tag', m[1]) + body + tok('tag', m[4]);
		} else if (m[5]) {
			html += tok('out', m[5]) + scan(m[6], valueRules) + tok('out', m[7]);
		} else if (m[8]) {
			html += tag(m[8], m[9], m[10]);
		} else {
			html += tok('html', m[0]);
		}
	}
	return html + esc(code.slice(at));
}

/** @param {string} code @param {string} [lang] */
export function highlight(code, lang = 'liquid') {
	if (lang === 'liquid') return liquid(code);
	if (lang === 'json') return scan(code, jsonRules);
	if (lang === 'js') return scan(code, jsRules);
	return esc(code);
}
