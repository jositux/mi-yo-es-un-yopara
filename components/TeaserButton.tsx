'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { TEASER_ID } from '@/lib/data';

export default function TeaserButton({ label, className }: { label: string; className?: string }) {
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
      <button type="button" className={className} onClick={() => setOpen(true)}>
        <span className="play" aria-hidden>▶</span> {label}
      </button>
      {open && createPortal(
        <div className="tm" role="dialog" aria-modal="true" onClick={() => setOpen(false)}>
          <button className="tm-x" aria-label="Cerrar" onClick={() => setOpen(false)}>×</button>
          <div className="tm-frame" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={`https://www.youtube.com/embed/${TEASER_ID}?autoplay=1&rel=0`}
              title="Mi yo es un yopará — Teaser"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
