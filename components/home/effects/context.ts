/** Lo que comparten los efectos de la home. Cada efecto registra sus limpiezas en `onCleanup`. */
export type FxContext = {
  root: HTMLElement;
  /** La persona pidió reducir el movimiento. */
  still: boolean;
  /**
   * Pantallas táctiles o angostas: sin marcos que vuelan ni secciones ancladas. Un marco fijo recalculado
   * con cada scroll llega tarde al dedo y tiembla. Mismo criterio que las media queries de home.css.
   */
  flow: MediaQueryList;
  $: <E extends Element = HTMLElement>(selector: string) => E;
  listen: <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, options?: AddEventListenerOptions) => void;
  onCleanup: (fn: () => void) => void;
  /** Vuelve a medir y a dibujar todo (cambió el tamaño de algo). */
  relayout: () => void;
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
export const smooth = (t: number) => t * t * (3 - 2 * t);
