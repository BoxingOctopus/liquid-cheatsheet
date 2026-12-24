// Site-wide Flowbite overrides, applied with <ThemeProvider> in +layout.svelte.
// Colours come from the remapped Tailwind palette in app.css; these adjust shape and density.

/** @type {import('flowbite-svelte').ThemeConfig} */
export const theme = {
	button: { base: 'rounded-full' },
	table: {
		div: 'rounded-2xl border border-gray-200 dark:border-gray-700',
		table: 'text-fg dark:text-fg'
	},
	tableHead: 'text-[13px] normal-case bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 text-muted dark:text-muted',
	tableHeadCell: 'px-4 py-2.5 font-semibold',
	tableBodyRow: 'bg-white dark:bg-transparent border-gray-200 dark:border-gray-700',
	tableBodyCell: 'px-4 py-3 whitespace-normal font-normal align-top',
	card: { base: 'max-w-none shadow-none p-5 gap-2 rounded-2xl bg-surface dark:bg-surface border-rule dark:border-rule' },
	dropdown: 'z-50 rounded-2xl border border-gray-700 bg-gray-800 shadow-lg dark:border-gray-700 dark:bg-gray-800',
	dropdownItem: {
		base: 'text-fg no-underline hover:bg-gray-700 dark:hover:bg-gray-700',
		active: 'text-accent dark:text-accent no-underline bg-gray-700 dark:bg-gray-700'
	}
};
