'use client';

import { useEffect, useRef, useState } from 'react';

/** Muted looping clip: plays only while on screen, never on its own under reduced motion, and can always be paused. */
export function LoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1];
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="absolute inset-0 h-full w-full object-cover" />
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'} className="u-glass absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M3 2h3v10H3zM8 2h3v10H8z' : 'M3 1.5v11L12 7z'} />
        </svg>
      </button>
    </>
  );
}
