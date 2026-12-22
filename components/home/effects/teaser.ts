import { smoothTo } from '@/components/effects/Motion';
import { clamp01, easeInOut, lerp, type FxContext } from './context';

const FADE_IN = 1200;
const FADE_OUT = 700;

/**
 * Teaser de la home: nace como miniatura en la apertura y crece con el scroll hasta ocupar todo el ancho.
 * Se reproduce al empezar a bajar; «Ver teaser» y «Agrandar» lo arrancan con sonido.
 */
export function setupTeaser({ still, flow, $, listen, onCleanup, relayout }: FxContext) {
  const tz = $<HTMLElement>('.tz');
  const stick = $<HTMLElement>('.tz-stick');
  const mini = $<HTMLAnchorElement>('.tz-mini');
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
  onCleanup(() => {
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
    // En táctil, si llega deslizando, arranca en silencio: suena con «Ver teaser», el botón de sonido o al agrandar
    if (!userMuted && ua?.hasBeenActive && (wantSound || !flow.matches)) soundIn();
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

  let inFull = false;
  let launchUntil = 0;
  const grow = () => {
    if (inFull) return; // a pantalla completa manda el reproductor del navegador
    if (flow.matches) {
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
    const vw = document.documentElement.clientWidth;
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
    if (flow.matches || frame.querySelector('.tz-btns')!.contains(e.target as Node) || userMuted || !vid.muted || !playing) return;
    soundIn();
  };
  (['pointerdown', 'keydown', 'touchend'] as const).forEach((t) => listen(t, unlock, { passive: true }));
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
    if (flow.matches) launchUntil = performance.now() + 2200;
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
          if (flow.matches) o?.lock?.('landscape').catch(() => {});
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
      if (flow.matches && (r.bottom < 80 || r.top > innerHeight - 80)) frame.scrollIntoView({ block: 'center' });
      playing = !still;
      if (playing && vid.paused) vid.play().catch(() => {});
      relayout();
    }, 350);
  };
  const onFsChange = () => {
    if (!document.fullscreenElement) leftFull();
  };
  const tapVideo = () => {
    if (flow.matches && !still && !inFull) enterFull();
  };
  full.addEventListener('click', enterFull);
  vid.addEventListener('click', tapVideo);
  vid.addEventListener('webkitendfullscreen', leftFull);
  document.addEventListener('fullscreenchange', onFsChange);
  onCleanup(() => {
    mini.removeEventListener('click', watch);
    cta.removeEventListener('click', watch);
    full.removeEventListener('click', enterFull);
    vid.removeEventListener('click', tapVideo);
    vid.removeEventListener('webkitendfullscreen', leftFull);
    document.removeEventListener('fullscreenchange', onFsChange);
  });

  onCleanup(() => {
    stopFade();
    vid.pause();
    cue.removeEventListener('click', toTeaser);
    snd.removeEventListener('click', onSnd);
  });

  return {
    frame: grow,
    /** El video ocupa la franja del menú: el logo va en blanco. */
    covers: (y: number) => {
      const r = frame.getBoundingClientRect();
      return +frame.style.getPropertyValue('--p') > 0.9 && r.top <= y && r.bottom >= y;
    },
  };
}
