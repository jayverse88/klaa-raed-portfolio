/**
 * The delivery estimators: one country for the whole site, real arrival dates, prices that follow.
 * Standard delivery shows as free once the basket reaches the free-delivery total, like in the basket.
 */
import { common, shippingTexts as t } from '../content';
import { arrivalRange, findCountry, shippingPrice, zones, type MethodId } from '../data/shipping';
import { formatPrice, formatRange, todayInAlgiers } from '../format';
import { basket, delivery } from './store';

const render = (box: HTMLElement) => {
  const country = findCountry(delivery.country());
  if (!country) return;
  const select = box.querySelector<HTMLSelectElement>('[data-ship-country]');
  if (select) select.value = country.code;
  const today = todayInAlgiers();
  const subtotal = basket.subtotal();
  box.querySelectorAll<HTMLElement>('[data-ship-method]').forEach((row) => {
    const method = row.dataset.shipMethod as MethodId;
    const when = row.querySelector('[data-ship-when]');
    const price = row.querySelector('[data-ship-price]');
    const fee = shippingPrice(country.zone, method, subtotal);
    if (when) when.textContent = `${t.arrives} ${formatRange(arrivalRange(today, zones[country.zone][method]))}`;
    if (price) price.textContent = fee ? formatPrice(fee) : common.free;
  });
  const note = box.querySelector('[data-ship-free]');
  if (note) note.textContent = shippingPrice(country.zone, 'standard', subtotal) ? t.freeFrom : t.freeReached;
};

export function initEstimators(): void {
  const boxes = [...document.querySelectorAll<HTMLElement>('[data-ship]')];
  const renderAll = () => boxes.forEach(render);
  boxes.forEach((box) => {
    render(box);
    box.querySelector('[data-ship-country]')?.addEventListener('change', (event) => {
      delivery.setCountry((event.target as HTMLSelectElement).value);
    });
  });
  delivery.subscribe(renderAll);
  basket.subscribe(renderAll);
}
