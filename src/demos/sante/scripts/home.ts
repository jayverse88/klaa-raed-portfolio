/**
 * The home page reads the agenda in the browser, so it is always about the days to come:
 * the next free slot in the hero, and the free hours of the next seven days.
 */
import { findCare } from '../data/care';
import { algiersNow, daySlots, nextFreeSlot, upcomingDays, type Now } from '../data/schedule';
import { capitalize, dayParts, formatRelativeDay, formatTime } from '../format';
import { bookingLink } from '../routes';
import { common } from '../content';

const FIRST_VISIT = 'consultation';
const DAYS = 7;

/** "Demain à 10 h 30", with a link that opens the booking on that slot. */
function fillNextSlot(now: Now): void {
  const card = document.querySelector<HTMLElement>('[data-next-slot]');
  const when = card?.querySelector<HTMLElement>('[data-next-when]');
  const careLine = card?.querySelector<HTMLElement>('[data-next-care]');
  const link = card?.querySelector<HTMLAnchorElement>('[data-next-link]');
  const care = findCare(FIRST_VISIT);
  if (!card || !when || !link || !care) return;

  const slot = nextFreeSlot(now, care.duration);
  if (!slot) return;

  when.textContent = `${capitalize(formatRelativeDay(slot.date, now.date))} à ${formatTime(slot.time)}`;
  when.hidden = false;
  if (careLine) careLine.hidden = false;
  link.href = bookingLink({ care: care.id, date: slot.date, time: slot.time });
  const text = link.querySelector<HTMLElement>('[data-next-text]');
  if (text?.dataset.readyText) text.textContent = text.dataset.readyText;
}

/** Seven day buttons; choosing one lists its free hours, each a link to the booking. */
function initBoard(now: Now): void {
  const board = document.querySelector<HTMLElement>('[data-availability]');
  const daysRow = board?.querySelector<HTMLElement>('[data-days]');
  const title = board?.querySelector<HTMLElement>('[data-slots-title]');
  const list = board?.querySelector<HTMLElement>('[data-slots]');
  if (!board || !daysRow || !title || !list) return;

  const days = upcomingDays(DAYS, now);

  const showDay = (date: string) => {
    daysRow.querySelectorAll<HTMLButtonElement>('button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.date === date));
    });

    const day = days.find((item) => item.date === date);
    title.textContent = (board.dataset.slotsOf ?? '').replace('{day}', formatRelativeDay(date, now.date));
    list.replaceChildren();

    if (!day?.open || !day.free) {
      const empty = document.createElement('li');
      empty.className = 'board__empty';
      empty.textContent = (day?.open ? board.dataset.none : board.dataset.closed) ?? '';
      list.append(empty);
      return;
    }

    daySlots(date, now)
      .filter((slot) => slot.free)
      .forEach((slot) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = bookingLink({ date, time: slot.time });
        link.textContent = formatTime(slot.time);
        item.append(link);
        list.append(item);
      });
  };

  daysRow.replaceChildren(
    ...days.map((day) => {
      const parts = dayParts(day.date);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'day';
      button.dataset.date = day.date;
      button.disabled = !day.open || !day.free;
      button.setAttribute('aria-pressed', 'false');

      const count = day.open ? common.freeCount(day.free) : common.closedDay;
      button.setAttribute('aria-label', `${capitalize(formatRelativeDay(day.date, now.date))}\u00a0: ${count}`);
      button.innerHTML = '<span class="day__weekday"></span><span class="day__number"></span><span class="day__count"></span>';
      const [weekdayPart, numberPart, countPart] = button.children;
      if (weekdayPart) weekdayPart.textContent = parts.weekday.replace('.', '');
      if (numberPart) numberPart.textContent = parts.day;
      if (countPart) countPart.textContent = count;

      button.addEventListener('click', () => showDay(day.date));
      return button;
    }),
  );

  const first = days.find((day) => day.open && day.free > 0);
  showDay(first?.date ?? days[0]?.date ?? now.date);
  board.hidden = false;
}

/** "What brings you here?": choosing a situation shows its treatment. Without the script, every answer stays listed. */
function initNeeds(): void {
  const choices = document.querySelector<HTMLElement>('[data-needs-choices]');
  const answers = document.querySelector<HTMLElement>('[data-needs]');
  if (!choices || !answers) return;
  const show = (care: string) =>
    answers.querySelectorAll<HTMLElement>('[data-answer]').forEach((answer) => {
      answer.classList.toggle('is-active', answer.dataset.answer === care);
    });
  choices.addEventListener('change', (event) => show((event.target as HTMLInputElement).value));
  answers.classList.add('is-ready');
}

export function initHome(): void {
  initNeeds();
  const now = algiersNow();
  fillNextSlot(now);
  initBoard(now);
}
