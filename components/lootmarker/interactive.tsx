"use client";

import { useEffect, useRef, useState } from "react";
import type { Step } from "../../content/lootmarker-copy";
import { CardBack, CardFront, CardPhoto } from "./objects";

// The hero card. Tap or press it to turn it over: the front is what you
// collected, the back is what the card remembers. With reduced motion the
// card swaps without turning.
export function FlipCard({
  front,
  back,
  toBack,
  toFront,
}: {
  front: string;
  back: string;
  toBack: string;
  toFront: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const hide = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" } as const;
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label={flipped ? toFront : toBack}
      className="block w-[min(68vw,300px)] cursor-pointer rounded-[14px] outline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--color-ink)]"
      style={{ perspective: "1400px", filter: "drop-shadow(0 22px 28px rgba(10,10,10,0.10))" }}
    >
      <span
        className="relative block aspect-[63.5/88.9] w-full transition-transform duration-700 ease-out motion-reduce:duration-0"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        <span className="absolute inset-0 block" style={hide} aria-hidden={flipped}>
          <CardFront label={front} />
        </span>
        <span
          className="absolute inset-0 block"
          style={{ ...hide, transform: "rotateY(180deg)" }}
          aria-hidden={!flipped}
        >
          <CardBack label={back} />
        </span>
      </span>
    </button>
  );
}

// The scroll story. On wide screens one card stays in view while the text
// beside it changes the card from photograph to cut-out to back; on a phone
// each step carries its own picture.
export function Story({ steps, labels }: { steps: Step[]; labels: string[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const nodes = refs.current.filter(Boolean) as HTMLDivElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const visuals = [
    <CardPhoto key="p" label={labels[0]} />,
    <CardFront key="f" label={labels[1]} />,
    <CardBack key="b" label={labels[2]} />,
  ];

  return (
    <div className="grid lg:grid-cols-2 lg:gap-20">
      {/* sticky stage, wide screens only */}
      <div className="hidden lg:block">
        <div className="sticky top-0 flex h-screen items-center justify-center">
          <div
            className="relative aspect-[63.5/88.9] w-[300px]"
            style={{ filter: "drop-shadow(0 22px 28px rgba(10,10,10,0.10))" }}
            aria-hidden
          >
            {visuals.map((v, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none"
                style={{ opacity: active >= i ? 1 : 0, zIndex: i }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        {steps.map((s, i) => (
          <div
            key={s.label}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="flex flex-col justify-center gap-6 py-14 lg:min-h-screen lg:py-0"
          >
            <div className="mx-auto w-[min(68vw,260px)] lg:hidden" style={{ aspectRatio: "63.5 / 88.9" }}>
              {visuals[i]}
            </div>
            <div className="max-w-md lg:max-w-sm">
              <div className="code-mono text-[12px] uppercase tracking-[0.14em] text-[var(--color-accent)]">
                {s.label}
              </div>
              <h3 className="mt-4 text-[28px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[34px]">
                {s.t}
              </h3>
              <p className="mt-4 text-[16px] leading-[1.65] text-[var(--color-ink-soft)]">{s.b}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
