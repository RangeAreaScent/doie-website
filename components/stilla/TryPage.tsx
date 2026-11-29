"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// A small working copy of the app's page for the hero: the visitor types in
// the glass band, Return sends the line up, and earlier lines fade back by
// distance while the band stays in place. Values match the app (EditorView,
// FirstLine). Nothing is sent or stored; it lives only in this tab.
const SEED = [
  "The field behind the house was copper at dawn.",
  "I want to stay with that light a little longer.",
];
const KEEP = 4;

// The app's four first lines; like the app, one per blank page (here, per
// visit). On narrow screens only the short three, so the line never has to
// wrap before anything is typed.
const FIRST_LINES = [
  "Begin anywhere.",
  "Write the first thing that comes to you.",
  "Nothing has to be good yet.",
  "Start with a single sentence.",
];
const SHORT_FIRST_LINES = FIRST_LINES.filter((l) => l.length < 32);

/** k = 1 for the line just above the band: 55%, 43%, 33%, then 26%. */
const fadeFor = (k: number) => Math.max(0.26, 0.55 * 0.78 ** (k - 1));

export function TryPage({ text, light = false }: { text: string; light?: boolean }) {
  const [lines, setLines] = useState<string[]>(SEED);
  const [mine, setMine] = useState<string[]>([]);
  const [current, setCurrent] = useState("");
  // Like the app, the first line goes for good at the first typed letter.
  const [started, setStarted] = useState(false);
  const [placeholder, setPlaceholder] = useState(FIRST_LINES[0]);
  // How many of the oldest kept lines no longer fit whole above the band.
  // They are made invisible (not removed), so measuring never changes layout.
  const [hidden, setHidden] = useState(0);
  const area = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const pool = window.matchMedia("(max-width: 480px)").matches ? SHORT_FIRST_LINES : FIRST_LINES;
    setPlaceholder(pool[Math.floor(Math.random() * pool.length)]);
  }, []);

  // Earlier lines wrap like the app's, so show only the ones that fit whole:
  // the top of the area always falls on a line boundary.
  useLayoutEffect(() => {
    const el = area.current;
    if (!el) return;
    const measure = () => {
      const rows = Array.from(el.children) as HTMLElement[];
      let used = 0;
      let fit = 0;
      for (let i = rows.length - 1; i >= 0; i--) {
        used += rows[i].offsetHeight;
        if (used > el.clientHeight + 1) break;
        fit += 1;
      }
      setHidden(rows.length - fit);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [lines]);

  // The band grows with the line instead of cutting it off.
  useLayoutEffect(() => {
    const ta = field.current;
    if (!ta) return;
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
  }, [current, placeholder]);

  const typed = mine.length > 0 || current.length > 0;
  // Words the visitor wrote, like the app's word count.
  const words = [...mine, current].join(" ").split(/\s+/).filter(Boolean).length;

  return (
    <div className="mx-auto max-w-[640px]">
      {/* Earlier lines: a fixed area of three rows, newest at the bottom, so
          the band never moves. */}
      <div
        ref={area}
        aria-hidden
        className="flex h-[4.8em] flex-col justify-end overflow-hidden text-[clamp(17px,2.2vw,20px)] leading-[1.6] [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.55),black_60%)]"
      >
        {lines.map((l, i) => (
          <p
            key={`${i}-${l}`}
            className="px-6 sm:px-8"
            style={{ opacity: fadeFor(lines.length - i), visibility: i < hidden ? "hidden" : undefined }}
          >
            {l}
          </p>
        ))}
      </div>

      <label
        className={`mt-3 block rounded-[14px] border px-6 py-4 backdrop-blur-sm sm:px-8 ${
          light
            ? "border-white/70 bg-white/45 shadow-[0_10px_34px_-16px_rgba(30,34,40,0.35)]"
            : "border-white/15 bg-white/[0.07] shadow-[0_10px_40px_-16px_rgba(0,0,0,0.6)]"
        }`}
      >
        <textarea
          ref={field}
          aria-label="Try writing a line"
          rows={1}
          value={current}
          onChange={(e) => {
            setCurrent(e.target.value.replace(/\n/g, ""));
            if (e.target.value) setStarted(true);
          }}
          onKeyDown={(e) => {
            if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
            e.preventDefault();
            if (!current.trim()) return;
            setLines((l) => [...l, current.trim()].slice(-KEEP));
            setMine((m) => [...m, current.trim()]);
            setCurrent("");
          }}
          maxLength={140}
          placeholder={started ? "" : placeholder}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="next"
          className="block w-full resize-none overflow-hidden bg-transparent text-[clamp(18px,2.4vw,22px)] leading-[1.5] outline-none placeholder:text-[color:var(--ph)]"
          // Placeholder at 38% of the text color, like the app's first line.
          style={{ caretColor: text, color: text, ["--ph" as string]: `${text}61` }}
        />
      </label>

      <p className="mt-4 px-6 text-[15px] italic opacity-75 sm:px-8">
        {typed ? `${words} ${words === 1 ? "word" : "words"}` : "Try it. Type a line, then press Return. Nothing leaves this page."}
      </p>
    </div>
  );
}
