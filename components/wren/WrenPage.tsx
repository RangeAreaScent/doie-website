import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { company } from "../../content/company";
import { Kicker } from "../snap/Kicker";
import { DownloadButtons } from "../snap/DownloadButtons";
import type { Download } from "../../content/types";
import { LangSwitch } from "./LangSwitch";
import { COPY, LOCALES, hrefFor, type Lang } from "../../content/wren-copy";

// Wren Words: a bespoke product page (not a /snap/ reference app), rendered by
// /wren (en) and /wren/<lang> for the six translations. All prose comes from
// COPY[lang] in content/wren-copy.ts. Monochrome by intent: the accent is ink.

// One Universal Purchase listing covers iPhone, iPad and Mac.
const APP_STORE_URL = "https://apps.apple.com/us/app/wren-words-language-notes/id6820105194";
const DOWNLOADS: Download[] = [
  { platform: "iOS", channel: "app-store", url: APP_STORE_URL },
  { platform: "macOS", channel: "mac-app-store", url: APP_STORE_URL },
];

// Real 1.0 screens in public/wren/screenshots/<en|ko|es>/. To move to a new app
// version, replace the files in place. Other languages show the English set.
const shot = (lang: Lang, name: string) =>
  `/wren/screenshots/${lang === "ko" || lang === "es" ? lang : "en"}/${name}.webp`;
const FEATURE_SHOTS = ["phone-keep", "phone-review", "phone-sentences", "phone-chat", "phone-today"];

// The app marks every learning language except these two as beta.
const CHECKED: Lang[] = ["en", "ko"];

const brand = {
  "--color-accent": "#0a0a0a",
  "--color-accent-deep": "#0a0a0a",
} as CSSProperties;

/* The real Wren app icon (hand-drawn wren + "wren" placard), rounded like a
   macOS app tile with a hairline edge so the light icon reads on white. */
function WrenMark({ size = 28 }: { size?: number }) {
  return (
    <Image
      src="/wren/wren-icon.png"
      alt="Wren"
      width={size}
      height={size}
      quality={90}
      className="rounded-[6px] border border-[var(--color-line)]"
      style={{ width: size, height: size }}
    />
  );
}

function SectionHeader({
  kicker,
  title,
  intro,
}: {
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <Kicker>{kicker}</Kicker>
      <h2 className="mt-5 text-balance text-[30px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[40px]">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-[16px] leading-[1.6] text-[var(--color-ink-soft)]">
          {intro}
        </p>
      )}
    </div>
  );
}

export function WrenPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const home = hrefFor(lang);
  return (
    // Root <html> is lang="en" site-wide; mark this subtree so translated
    // content is announced in the right language (nearest lang wins).
    <main lang={lang} className={`min-h-screen ${lang === "ko" ? "break-keep" : ""}`} style={brand}>
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-[var(--color-paper)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href={home} className="flex items-center gap-2.5">
            <WrenMark />
            <span className="whitespace-nowrap text-[15px] font-medium tracking-tight">Wren Words</span>
          </Link>
          <div className="flex items-center gap-4 sm:gap-5">
            <LangSwitch lang={lang} />
            <a
              href="#download"
              className="whitespace-nowrap rounded-md border border-[var(--color-ink)] px-3.5 py-1.5 font-mono text-[12px] uppercase tracking-[0.1em] transition hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]"
            >
              {c.navDownload}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="overflow-hidden border-b border-[var(--color-line)] px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
          <div>
            <Kicker>{c.heroKicker}</Kicker>
            <h1 className="mt-6 text-balance text-[38px] font-medium leading-[1.08] tracking-[-0.02em] sm:text-[52px]">
              {c.heroTitleA}
              <br />
              {c.heroTitleB}
            </h1>
            <p className="mt-7 max-w-md text-[18px] leading-[1.55] text-[var(--color-ink-soft)]">
              {c.heroSub}
            </p>
            <div className="mt-9">
              <DownloadButtons downloads={DOWNLOADS} />
            </div>
          </div>
          <div className="relative pb-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shot(lang, "mac-keep")}
              alt={`Wren Words, Mac: ${c.features[0].t}`}
              width={1600}
              height={1000}
              className="h-auto w-[94%] drop-shadow-[0_10px_34px_rgba(0,0,0,0.16)]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shot(lang, "phone-today")}
              alt={`Wren Words, iPhone: ${c.features[4].t}`}
              width={620}
              height={1201}
              className="absolute -bottom-6 right-0 h-auto w-[30%]"
            />
          </div>
        </div>
      </section>

      {/* Spec strip */}
      <section className="border-b border-[var(--color-line)] bg-[var(--color-paper-soft)] px-6 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-soft)] sm:justify-between">
          {c.spec.map((s, i, arr) => (
            <span key={s} className="flex items-center gap-3">
              {s}
              {i < arr.length - 1 && (
                <span className="hidden text-[var(--color-line)] sm:inline">/</span>
              )}
            </span>
          ))}
        </div>
      </section>

      {/* Features, each with its real screen */}
      <section className="px-6 pt-24 sm:pt-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader kicker={c.featKicker} title={c.featTitle} />
          <div className="mt-12 border-t border-[var(--color-line)]">
            {c.features.map((f, i) => (
              <div
                key={f.t}
                className="grid items-center gap-8 border-b border-[var(--color-line)] py-14 last:border-b-0 sm:grid-cols-2 sm:gap-14"
              >
                <div className={i % 2 ? "sm:order-2" : ""}>
                  <div className="code-mono text-[13px]">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="mt-3 text-[24px] font-medium leading-[1.2] tracking-[-0.01em] sm:text-[30px]">
                    {f.t}
                  </h3>
                  <p className="mt-4 max-w-md text-[16px] leading-[1.6] text-[var(--color-ink-soft)]">
                    {f.b}
                  </p>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot(lang, FEATURE_SHOTS[i])}
                  alt={`Wren Words: ${f.t}`}
                  width={620}
                  height={1201}
                  loading="lazy"
                  className="mx-auto h-auto w-full max-w-[290px]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mac */}
      <section className="border-y border-[var(--color-line)] bg-[var(--color-paper-soft)] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader kicker={c.macKicker} title={c.macTitle} intro={c.macBody} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shot(lang, "mac-chat")}
            alt={`Wren Words, Mac: ${c.features[3].t}`}
            width={1600}
            height={1000}
            loading="lazy"
            className="mx-auto mt-12 h-auto w-full max-w-4xl drop-shadow-[0_10px_34px_rgba(0,0,0,0.14)]"
          />
        </div>
      </section>

      {/* Languages */}
      <section className="border-b border-[var(--color-line)] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader kicker={c.langKicker} title={c.langTitle} intro={c.langBody} />
          <ul className="mt-12 border-t border-[var(--color-line)] sm:columns-2 sm:gap-14">
            {[...LOCALES]
              .sort((a, b) => Number(CHECKED.includes(b.code)) - Number(CHECKED.includes(a.code)))
              .map((l) => (
                <li
                  key={l.code}
                  className="flex break-inside-avoid items-baseline justify-between border-b border-[var(--color-line)] py-4"
                >
                  <span lang={l.code} className="text-[18px] font-medium tracking-tight">
                    {l.label}
                  </span>
                  {!CHECKED.includes(l.code) && (
                    <span className="code-mono text-[11px] uppercase tracking-[0.1em] text-[var(--color-ink-soft)]">
                      {c.beta}
                    </span>
                  )}
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* AI connection */}
      <section className="border-b border-[var(--color-line)] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeader kicker={c.aiKicker} title={c.aiTitle} />
          <div className="mt-12 grid border-t border-l border-[var(--color-line)] sm:grid-cols-2">
            {c.aiCards.map((card) => (
              <div key={card.t} className="border-b border-r border-[var(--color-line)] p-8">
                <h3 className="text-[20px] font-medium tracking-tight">{card.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-[var(--color-ink-soft)]">
                  {card.b}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-[15px] leading-[1.6] text-[var(--color-ink-soft)]">{c.aiNote}</p>
        </div>
      </section>

      {/* Privacy and Plus */}
      <section className="border-b border-[var(--color-line)] px-6 py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:gap-14">
          <SectionHeader kicker={c.privKicker} title={c.privTitle} intro={c.privBody} />
          <SectionHeader kicker={c.plusKicker} title={c.plusTitle} intro={c.plusBody} />
        </div>
      </section>

      {/* Download */}
      <section id="download" className="border-b border-[var(--color-line)] px-6 py-24 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <Kicker>{c.navDownload}</Kicker>
          <h2 className="mt-5 max-w-2xl text-[30px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[42px]">
            {c.dlTitle}
          </h2>
          <div className="mt-9">
            <DownloadButtons downloads={DOWNLOADS} />
          </div>
          <p className="mt-5 text-[14px] text-[var(--color-ink-soft)]">{c.dlRequires}</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-14">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2.5 text-center font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--color-ink-soft)]">
          <span className="flex items-center gap-2.5">
            <WrenMark size={20} />
            <span className="text-[var(--color-ink)]">Wren Words</span>
          </span>
          <span className="flex items-center gap-2.5">
            {/* The privacy policy exists in English and Korean, support in English. */}
            <a href={lang === "ko" ? "/ko/privacy" : "/privacy"} className="transition hover:text-[var(--color-ink)]">
              {c.privacy}
            </a>
            <span className="text-[var(--color-line)]">·</span>
            <a href="/support" className="transition hover:text-[var(--color-ink)]">
              {c.support}
            </a>
          </span>
          <span className="flex items-center gap-2.5">
            <span>© <a href={company.baseUrl} className="transition hover:text-[var(--color-ink)]">DOIE LLC</a></span>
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
