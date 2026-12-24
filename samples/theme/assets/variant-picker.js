// When a shopper picks an option, ask Shopify to re-render this section
// for the new combination. Liquid stays the only place that knows prices.
document.addEventListener('change', async (event) => {
  const form = event.target.closest('form[data-section]');
  if (!form || !event.target.dataset.optionValueId) return;

  const ids = [...form.querySelectorAll('[data-option-value-id]:checked')]
    .map((input) => input.dataset.optionValueId);
  const { url, section } = form.dataset;
  const query = new URLSearchParams({ section_id: section, option_values: ids.join(',') });

  const response = await fetch(`${url}?${query}`);
  if (!response.ok) return;
  const fresh = new DOMParser().parseFromString(await response.text(), 'text/html');
  const id = `shopify-section-${section}`;
  document.getElementById(id).replaceWith(fresh.getElementById(id));
});
