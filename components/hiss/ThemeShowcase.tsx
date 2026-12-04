"use client";

import { useState } from "react";

type Chip = { name: string; premium: boolean };

// Theme and meter pickers. One image at a time (lossless PNGs from the app),
// the rest are fetched when a chip is hovered, focused or pressed.
// Every chip says Free or Premium: the paid items are never shown unmarked.

const themeSrc = (n: string) => `/hiss/phones/theme_${n.toLowerCase()}.png`;
const meterSrc = (n: string) => `/hiss/meters/meter_${n.toLowerCase()}.png`;

function warm(src: string) {
  const img = new window.Image();
  img.src = src;
}

function Picker({
  label,
  items,
  index,
  onPick,
  srcFor,
}: {
  label: string;
  items: Chip[];
  index: number;
  onPick: (i: number) => void;
  srcFor: (n: string) => string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {items.map((it, i) => {
        const on = i === index;
        return (
          <button
            key={it.name}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(i)}
            onPointerEnter={() => warm(srcFor(it.name))}
            onFocus={() => warm(srcFor(it.name))}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-2 text-[14px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] ${
              on
                ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                : "border-[var(--color-line)] hover:border-[var(--color-ink)]"
            }`}
          >
            {it.name}
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
              {it.premium ? "Premium" : "Free"}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ThemeShowcase({
  themes,
  meters,
  themesLabel,
  metersLabel,
}: {
  themes: Chip[];
  meters: Chip[];
  themesLabel: string;
  metersLabel: string;
}) {
  const [t, setT] = useState(0);
  const [m, setM] = useState(0);

  return (
    <div className="grid items-start gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
      <div className="mx-auto w-full max-w-[300px] md:max-w-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={themes[t].name}
          src={themeSrc(themes[t].name)}
          alt={`The recorder in the ${themes[t].name} theme.`}
          width={722}
          height={1486}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
      <div className="space-y-10">
        <div>
          <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
            {themesLabel}
          </h3>
          <div className="mt-3">
            <Picker
              label={themesLabel}
              items={themes}
              index={t}
              onPick={setT}
              srcFor={themeSrc}
            />
          </div>
        </div>
        <div>
          <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
            {metersLabel}
          </h3>
          <div className="mt-3">
            <Picker
              label={metersLabel}
              items={meters}
              index={m}
              onPick={setM}
              srcFor={meterSrc}
            />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={meters[m].name}
            src={meterSrc(meters[m].name)}
            alt={`The ${meters[m].name} meter.`}
            width={730}
            height={440}
            loading="lazy"
            decoding="async"
            className="mt-5 h-auto w-full max-w-[460px] rounded-[10px]"
          />
        </div>
      </div>
    </div>
  );
}
