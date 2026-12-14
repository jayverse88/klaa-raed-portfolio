/** Gives the header a background once the page scrolls, hides it going down, shows it going up. */
export function initHeader(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  let lastY = window.scrollY;
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (goingDown && y > 320) header.classList.add('is-hidden');
    else if (goingUp || y <= 320) header.classList.remove('is-hidden');
    lastY = y;
  };

  update();
  window.addEventListener('scroll', update, { passive: true });
}
