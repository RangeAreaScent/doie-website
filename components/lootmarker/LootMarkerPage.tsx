import Link from "next/link";
import type { CSSProperties } from "react";
import { company } from "../../content/company";
import { Kicker } from "../snap/Kicker";
import { LootMarkerGallery } from "./gallery";
import { HAS_SHOTS } from "./shots";
import { FlipCard, Story } from "./interactive";
import { MiniCards, PrintSheets } from "./objects";
import { APP_STORE_URL, COPY, NAME, hrefFor, type Lang } from "../../content/lootmarker-copy";

// moa63: bespoke product page (like /wren), served at moa63.doie.cc
// via a middleware host rewrite onto /moa63. Monochrome brand: the accent
// stays ink so the collection reads black-on-paper. The page follows a story
// (notice it, keep it, years later, hold it) rather than the shared Snap
// template, so it uses its own layout.
const brand = {
  "--color-accent": "#0a0a0a",
  "--color-accent-deep": "#0a0a0a",
} as CSSProperties;

function LootMark({ size = 28 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/moa63/lootmarker-icon.png"
      alt=""
      width={size}
      height={size}
      className="shrink-0"
      style={{ width: size, height: size }}
    />
  );
}

const linkCls =
  "inline-block border-b border-current pb-0.5 font-mono text-[12px] uppercase tracking-[0.08em] transition hover:opacity-70";

export function LootMarkerPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const home = hrefFor(lang);
  const soon = !APP_STORE_URL;
  return (
    <main lang={lang} className="min-h-screen" style={brand}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: c.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* Nav */}
      <header className="sticky top-0 z-50 bg-[var(--color-paper)]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href={home} className="flex items-center gap-2.5">
            <LootMark />
            <span className="text-[15px] font-medium tracking-tight">{NAME}</span>
          </Link>
          <a
            href="#download"
            className="rounded-full border border-[var(--color-ink)] px-4 py-1.5 font-mono text-[12px] uppercase tracking-[0.1em] transition hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
          >
            {soon ? c.navSoon : c.navDownload}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pt-14 pb-24 sm:pt-20 sm:pb-32">
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Kicker>{c.heroKicker}</Kicker>
            <h1 className="mt-7 text-[56px] font-medium leading-[0.98] tracking-[-0.03em] sm:text-[84px] lg:text-[100px]">
              {c.heroTitleA}
              <br />
              {c.heroTitleB}
            </h1>
            <p className="mt-9 max-w-[30rem] text-[18px] leading-[1.6] text-[var(--color-ink-soft)] sm:text-[20px]">
              {c.heroSub}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#download"
                className="inline-flex items-center rounded-full bg-[var(--color-ink)] px-6 py-3 code-mono text-[13px] uppercase tracking-[0.08em] text-[var(--color-paper)] transition hover:brightness-125"
              >
                {soon ? c.ctaSoon : c.ctaDownload}
              </a>
              <a
                href="#story"
                className="inline-flex items-center rounded-full border border-[var(--color-line)] px-6 py-3 code-mono text-[13px] uppercase tracking-[0.08em] text-[var(--color-ink-soft)] transition hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
              >
                {c.ctaStory}
              </a>
            </div>
            <p className="mt-8 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-soft)]">
              {c.heroFacts.map((f) => (
                <span key={f}>{f}</span>
              ))}
            </p>
          </div>

          <figure className="m-0 flex flex-col items-center">
            <FlipCard
              front={c.stageLabels[1]}
              back={c.stageLabels[2]}
              toBack={c.flipToBack}
              toFront={c.flipToFront}
            />
            <figcaption className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-soft)]">
              <span className="block text-[var(--color-ink)]">{c.flipHint}</span>
              <span className="mt-1 block">{c.heroCaption}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* The moment */}
      <section id="story" className="bg-[var(--color-paper-soft)] px-6 pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <Kicker>{c.storyKicker}</Kicker>
            <h2 className="mt-6 text-[34px] font-medium leading-[1.08] tracking-[-0.025em] sm:text-[52px]">
              {c.storyTitle}
            </h2>
          </div>
          <Story steps={c.steps} labels={c.stageLabels} />
        </div>
      </section>

      {/* Years later */}
      <section className="bg-[var(--color-ink)] px-6 py-28 text-[var(--color-paper)] sm:py-40">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] opacity-70">
              <span className="inline-block h-2 w-2 bg-[var(--color-paper)]" />
              {c.timeKicker}
            </div>
            <h2 className="mt-6 text-[40px] font-medium leading-[1.05] tracking-[-0.025em] sm:text-[64px]">
              {c.timeTitle}
            </h2>
            <p className="mt-8 text-[17px] leading-[1.65] opacity-75">{c.timeBody}</p>
          </div>

          <div className="mt-16 grid gap-12 sm:mt-24 lg:grid-cols-[1fr_1.4fr_2fr] lg:items-end lg:gap-10">
            {c.timeCols.map((col, i) => (
              <div key={col.when}>
                <MiniCards count={col.count} cols={[3, 6, 12][i]} pick={[4, 14, 61][i]} />
                <div className="mt-5 flex items-baseline justify-between gap-4 font-mono text-[12px] uppercase tracking-[0.12em]">
                  <span>{col.when}</span>
                  <span className="opacity-60">{col.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-3 sm:mt-24 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-[22px] font-medium leading-[1.3] tracking-[-0.01em] sm:text-[28px]">
              {c.timeClosing}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] opacity-55">
              {c.timeNote}
            </p>
          </div>
        </div>
      </section>

      {/* In your hands */}
      <section id="out" className="px-6 py-28 sm:py-40">
        <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <Kicker>{c.holdKicker}</Kicker>
            <h2 className="mt-6 text-[34px] font-medium leading-[1.08] tracking-[-0.025em] sm:text-[52px]">
              {c.holdTitle}
            </h2>
            <p className="mt-8 max-w-lg text-[17px] leading-[1.65] text-[var(--color-ink-soft)]">
              {c.holdBody}
            </p>
            <ul className="mt-12 max-w-lg border-t border-[var(--color-line)]">
              {c.holdItems.map((item) => (
                <li
                  key={item.t}
                  className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-[var(--color-line)] py-4"
                >
                  <h3 className="text-[16px] font-medium tracking-tight">{item.t}</h3>
                  <span
                    className={`code-mono text-[10px] uppercase tracking-[0.12em] ${
                      item.tier === "Free"
                        ? "text-[var(--color-ink)]"
                        : "text-[var(--color-ink-soft)]"
                    }`}
                  >
                    {item.tier}
                  </span>
                  <p className="col-span-2 text-[14px] leading-[1.55] text-[var(--color-ink-soft)]">
                    {item.b}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:pt-6">
            <div className="bg-[var(--color-paper-soft)] p-8 sm:p-12">
              <PrintSheets />
            </div>
            <p className="mt-6 max-w-md text-[13px] leading-[1.6] text-[var(--color-ink-soft)]">
              {c.holdSheetNote}
            </p>
          </div>
        </div>
      </section>

      {/* Product shots: shown once real screenshots are listed in shots.ts */}
      {HAS_SHOTS && (
        <section className="bg-[var(--color-paper-soft)] px-6 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl">
                <Kicker>{c.appKicker}</Kicker>
                <h2 className="mt-5 text-[28px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[36px]">
                  {c.appTitle}
                </h2>
              </div>
              <p className="max-w-xs text-[14px] leading-[1.55] text-[var(--color-ink-soft)]">
                {c.appIntro}
              </p>
            </div>
            <LootMarkerGallery lang={lang} />
          </div>
        </section>
      )}

      {/* Yours alone */}
      <section className="bg-[var(--color-paper-soft)] px-6 py-28 sm:py-40">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Kicker>{c.privKicker}</Kicker>
          </div>
          <h2 className="mt-6 text-[34px] font-medium leading-[1.1] tracking-[-0.025em] sm:text-[52px]">
            {c.privTitle}
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-[16px] leading-[1.7] text-[var(--color-ink-soft)]">
            {c.privBody}
          </p>
          <Link href="/privacy" className={`mt-8 ${linkCls}`}>
            {c.privLink}
          </Link>
        </div>
      </section>

      {/* Free and Premium: one quiet box, centered */}
      <section id="plans" className="px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center">
            <Kicker>{c.planKicker}</Kicker>
          </div>
          <h2 className="mt-6 text-[28px] font-medium leading-[1.12] tracking-[-0.02em] sm:text-[36px]">
            {c.planTitle}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[16px] leading-[1.65] text-[var(--color-ink-soft)]">
            {c.planIntro}
          </p>

          <div className="mt-10 grid overflow-hidden rounded-[14px] border border-[var(--color-line)] text-left sm:grid-cols-2">
            {c.plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`p-6 sm:p-8 ${
                  i === 1
                    ? "border-t border-[var(--color-line)] bg-[var(--color-paper-soft)] sm:border-t-0 sm:border-l"
                    : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-mono text-[12px] uppercase tracking-[0.16em] text-[var(--color-ink-soft)]">
                    {plan.name}
                  </h3>
                  <span className="text-[20px] font-medium tracking-[-0.01em]">{plan.price}</span>
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-[var(--color-ink-soft)]">
                  {plan.blurb}
                </p>
                <ul className="mt-5 border-t border-[var(--color-line)]">
                  {plan.items.map((item) => (
                    <li
                      key={item}
                      className="border-b border-[var(--color-line)] py-2.5 text-[14px]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-xl text-[13px] leading-[1.6] text-[var(--color-ink-soft)]">
            {c.planNote}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[var(--color-paper-soft)] px-6 py-28 sm:py-32">
        <div className="mx-auto max-w-3xl">
          <Kicker>{c.faqKicker}</Kicker>
          <h2 className="mt-6 text-[32px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[44px]">
            {c.faqTitle}
          </h2>
          <div className="mt-10 border-t border-[var(--color-line)]">
            {c.faq.map((f) => (
              <details key={f.q} className="group border-b border-[var(--color-line)] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-medium tracking-tight">
                  {f.q}
                  <span
                    aria-hidden
                    className="code-mono text-[18px] transition group-open:rotate-45 motion-reduce:transition-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-[1.65] text-[var(--color-ink-soft)]">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <Link href="/support" className={`mt-8 ${linkCls}`}>
            {c.faqMore}
          </Link>
        </div>
      </section>

      {/* Why we made it */}
      <section className="px-6 py-28 sm:py-40">
        <div className="mx-auto max-w-2xl">
          <Kicker>{c.noteKicker}</Kicker>
          <div className="mt-8 space-y-6 text-[20px] leading-[1.6] tracking-[-0.005em] sm:text-[24px] sm:leading-[1.55]">
            {c.noteParas.map((para, i) => (
              <p key={i} className={i === 1 ? "" : "text-[var(--color-ink-soft)]"}>
                {para}
              </p>
            ))}
          </div>
          <p className="mt-10 font-mono text-[12px] uppercase tracking-[0.14em] text-[var(--color-ink-soft)]">
            {c.noteBy}
          </p>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="px-6 py-32 sm:py-44">
        <div className="mx-auto max-w-6xl text-center">
          <div className="flex justify-center">
            <Kicker>{c.dlKicker}</Kicker>
          </div>
          <h2 className="mx-auto mt-6 max-w-3xl text-[40px] font-medium leading-[1.04] tracking-[-0.03em] sm:text-[72px]">
            {c.dlTitle}
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-[17px] leading-[1.65] text-[var(--color-ink-soft)]">
            {c.dlBody}
          </p>
          <div className="mx-auto mt-12 grid max-w-lg gap-3 sm:grid-cols-2">
            {(() => {
              const inner = (
                <>
                  <div className="text-left">
                    <div className="code-mono text-[10px] uppercase tracking-[0.12em] opacity-70">
                      {c.dlDownloadLabel}
                    </div>
                    <div className="mt-1 text-[15px] font-medium">App Store</div>
                  </div>
                  <span className="code-mono text-[11px] uppercase tracking-[0.1em] opacity-70">
                    iOS
                  </span>
                </>
              );
              const cls =
                "flex items-center justify-between rounded-[14px] bg-[var(--color-ink)] px-5 py-4 text-[var(--color-paper)]";
              return APP_STORE_URL ? (
                <a href={APP_STORE_URL} className={`${cls} transition hover:brightness-125`}>
                  {inner}
                </a>
              ) : (
                <div className={cls}>{inner}</div>
              );
            })()}
            <div className="flex items-center justify-between rounded-[14px] border border-[var(--color-line)] px-5 py-4">
              <div className="text-left">
                <div className="code-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-soft)]">
                  {c.dlRequiresLabel}
                </div>
                <div className="mt-1 text-[15px] font-medium">{c.dlRequires}</div>
              </div>
              <span className="code-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-soft)]">
                {c.dlDevices}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--color-line)] px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2.5 text-center font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--color-ink-soft)]">
          <span className="flex items-center gap-2.5">
            <LootMark size={20} />
            <span className="text-[var(--color-ink)]">{NAME}</span>
            <span className="text-[var(--color-line)]">·</span>
            <span>{c.footerTagline}</span>
          </span>
          <span className="flex items-center gap-2.5">
            <span>© <a href={company.baseUrl} className="transition hover:text-[var(--color-ink)]">DOIE LLC</a></span>
            <span className="text-[var(--color-line)]">·</span>
            <Link href="/privacy" className="transition hover:text-[var(--color-ink)]">{c.footerPrivacy}</Link>
            <span className="text-[var(--color-line)]">·</span>
            <Link href="/support" className="transition hover:text-[var(--color-ink)]">{c.footerSupport}</Link>
            <span className="text-[var(--color-line)]">·</span>
            <a
              href={`mailto:${company.supportEmail}`}
              aria-label="Email support"
              className="inline-flex items-center transition hover:text-[var(--color-ink)]"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M4 7.5 L12 13 L20 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </span>
        </div>
      </footer>
    </main>
  );
}
