import { formatDate, formatPrice, plural, type PluralForms } from '../../shared/format';
import { syncCalendar } from './calendar';
import type { City, Departure, Room } from '../data/offers';
import type { Locale } from '../../../i18n/routes';

/** Written into the page by the server, in the page's language. */
interface Config {
  lang: Locale;
  price: number;
  rooms: Partial<Record<Room, number>>;
  roomNames: Record<Room, string>;
  childDiscount: number;
  cities: Record<City, string>;
  codes: Record<City, string>;
  travellerForms: PluralForms;
}

const STEPS = 3;

/** A reference that looks like a real booking number, e.g. DRB-26-4821. */
const makeReference = () =>
  `DRB-${String(new Date().getFullYear()).slice(2)}-${String(Math.floor(1000 + Math.random() * 9000))}`;

/**
 * The booking panel: three steps (departure, travellers, details), a live price estimate,
 * then the request printed as a ticket. Nothing is sent anywhere: this is a demo.
 */
export function initBooking(): void {
  syncCalendar();

  const form = document.querySelector<HTMLFormElement>('[data-booking]');
  const wrap = document.querySelector<HTMLElement>('[data-booking-form-wrap]');
  const success = document.querySelector<HTMLElement>('[data-success]');
  if (!form || !wrap || !success) return;

  const config = JSON.parse(form.dataset.config ?? '{}') as Config;
  const departures = JSON.parse(form.dataset.departures ?? '[]') as Departure[];
  const stepLabels = JSON.parse(form.dataset.stepOf ?? '[]') as string[];
  const steps = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const progress = [...document.querySelectorAll<HTMLElement>('[data-progress-step]')];
  const status = document.querySelector<HTMLElement>('[data-step-status]');
  const back = form.querySelector<HTMLButtonElement>('[data-back]');
  const next = form.querySelector<HTMLButtonElement>('[data-next]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const total = form.querySelector<HTMLElement>('[data-total]');
  const departureLine = form.querySelector<HTMLElement>('[data-summary-departure]');
  const travellersLine = form.querySelector<HTMLElement>('[data-summary-travellers]');
  const ticket = (name: string) => success.querySelector<HTMLElement>(`[data-ticket-${name}]`);
  if (!back || !next || !submit || !total || !departureLine || !travellersLine) return;

  let current = 0;

  /** Keeps a number inside the limits of its field (1 to 9 adults, 0 to 6 children). */
  const clamp = (field: HTMLInputElement, value: number) =>
    Math.min(Number(field.max), Math.max(Number(field.min), Math.round(value) || 0));

  const readNumber = (name: string) => {
    const field = form.elements.namedItem(name);
    return field instanceof HTMLInputElement ? clamp(field, Number(field.value)) : 0;
  };

  /** Everything the visitor chose so far, with the estimate. */
  const read = () => {
    const data = new FormData(form);
    const room = (data.get('room') ?? Object.keys(config.rooms)[0]) as Room;
    const adults = readNumber('adults');
    const children = readNumber('children');
    const perPerson = config.price + (config.rooms[room] ?? 0);
    return {
      departure: departures[Number(data.get('departure'))],
      room,
      party: plural(config.lang, adults + children, config.travellerForms),
      estimate: perPerson * (adults + children * (1 - config.childDiscount)),
      name: String(data.get('name') ?? '').trim(),
    };
  };

  const updateSummary = () => {
    const { departure, room, party, estimate } = read();
    departureLine.textContent = departure
      ? `${formatDate(config.lang, departure.date)} · ${config.cities[departure.city]}`
      : '';
    travellersLine.textContent = `${party} · ${config.roomNames[room]}`;
    total.textContent = formatPrice(config.lang, estimate);
  };

  const showStep = (index: number) => {
    current = index;
    steps.forEach((step, stepIndex) => step.classList.toggle('is-current', stepIndex === index));
    progress.forEach((item, itemIndex) => item.classList.toggle('is-done', itemIndex <= index));
    back.hidden = index === 0;
    next.hidden = index === STEPS - 1;
    submit.hidden = index !== STEPS - 1;
    if (status) status.textContent = stepLabels[index] ?? '';
  };

  /** Every field of the current step must be valid before moving on. */
  const stepIsValid = () =>
    [...(steps[current]?.querySelectorAll<HTMLInputElement>('input, textarea') ?? [])].every((field) =>
      field.reportValidity(),
    );

  /** Prints the request on the ticket shown after sending. */
  const fillTicket = () => {
    const { departure, room, party, estimate, name } = read();
    const write = (part: string, text: string) => {
      const element = ticket(part);
      if (element) element.textContent = text;
    };
    write('name', name);
    write('reference', makeReference());
    write('party', party);
    write('room', config.roomNames[room]);
    write('total', formatPrice(config.lang, estimate));
    if (departure) {
      write('from', config.codes[departure.city]);
      write('from-city', config.cities[departure.city]);
      write('date', formatDate(config.lang, departure.date));
    }
  };

  form.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLButtonElement>('[data-count-step]');
    if (!button) return;
    const field = form.elements.namedItem(button.dataset.for ?? '');
    if (!(field instanceof HTMLInputElement)) return;
    field.value = String(clamp(field, readNumber(field.name) + Number(button.dataset.countStep)));
    updateSummary();
  });

  next.addEventListener('click', () => {
    if (!stepIsValid()) return;
    showStep(Math.min(current + 1, STEPS - 1));
    steps[current]?.querySelector<HTMLElement>('input, textarea')?.focus();
  });

  back.addEventListener('click', () => showStep(Math.max(current - 1, 0)));

  form.addEventListener('input', updateSummary);
  form.addEventListener('change', updateSummary);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!stepIsValid()) return;
    fillTicket();
    wrap.hidden = true;
    success.hidden = false;
    success.focus();
  });

  success.querySelector('[data-restart]')?.addEventListener('click', () => {
    form.reset();
    showStep(0);
    updateSummary();
    success.hidden = true;
    wrap.hidden = false;
  });

  // "Choose" buttons on the departures board pick that date in the panel.
  document.querySelectorAll<HTMLButtonElement>('[data-pick-departure]').forEach((button) => {
    button.addEventListener('click', () => {
      const radio = form.querySelector<HTMLInputElement>(`input[name="departure"][value="${button.dataset.pickDeparture}"]`);
      if (radio) radio.checked = true;
      wrap.hidden = false;
      success.hidden = true;
      showStep(0);
      updateSummary();
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  showStep(0);
  updateSummary();
}

/** On small screens, a bar at the bottom leads to the booking panel; it steps aside while the panel is on screen. */
export function initBookBar(): void {
  const bar = document.querySelector<HTMLElement>('[data-book-bar]');
  const booking = document.getElementById('booking');
  if (!bar || !booking || !('IntersectionObserver' in window)) return;

  new IntersectionObserver(([entry]) => bar.classList.toggle('is-away', Boolean(entry?.isIntersecting)), {
    rootMargin: '0px 0px -20% 0px',
  }).observe(booking);
}
