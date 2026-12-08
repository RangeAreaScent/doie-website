// Hand-built illustrations for the moa63 page. They are drawings, never
// presented as app screens. Near-monochrome, hairline, flat; every color reads
// through the shared CSS vars.
//
// Card proportions are the real ones: 2.5 × 3.5 in, 63.5 × 88.9 mm (CardSpec in
// the app), drawn in a 252 × 352 box. Sheet geometry mirrors the app's
// PrintLayout: A4 / Letter 3 × 3 with 2 mm gaps, 4×6 photo 2 × 1 landscape
// with a 6 mm gap.

import { useId, type ReactNode } from "react";

const LINE = "var(--color-line)";
const INK = "var(--color-ink)";
const SOFT = "var(--color-ink-soft)";
const ACCENT = "var(--color-accent)";
const PAPER = "var(--color-paper)";
const PAPER_SOFT = "var(--color-paper-soft)";

const CARD_W = 63.5;
const CARD_H = 88.9;

const MONO = "var(--font-mono)";

/* ─────────────────────────────────────────────────────────────────────────
   The example find: a diamond sign. Same drawing on the photograph, on the
   card front, so the eye follows one object through the story.
   ──────────────────────────────────────────────────────────────────────── */
function DiamondSign({ cx, cy, r, cut = false }: { cx: number; cy: number; r: number; cut?: boolean }) {
  const pts = (k: number) =>
    `${cx},${cy - r * k} ${cx + r * k},${cy} ${cx},${cy + r * k} ${cx - r * k},${cy}`;
  return (
    <g>
      {cut && (
        <polygon points={pts(1.14)} fill="none" stroke={INK} strokeWidth="1.2" strokeDasharray="3 4" strokeLinejoin="round" />
      )}
      <polygon points={pts(1)} fill={PAPER_SOFT} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <polygon points={pts(0.82)} fill="none" stroke={SOFT} strokeWidth="1.2" strokeLinejoin="round" />
      {/* a simple bend arrow, nothing readable */}
      <path
        d={`M${cx - r * 0.3} ${cy + r * 0.3} L${cx - r * 0.3} ${cy - r * 0.05} L${cx + r * 0.25} ${cy - r * 0.05}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M${cx + r * 0.12} ${cy - r * 0.22} L${cx + r * 0.3} ${cy - r * 0.05} L${cx + r * 0.12} ${cy + r * 0.12}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* The photograph, as shot: tilted, on a busy background. */
export function CardPhoto({ label }: { label: string }) {
  const clip = `lm-photo-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 252 352" className="h-full w-full" role="img" aria-label={label}>
      <rect x="1.5" y="1.5" width="249" height="349" rx="14" fill={PAPER} stroke={LINE} strokeWidth="1.5" />
      <clipPath id={clip}>
        <rect x="14" y="14" width="224" height="324" rx="2" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x="14" y="14" width="224" height="324" fill={PAPER_SOFT} />
        {/* fence */}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={i} x1={14 + i * 28} y1="14" x2={14 + i * 28} y2="338" stroke={LINE} strokeWidth="6" />
        ))}
        <line x1="14" y1="230" x2="238" y2="224" stroke={LINE} strokeWidth="5" />
        <line x1="14" y1="296" x2="238" y2="290" stroke={LINE} strokeWidth="5" />
        <g transform="rotate(-9 126 150)">
          <DiamondSign cx={126} cy={150} r={82} />
        </g>
      </g>
      {/* viewfinder ticks */}
      {[
        [26, 26, 26, 46], [26, 26, 46, 26],
        [226, 26, 226, 46], [226, 26, 206, 26],
        [26, 326, 26, 306], [26, 326, 46, 326],
        [226, 326, 226, 306], [226, 326, 206, 326],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="2" />
      ))}
    </svg>
  );
}

/* The card front: the cut-out floats on paper, then a title block. */
export function CardFront({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 252 352" className="h-full w-full" role="img" aria-label={label}>
      <rect x="1.5" y="1.5" width="249" height="349" rx="14" fill={PAPER} stroke={INK} strokeWidth="3" />
      <DiamondSign cx={126} cy={104} r={72} cut />
      <line x1="22" y1="214" x2="230" y2="214" stroke={LINE} strokeWidth="1.5" />
      <text x="22" y="244" fontFamily={MONO} fontSize="14" letterSpacing="1.6" fill={INK}>
        SIGN · No. 014
      </text>
      <text x="22" y="268" fontFamily={MONO} fontSize="12" letterSpacing="1.2" fill={SOFT}>
        SAVANNAH, GA
      </text>
      <text x="22" y="288" fontFamily={MONO} fontSize="12" letterSpacing="1.2" fill={SOFT}>
        TUE NOV 12 · 8:14 AM
      </text>
      <circle cx="224" cy="322" r="5" fill={ACCENT} />
    </svg>
  );
}

/* The card back: map on top (55%), note below (40%), like the app. */
export function CardBack({ label }: { label: string }) {
  const clip = `lm-back-${useId().replace(/:/g, "")}`;
  const w = 252;
  const h = 352;
  const mapH = h * 0.55;
  return (
    <svg viewBox="0 0 252 352" className="h-full w-full" role="img" aria-label={label}>
      <rect x="1.5" y="1.5" width="249" height="349" rx="14" fill={PAPER} stroke={INK} strokeWidth="3" />
      <clipPath id={clip}>
        <path d={`M1.5 15.5 Q1.5 1.5 15.5 1.5 L${w - 15.5} 1.5 Q${w - 1.5} 1.5 ${w - 1.5} 15.5 L${w - 1.5} ${mapH} L1.5 ${mapH} Z`} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect x="0" y="0" width={w} height={mapH} fill={PAPER_SOFT} />
        <path d={`M-4 ${mapH * 0.72} L${w * 0.46} ${mapH * 0.55} L${w + 4} ${mapH * 0.18}`} stroke={LINE} strokeWidth="11" fill="none" />
        <path d={`M${w * 0.3} -4 L${w * 0.5} ${mapH * 0.5} L${w * 0.42} ${mapH + 4}`} stroke={LINE} strokeWidth="9" fill="none" />
        <path d={`M-4 ${mapH * 0.3} L${w + 4} ${mapH * 0.9}`} stroke={LINE} strokeWidth="5" fill="none" />
        <path d={`M${w * 0.74} -4 L${w * 0.66} ${mapH + 4}`} stroke={LINE} strokeWidth="4" fill="none" />
      </g>
      <line x1="1.5" y1={mapH} x2={w - 1.5} y2={mapH} stroke={LINE} strokeWidth="1.5" />
      <rect x="1.5" y="1.5" width="249" height="349" rx="14" fill="none" stroke={INK} strokeWidth="3" />
      <circle cx="128" cy={mapH * 0.5} r="26" fill="none" stroke={ACCENT} strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="128" cy={mapH * 0.5} r="9" fill={ACCENT} />
      <text x="22" y={mapH + 34} fontFamily={MONO} fontSize="12" letterSpacing="1" fill={INK}>
        Leaning on the fence
      </text>
      <text x="22" y={mapH + 56} fontFamily={MONO} fontSize="12" letterSpacing="1" fill={INK}>
        behind the garage.
      </text>
      <text x="22" y={mapH + 78} fontFamily={MONO} fontSize="12" letterSpacing="1" fill={SOFT}>
        Third one this year.
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   A grid of small cards at true proportion, for the "years later" strip.
   One card in each grid is filled: the one you'd remember.
   ──────────────────────────────────────────────────────────────────────── */
export function MiniCards({ count, cols, pick }: { count: number; cols: number; pick: number }) {
  return (
    <div
      className="grid gap-[5px]"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      aria-hidden
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={`aspect-[63.5/88.9] rounded-[2px] border ${
            i === pick
              ? "border-[var(--color-paper)] bg-[var(--color-paper)]"
              : "border-[var(--color-paper)]/25 bg-[var(--color-paper)]/[0.05]"
          }`}
          style={i === pick ? undefined : { opacity: 0.55 + ((i * 7) % 5) * 0.11 }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   In your hands: the two print layouts the app produces, drawn in
   millimetres so the card slots are exactly 63.5 × 88.9.
   ──────────────────────────────────────────────────────────────────────── */
function Mono({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`code-mono text-[10px] uppercase tracking-[0.12em] ${className}`}>
      {children}
    </span>
  );
}

function Slot({ x, y, i }: { x: number; y: number; i: number }) {
  const r = 12;
  const cx = x + CARD_W / 2;
  const cy = y + 26;
  const shapes = [
    <polygon key="d" points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`} />,
    <rect key="p" x={cx - r} y={cy - r * 0.55} width={r * 2} height={r * 1.1} rx="1.2" />,
    <circle key="c" cx={cx} cy={cy} r={r} />,
  ];
  return (
    <g>
      <rect x={x} y={y} width={CARD_W} height={CARD_H} rx="3" fill={PAPER} stroke={SOFT} strokeWidth="0.35" />
      <g fill={PAPER_SOFT} stroke={SOFT} strokeWidth="0.5" strokeLinejoin="round">
        {shapes[i % shapes.length]}
      </g>
      <line x1={x + 6} y1={y + 56} x2={x + CARD_W - 6} y2={y + 56} stroke={LINE} strokeWidth="0.35" />
      <line x1={x + 6} y1={y + 64} x2={x + CARD_W - 24} y2={y + 64} stroke={SOFT} strokeWidth="0.35" />
      <line x1={x + 6} y1={y + 70} x2={x + CARD_W - 34} y2={y + 70} stroke={LINE} strokeWidth="0.35" />
    </g>
  );
}

export function PrintSheets() {
  const gap = 2;
  const blockW = 3 * CARD_W + 2 * gap; // 193
  const blockH = 3 * CARD_H + 2 * gap; // 268
  const mx = (210 - blockW) / 2;
  const my = (297 - blockH) / 2;
  const pgap = 6;
  const pw = 152.4;
  const ph = 101.6;
  const pbw = 2 * CARD_W + pgap;
  const pmx = (pw - pbw) / 2;
  const pmy = (ph - CARD_H) / 2;
  const tick = 2.5;
  const off = 1.5;
  return (
    <div className="flex w-full flex-wrap items-end gap-8">
      <figure className="m-0 w-[min(100%,260px)] shrink-0">
        <svg
          viewBox="0 0 210 297"
          className="h-auto w-full border border-[var(--color-line)]"
          role="img"
          aria-label="An A4 sheet with nine cards in a three by three grid and crop marks in the margin."
        >
          <rect width="210" height="297" fill={PAPER} />
          {Array.from({ length: 9 }).map((_, i) => (
            <Slot
              key={i}
              i={i}
              x={mx + (i % 3) * (CARD_W + gap)}
              y={my + Math.floor(i / 3) * (CARD_H + gap)}
            />
          ))}
          <g stroke={INK} strokeWidth="0.3">
            {[0, 1, 2].flatMap((c) => {
              const l = mx + c * (CARD_W + gap);
              const r = l + CARD_W;
              return [l, r].flatMap((xx, k) => [
                <line key={`t${c}${k}`} x1={xx} y1={my - off - tick} x2={xx} y2={my - off} />,
                <line key={`b${c}${k}`} x1={xx} y1={my + blockH + off} x2={xx} y2={my + blockH + off + tick} />,
              ]);
            })}
            {[0, 1, 2].flatMap((rw) => {
              const t = my + rw * (CARD_H + gap);
              const b = t + CARD_H;
              return [t, b].flatMap((yy, k) => [
                <line key={`l${rw}${k}`} x1={mx - off - tick} y1={yy} x2={mx - off} y2={yy} />,
                <line key={`r${rw}${k}`} x1={mx + blockW + off} y1={yy} x2={mx + blockW + off + tick} y2={yy} />,
              ]);
            })}
          </g>
        </svg>
        <figcaption className="mt-3">
          <Mono className="text-[var(--color-ink-soft)]">A4 · 9 cards · 100%</Mono>
        </figcaption>
      </figure>

      <figure className="m-0 w-[calc(min(100%,260px)*152.4/210)] shrink-0">
        <svg
          viewBox="0 0 152.4 101.6"
          className="h-auto w-full border border-[var(--color-line)]"
          role="img"
          aria-label="A 4 by 6 inch photo print, landscape, with two cards side by side."
        >
          <rect width={pw} height={ph} fill={PAPER} />
          <Slot i={0} x={pmx} y={pmy} />
          <Slot i={1} x={pmx + CARD_W + pgap} y={pmy} />
        </svg>
        <figcaption className="mt-3">
          <Mono className="text-[var(--color-ink-soft)]">4×6 photo · 2 cards</Mono>
        </figcaption>
      </figure>
    </div>
  );
}
