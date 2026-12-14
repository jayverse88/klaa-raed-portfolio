/**
 * The path of the home page. As the visitor scrolls through it, the line draws itself,
 * a small plane travels along it and each stop lights up when the line reaches it.
 * Several programmes share the section: tabs switch from one to the other, and the new path
 * draws itself again. Without the script (or with reduced motion) the first path is shown complete.
 */
interface Route {
  element: HTMLElement;
  measure: () => void;
  update: () => void;
}

/** Everything one path needs: its line, its plane, its stops. */
function createRoute(element: HTMLElement): Route | null {
  const path = element.querySelector<SVGPathElement>('[data-journey-path]');
  const plane = element.querySelector<HTMLElement>('[data-journey-plane]');
  const stops = [...element.querySelectorAll<HTMLElement>('[data-journey-stop]')];
  const svg = path?.ownerSVGElement;
  if (!path || !plane || !svg) return null;

  const box = svg.viewBox.baseVal;
  let total = 0;
  let shares: number[] = [];
  let curved = true;

  /** Where each stop sits along the line, as a share of its length. Only possible while the path is shown. */
  const measure = () => {
    total = path.getTotalLength();
    curved = getComputedStyle(svg).display !== 'none';
    if (curved) {
      const samples = Array.from({ length: 241 }, (_, index) => path.getPointAtLength((total * index) / 240));
      shares = stops.map((stop) => {
        const x = Number(stop.dataset.x);
        let best = 0;
        samples.forEach((point, index) => {
          if (Math.abs(point.x - x) < Math.abs((samples[best]?.x ?? 0) - x)) best = index;
        });
        return best / 240;
      });
    } else {
      // Stacked on small screens: the line runs down the list, from the first marker to the last.
      const markers = stops.map((stop) => stop.querySelector<HTMLElement>('[data-journey-marker]') ?? stop);
      const first = markers[0]?.getBoundingClientRect().top ?? 0;
      const last = markers[markers.length - 1]?.getBoundingClientRect().top ?? 1;
      shares = markers.map((marker) => (marker.getBoundingClientRect().top - first) / Math.max(1, last - first));
    }
  };

  const update = () => {
    const view = window.innerHeight;
    const rect = element.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (view * 0.8 - rect.top) / (view * 0.2 + rect.height)));
    element.style.setProperty('--journey', progress.toFixed(4));
    stops.forEach((stop, index) => stop.classList.toggle('is-reached', progress >= (shares[index] ?? 1) - 0.001));
    if (!curved || !total) return;
    const scaleX = svg.clientWidth / box.width;
    const scaleY = svg.clientHeight / box.height;
    const at = Math.min(total - 1, progress * total);
    const point = path.getPointAtLength(at);
    const ahead = path.getPointAtLength(at + 1);
    const angle = (Math.atan2((ahead.y - point.y) * scaleY, (ahead.x - point.x) * scaleX) * 180) / Math.PI;
    // The plane icon points up; turn it to follow the line.
    plane.style.transform = `translate(${point.x * scaleX}px, ${point.y * scaleY}px) translate(-50%, -50%) rotate(${angle + 90}deg)`;
  };

  element.classList.add('is-animated');
  return { element, measure, update };
}

/** The tabs above the paths: one programme shown at a time. */
function initTabs(routes: Route[], onShow: (route: Route) => void): void {
  const tabs = [...document.querySelectorAll<HTMLButtonElement>('[data-journey-tab]')];
  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !selected;
    });
    if (focus) tab.focus();
    const route = routes.find((item) => !item.element.closest('[hidden]'));
    if (route) onShow(route);
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    // Arrow keys move between tabs, as screen reader users expect.
    tab.addEventListener('keydown', (event) => {
      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      const next = tabs[(index + step + tabs.length) % tabs.length];
      if (next) select(next, true);
    });
  });
}

export function initJourney(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const routes = [...document.querySelectorAll<HTMLElement>('[data-journey]')]
    .map(createRoute)
    .filter((route): route is Route => Boolean(route));
  if (!routes.length) return;

  let current = routes.find((route) => !route.element.closest('[hidden]')) ?? routes[0]!;
  let frame = 0;
  const schedule = () => {
    if (!frame)
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        current.update();
      });
  };
  const show = (route: Route) => {
    current = route;
    route.measure();
    route.update();
  };

  initTabs(routes, show);
  show(current);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', () => {
    current.measure();
    schedule();
  });
}
