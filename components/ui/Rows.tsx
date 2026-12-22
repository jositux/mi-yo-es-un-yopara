type Row = readonly [string, React.ReactNode];

/** Lista de pares «rótulo / valor» con filetes que se dibujan al aparecer (ficha, créditos, datos de portada). */
export default function Rows({ rows, className = 'rows' }: { rows: readonly Row[]; className?: string }) {
  return (
    <dl className={`${className} stg lines`}>
      {rows.map(([k, v]) => (
        <div key={k + (typeof v === 'string' ? v : '')}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
