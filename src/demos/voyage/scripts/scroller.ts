/**
 * A row of cards that scrolls sideways. Touch and trackpads scroll it natively;
 * the two arrow buttons move it by one card for mouse and keyboard users.
 */
export function initScroller(): void {
  const scroller = document.querySelector<HTMLElement>('[data-scroller]');
  const previous = document.querySelector<HTMLButtonElement>('[data-scroll="previous"]');
  const next = document.querySelector<HTMLButtonElement>('[data-scroll="next"]');
  if (!scroller || !previous || !next) return;

  const step = () => {
    const card = scroller.querySelector<HTMLElement>('li');
    const gap = parseFloat(getComputedStyle(scroller.firstElementChild ?? scroller).columnGap) || 0;
    return (card?.offsetWidth ?? scroller.clientWidth) + gap;
  };

  const update = () => {
    const max = scroller.scrollWidth - scroller.clientWidth;
    previous.disabled = scroller.scrollLeft <= 2;
    next.disabled = scroller.scrollLeft >= max - 2;
  };

  previous.addEventListener('click', () => scroller.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => scroller.scrollBy({ left: step(), behavior: 'smooth' }));
  scroller.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}
