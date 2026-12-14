/**
 * The booking page: three steps (treatment, day and time, contact details), a summary that
 * fills in as the visitor chooses, then the appointment shown as a calendar card.
 * The agenda is read in the browser, in Algiers time. Nothing is sent anywhere: this is a demo.
 *
 * The page can open on a choice made elsewhere: ?care=implant, ?date=2026-10-12&time=10:30.
 */
import { bookingPage, common } from '../content';
import { findCare, type Care } from '../data/care';
import { SHORTEST, algiersNow, daySlots, hoursOf, toMinutes, upcomingDays, type Now } from '../data/schedule';
import { capitalize, dayParts, formatDay, formatDuration, formatCarePrice, formatRelativeDay, formatTime } from '../format';

const DAYS = 14;
const LAST = 2;

/** A reference that reads easily over the phone: no 0/O or 1/I. */
const makeReference = () => {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const pick = () => letters.charAt(Math.floor(Math.random() * letters.length));
  return `ITR-${pick()}${pick()}${pick()}${pick()}`;
};

const element = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);

export function initBooking(): void {
  const section = element('[data-booking-section]');
  const flow = element('[data-flow]');
  const form = element<HTMLFormElement>('[data-booking]');
  const slotsBox = element('[data-slots]');
  const daysRow = element('[data-days]');
  const timesBox = element('[data-times]');
  const done = element('[data-done]');
  const back = element<HTMLButtonElement>('[data-back]');
  const next = element<HTMLButtonElement>('[data-next]');
  const submit = element<HTMLButtonElement>('[data-submit]');
  if (!section || !flow || !form || !slotsBox || !daysRow || !timesBox || !done || !back || !next || !submit) return;

  const steps = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const progress = [...document.querySelectorAll<HTMLElement>('[data-progress-step]')];
  const stepNames = JSON.parse(form.dataset.stepOf ?? '[]') as string[];
  const status = element('[data-step-status]');
  const careError = element('[data-error="care"]', form);
  const slotError = element('[data-error="slot"]', form);
  const prevDays = element<HTMLButtonElement>('[data-days-prev]');
  const nextDays = element<HTMLButtonElement>('[data-days-next]');

  // Scripts are on: the plain date and time fields give way to the day strip and the time buttons.
  element('[data-fallback]', form)?.remove();
  slotsBox.hidden = false;
  form.noValidate = true;
  form.classList.add('is-wizard');
  back.hidden = false;
  next.hidden = false;

  const now: Now = algiersNow();
  let current = 0;

  /* ---------- What the visitor chose ---------- */
  const checked = (name: string) =>
    form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`)?.value ?? '';
  const chosenCare = (): Care | undefined => findCare(checked('care'));
  const duration = () => chosenCare()?.duration ?? SHORTEST;

  const check = (name: string, value: string): boolean => {
    const input = [...form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)].find(
      (item) => item.value === value && !item.disabled,
    );
    if (input) input.checked = true;
    return Boolean(input);
  };

  /* ---------- Summary ---------- */
  const write = (selector: string, text: string | undefined) => {
    const target = element(selector);
    if (!target) return;
    target.textContent = text ?? bookingPage.summary.empty;
    target.classList.toggle('is-empty', !text);
  };

  const updateSummary = () => {
    const item = chosenCare();
    const date = checked('date');
    const time = checked('time');

    write('[data-summary-care]', item?.name);
    write('[data-summary-day]', date ? capitalize(formatDay(date)) : undefined);
    write('[data-summary-time]', time ? formatTime(time) : undefined);
    write('[data-summary-duration]', item ? formatDuration(item.duration) : '');
    write('[data-summary-price]', item ? formatCarePrice(item) : '');
    document.querySelectorAll<HTMLElement>('[data-summary-row]').forEach((row) => (row.hidden = !item));
    document.querySelectorAll<HTMLElement>('[data-summary-icon]').forEach((icon) => {
      icon.hidden = icon.dataset.summaryIcon !== (item?.id ?? '');
    });
  };

  /* ---------- Days: the next two weeks, with the free times for the chosen treatment ---------- */
  const updateDayArrows = () => {
    const atStart = daysRow.scrollLeft <= 8;
    const atEnd = daysRow.scrollLeft + daysRow.clientWidth >= daysRow.scrollWidth - 8;
    daysRow.classList.toggle('has-before', !atStart);
    daysRow.classList.toggle('has-after', !atEnd);
    if (prevDays) prevDays.disabled = atStart;
    if (nextDays) nextDays.disabled = atEnd;
  };

  const renderDays = () => {
    const kept = checked('date');
    const days = upcomingDays(DAYS, now, duration());

    daysRow.replaceChildren(
      ...days.map((day) => {
        const parts = dayParts(day.date);
        const label = document.createElement('label');
        label.className = 'day';
        label.innerHTML =
          '<input type="radio" name="date"><span class="day__box"><span class="day__weekday"></span><span class="day__number"></span><span class="day__month"></span><span class="day__count"></span></span>';

        const input = label.querySelector('input');
        const [weekdayPart, numberPart, monthPart, countPart] = label.querySelectorAll<HTMLElement>('.day__box > span');
        const count = day.open ? common.freeCount(day.free) : common.closedDay;
        if (input) {
          input.value = day.date;
          input.disabled = !day.open || day.free === 0;
          input.setAttribute('aria-label', `${capitalize(formatRelativeDay(day.date, now.date))}, ${count}`);
        }
        if (weekdayPart) weekdayPart.textContent = parts.weekday.replace('.', '');
        if (numberPart) numberPart.textContent = parts.day;
        if (monthPart) monthPart.textContent = parts.month;
        if (countPart) countPart.textContent = count;
        return label;
      }),
    );

    if (kept) check('date', kept);
    updateDayArrows();
  };

  /** Brings the chosen day into view in the strip (only while step 2 is on screen). */
  const revealChosenDay = () => {
    const input = daysRow.querySelector<HTMLInputElement>('input:checked');
    const label = input?.closest<HTMLElement>('.day');
    if (!label) return updateDayArrows();
    // The strip is the labels' offset parent: offsetLeft is measured from its start.
    const left = label.offsetLeft;
    if (left < daysRow.scrollLeft || left + label.offsetWidth > daysRow.scrollLeft + daysRow.clientWidth) {
      daysRow.scrollTo({ left: Math.max(0, left - 8), behavior: 'auto' });
    }
    updateDayArrows();
  };

  /* ---------- Times: morning and afternoon, taken ones crossed out ---------- */
  const message = (text: string) => {
    const paragraph = document.createElement('p');
    paragraph.className = 'times__empty';
    paragraph.textContent = text;
    return paragraph;
  };

  const renderTimes = () => {
    const date = checked('date');
    const kept = checked('time');
    timesBox.replaceChildren();

    if (!date) {
      timesBox.append(message(bookingPage.pickDay));
      return;
    }

    const hours = hoursOf(date);
    const slots = daySlots(date, now, duration());
    if (!hours) {
      timesBox.append(message(bookingPage.closed));
      return;
    }
    if (!slots.some((slot) => slot.free)) {
      timesBox.append(message(bookingPage.noSlots));
      return;
    }

    // The lunch break splits the day; on Saturday, everything is in the morning.
    const noon = hours.lunch?.[0] ?? hours.close;
    const groups = [
      { label: bookingPage.morning, slots: slots.filter((slot) => toMinutes(slot.time) < noon) },
      { label: bookingPage.afternoon, slots: slots.filter((slot) => toMinutes(slot.time) >= noon) },
    ].filter((group) => group.slots.length);

    groups.forEach((group) => {
      const box = document.createElement('div');
      box.className = 'times__group';
      const title = document.createElement('p');
      title.className = 'times__label';
      title.textContent = group.label;
      const list = document.createElement('div');
      list.className = 'times__list';

      group.slots.forEach((slot) => {
        const label = document.createElement('label');
        label.className = 's-pill time';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'time';
        input.value = slot.time;
        input.disabled = !slot.free;
        const text = document.createElement('span');
        text.textContent = formatTime(slot.time);
        if (!slot.free) input.setAttribute('aria-label', `${formatTime(slot.time)}, ${bookingPage.slotTaken}`);
        label.append(input, text);
        list.append(label);
      });

      box.append(title, list);
      timesBox.append(box);
    });

    if (kept) check('time', kept);
  };

  /* ---------- Steps ---------- */
  const showStep = (index: number, moveFocus = false) => {
    current = index;
    steps.forEach((step, stepIndex) => step.classList.toggle('is-current', stepIndex === index));
    progress.forEach((item, itemIndex) => {
      item.classList.toggle('is-current', itemIndex === index);
      item.classList.toggle('is-done', itemIndex < index);
    });
    back.hidden = index === 0;
    next.hidden = index === LAST;
    submit.hidden = index !== LAST;
    if (status) status.textContent = stepNames[index] ?? '';
    if (index === 1) revealChosenDay();

    if (moveFocus) {
      const legend = steps[index]?.querySelector<HTMLElement>('legend');
      legend?.setAttribute('tabindex', '-1');
      legend?.focus({ preventScroll: true });
      // The new step starts at the top of the card: bring the card back under the header if needed.
      const header = document.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 0;
      const top = flow.getBoundingClientRect().top;
      if (top < header || top > window.innerHeight / 2) {
        window.scrollBy({ top: top - header - 16, behavior: 'smooth' });
      }
    }
  };

  const showError = (target: HTMLElement | null, text?: string) => {
    if (!target) return;
    if (text) target.textContent = text;
    target.hidden = false;
  };

  const hideErrors = () => {
    if (careError) careError.hidden = true;
    if (slotError) slotError.hidden = true;
  };

  /** Each step must be complete before moving on; the first missing choice is pointed out. */
  const stepIsValid = (index: number): boolean => {
    if (index === 0 && !chosenCare()) {
      showError(careError);
      return false;
    }
    if (index === 1) {
      if (!checked('date')) {
        showError(slotError, bookingPage.errors.day);
        return false;
      }
      if (!checked('time')) {
        showError(slotError, bookingPage.errors.time);
        return false;
      }
    }
    if (index === 2) {
      const fields = steps[2]?.querySelectorAll<HTMLInputElement>('input, textarea') ?? [];
      return [...fields].every((field) => field.reportValidity());
    }
    return true;
  };

  next.addEventListener('click', () => {
    if (!stepIsValid(current)) return;
    hideErrors();
    showStep(Math.min(current + 1, LAST), true);
  });

  back.addEventListener('click', () => {
    hideErrors();
    showStep(Math.max(current - 1, 0), true);
  });

  form.addEventListener('change', (event) => {
    const field = event.target as HTMLInputElement;
    if (field.name === 'care') {
      renderDays();
      renderTimes();
    }
    if (field.name === 'date') renderTimes();
    if (['care', 'date', 'time'].includes(field.name)) hideErrors();
    updateSummary();
  });

  daysRow.addEventListener('scroll', updateDayArrows, { passive: true });
  window.addEventListener('resize', updateDayArrows);
  prevDays?.addEventListener('click', () => daysRow.scrollBy({ left: -daysRow.clientWidth * 0.8 }));
  nextDays?.addEventListener('click', () => daysRow.scrollBy({ left: daysRow.clientWidth * 0.8 }));

  /* ---------- Confirmation ---------- */
  const fill = (selector: string, text: string) => {
    const target = element(selector, done);
    if (target) target.textContent = text;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const firstInvalid = [0, 1, 2].find((index) => !stepIsValid(index));
    if (firstInvalid !== undefined) {
      showStep(firstInvalid, true);
      return;
    }

    const item = chosenCare();
    const date = checked('date');
    const time = checked('time');
    if (!item || !date || !time) return;

    const parts = dayParts(date);
    fill('[data-done-month]', parts.month.replace('.', ''));
    fill('[data-done-day]', parts.day);
    fill('[data-done-weekday]', capitalize(parts.weekday.replace('.', '')));
    fill('[data-done-when]', `${capitalize(formatDay(date))} à ${formatTime(time)}`);
    fill('[data-done-care]', `${item.name} · ${formatDuration(item.duration)}`);
    fill('[data-done-ref]', makeReference());

    section.classList.add('is-done');
    done.hidden = false;
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    done.focus({ preventScroll: true });
  });

  element('[data-restart]', done)?.addEventListener('click', () => {
    form.reset();
    hideErrors();
    renderDays();
    renderTimes();
    updateSummary();
    done.hidden = true;
    section.classList.remove('is-done');
    showStep(0);
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* ---------- Opening on a choice made elsewhere ---------- */
  const params = new URLSearchParams(window.location.search);
  const hasCare = check('care', params.get('care') ?? '');
  renderDays();
  const hasDate = check('date', params.get('date') ?? '');
  renderTimes();
  const hasTime = hasDate && check('time', params.get('time') ?? '');
  updateSummary();

  showStep(hasCare ? (hasTime ? 2 : 1) : 0);
}
