'use client';

import { useEffect, useRef, useState } from 'react';
import { PlayIcon } from '@/components/ui/icons';
import { TEASER_MP4, TEASER_POSTER } from '@/lib/site';

/** Teaser que se reproduce en el mismo lugar, sobre la imagen de portada. */
export default function InlineTeaser({ label }: { label: string }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!playing || !v) return;
    v.play().catch(() => {});
    // Si el video sale de pantalla al scrollear, se pausa para que deje de sonar.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting && !v.paused) v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [playing]);

  if (playing) {
    return (
      <div className="screen is-playing">
        <video
          ref={ref}
          src={TEASER_MP4}
          poster={TEASER_POSTER}
          aria-label="Mi yo es un yopará — Teaser"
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
    <button type="button" className="screen" aria-label={label} onClick={() => setPlaying(true)} data-track="ver_teaser">
      <img src={TEASER_POSTER} alt="" loading="lazy" decoding="async" width={1672} height={941} />
      <i><PlayIcon size={22} /></i>
    </button>
  );
}
