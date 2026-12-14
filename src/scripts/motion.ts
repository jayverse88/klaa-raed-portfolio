import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const EASE = 'expo.out';

/** Elements marked data-reveal fade up when they enter the screen. */
function revealBlocks(): void {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (elements) =>
      gsap.to(elements, { opacity: 1, y: 0, duration: 1.1, ease: EASE, stagger: 0.08, overwrite: true }),
  });
}

/** Headings marked data-reveal-words rise word by word. */
function revealWords(): void {
  gsap.utils.toArray<HTMLElement>('[data-reveal-words]').forEach((heading) => {
    gsap.to(heading.querySelectorAll('.word__inner'), {
      y: 0,
      duration: 1.2,
      ease: EASE,
      stagger: 0.05,
      scrollTrigger: { trigger: heading, start: 'top 88%', once: true },
    });
  });
}

/** Text marked data-scrub-words lights up word by word while scrolling through it. */
function scrubWords(): void {
  gsap.utils.toArray<HTMLElement>('[data-scrub-words]').forEach((block) => {
    gsap.fromTo(
      block.querySelectorAll('.word__inner'),
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: block, start: 'top 80%', end: 'bottom 45%', scrub: true },
      },
    );
  });
}

/** Frames marked data-zoom widen to full width like a camera zoom; their image drifts inside. */
function zoomFrames(): void {
  gsap.utils.toArray<HTMLElement>('[data-zoom]').forEach((frame) => {
    gsap.fromTo(
      frame,
      { clipPath: 'inset(0% 8% 0% 8% round 18px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 6px)',
        ease: 'none',
        scrollTrigger: { trigger: frame, start: 'top 95%', end: 'top 20%', scrub: true },
      },
    );

    const image = frame.querySelector('img');
    if (image) {
      gsap.fromTo(
        image,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }
  });
}

/**
 * A section marked data-pin-zoom holds its stage on screen while the visitor scrolls:
 * the shot opens from a small window to the full screen, stays a moment, then dims behind its caption.
 */
function pinZoom(): void {
  gsap.utils.toArray<HTMLElement>('[data-pin-zoom]').forEach((section) => {
    const frame = section.querySelector<HTMLElement>('[data-pin-zoom-frame]');
    const caption = section.querySelector<HTMLElement>('[data-pin-zoom-caption]');
    if (!frame) return;

    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true },
    });

    timeline.fromTo(
      frame,
      { clipPath: 'inset(22% 18% 22% 18% round 16px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1 },
    );

    const image = frame.querySelector('img');
    if (image) timeline.fromTo(image, { scale: 1.25 }, { scale: 1, duration: 1 }, 0);

    if (caption) {
      timeline
        .fromTo(caption, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, 1.2)
        .fromTo(caption.children, { y: 48 }, { y: 0, ease: 'power2.out', duration: 0.35 }, '<');
    }

    /* A short pause on the finished frame before the page moves on. */
    timeline.to({}, { duration: 0.2 });
  });
}

/** A line marked data-progress fills while scrolling through its steps, lighting each one up. */
function fillProgress(): void {
  gsap.utils.toArray<HTMLElement>('[data-progress]').forEach((list) => {
    const fill = list.querySelector<HTMLElement>('[data-progress-fill]');
    const steps = gsap.utils.toArray<HTMLElement>(list.querySelectorAll('[data-step]'));
    if (!fill) return;

    ScrollTrigger.create({
      trigger: list,
      start: 'top 75%',
      end: 'bottom 55%',
      scrub: true,
      onUpdate: ({ progress }) => {
        fill.style.setProperty('--progress', progress.toFixed(3));
        steps.forEach((step, index) => {
          step.classList.toggle('is-active', progress >= index / Math.max(steps.length - 1, 1) - 0.02);
        });
      },
    });
  });
}

/** Smooth scrolling and every scroll-driven animation. Skipped entirely when the visitor prefers less motion. */
export function initMotion(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('motion-ready');

  const lenis = new Lenis({ anchors: true, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('menu-change', (event) => ((event as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start()));

  revealBlocks();
  revealWords();
  scrubWords();
  zoomFrames();
  pinZoom();
  fillProgress();

  window.addEventListener('load', () => ScrollTrigger.refresh());
}
