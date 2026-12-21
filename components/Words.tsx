import { cloneElement, Fragment, isValidElement, type CSSProperties, type ElementType, type ReactElement, type ReactNode } from 'react';

/**
 * Parte un texto en palabras para los efectos de aparición, sin cambiar el contenido:
 * cada palabra queda envuelta en un span; los espacios, las cursivas y las miniaturas se conservan.
 *  - "sw": palabras que se encienden con el scroll (data-scrub, ver Motion.tsx)
 *  - "w":  palabras que asoman desde una máscara al entrar en pantalla (.mask)
 */
type Mode = 'sw' | 'w';

function split(node: ReactNode, mode: Mode, n: { i: number }): ReactNode {
  if (typeof node === 'string') {
    return node.split(/(\s+)/).map((t, k) => {
      if (!t) return null;
      if (/^\s+$/.test(t)) return t;
      if (mode === 'sw') return <span key={k} className="sw2">{t}</span>;
      return (
        <span key={k} className="w">
          <span style={{ '--i': n.i++ } as CSSProperties}>{t}</span>
        </span>
      );
    });
  }
  if (Array.isArray(node)) return node.map((c, k) => <Fragment key={k}>{split(c, mode, n)}</Fragment>);
  if (isValidElement(node)) {
    const el = node as ReactElement<{ className?: string; children?: ReactNode }>;
    // Las miniaturas del storyline se animan enteras (crecen desde cero), no se parten
    if (el.props.className?.split(' ').includes('thumb') || el.props.children === undefined) return el;
    return cloneElement(el, undefined, split(el.props.children, mode, n));
  }
  return node;
}

/** Texto que se enciende palabra por palabra con el scroll. */
export function Scrub({ as: Tag = 'p', className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  return (
    <Tag className={className} data-scrub="">
      {split(children, 'sw', { i: 0 })}
    </Tag>
  );
}

/** Texto que asoma palabra por palabra desde una máscara al entrar en pantalla. */
export function Mask({ as: Tag = 'h2', className, id, children }: { as?: ElementType; className?: string; id?: string; children: ReactNode }) {
  return (
    <Tag className={className ? `mask ${className}` : 'mask'} id={id}>
      {split(children, 'w', { i: 0 })}
    </Tag>
  );
}
