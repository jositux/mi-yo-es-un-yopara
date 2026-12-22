import { DownloadIcon } from '@/components/ui/icons';

/** Afiche vertical de la portada interna: se descubre de abajo hacia arriba al cargar. */
export default function Poster({ src, caption, download }: { src: string; caption: string; download?: string }) {
  return (
    <figure className="poster unveil">
      <a href={src} data-lb data-cap={caption}>
        <img src={src} width={800} height={1200} alt={`Mi yo es un yopará — ${caption}`} />
      </a>
      <figcaption>
        <span>{caption}</span>
        {download && (
          <a className="dl" href={src} download>
            <DownloadIcon />
            {download}
          </a>
        )}
      </figcaption>
    </figure>
  );
}
