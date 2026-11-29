"use client";

import { useEffect, useState } from "react";

// The app's four real first lines (FirstLine.phrases), taking turns in the
// glass band with a slow cross-fade. Static on reduced motion.
const LINES = [
  "Begin anywhere.",
  "Write the first thing that comes to you.",
  "Nothing has to be good yet.",
  "Start with a single sentence.",
];

// Like the app's single line: the old line fades out, a short beat, then the
// next fades in. Never two lines on screen at once.
const FADE_MS = 600;
const BEAT_MS = 250;

export function FirstLines() {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swap: ReturnType<typeof setTimeout>;
    const id = setInterval(() => {
      setShown(false);
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % LINES.length);
        setShown(true);
      }, FADE_MS + BEAT_MS);
    }, 4500);
    return () => {
      clearInterval(id);
      clearTimeout(swap);
    };
  }, []);

  return (
    <div className="mx-auto max-w-[640px]">
      <div className="rounded-[14px] border border-white/60 bg-white/35 px-6 py-5 shadow-[0_8px_30px_-12px_rgba(74,58,54,0.25)] backdrop-blur-sm sm:px-8">
        <p className="relative text-[clamp(18px,2.6vw,24px)]">
          <span className="stilla-caret absolute left-0 top-[0.2em] inline-block h-[0.95em] w-[1.5px] bg-current opacity-80" />
          {/* Invisible longest line keeps the band one height. */}
          <span aria-hidden className="invisible block pl-[0.35em]">
            {LINES[1]}
          </span>
          <span
            className="absolute inset-0 pl-[0.35em] transition-opacity ease-in-out"
            style={{ opacity: shown ? 0.38 : 0, transitionDuration: `${FADE_MS}ms` }}
          >
            {LINES[index]}
          </span>
        </p>
      </div>
    </div>
  );
}
