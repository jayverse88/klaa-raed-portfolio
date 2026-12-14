/**
 * Full-screen menu on small screens. While it is open, the page behind it neither scrolls
 * nor takes the keyboard focus; the motion script hears 'menu-change' and pauses smooth scrolling.
 */
export function initMenu(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!toggle || !menu) return;

  const root = document.documentElement;
  const text = toggle.querySelector<HTMLElement>('[data-open-text]');
  const behind = document.querySelectorAll<HTMLElement>('main, footer');

  const setOpen = (open: boolean) => {
    root.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    menu.toggleAttribute('inert', !open);
    behind.forEach((element) => element.toggleAttribute('inert', open));
    if (text) text.textContent = (open ? text.dataset.closeText : text.dataset.openText) ?? '';
    document.dispatchEvent(new CustomEvent('menu-change', { detail: open }));
  };

  setOpen(false);
  toggle.addEventListener('click', () => setOpen(!root.classList.contains('menu-open')));
  menu.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('menu-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}
