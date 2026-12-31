import type { AppContent } from "../../content/types";
import { Kicker } from "./Kicker";

export function Features({ features }: { features: AppContent["features"] }) {
  return (
    <section id="features" className="border-b border-[var(--color-line)] px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <Kicker>{features.eyebrow}</Kicker>
          <h2 className="mt-5 text-[32px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
            {features.heading}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.55] text-[var(--color-ink-soft)]">
            {features.intro}
          </p>
        </div>

        {features.items.some((f) => f.shots?.length) ? (
          <div className="mt-14 border-t border-[var(--color-line)]">
            {features.items.map((f, i) => (
              <div
                key={f.title}
                className="grid items-center gap-8 border-b border-[var(--color-line)] py-12 lg:grid-cols-2 lg:gap-16 lg:py-16"
              >
                <div className={`min-w-0 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="code-mono text-[13px] text-[var(--color-accent)]">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-4 text-[26px] font-medium leading-[1.15] tracking-[-0.02em] sm:text-[32px]">
                    {f.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[16px] leading-[1.6] text-[var(--color-ink-soft)]">
                    {f.body}
                  </p>
                </div>
                <figure className={`min-w-0 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div
                    className={
                      f.shots && f.shots.length > 1
                        ? "mx-auto grid max-w-[480px] grid-cols-2 items-end gap-4"
                        : ""
                    }
                  >
                    {f.shots?.map((s) => (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        key={s.src}
                        src={s.src}
                        alt={s.alt}
                        width={s.width}
                        height={s.height}
                        loading="lazy"
                        className={
                          f.shots && f.shots.length > 1
                            ? "h-auto w-full"
                            : s.height > s.width
                              ? "mx-auto h-auto w-full max-w-[260px] drop-shadow-[0_14px_44px_rgba(0,0,0,0.13)]"
                              : "h-auto w-full drop-shadow-[0_14px_44px_rgba(0,0,0,0.13)]"
                        }
                      />
                    ))}
                  </div>
                  {f.note && (
                    <figcaption className="code-mono mt-4 text-center text-[12px] text-[var(--color-ink-soft)]">
                      {f.note}
                    </figcaption>
                  )}
                </figure>
              </div>
            ))}
          </div>
        ) : (
        <div className="mt-14 grid border-t border-l border-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((f, i) => (
            <div
              key={f.title}
              className="border-b border-r border-[var(--color-line)] p-7"
            >
              <div className="code-mono text-[13px] text-[var(--color-accent)]">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-4 text-[18px] font-medium tracking-tight">
                {f.title}
              </h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-[var(--color-ink-soft)]">
                {f.body}
              </p>
            </div>
          ))}
        </div>
        )}

        {features.source && (
          <div className="mt-10 border border-[var(--color-line)] p-7">
            <h3 className="text-[18px] font-medium tracking-tight">
              {features.source.title}
            </h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-[1.55] text-[var(--color-ink-soft)]">
              {features.source.body}
            </p>
            {features.source.link && (
              <a
                href={features.source.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--color-ink-soft)] underline decoration-[var(--color-line)] underline-offset-4 hover:text-[var(--color-ink)]"
              >
                {features.source.link.label} →
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
