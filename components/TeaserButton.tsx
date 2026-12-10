'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { TEASER_MP4, TEASER_POSTER } from '@/lib/data';

export function PlayIcon({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 1.2 10.5 6l-8 4.8z" fill="currentColor" />
    </svg>
  );
}

/** Botón que abre el teaser a pantalla completa. */
export default function TeaserButton({
  label,
  className,
  children,
  ariaLabel,
}: {
  label?: string;
  className?: string;
  children?: ReactNode;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  // Cierre con fade out: se marca como "closing" y se desmonta al terminar la transición.
  const close = () => {
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 450);
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-label={ariaLabel} data-track="ver_teaser">
        {children ?? (
          <>
            <PlayIcon /> {label}
          </>
        )}
      </button>
      {open &&
        createPortal(
          <div className={closing ? 'tm is-closing' : 'tm'} role="dialog" aria-modal="true" onClick={close}>
            <button className="tm-x" aria-label="Cerrar" onClick={close}>×</button>
            <div className="tm-frame" onClick={(e) => e.stopPropagation()}>
              <video
                src={TEASER_MP4}
                poster={TEASER_POSTER}
                title="Mi yo es un yopará — Teaser"
                controls
                autoPlay
                playsInline
                controlsList="nodownload noremoteplayback"
                disablePictureInPicture
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
