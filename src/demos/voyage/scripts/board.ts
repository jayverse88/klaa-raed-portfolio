/**
 * The departures board of an offer page. When it comes into view, its short cells flick
 * through letters before settling, like the split-flap boards of old airports.
 * The final text is already in the page: the effect only plays over it.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const DURATION = 700;

export function initBoard(): void {
  const board = document.querySelector<HTMLElement>('[data-board]');
  if (!board || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cells = [...board.querySelectorAll<HTMLElement>('[data-flap]')];

  const flip = (cell: HTMLElement, delay: number) => {
    const final = cell.textContent ?? '';
    const start = performance.now() + delay;
    const tick = (now: number) => {
      const progress = (now - start) / DURATION;
      if (progress >= 1) {
        cell.textContent = final;
        return;
      }
      if (progress > 0) {
        cell.textContent = [...final]
          .map((character, index) =>
            character === ' ' || index / final.length < progress
              ? character
              : (GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? character),
          )
          .join('');
      }
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      cells.forEach((cell, index) => flip(cell, index * 35));
    },
    { threshold: 0.35 },
  );
  observer.observe(board);
}
