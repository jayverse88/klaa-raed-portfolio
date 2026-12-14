/**
 * The lantern: the visitor's light.
 * With a mouse, a warm glow follows the pointer over the big photos ([data-glow]) and the market
 * stalls ([data-lamp]) light up as it comes close. On a touch screen, the glow drifts on its own
 * and the stalls light up as they pass the middle of the screen.
 */
const SPREAD = 1.4;

export function initLantern(): void {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glows = [...document.querySelectorAll<HTMLElement>('[data-glow]')];
  const stalls = [...document.querySelectorAll<HTMLElement>('[data-lamp]')];

  // Only stalls on screen are worth measuring.
  const visible = new Set<HTMLElement>();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        const stall = entry.target as HTMLElement;
        if (entry.isIntersecting) visible.add(stall);
        else visible.delete(stall);
      }),
    );
    stalls.forEach((stall) => observer.observe(stall));
  } else {
    stalls.forEach((stall) => visible.add(stall));
  }

  const light = (x: number, y: number) =>
    visible.forEach((stall) => {
      const box = stall.getBoundingClientRect();
      const distance = Math.hypot(x - (box.left + box.width / 2), y - (box.top + box.height / 2));
      stall.style.setProperty('--lit', Math.max(0, 1 - distance / (box.width * SPREAD)).toFixed(3));
    });

  if (fine && !still) {
    let frame = 0;
    let pointer = { x: -9999, y: -9999 };
    window.addEventListener(
      'pointermove',
      (event) => {
        pointer = { x: event.clientX, y: event.clientY };
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          light(pointer.x, pointer.y);
          glows.forEach((glow) => {
            const box = glow.getBoundingClientRect();
            if (pointer.y < box.top || pointer.y > box.bottom) return;
            glow.style.setProperty('--x', `${((pointer.x - box.left) / box.width) * 100}%`);
            glow.style.setProperty('--y', `${((pointer.y - box.top) / box.height) * 100}%`);
          });
        });
      },
      { passive: true },
    );
    window.addEventListener('scroll', () => light(pointer.x, pointer.y), { passive: true });
    return;
  }

  // Touch screens, or motion reduced: the light follows the reading position.
  glows.forEach((glow) => glow.classList.add('is-drifting'));
  const follow = () => light(window.innerWidth / 2, window.innerHeight * 0.55);
  window.addEventListener('scroll', follow, { passive: true });
  window.addEventListener('resize', follow, { passive: true });
  requestAnimationFrame(follow);
}
