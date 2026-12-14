/** The basket on screen: add buttons, header counter, side drawer and every basket view. */
import { basketTexts as t, common, shippingTexts } from '../content';
import { findCountry, FREE_FROM, shippingPrice } from '../data/shipping';
import { count, formatPrice } from '../format';
import { pages } from '../routes';
import { basket, delivery, findItem, MAX_QUANTITY, type Line } from './store';

const keyOf = (line: Pick<Line, 'slug' | 'size'>) => `${line.slug}:${line.size}`;

/** Fills one line of a basket view (new or existing) with its current values. */
const fillLine = (node: HTMLElement, line: Line) => {
  const item = findItem(line.slug);
  const size = item?.sizes[line.size];
  if (!item || !size) return;

  node.dataset.key = keyOf(line);
  node.querySelectorAll<HTMLAnchorElement>('[data-line-link]').forEach((link) => (link.href = item.link));
  const image = node.querySelector<HTMLImageElement>('[data-line-image]');
  if (image && item.thumb && image.getAttribute('src') !== item.thumb) image.src = item.thumb;
  node.querySelector('[data-line-name]')!.textContent = item.name;
  node.querySelector('[data-line-size]')!.textContent = size.label;
  node.querySelector('[data-line-quantity]')!.textContent = String(line.quantity);
  node.querySelector('[data-line-price]')!.textContent = formatPrice(size.price * line.quantity);
  node.querySelector<HTMLButtonElement>('[data-line-more]')!.disabled = line.quantity >= MAX_QUANTITY;
  node.querySelector<HTMLButtonElement>('[data-line-remove]')!.setAttribute('aria-label', `${common.remove}: ${item.name}, ${size.label}`);
};

const renderView = (view: HTMLElement) => {
  const lines = basket.lines();
  const subtotal = basket.subtotal();
  const country = findCountry(delivery.country());
  const list = view.querySelector<HTMLElement>('[data-basket-lines]');
  const template = view.querySelector<HTMLTemplateElement>('[data-basket-line]');
  if (!list || !template || !country) return;

  // Keep the existing lines (and the focus inside them); add the new ones, drop the removed ones.
  const existing = new Map([...list.children].map((node) => [(node as HTMLElement).dataset.key, node as HTMLElement]));
  const nodes = lines.map((line) => {
    const node = existing.get(keyOf(line)) ?? (template.content.firstElementChild!.cloneNode(true) as HTMLElement);
    fillLine(node, line);
    return node;
  });
  existing.forEach((node, key) => {
    if (!lines.some((line) => keyOf(line) === key)) node.remove();
  });
  nodes.forEach((node, index) => {
    if (list.children[index] !== node) list.insertBefore(node, list.children[index] ?? null);
  });

  const filled = lines.length > 0;
  view.classList.toggle('is-filled', filled);
  view.querySelector<HTMLElement>('[data-basket-foot]')!.hidden = !filled;

  const free = view.querySelector<HTMLElement>('[data-basket-free]')!;
  free.hidden = !filled;
  const left = FREE_FROM - subtotal;
  view.querySelector('[data-basket-free-text]')!.innerHTML =
    left > 0 ? `<strong>${formatPrice(left)}</strong> ${shippingTexts.freeLeft}` : shippingTexts.freeReached;
  view.querySelector<HTMLElement>('[data-basket-free-bar]')!.style.width = `${Math.min(100, (subtotal / FREE_FROM) * 100)}%`;

  const shipping = shippingPrice(country.zone, 'standard', subtotal);
  view.querySelector('[data-basket-country]')!.textContent = country.name;
  view.querySelector('[data-basket-subtotal]')!.textContent = formatPrice(subtotal);
  view.querySelector('[data-basket-shipping]')!.textContent = shipping ? formatPrice(shipping) : common.free;
  view.querySelector('[data-basket-total]')!.textContent = formatPrice(subtotal + shipping);
};

const render = () => {
  document.querySelectorAll<HTMLElement>('[data-basket-view]').forEach(renderView);

  const items = basket.count();
  document.querySelectorAll<HTMLElement>('[data-basket-count]').forEach((counter) => (counter.textContent = String(items)));
  document.querySelectorAll('.header__basket').forEach((button) => button.classList.toggle('is-filled', items > 0));
  document.querySelectorAll('[data-basket-items]').forEach((label) => (label.textContent = items ? `· ${count(items, t.items)}` : ''));
};

/** The side drawer, built on <dialog>: focus stays inside, Escape closes it. */
const initDrawer = () => {
  const drawer = document.querySelector<HTMLDialogElement>('[data-drawer]');
  if (!drawer) return { open: () => {} };
  const onBasketPage = location.pathname === pages.basket;

  const open = () => {
    if (onBasketPage || drawer.open) return;
    drawer.showModal();
    requestAnimationFrame(() => requestAnimationFrame(() => drawer.classList.add('is-open')));
  };

  const close = () => {
    if (!drawer.open) return;
    drawer.classList.remove('is-open');
    window.setTimeout(() => drawer.close(), 420);
  };

  document.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target.closest('[data-basket-open]') && !onBasketPage) {
      event.preventDefault();
      open();
    }
    if (target.closest('[data-drawer-close]') || target === drawer) close();
  });
  drawer.addEventListener('cancel', (event) => {
    event.preventDefault();
    close();
  });

  return { open };
};

/** Plus, minus and remove, inside any basket view. */
const initLineControls = () => {
  document.addEventListener('click', (event) => {
    const target = event.target as Element;
    const node = target.closest<HTMLElement>('[data-basket-view] .line');
    const [slug, size] = node?.dataset.key?.split(':') ?? [];
    if (!node || !slug || size === undefined) return;
    const line = basket.lines().find((entry) => keyOf(entry) === node.dataset.key);
    if (!line) return;

    if (target.closest('[data-line-more]')) basket.setQuantity(slug, Number(size), line.quantity + 1);
    else if (target.closest('[data-line-less]')) basket.setQuantity(slug, Number(size), line.quantity - 1);
    else if (target.closest('[data-line-remove]')) basket.remove(slug, Number(size));
  });
};

/** Every "Add to basket" button of the site. */
const initAddButtons = (openDrawer: () => void) => {
  document.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-add]');
    if (!button?.dataset.add) return;
    event.preventDefault();

    basket.add(button.dataset.add, Number(button.dataset.size ?? 0), Number(button.dataset.quantity ?? 1));

    const label = button.querySelector('[data-add-label]');
    const original = label?.textContent;
    button.classList.add('is-added');
    if (label) label.textContent = common.added;
    window.setTimeout(() => {
      button.classList.remove('is-added');
      if (label && original) label.textContent = original;
    }, 1600);

    document.querySelectorAll('.header__basket').forEach((counter) => {
      counter.classList.remove('is-bumped');
      void (counter as HTMLElement).offsetWidth;
      counter.classList.add('is-bumped');
    });
    openDrawer();
  });
};

export function initBasket(): void {
  const { open } = initDrawer();
  initLineControls();
  initAddButtons(open);
  render();
  basket.subscribe(render);
  delivery.subscribe(render);
}
