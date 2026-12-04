"use client";

import { useEffect, useRef, useState } from "react";

// Muted, decorative loop. Loads and plays only when it scrolls into view.
// Visitors who prefer reduced motion or have data saver on get the poster
// only. A pause button is always there (auto-playing motion needs one).

export function LoopVideo({
  src,
  poster,
  label,
  width,
  height,
}: {
  src: string;
  poster: string;
  label: string;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData;
    if (reduce || saver) {
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!loaded) {
            v.src = src;
            setLoaded(true);
          }
          v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src, loaded]);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (!loaded) {
      v.src = src;
      setLoaded(true);
    }
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <figure className="relative mx-auto w-full max-w-[260px]">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
        className="h-auto w-full rounded-[22px] border border-[var(--color-line)]"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the video" : "Play the video"}
        className="absolute bottom-3 right-3 rounded-md border border-[var(--color-ink)] bg-[var(--color-paper)] px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)]"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </figure>
  );
}
