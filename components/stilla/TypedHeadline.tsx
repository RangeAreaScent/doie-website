"use client";

import { useEffect, useState } from "react";

// Types the headline in letter by letter with a thin caret, like the app's
// launch intro (0.6 s lead, about 75 ms a letter, a little longer at a space
// or a line break). "\n" in the text is a forced line break. The full text is
// laid out invisibly underneath, so the typing grows from the left edge and
// nothing shifts. Screen readers get the whole line; reduced motion shows it
// whole.
export function TypedHeadline({ text, className = "" }: { text: string; className?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const next = () => {
      i += 1;
      setCount(i);
      if (i < text.length) {
        const pause = /\s/.test(text[i - 1]) ? 150 : 75;
        timer = setTimeout(next, pause + Math.random() * 25);
      }
    };
    timer = setTimeout(next, 600);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <h1 className={className} aria-label={text.replace(/\n/g, " ")}>
      <span aria-hidden className="relative inline-block whitespace-pre-line">
        <span className="invisible">
          {text}
          {/* Room for the caret, so it never wraps onto its own line. */}
          <span className="ml-[0.04em] inline-block w-[0.045em]" />
        </span>
        <span className="absolute inset-0">
          {text.slice(0, count)}
          <span className="stilla-caret ml-[0.04em] inline-block h-[0.82em] w-[0.045em] translate-y-[0.1em] bg-current align-baseline" />
        </span>
      </span>
    </h1>
  );
}
