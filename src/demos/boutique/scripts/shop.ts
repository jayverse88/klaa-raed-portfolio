/** The shop page: filter by category and sort, keeping the choice in the address (?category=…). */
import { shopPage as t } from '../content';
import { count } from '../format';

type Sort = keyof typeof t.sorts;

export function initShop(): void {
  const grid = document.querySelector<HTMLElement>('[data-shop-grid]');
  const counter = document.querySelector('[data-shop-count]');
  const sorter = document.querySelector<HTMLSelectElement>('[data-shop-sort]');
  const chips = [...document.querySelectorAll<HTMLAnchorElement>('[data-filter]')];
  if (!grid || !counter || !sorter) return;
  const items = [...grid.querySelectorAll<HTMLElement>('[data-shop-item]')];

  const params = new URLSearchParams(window.location.search);
  let category = chips.some((chip) => chip.dataset.filter === params.get('category')) ? params.get('category')! : 'all';
  let sort: Sort = 'featured';

  const priceOf = (item: HTMLElement) => Number(item.querySelector<HTMLElement>('[data-price]')?.dataset.price ?? 0);

  const render = () => {
    chips.forEach((chip) => chip.setAttribute('aria-current', String(chip.dataset.filter === category)));

    let shown = 0;
    items.forEach((item) => {
      const match = category === 'all' || item.querySelector<HTMLElement>('[data-category]')?.dataset.category === category;
      item.hidden = !match;
      if (match) shown += 1;
    });
    counter.textContent = count(shown, t.count);

    const ordered = [...items].sort((a, b) => {
      if (sort === 'low') return priceOf(a) - priceOf(b);
      if (sort === 'high') return priceOf(b) - priceOf(a);
      return Number(a.dataset.order) - Number(b.dataset.order);
    });
    ordered.forEach((item) => grid.append(item));
  };

  chips.forEach((chip) =>
    chip.addEventListener('click', (event) => {
      event.preventDefault();
      category = chip.dataset.filter ?? 'all';
      const url = new URL(window.location.href);
      if (category === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', category);
      window.history.replaceState(null, '', url);
      render();
    }),
  );

  sorter.addEventListener('change', () => {
    sort = sorter.value as Sort;
    render();
  });

  render();
}
