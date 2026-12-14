/** The treatments page: the index marks the treatment the visitor is reading. */
export function initCareIndex(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-index-link]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-treatment]')];
  if (!links.length || !cards.length || !('IntersectionObserver' in window)) return;

  const mark = (id: string) =>
    links.forEach((link) => {
      const current = link.dataset.indexLink === id;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

  // A card counts as read while it crosses a thin band a third of the way down the screen.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) mark(entry.target.id);
      });
    },
    { rootMargin: '-33% 0px -66% 0px' },
  );

  cards.forEach((card) => observer.observe(card));
}
