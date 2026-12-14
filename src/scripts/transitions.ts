const LEAVE_DURATION = 600;

/** Is this click a plain visit to another page of this site? */
function internalTarget(event: MouseEvent): URL | null {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;

  const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
  if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return null;

  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null;
  return url;
}

/** Lowers the curtain before leaving the page, and lets the visitor skip the intro. */
export function initTransitions(): void {
  const root = document.documentElement;
  const label = document.querySelector<HTMLElement>('[data-curtain-label]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelector('[data-intro]')?.addEventListener('click', () => root.classList.add('intro-skip'));

  if (reduceMotion) return;

  document.addEventListener('click', (event) => {
    const url = internalTarget(event);
    if (!url) return;

    event.preventDefault();
    const link = (event.target as Element).closest<HTMLAnchorElement>('a');
    if (label && link) label.textContent = link.dataset.label ?? link.textContent?.trim() ?? '';

    root.classList.remove('is-arriving', 'is-intro', 'intro-skip');
    root.classList.add('is-leaving');
    try {
      sessionStorage.setItem('kr:curtain', '1');
    } catch {
      // Without storage the next page simply appears without the curtain.
    }
    window.setTimeout(() => window.location.assign(url.href), LEAVE_DURATION);
  });

  // Coming back with the browser's back button can restore the page with the curtain down.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) root.classList.remove('is-leaving');
  });
}
