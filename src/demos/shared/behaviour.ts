/** Behaviour every demo shares: blocks that appear on scroll, the phone menu, the header line, the demo note. */

/** Blocks marked data-appear fade in when they come into view. */
export function initAppear(): void {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px' },
  );

  document.documentElement.classList.add('demo-ready');
  document.querySelectorAll<HTMLElement>('[data-appear]').forEach((item) => observer.observe(item));
}

/** The header gets the class is-scrolled once the visitor leaves the top of the page. */
export function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/** Opens and closes the menu on small screens; Escape closes it. */
export function initMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const label = toggle?.querySelector<HTMLElement>('[data-menu-label]');
  if (!toggle || !menu || !label) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    label.textContent = (open ? toggle.dataset.closeLabel : toggle.dataset.openLabel) ?? '';
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setOpen(false);
  });
}

/** Buttons that would call, message or download only show a short note in a demo. */
export function initDemoActions(): void {
  const toast = document.querySelector<HTMLElement>('[data-toast]');
  if (!toast) return;
  let timer = 0;

  document.addEventListener('click', (event) => {
    const button = (event.target as Element).closest<HTMLElement>('[data-demo-action]');
    if (!button) return;

    toast.textContent = button.dataset.demoAction || toast.dataset.message || '';
    toast.classList.add('is-visible');
    window.clearTimeout(timer);
    timer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  });
}

/** Everything above, in one call. */
export function initDemo(): void {
  initAppear();
  initHeader();
  initMenu();
  initDemoActions();
}
