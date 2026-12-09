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

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-label={ariaLabel}>
        {children ?? (
          <>
            <PlayIcon /> {label}
          </>
        )}
      </button>
      {open &&
        createPortal(
          <div className="tm" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
            <button className="tm-x" aria-label="Cerrar" onClick={() => setOpen(false)}>×</button>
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
