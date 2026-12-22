import { smoothTo } from '@/components/effects/Motion';
import { clamp01, smooth, type FxContext } from './context';

const SPEED = 2; // px de tira por cada px de scroll vertical

/**
 * Fotogramas: en compu la sección se ancla y el scroll vertical recorre la tira en horizontal;
 * en pantallas táctiles la tira se pasa de lado con el dedo. Al llegar, la página pasa de papel a madera (--dk).
 */
export function setupReel({ still, flow, $, onCleanup }: FxContext) {
  const docEl = document.documentElement;
  const reel = $<HTMLElement>('.reel-pin');
  const rstick = reel.querySelector<HTMLElement>('.reel-stick')!;
  const track = reel.querySelector<HTMLElement>('.sl-track')!;
  const cards = Array.from(track.children) as HTMLElement[];
  const countEl = reel.querySelector('.sl-count b')!;
  cards.forEach((c, i) => c.style.setProperty('--i', String(Math.min(i, 4))));
  let travel = 0;
  const shift = () => (still ? rstick.scrollLeft : Math.min(travel, Math.max(0, -reel.getBoundingClientRect().top * SPEED)));
  const counter = () => {
    const vw = rstick.clientWidth;
    const seen = cards
      .map((c, i) => {
        const r = c.getBoundingClientRect();
        return (Math.min(r.right, vw) - Math.max(r.left, 0)) / r.width >= 0.6 ? i + 1 : 0;
      })
      .filter(Boolean);
    if (seen.length) countEl.textContent = seen[0] === seen[seen.length - 1] ? String(seen[0]) : `${seen[0]}–${seen[seen.length - 1]}`;
  };
  const darken = () => {
    const t = clamp01((innerHeight * 0.9 - reel.getBoundingClientRect().top) / (innerHeight * 0.7));
    docEl.style.setProperty('--dk', smooth(t).toFixed(3));
  };
  const ioReel = new IntersectionObserver(
    (es, o) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          reel.classList.add('in');
          o.disconnect();
        }
      }),
    { rootMargin: '0px 0px -30% 0px' },
  );
  ioReel.observe(reel);
  // Al acercarse la sección se cargan todos los fotogramas, para que la tira no muestre huecos
  const ioLoad = new IntersectionObserver(
    (es, o) => {
      if (es[0].isIntersecting) {
        cards.forEach((c) => {
          const img = c.querySelector('img');
          if (img) img.loading = 'eager';
        });
        o.disconnect();
      }
    },
    { rootMargin: '150% 0px' },
  );
  ioLoad.observe(reel);
  const down = reel.querySelector<HTMLAnchorElement>('.reel-down')!;
  const onDown = (e: Event) => {
    e.preventDefault();
    // La foto del divisor llena la pantalla y parece el final: se frena más abajo, con los créditos ya a la vista
    const cred = $<HTMLElement>('.credits');
    smoothTo(cred.getBoundingClientRect().top + scrollY - innerHeight * 0.36, 2.4);
  };
  down.addEventListener('click', onDown);
  rstick.addEventListener('scroll', counter, { passive: true });
  track.addEventListener('scroll', counter, { passive: true });

  /** Cada foto se mueve apenas dentro de su marco. */
  const drift = () => {
    if (still || flow.matches) return;
    const vw = innerWidth;
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      if (r.right < -200 || r.left > vw + 200) return;
      const off = (r.left + r.width / 2 - vw / 2) / vw;
      const lim = r.width * 0.07;
      (c.querySelector('img') as HTMLElement).style.setProperty('--px', `${Math.max(-lim, Math.min(lim, -off * r.width * 0.1)).toFixed(1)}px`);
    });
  };

  onCleanup(() => {
    ioReel.disconnect();
    ioLoad.disconnect();
    down.removeEventListener('click', onDown);
    rstick.removeEventListener('scroll', counter);
    track.removeEventListener('scroll', counter);
    docEl.style.removeProperty('--dk');
  });

  return {
    measure: () => {
      if (flow.matches) {
        travel = 0;
        reel.style.height = '';
        track.style.transform = '';
      } else if (!still) {
        travel = Math.max(0, track.scrollWidth - rstick.clientWidth);
        reel.style.height = `${rstick.offsetHeight + Math.ceil(travel / SPEED)}px`;
      }
    },
    frame: () => {
      if (!still) track.style.transform = flow.matches ? '' : `translate3d(${-shift()}px,0,0)`;
      counter();
      darken();
      drift();
    },
  };
}
