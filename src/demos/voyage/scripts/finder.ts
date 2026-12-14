import { fillMonths, monthDates, syncCalendar } from './calendar';

/** Home page finder: sends the visitor to the trips or the Omra page, with the chosen month and city. */
export function initFinder(): void {
  syncCalendar();

  const form = document.querySelector<HTMLFormElement>('[data-finder]');
  if (!form) return;

  const tripsAction = form.action;
  const omraAction = form.dataset.omraAction ?? tripsAction;
  const months = form.querySelector<HTMLSelectElement>('select[data-month-dates]');

  // The months on offer follow the type: trips and Omra do not leave on the same dates.
  const update = () => {
    const type = String(new FormData(form).get('type') ?? 'trips');
    form.action = type === 'omra' ? omraAction : tripsAction;
    if (months) fillMonths(months, monthDates(months, type));
  };

  form.addEventListener('change', (event) => {
    if ((event.target as HTMLInputElement).name === 'type') update();
  });
  update();

  // Only the filled fields go into the address, so it stays short and readable.
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    for (const name of ['month', 'city']) {
      const value = new FormData(form).get(name);
      if (typeof value === 'string' && value) params.set(name, value);
    }
    const query = params.toString();
    window.location.assign(query ? `${form.action}?${query}` : form.action);
  });
}
