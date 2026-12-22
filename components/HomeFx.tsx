'use client';

import { useEffect } from 'react';
import { addFrameHook, lenisResize, smoothTo } from '@/components/Motion';

/**
 * Efectos de la home (rediseño v2), todos ligados al scroll:
 *  - el teaser nace como miniatura en la apertura y crece hasta ocupar todo el ancho; se reproduce
 *    al empezar a bajar, con sonido si la persona ya interactuó (fundidos de entrada y salida),
 *  - la tira de fotogramas se ancla y el scroll vertical la recorre en horizontal (al doble),
 *  - el fondo de la página pasa de papel a madera al entrar en los fotogramas,
 *  - parallax del divisor, de la apertura y de cada fotograma dentro de su marco,
 *  - logo del menú blanco sobre lo oscuro y teñido sobre el papel,
 *  - preguntas frecuentes con apertura animada y salto a #preguntas al llegar desde otra página.
 * Con "reducir movimiento": sin miniatura que vuela ni reproducción automática, sin anclaje ni parallax.
 */

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const FADE_IN = 1200;
const FADE_OUT = 700;
const SPEED = 2; // px de tira por cada px de scroll vertical
const PAR = 0.55; // velocidad del divisor al salir por arriba

export default function HomeFx() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.home');
    if (!root) return;
    const $ = <E extends Element>(s: string) => root.querySelector<E>(s)!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const docEl = document.documentElement;
    const offs: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(t: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      addEventListener(t, fn, o);
      offs.push(() => removeEventListener(t, fn, o));
    };

    const nav = document.querySelector<HTMLElement>('.nav');
    const darkSecs = Array.from(root.querySelectorAll<HTMLElement>('.open, .tz, .divider, .credits'));

    /* ---------- Teaser que crece ---------- */
    const tz = $<HTMLElement>('.tz');
    const stick = $<HTMLElement>('.tz-stick');
    const mini = $<HTMLAnchorElement>('.tz-mini');
    // Pantallas táctiles o angostas: el teaser queda quieto en su sección. Un marco fijo recalculado con cada
    // scroll llega tarde al dedo y tiembla. Mismo criterio que la media query "Teaser fijo" de home.css.
    const flowMq = matchMedia('(max-width: 900px), (pointer: coarse)');
    let wasFlow = false;
    const slot = $<HTMLElement>('.tz-slot');
    const frame = $<HTMLElement>('.tz-frame');
    const vid = frame.querySelector('video')!;
    const snd = frame.querySelector<HTMLButtonElement>('.tz-sound')!;
    const full = frame.querySelector<HTMLButtonElement>('.tz-full')!;
    const cta = frame.querySelector<HTMLAnchorElement>('.tz-cta')!;
    // Cuenta regresiva: el rótulo "30 s" muestra los segundos que faltan mientras el teaser avanza
    const left = frame.querySelector<HTMLElement>('.tz-label > span')!;
    const leftText = left.textContent;
    const tickLeft = () => {
      const d = vid.duration;
      const t = vid.currentTime;
      left.textContent = !isFinite(d) || (vid.paused && t < 0.05) ? leftText : `${Math.max(0, Math.ceil(d - t - 0.25))} s`;
    };
    vid.addEventListener('timeupdate', tickLeft);
    vid.addEventListener('seeked', tickLeft);
    offs.push(() => {
      vid.removeEventListener('timeupdate', tickLeft);
      vid.removeEventListener('seeked', tickLeft);
    });
    if (still) {
      vid.controls = true;
      frame.classList.add('is-still');
    }

    // Volumen con fundido. En iOS `volume` es de solo lectura: ahí el sonido se prende y se apaga sin fundido.
    let level = 0;
    const fixedVolume = (() => {
      const prev = vid.volume;
      vid.volume = 0.5;
      const ro = vid.volume !== 0.5;
      vid.volume = prev;
      return ro;
    })();
    const setVol = (v: number) => {
      level = v;
      if (!fixedVolume) vid.volume = v;
    };
    let fadeTimer = 0;
    const stopFade = () => window.clearInterval(fadeTimer);
    // Con temporizador y no con requestAnimationFrame, para que termine aunque la pestaña quede en segundo plano
    const fadeTo = (target: number, ms: number, done?: () => void) => {
      stopFade();
      if (fixedVolume) {
        setVol(target);
        done?.();
        return;
      }
      const from = level;
      const t0 = performance.now();
      fadeTimer = window.setInterval(() => {
        const k = Math.min(1, (performance.now() - t0) / ms);
        setVol(from + (target - from) * k);
        if (k >= 1) {
          stopFade();
          done?.();
        }
      }, 30);
    };
    let userMuted = false;
    let wantSound = false; // la persona prendió el sonido a propósito
    let playing = false;
    const setMuted = (m: boolean) => {
      vid.muted = m;
      snd.setAttribute('aria-pressed', String(!m));
    };
    const soundIn = () => {
      if (vid.muted) {
        setVol(0);
        setMuted(false);
      }
      fadeTo(1, FADE_IN);
    };
    const start = () => {
      stopFade();
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      // En táctil arranca siempre en silencio: el sonido se prende con el botón o al agrandar
      if (!userMuted && ua?.hasBeenActive && (wantSound || !flowMq.matches)) soundIn();
      else setMuted(true);
      vid.play().catch(() => {
        stopFade();
        setMuted(true);
        vid.play().catch(() => {});
      });
    };
    const stop = () => {
      if (vid.muted || vid.paused) {
        stopFade();
        vid.pause();
        return;
      }
      fadeTo(0, FADE_OUT, () => vid.pause());
    };

    const tone = () => {
      if (!nav) return;
      const y = 40;
      const p = +frame.style.getPropertyValue('--p');
      const fr = frame.getBoundingClientRect();
      const big = p > 0.9 && fr.top <= y && fr.bottom >= y;
      const dark = +docEl.style.getPropertyValue('--dk') > 0.55 || darkSecs.some((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      });
      nav.classList.toggle('on-light', !big && !dark);
    };

    let inFull = false;
    let launchUntil = 0;
    const grow = () => {
      if (inFull) return; // a pantalla completa manda el reproductor del navegador
      if (flowMq.matches) {
        if (!wasFlow) {
          wasFlow = true;
          frame.removeAttribute('style');
          frame.style.setProperty('--p', '1');
          frame.classList.add('is-big');
        }
        const r = vid.getBoundingClientRect();
        const seen = (Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / Math.max(1, r.height);
        // Dos umbrales, para que no arranque y pare en el borde
        if (performance.now() < launchUntil) return; // recién tocaron «Ver teaser»: ya suena mientras la página baja
        const go = !still && scrollY > 4 && seen > (playing ? 0.15 : 0.5);
        if (go !== playing) {
          playing = go;
          if (go) start();
          else stop();
        }
        return;
      }
      wasFlow = false;
      const vw = docEl.clientWidth;
      const vh = innerHeight;
      const s = slot.getBoundingClientRect();
      const k = stick.getBoundingClientRect();
      const end = Math.max(1, tz.getBoundingClientRect().top + scrollY);
      const p = still ? 1 : easeInOut(clamp01(scrollY / end));
      // Horizontal: llena todo el escenario (object-fit: cover); vertical: 16:9 completo, centrado
      const eh = vw > vh ? k.height : Math.min((vw * 9) / 16, vh);
      const et = k.top + (k.height - eh) / 2;
      const box = { l: lerp(s.left, 0, p), t: lerp(s.top, et, p), w: lerp(s.width, vw, p), h: lerp(s.height, eh, p) };
      Object.assign(frame.style, {
        left: `${box.l}px`,
        top: `${box.t}px`,
        width: `${box.w}px`,
        height: `${box.h}px`,
        borderRadius: `${lerp(12, 0, p)}px`,
      });
      frame.style.setProperty('--p', p.toFixed(3));
      frame.classList.toggle('is-big', p > 0.25);
      const visible = box.t < vh && box.t + box.h > 0;
      const go = visible && !still && scrollY > 4;
      if (go !== playing) {
        playing = go;
        if (go) start();
        else stop();
      }
    };
    const unlock = (e: Event) => {
      if (flowMq.matches || frame.querySelector('.tz-btns')!.contains(e.target as Node) || userMuted || !vid.muted || !playing) return;
      soundIn();
    };
    (['pointerdown', 'keydown', 'touchend'] as const).forEach((t) => on(t, unlock, { passive: true }));
    const toTeaser = (e: Event) => {
      e.preventDefault();
      smoothTo(tz.getBoundingClientRect().top + scrollY, 1.4);
    };
    // «Ver teaser»: arranca con sonido en el mismo toque, que es cuando el navegador lo permite
    const watch = (e: Event) => {
      toTeaser(e);
      if (still) return;
      userMuted = false;
      wantSound = true;
      playing = true;
      if (flowMq.matches) launchUntil = performance.now() + 2200;
      start();
    };
    cta.addEventListener('click', watch);
    mini.addEventListener('click', watch);
    const cue = $<HTMLAnchorElement>('.cue');
    cue.addEventListener('click', toTeaser);
    const onSnd = () => {
      if (userMuted || vid.muted) {
        userMuted = false;
        wantSound = true;
        soundIn();
        if (vid.paused) vid.play().catch(() => {});
      } else {
        userMuted = true;
        wantSound = false;
        snd.setAttribute('aria-pressed', 'false');
        fadeTo(0, FADE_OUT, () => {
          vid.muted = true;
        });
      }
    };
    snd.addEventListener('click', onSnd);

    // Agrandar: pantalla completa con los controles del navegador y con sonido (el toque lo permite)
    type IosVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    const enterFull = () => {
      const v = vid as IosVideo;
      stopFade();
      const opened = () => {
        inFull = true;
        vid.controls = true;
        userMuted = false;
        setVol(1);
        setMuted(false);
        vid.play().catch(() => {});
      };
      if (vid.requestFullscreen) {
        opened();
        vid.requestFullscreen()
          .then(() => {
            // En Android gira solo a horizontal; donde no se puede, no pasa nada
            const o = screen.orientation as ScreenOrientation & { lock?: (t: string) => Promise<void> };
            if (flowMq.matches) o?.lock?.('landscape').catch(() => {});
          })
          .catch(leftFull);
      } else if (v.webkitEnterFullscreen) {
        opened();
        try {
          v.webkitEnterFullscreen();
        } catch {
          leftFull(); // iPhone: todavía no cargó los datos del video
        }
      }
    };
    const leftFull = () => {
      if (!inFull) return;
      inFull = false;
      vid.controls = still;
      userMuted = vid.muted;
      wantSound = !vid.muted;
      level = fixedVolume ? 1 : vid.volume;
      snd.setAttribute('aria-pressed', String(!vid.muted));
      // Al salir (y girar el teléfono) la página puede quedar corrida: se vuelve al teaser
      window.setTimeout(() => {
        const r = frame.getBoundingClientRect();
        if (flowMq.matches && (r.bottom < 80 || r.top > innerHeight - 80)) frame.scrollIntoView({ block: 'center' });
        playing = !still;
        if (playing && vid.paused) vid.play().catch(() => {});
        sizeReel();
      }, 350);
    };
    const onFsChange = () => {
      if (!document.fullscreenElement) leftFull();
    };
    const tapVideo = () => {
      if (flowMq.matches && !still && !inFull) enterFull();
    };
    full.addEventListener('click', enterFull);
    vid.addEventListener('click', tapVideo);
    vid.addEventListener('webkitendfullscreen', leftFull);
    document.addEventListener('fullscreenchange', onFsChange);
    offs.push(() => {
      mini.removeEventListener('click', watch);
      cta.removeEventListener('click', watch);
      full.removeEventListener('click', enterFull);
      vid.removeEventListener('click', tapVideo);
      vid.removeEventListener('webkitendfullscreen', leftFull);
      document.removeEventListener('fullscreenchange', onFsChange);
    });

    /* ---------- Fotogramas anclados ---------- */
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

    /* ---------- Divisor, apertura y parallax ---------- */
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
    offs.push(() => ioHero.disconnect());
    const heroCredit = $<HTMLElement>('.credit');
    const parallax = () => {
      if (still) return;
      const top = dvd.offsetTop - scrollY;
      const y = Math.max(0, -top) * PAR;
      dvd.style.transform = y ? `translate3d(0,${y}px,0)` : '';
      dvd.style.setProperty('--noise-y', `${-(top + scrollY + y)}px`);
    };
    const fx = () => {
      if (still) return;
      const vh = innerHeight;
      const vw = innerWidth;
      const y = scrollY;
      if (y < vh * 1.2) {
        const t = clamp01(y / (vh * 0.75));
        heroIn.style.transform = `translate3d(0,${y * 0.35}px,0) scale(${1 - t * 0.06})`;
        heroIn.style.opacity = (1 - t).toFixed(3);
        heroCredit.style.transform = `translate3d(0,${y * 0.22}px,0)`;
        heroCredit.style.opacity = (1 - t * 1.2).toFixed(3);
      }
      cards.forEach((c) => {
        const r = c.getBoundingClientRect();
        if (r.right < -200 || r.left > vw + 200) return;
        const off = (r.left + r.width / 2 - vw / 2) / vw;
        const lim = r.width * 0.07;
        (c.querySelector('img') as HTMLElement).style.setProperty('--px', `${Math.max(-lim, Math.min(lim, -off * r.width * 0.1)).toFixed(1)}px`);
      });
      const dr = dvd.offsetTop - y;
      if (dr < vh && dr > -vh) divImg.style.scale = (1.14 - 0.14 * easeOut(clamp01((vh - dr) / vh))).toFixed(4);
    };

    const frameAll = () => {
      grow();
      if (!still) track.style.transform = `translate3d(${-shift()}px,0,0)`;
      counter();
      darken();
      parallax();
      fx();
      tone();
    };
    const sizeReel = () => {
      if (!still) {
        travel = Math.max(0, track.scrollWidth - rstick.clientWidth);
        reel.style.height = `${rstick.offsetHeight + Math.ceil(travel / SPEED)}px`;
      }
      lenisResize();
      frameAll();
    };
    const offHook = addFrameHook(frameAll);
    on('resize', sizeReel);
    sizeReel();
    // Las imágenes y fuentes pueden cambiar las medidas al terminar de cargar
    const late = window.setTimeout(sizeReel, 800);
    if (document.readyState !== 'complete') on('load', sizeReel, { once: true });

    /* ---------- Preguntas frecuentes ---------- */
    const faqOffs = Array.from(root.querySelectorAll<HTMLDetailsElement>('.faq-list details')).map((d) => {
      const sum = d.querySelector('summary')!;
      const body = d.querySelector<HTMLElement>('.faq-a')!;
      let anim: Animation | null = null;
      const onClick = (e: Event) => {
        if (still) return; // sin animación: el comportamiento nativo de <details>
        e.preventDefault();
        anim?.cancel();
        const opening = !d.open;
        const from = body.offsetHeight;
        if (opening) d.open = true;
        const to = opening ? body.scrollHeight : 0;
        anim = body.animate(
          [{ height: `${from}px`, opacity: opening ? 0 : 1 }, { height: `${to}px`, opacity: opening ? 1 : 0 }],
          { duration: 650, easing: 'cubic-bezier(.16, 1, .3, 1)' },
        );
        anim.onfinish = () => {
          anim = null;
          if (!opening) d.open = false;
          lenisResize();
        };
      };
      sum.addEventListener('click', onClick);
      return () => sum.removeEventListener('click', onClick);
    });

    // Al llegar con #preguntas: se salta a la sección cuando la tira de fotogramas ya tiene su alto
    const jump = () => {
      if (location.hash !== '#preguntas') return;
      sizeReel();
      const y = document.getElementById('preguntas')!.getBoundingClientRect().top + scrollY - 110;
      if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
      else scrollTo(0, y);
    };
    const jumpT = window.setTimeout(jump, 120);
    const jumpT2 = window.setTimeout(jump, 900);

    return () => {
      offHook();
      offs.forEach((f) => f());
      faqOffs.forEach((f) => f());
      ioReel.disconnect();
      ioLoad.disconnect();
      window.clearTimeout(late);
      window.clearTimeout(jumpT);
      window.clearTimeout(jumpT2);
      stopFade();
      vid.pause();
      cue.removeEventListener('click', toTeaser);
      snd.removeEventListener('click', onSnd);
      down.removeEventListener('click', onDown);
      rstick.removeEventListener('scroll', counter);
      docEl.style.removeProperty('--dk');
    };
  }, []);

  return null;
}
