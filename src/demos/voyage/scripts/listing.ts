import { plural, type PluralForms } from '../../shared/format';
import { fillMonths, monthDates, syncCalendar, writeDate } from './calendar';
import type { City, Departure } from '../data/offers';
import type { Locale } from '../../../i18n/routes';

/** Labels written into the page by the server, in the page's language. */
interface Labels {
  lang: Locale;
  cities: Record<City, string>;
  codes: Record<City, string>;
  next: string;
  matching: string;
  lowSeats: number;
  /** One set of plural forms for the trips page, two (packages, departures) for the Omra page. */
  forms: PluralForms[];
}

interface Card {
  item: HTMLElement;
  offer: HTMLElement;
  departures: Departure[];
  themes: string[];
  price: number;
  days: number;
}

/**
 * Filters the offers by month, city and theme, sorts them, and keeps the choice in the address.
 * Each card then shows the first departure that matches: its date, city, airport and seats.
 */
export function initListing(): void {
  syncCalendar();

  const form = document.querySelector<HTMLFormElement>('[data-filters]');
  const results = document.querySelector<HTMLElement>('[data-results]');
  const count = document.querySelector<HTMLElement>('[data-count]');
  const empty = document.querySelector<HTMLElement>('[data-empty]');
  if (!form || !results || !count || !empty) return;

  const labels = JSON.parse(form.dataset.labels ?? '{}') as Labels;
  const cards: Card[] = [...results.querySelectorAll<HTMLElement>('[data-offer]')].map((offer) => ({
    item: offer.closest('li') ?? offer,
    offer,
    departures: (JSON.parse(offer.dataset.departures ?? '[]') as Departure[]).sort((a, b) => a.date.localeCompare(b.date)),
    themes: (offer.dataset.themes ?? '').split(' '),
    price: Number(offer.dataset.price),
    days: Number(offer.dataset.days),
  }));

  /** Shows one departure on a card, in whatever parts the card has. */
  const showDeparture = (card: Card, departure: Departure, filtered: boolean) => {
    const part = (name: string) => card.offer.querySelector<HTMLElement>(`[data-departure-${name}]`);
    const label = part('label');
    const date = part('date');
    const city = part('city');
    const code = part('code');
    const seats = part('seats');
    if (label) label.textContent = filtered ? labels.matching : labels.next;
    if (date) writeDate(date, departure.date);
    if (city) city.textContent = labels.cities[departure.city];
    if (code) code.textContent = labels.codes[departure.city];
    if (seats) seats.hidden = departure.seats > labels.lowSeats;
  };

  const apply = () => {
    const data = new FormData(form);
    const month = String(data.get('month') ?? '');
    const city = String(data.get('city') ?? '');
    const theme = String(data.get('theme') ?? '');
    const sort = String(data.get('sort') ?? 'date');
    const filtered = Boolean(month || city);

    let shown = 0;
    let departures = 0;
    const visible: (Card & { first: Departure })[] = [];
    cards.forEach((card) => {
      const matching = card.departures.filter(
        (departure) => (!month || departure.date.startsWith(month)) && (!city || departure.city === city),
      );
      const first = matching[0];
      const isVisible = Boolean(first) && (!theme || card.themes.includes(theme));

      card.item.hidden = !isVisible;
      if (!isVisible || !first) return;
      shown += 1;
      departures += matching.length;
      showDeparture(card, first, filtered);
      visible.push({ ...card, first });
    });

    const order = {
      date: (a: Card & { first: Departure }, b: Card & { first: Departure }) => a.first.date.localeCompare(b.first.date),
      price: (a: Card, b: Card) => a.price - b.price,
      duration: (a: Card, b: Card) => a.days - b.days,
    }[sort];
    if (order) visible.sort(order).forEach((card) => results.append(card.item));

    const [first, second] = labels.forms;
    count.textContent =
      first && second
        ? `${plural(labels.lang, shown, first)} · ${plural(labels.lang, departures, second)}`
        : plural(labels.lang, shown, first ?? ['', '']);
    empty.hidden = shown > 0;

    const params = new URLSearchParams();
    Object.entries({ month, city, theme }).forEach(([key, value]) => value && params.set(key, value));
    if (sort !== 'date') params.set('sort', sort);
    const query = params.toString();
    history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
  };

  const months = form.querySelector<HTMLSelectElement>('select[data-month-dates]');
  if (months) fillMonths(months, monthDates(months));

  // A link from the home page finder arrives with its choices in the address.
  new URLSearchParams(window.location.search).forEach((value, name) => {
    const field = form.elements.namedItem(name);
    if (field instanceof RadioNodeList || field instanceof HTMLSelectElement) field.value = value;
  });

  form.addEventListener('change', apply);
  form.addEventListener('submit', (event) => event.preventDefault());
  apply();
}
