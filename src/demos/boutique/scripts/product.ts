/** A product page: the chosen size and quantity follow the price and the "Add to basket" button. */
import { formatPrice } from '../format';
import { MAX_QUANTITY } from './store';

export function initProduct(): void {
  const form = document.querySelector<HTMLFormElement>('[data-product-form]');
  const price = document.querySelector('[data-product-price]');
  const button = form?.querySelector<HTMLElement>('[data-add]');
  const output = form?.querySelector('[data-quantity-value]');
  const less = form?.querySelector<HTMLButtonElement>('[data-quantity-less]');
  const more = form?.querySelector<HTMLButtonElement>('[data-quantity-more]');
  if (!form || !price || !button || !output || !less || !more) return;

  let quantity = 1;
  // With a single size there are no radio buttons: the price is on the button.
  const unitPrice = () =>
    Number(form.querySelector<HTMLInputElement>('input[name="size"]:checked')?.dataset.price ?? button.dataset.unit ?? 0);

  const render = () => {
    const size = form.querySelector<HTMLInputElement>('input[name="size"]:checked')?.value ?? '0';
    button.dataset.size = size;
    button.dataset.quantity = String(quantity);
    output.textContent = String(quantity);
    less.disabled = quantity <= 1;
    more.disabled = quantity >= MAX_QUANTITY;
    price.textContent = formatPrice(unitPrice() * quantity);
  };

  form.addEventListener('change', render);
  less.addEventListener('click', () => {
    quantity = Math.max(1, quantity - 1);
    render();
  });
  more.addEventListener('click', () => {
    quantity = Math.min(MAX_QUANTITY, quantity + 1);
    render();
  });
  form.addEventListener('submit', (event) => event.preventDefault());
  render();
}
