import type { ReactNode } from 'react';

/** Bloque de página interna: etiqueta fija a la izquierda, contenido a la derecha. */
export default function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="blk">
      <h2 className="blk-label">{label}</h2>
      <div className="blk-body">{children}</div>
    </section>
  );
}
