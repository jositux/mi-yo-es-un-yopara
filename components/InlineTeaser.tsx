'use client';

import { useEffect, useRef, useState } from 'react';
import { PlayIcon } from '@/components/TeaserButton';
import { TEASER_MP4, TEASER_POSTER } from '@/lib/data';

const EVT = 'miyo:play-teaser';

/** Teaser que se reproduce en el mismo lugar, sobre la imagen de portada. */
export default function InlineTeaser({ label }: { label: string }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const play = () => setPlaying(true);
    window.addEventListener(EVT, play);
    return () => window.removeEventListener(EVT, play);
  }, []);

  useEffect(() => {
    if (playing) ref.current?.play().catch(() => {});
  }, [playing]);

  if (playing) {
    return (
      <div className="screen is-playing">
        <video
          ref={ref}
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
    );
  }

  return (
    <button type="button" className="screen" aria-label={label} onClick={() => setPlaying(true)}>
      <img src={TEASER_POSTER} alt="" loading="lazy" />
      <i><PlayIcon size={22} /></i>
    </button>
  );
}

/** Botón del hero: baja hasta el teaser y le da play. */
export function TeaserJump({ label }: { label: string }) {
  return (
    <a
      href="#teaser"
      className="btn btn-light"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById('teaser')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.dispatchEvent(new Event(EVT));
      }}
    >
      <PlayIcon /> {label}
    </a>
  );
}
