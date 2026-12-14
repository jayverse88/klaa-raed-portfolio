/**
 * The opening of the home page: every few seconds the destination at the end of the title changes,
 * and so do the photo in the arch and its little ticket. Hovering or focusing the arch holds it still.
 * With reduced motion the first destination simply stays.
 */
const DELAY = 3600;

export function initRotator(): void {
  const words = [...document.querySelectorAll<HTMLElement>('[data-rotator] .rotator__item')];
  const slides = [...document.querySelectorAll<HTMLElement>('[data-slide]')];
  const tags = [...document.querySelectorAll<HTMLElement>('[data-slide-tag]')];
  if (words.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let current = 0;
  let paused = false;

  const show = (index: number) => {
    current = index;
    [words, slides, tags].forEach((group) =>
      group.forEach((item, itemIndex) => {
        const active = itemIndex === index;
        item.classList.toggle('is-active', active);
        if (active) item.removeAttribute('aria-hidden');
        else item.setAttribute('aria-hidden', 'true');
      }),
    );
    tags.forEach((tag, tagIndex) => (tag.tabIndex = tagIndex === index ? 0 : -1));
  };

  const media = slides[0]?.closest<HTMLElement>('.hero__arch');
  media?.addEventListener('pointerenter', () => (paused = true));
  media?.addEventListener('pointerleave', () => (paused = false));
  media?.addEventListener('focusin', () => (paused = true));
  media?.addEventListener('focusout', () => (paused = false));

  window.setInterval(() => {
    if (paused || document.hidden) return;
    show((current + 1) % words.length);
  }, DELAY);
}
