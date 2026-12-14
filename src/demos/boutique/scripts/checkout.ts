/**
 * The checkout, in three steps: details, delivery, payment (simulated), then the confirmation.
 * Nothing is sent anywhere: the order only lives in this page, and the basket is emptied at the end.
 */
import { emphasis } from '../../shared/emphasis';
import { checkoutTexts as t, common, shippingTexts } from '../content';
import { arrivalRange, findCountry, methods, shippingPrice, zones, type MethodId } from '../data/shipping';
import { formatDay, formatPrice, formatRange, todayInAlgiers } from '../format';
import { basket, delivery, findItem } from './store';

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);

/** A short order reference: WHT- and four letters or digits, without the ones that look alike. */
const reference = () => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const values = crypto.getRandomValues(new Uint8Array(4));
  return `WHT-${[...values].map((value) => alphabet[value % alphabet.length]).join('')}`;
};

export function initCheckout(): void {
  const root = document.querySelector<HTMLElement>('[data-checkout]');
  if (!root) return;

  const steps = [...root.querySelectorAll<HTMLFormElement>('[data-step]')];
  const progress = [...root.querySelectorAll<HTMLElement>('[data-progress-step]')];
  const [details, shipping, payment] = steps as [HTMLFormElement, HTMLFormElement, HTMLFormElement];
  const done = root.querySelector<HTMLElement>('[data-done]')!;
  const empty = root.querySelector<HTMLElement>('[data-checkout-empty]')!;
  const progressList = root.querySelector<HTMLElement>('[data-progress]')!;
  const countrySelect = details.querySelector<HTMLSelectElement>('[data-checkout-country]')!;
  const today = todayInAlgiers();
  let current = 1;
  let finished = false;

  const method = (): MethodId => (shipping.querySelector<HTMLInputElement>('input[name="method"]:checked')?.value as MethodId) ?? 'standard';
  const country = () => findCountry(delivery.country())!;
  const totals = () => {
    const subtotal = basket.subtotal();
    const fee = shippingPrice(country().zone, method(), subtotal);
    return { subtotal, fee, total: subtotal + fee };
  };

  /** The order summary on the side, and every price that depends on it. */
  const renderSummary = () => {
    const lines = root.querySelector<HTMLElement>('[data-summary-lines]')!;
    lines.innerHTML = basket
      .lines()
      .map((line) => {
        const item = findItem(line.slug)!;
        const size = item.sizes[line.size]!;
        const image = item.thumb ? `<img src="${item.thumb}" alt="" width="52" height="64" loading="lazy" />` : '<span></span>';
        return `<li>${image}<span><b>${escapeHtml(item.name)}</b><small>${escapeHtml(size.label)} × ${line.quantity}</small></span><span class="summary__price">${formatPrice(size.price * line.quantity)}</span></li>`;
      })
      .join('');

    const { subtotal, fee, total } = totals();
    root.querySelector('[data-summary-subtotal]')!.textContent = formatPrice(subtotal);
    root.querySelector('[data-summary-method]')!.textContent = methods[method()].name;
    root.querySelector('[data-summary-shipping]')!.textContent = fee ? formatPrice(fee) : common.free;
    root.querySelector('[data-summary-total]')!.textContent = formatPrice(total);
    root.querySelector('[data-pay-total]')!.textContent = formatPrice(total);

    const zone = zones[country().zone];
    (Object.keys(methods) as MethodId[]).forEach((id) => {
      const price = shippingPrice(country().zone, id, subtotal);
      root.querySelector(`[data-method-when="${id}"]`)!.textContent = `${zone[id].days[0]} ${shippingTexts.between} ${zone[id].days[1]} ${shippingTexts.days} · ${formatRange(arrivalRange(today, zone[id]))}`;
      root.querySelector(`[data-method-price="${id}"]`)!.textContent = price ? formatPrice(price) : common.free;
    });
    const [leaves] = arrivalRange(today, { price: 0, days: [0, 0] });
    root.querySelector('[data-leaves]')!.textContent = formatDay(leaves);
  };

  const show = (step: number) => {
    current = step;
    steps.forEach((form) => (form.hidden = Number(form.dataset.step) !== step));
    progress.forEach((item) => {
      const index = Number(item.dataset.progressStep);
      item.classList.toggle('is-done', index < step);
      if (index === step) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    const title = steps[step - 1]?.querySelector<HTMLElement>('.step__title');
    title?.focus({ preventScroll: true });
    progressList.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  /** Marks or clears an error under a field. */
  const setError = (field: HTMLInputElement, message: string | null) => {
    const label = field.closest('label')!;
    let error = label.querySelector<HTMLElement>('.w-error');
    if (!message) {
      field.removeAttribute('aria-invalid');
      error?.remove();
      return;
    }
    field.setAttribute('aria-invalid', 'true');
    if (!error) {
      error = document.createElement('small');
      error.className = 'w-error';
      error.id = `${field.name}-error`;
      label.append(error);
      field.setAttribute('aria-describedby', error.id);
    }
    error.textContent = message;
  };

  const validate = (field: HTMLInputElement) => {
    const value = field.value.trim();
    const wrong = field.type === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) : value.length < 2;
    setError(field, wrong ? field.dataset.error ?? '' : null);
    return !wrong;
  };

  const required = [...details.querySelectorAll<HTMLInputElement>('input[required]')];
  required.forEach((field) =>
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) validate(field);
    }),
  );

  details.querySelector('[data-gift]')!.addEventListener('change', (event) => {
    details.querySelector<HTMLElement>('[data-gift-message]')!.hidden = !(event.target as HTMLInputElement).checked;
  });

  countrySelect.value = delivery.country();
  countrySelect.addEventListener('change', () => delivery.setCountry(countrySelect.value));
  delivery.subscribe((code) => {
    countrySelect.value = code;
    renderSummary();
  });

  details.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = required.filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0]!.focus();
      return;
    }
    payment.querySelector('[data-card-name]')!.textContent = (details.elements.namedItem('name') as HTMLInputElement).value.trim();
    show(2);
  });

  shipping.addEventListener('change', renderSummary);
  shipping.addEventListener('submit', (event) => {
    event.preventDefault();
    show(3);
  });

  root.querySelectorAll('[data-back]').forEach((button) => button.addEventListener('click', () => show(current - 1)));

  payment.addEventListener('submit', (event) => {
    event.preventDefault();
    const pay = payment.querySelector<HTMLButtonElement>('[data-pay]')!;
    pay.disabled = true;
    window.setTimeout(() => confirm(), 900);
  });

  const confirm = () => {
    const field = (name: string) => (details.elements.namedItem(name) as HTMLInputElement).value.trim();
    const name = field('name');
    const rate = zones[country().zone][method()];

    done.querySelector('[data-done-title]')!.innerHTML = emphasis(t.done.title.replace('{name}', name.split(/\s+/)[0] ?? name));
    done.querySelector('[data-done-text]')!.textContent = t.done.text.replace('{email}', field('email'));
    done.querySelector('[data-done-number]')!.textContent = reference();
    done.querySelector('[data-done-arrives]')!.textContent = formatRange(arrivalRange(today, rate));
    done.querySelector('[data-done-address]')!.textContent = `${field('address')}, ${field('postcode')} ${field('city')}, ${country().name}`;

    finished = true;
    steps.forEach((form) => (form.hidden = true));
    progressList.hidden = true;
    done.hidden = false;
    basket.clear();
    done.focus({ preventScroll: true });
    done.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /** An empty basket cannot be checked out (unless the order was just placed). */
  const guard = () => {
    if (finished) return;
    const nothing = basket.lines().length === 0;
    empty.hidden = !nothing;
    progressList.hidden = nothing;
    steps.forEach((form) => (form.hidden = nothing || Number(form.dataset.step) !== current));
  };

  basket.subscribe(() => {
    if (finished) return;
    renderSummary();
    guard();
  });

  renderSummary();
  guard();
}
