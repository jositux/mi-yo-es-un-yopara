import { clamp01, easeOut, type FxContext } from './context';

const PAR = 0.55; // velocidad del divisor al salir por arriba

/** Profundidad de la apertura y del divisor. Fuera de la vista, la apertura se detiene del todo (video y luz). */
export function setupParallax({ still, $, onCleanup }: FxContext) {
  const dvd = $<HTMLElement>('#divisor');
  const divImg = dvd.querySelector<HTMLImageElement>('img')!;
  const heroIn = $<HTMLElement>('.open h1');
  // Fuera de la vista, la apertura se detiene del todo (video y luz): si no, sigue gastando durante toda la página
  const open = $<HTMLElement>('.open');
  const heroVid = $<HTMLVideoElement>('.h-video');
  const ioHero = new IntersectionObserver(([e]) => {
    open.classList.toggle('is-off', !e.isIntersecting);
    if (e.isIntersecting) heroVid.play().catch(() => {});
    else heroVid.pause();
  });
  ioHero.observe(open);
  onCleanup(() => ioHero.disconnect());
  const heroCredit = $<HTMLElement>('.credit');
  const parallax = () => {
    if (still) return;
    const top = dvd.offsetTop - scrollY;
    const y = Math.max(0, -top) * PAR;
    dvd.style.transform = y ? `translate3d(0,${y}px,0)` : '';
    dvd.style.setProperty('--noise-y', `${-(top + scrollY + y)}px`);
  };
  const depth = () => {
    if (still) return;
    const vh = innerHeight;
    const y = scrollY;
    if (y < vh * 1.2) {
      const t = clamp01(y / (vh * 0.75));
      heroIn.style.transform = `translate3d(0,${y * 0.35}px,0) scale(${1 - t * 0.06})`;
      heroIn.style.opacity = (1 - t).toFixed(3);
      heroCredit.style.transform = `translate3d(0,${y * 0.22}px,0)`;
      heroCredit.style.opacity = (1 - t * 1.2).toFixed(3);
    }
    const dr = dvd.offsetTop - y;
    if (dr < vh && dr > -vh) divImg.style.scale = (1.14 - 0.14 * easeOut(clamp01((vh - dr) / vh))).toFixed(4);
  };

  return {
    frame: () => {
      parallax();
      depth();
    },
  };
}
