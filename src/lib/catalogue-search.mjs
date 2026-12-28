function normalize(value) {
  return value.trim().toLowerCase().replace(/[_\s]+/g, ' ');
}

export function filterPriceListings(rows, query, mode = 'listed') {
  const search = normalize(query);
  return rows.filter(({ item, listing }) => {
    if (mode === 'listed' && !listing) return false;
    if (mode === 'unlisted' && listing) return false;
    if (!search) return true;
    const fields = [item.material, listing?.shop, listing?.file, listing?.itemId, listing?.command];
    return normalize(fields.filter(Boolean).join(' ')).includes(search);
  });
}

// Each field is a free-text query (null) or the options from a select, default first.
export function readCatalogueSearch(href, fields) {
  const { searchParams } = new URL(href);
  const page = searchParams.get('page');
  const search = { page: /^[1-9]\d*$/.test(page) && Number.isSafeInteger(Number(page)) ? Number(page) : 1 };
  for (const [name, options] of Object.entries(fields)) {
    const value = searchParams.get(name) ?? '';
    search[name] = options && !options.includes(value) ? options[0] : value;
  }
  return search;
}

export function catalogueLink(href, fields, search) {
  const url = new URL(href);
  for (const [name, options] of Object.entries(fields)) {
    const value = search[name].trim();
    if (value === (options?.[0] ?? '')) url.searchParams.delete(name);
    else url.searchParams.set(name, value);
  }
  if (search.page === 1) url.searchParams.delete('page');
  else url.searchParams.set('page', search.page);
  return url.href;
}

export function cataloguePage(filtered, search) {
  const size = Number(search.size);
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const page = Math.max(1, Math.min(search.page, pages));
  const start = (page - 1) * size;
  return { page, pages, rows: filtered.slice(start, start + size) };
}

// Use the rendered controls as the single source of allowed values and defaults.
export function bindCatalogue(root, filter, render) {
  const controls = [...root.querySelectorAll('input[name], select[name]')];
  const fields = Object.fromEntries(controls.map((input) => {
    if (!input.options) return [input.name, null];
    const options = [...input.options];
    const initial = options.find((option) => option.defaultSelected) ?? options[0];
    return [input.name, [initial.value, ...options.filter((o) => o !== initial).map((o) => o.value)]];
  }));
  const headings = [...root.querySelectorAll('th')].map((heading) => heading.textContent);
  const previous = root.querySelector('[data-previous]');
  const next = root.querySelector('[data-next]');
  const pageLabel = root.querySelector('[data-page]');
  const copy = root.querySelector('[data-copy-link]');
  const fallback = root.querySelector('[data-link-fallback]');
  const reset = root.querySelector('[data-reset]');
  let page;
  let link;
  let labelTimer;

  function show(requestedPage) {
    const search = Object.fromEntries(controls.map((input) => [input.name, input.value]));
    const filtered = filter(search);
    const result = cataloguePage(filtered, { ...search, page: requestedPage });
    page = result.page;
    render(result.rows, filtered);
    for (const cell of root.querySelectorAll('tbody td:not([colspan])')) {
      cell.dataset.label = headings[cell.cellIndex];
    }

    previous.disabled = page === 1;
    next.disabled = page === result.pages;
    pageLabel.textContent = `Page ${page} of ${result.pages}`;
    copy.textContent = 'Copy link';
    fallback.hidden = true;
    link = catalogueLink(location.href, fields, { ...search, page });
    if (link !== location.href) {
      try {
        history.replaceState(history.state, '', link);
      } catch {
        // Some browsers limit rapid history updates. Copy link still uses this search.
      }
    }
  }

  function restore(search) {
    for (const input of controls) input.value = search[input.name];
    show(search.page);
  }

  for (const input of controls) {
    input.addEventListener(input.options ? 'change' : 'input', () => show(1));
  }
  previous.addEventListener('click', () => show(page - 1));
  next.addEventListener('click', () => show(page + 1));
  reset.addEventListener('click', () => {
    restore(readCatalogueSearch(location.origin, fields));
    controls[0].focus();
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(link);
      copy.textContent = 'Link copied';
      clearTimeout(labelTimer);
      labelTimer = setTimeout(() => { copy.textContent = 'Copy link'; }, 2000);
    } catch {
      fallback.value = link;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
    }
  });

  restore(readCatalogueSearch(location.href, fields));
  root.querySelector('fieldset').disabled = false;
  copy.disabled = reset.disabled = false;
}
