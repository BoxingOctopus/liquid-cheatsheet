// Add to cart, then swap in fresh server-rendered HTML for the header.
document.addEventListener('submit', async (event) => {
  const form = event.target;
  if (!form.matches('form[action*="/cart/add"]')) return;
  event.preventDefault();

  const header = document.querySelector('[id^="shopify-section-"][id$="__header"]');
  const sectionId = header.id.replace('shopify-section-', '');

  const body = new FormData(form);
  body.append('sections', sectionId); // ask for this section's HTML too
  body.append('sections_url', window.location.pathname);

  const root = window.Shopify.routes.root;
  const response = await fetch(`${root}cart/add.js`, { method: 'POST', body });
  const data = await response.json();
  if (!response.ok) return alert(data.description);

  const html = data.sections?.[sectionId]; // null if that section failed
  if (!html) return;
  const fresh = new DOMParser().parseFromString(html, 'text/html');
  header.querySelector('#cart-count')
    .replaceWith(fresh.querySelector('#cart-count'));
});
