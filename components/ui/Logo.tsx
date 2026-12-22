const LOGO = '/img/logo-mi-yo-es-un-yopara.png';

/** Logo de la película. Con `alt` vacío cuando el link que lo contiene ya tiene nombre. */
export default function Logo({ alt = '', className, lazy = false }: { alt?: string; className?: string; lazy?: boolean }) {
  return <img src={LOGO} alt={alt} className={className} width={1400} height={1049} loading={lazy ? 'lazy' : undefined} />;
}
