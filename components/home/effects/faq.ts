import { lenisResize } from '@/components/effects/Motion';
import { FAQ_HASH } from '@/lib/i18n';
import type { FxContext } from './context';

/** Preguntas frecuentes: apertura animada y salto a la sección al llegar con #preguntas. */
export function setupFaq({ root, still, onCleanup, relayout }: FxContext) {
  const faqOffs = Array.from(root.querySelectorAll<HTMLDetailsElement>('.faq-list details')).map((d) => {
    const sum = d.querySelector('summary')!;
    const body = d.querySelector<HTMLElement>('.faq-a')!;
    let anim: Animation | null = null;
    const onClick = (e: Event) => {
      if (still) return; // sin animación: el comportamiento nativo de <details>
      e.preventDefault();
      const opening = !d.open || d.classList.contains('is-closing');
      const from = d.open ? body.offsetHeight : 0;
      anim?.cancel();
      // El ícono vuelve a + en el mismo clic, sin esperar a que la respuesta termine de cerrarse
      d.classList.toggle('is-closing', !opening);
      if (opening) d.open = true;
      const to = opening ? body.scrollHeight : 0;
      anim = body.animate(
        [{ height: `${from}px`, opacity: opening ? 0 : 1 }, { height: `${to}px`, opacity: opening ? 1 : 0 }],
        { duration: opening ? 550 : 350, easing: 'cubic-bezier(.16, 1, .3, 1)' },
      );
      anim.onfinish = () => {
        anim = null;
        if (!opening) d.open = false;
        d.classList.remove('is-closing');
        lenisResize();
      };
    };
    sum.addEventListener('click', onClick);
    return () => sum.removeEventListener('click', onClick);
  });

  // Al llegar con #preguntas: se salta a la sección cuando la tira de fotogramas ya tiene su alto
  const jump = () => {
    if (location.hash !== FAQ_HASH) return;
    relayout();
    const y = document.getElementById('preguntas')!.getBoundingClientRect().top + scrollY - 110;
    if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
    else scrollTo(0, y);
  };
  const jumpT = window.setTimeout(jump, 120);
  const jumpT2 = window.setTimeout(jump, 900);

  onCleanup(() => {
    faqOffs.forEach((f) => f());
    window.clearTimeout(jumpT);
    window.clearTimeout(jumpT2);
  });
}
