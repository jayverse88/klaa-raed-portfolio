/**
 * Open or closed, right now in Algiers, whatever the visitor's own time zone:
 * fills every [data-status] and marks today's line in the opening hours. Checked again every minute.
 */
import { daysBetween, weekday } from '../../shared/dates';
import { status } from '../content';
import { algiersNow, openState, type Now } from '../data/schedule';
import { formatMinutes, formatWeekday } from '../format';

const describe = (now: Now) => {
  const state = openState(now);
  if (state.open) return { open: true, label: status.open, detail: status.until(formatMinutes(state.closes)) };

  const gap = daysBetween(now.date, state.opens.date);
  const day = gap === 0 ? status.today : gap === 1 ? status.tomorrow : formatWeekday(state.opens.date);
  return { open: false, label: status.closed, detail: status.opens(day, formatMinutes(state.opens.minutes)) };
};

const update = () => {
  const now = algiersNow();
  const { open, label, detail } = describe(now);

  document.querySelectorAll<HTMLElement>('[data-status]').forEach((element) => {
    element.classList.toggle('is-open', open);
    element.classList.toggle('is-closed', !open);
    const labelPart = element.querySelector('[data-status-label]');
    const detailPart = element.querySelector('[data-status-detail]');
    if (labelPart) labelPart.textContent = label;
    if (detailPart) detailPart.textContent = detail;
    element.hidden = false;
  });

  const today = weekday(now.date);
  document.querySelectorAll<HTMLElement>('[data-weekdays]').forEach((row) => {
    const isToday = (row.dataset.weekdays ?? '').split(',').map(Number).includes(today);
    row.classList.toggle('is-today', isToday);
    row.querySelector('[data-today-badge]')?.toggleAttribute('hidden', !isToday);
  });
};

export function initStatus(): void {
  update();
  window.setInterval(update, 60_000);
}
