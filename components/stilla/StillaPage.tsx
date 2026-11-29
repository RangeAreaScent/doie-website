import Image from "next/image";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import type { ReactNode } from "react";
import { company } from "../../content/company";
import { FirstLines } from "./FirstLines";
import { TryPage } from "./TryPage";
import { TypedHeadline } from "./TypedHeadline";

// Stilla Writer: a bespoke product page served at stilla.doie.cc via middleware.
// Direction (rounds 1 and 2, with the app session, at Ryan's request): the
// page is the app. It scrolls through one day, Dawn to Night, each hour set
// full-bleed in the app's own atmosphere and fading into the next, with one
// feeling and one quiet fact per hour. Serif voice throughout, one column
// about the width of the app's writing column. Colors are the app's mesh
// colors (Settings.swift); every claim on the page is true of the app today.

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  display: "swap",
});

type Atmosphere = {
  /** top-left, top-right, center, bottom-left, bottom-right of the 3x3 mesh */
  tl: string;
  tr: string;
  c: string;
  bl: string;
  br: string;
  text: string;
};

const AT: Record<"dawn" | "mist" | "meadow" | "paper" | "ember" | "dusk", Atmosphere> = {
  dawn: { tl: "#FBE3D0", tr: "#F3C9D5", c: "#F6D3C2", bl: "#FFF1E0", br: "#F1CFC8", text: "#4A3A36" },
  mist: { tl: "#E6ECF2", tr: "#D4E0EA", c: "#DFE8F0", bl: "#EDF1F5", br: "#D6E2EC", text: "#2F3A45" },
  meadow: { tl: "#E6EFD9", tr: "#D3E5C8", c: "#E0EDD2", bl: "#F0F4E3", br: "#D6E7CC", text: "#33402F" },
  paper: { tl: "#F7F2E8", tr: "#F3EEE2", c: "#F4EFE4", bl: "#F5F0E5", br: "#F1ECE0", text: "#2B2A28" },
  ember: { tl: "#241410", tr: "#6B341C", c: "#462519", bl: "#1D100D", br: "#4A2618", text: "#F0E0D0" },
  dusk: { tl: "#1B1840", tr: "#5A3A7E", c: "#35276E", bl: "#15163A", br: "#432C6B", text: "#E6E0F5" },
};

// The hero's light grey is not one of the app's nine colors: a neutral grey for
// the quiet before the day starts (Ryan, 2026-11-29: lighter than charcoal).
const STILL: Atmosphere = { tl: "#E6E7E9", tr: "#CDD0D4", c: "#D9DBDE", bl: "#ECEDEE", br: "#C8CCD1", text: "#2B2E33" };

function mesh(a: Atmosphere) {
  return [
    `radial-gradient(60% 55% at 0% 0%, ${a.tl} 0%, transparent 70%)`,
    `radial-gradient(60% 55% at 100% 0%, ${a.tr} 0%, transparent 70%)`,
    `radial-gradient(60% 55% at 0% 100%, ${a.bl} 0%, transparent 70%)`,
    `radial-gradient(60% 55% at 100% 100%, ${a.br} 0%, transparent 70%)`,
    `linear-gradient(${a.c}, ${a.c})`,
  ].join(", ");
}

/** Halfway between two atmospheres' centers: where one hour hands over to the next. */
function seam(a: Atmosphere, b: Atmosphere) {
  const ch = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const mix = [0, 1, 2].map((i) => Math.round((ch(a.c, i) + ch(b.c, i)) / 2));
  return `#${mix.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** A plain hand-over: this hour fading into the shared seam color at the edge. */
function handover(a: Atmosphere, b: Atmosphere) {
  return `transparent, ${seam(a, b)}`;
}

/** Soft hand-over at a section edge. `stops` run from the section's interior
    (transparent) to the edge, where both neighbors meet on the same color. */
function Fade({ stops, edge }: { stops: string; edge: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 h-[120px] sm:h-[200px] ${edge === "top" ? "top-0" : "bottom-0"}`}
      style={{
        background: `linear-gradient(to ${edge === "top" ? "top" : "bottom"}, ${stops})`,
      }}
    />
  );
}

function HourLabel({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[16px] italic opacity-85">
      <span aria-hidden className="inline-block h-px w-7 bg-current opacity-50" />
      {children}
    </p>
  );
}

/** One hour of the day: full-bleed atmosphere, centered writing column. */
function Hour({
  at,
  fadeTop,
  fadeBottom,
  label,
  title,
  quiet = false,
  lead,
  children,
  visual,
}: {
  at: Atmosphere;
  /** Gradient stops for the hand-over at the top / bottom edge (see Fade). */
  fadeTop?: string;
  fadeBottom?: string;
  label: string;
  title: string;
  /** Smaller heading, for an hour whose centerpiece comes first. */
  quiet?: boolean;
  /** Shown before the label, as the section's centerpiece. */
  lead?: ReactNode;
  children: ReactNode;
  visual?: ReactNode;
}) {
  return (
    <section
      className="stilla-drift relative px-6 py-32 sm:py-48"
      style={{ backgroundImage: mesh(at), color: at.text }}
    >
      {fadeTop && <Fade stops={fadeTop} edge="top" />}
      {fadeBottom && <Fade stops={fadeBottom} edge="bottom" />}
      <div className="relative">
        {lead && <div className="mx-auto mb-20 max-w-[820px]">{lead}</div>}
        <div className="mx-auto max-w-[640px]">
          <HourLabel>{label}</HourLabel>
          <h2
            className={`mt-4 text-balance font-light tracking-[-0.01em] ${
              quiet
                ? "text-[clamp(26px,3.6vw,36px)] leading-[1.15] opacity-90"
                : "text-[clamp(34px,5.4vw,52px)] leading-[1.08]"
            }`}
          >
            {title}
          </h2>
          <div className="mt-8 space-y-5 text-pretty text-[19px] leading-[1.7] opacity-90 sm:text-[20px]">
            {children}
          </div>
        </div>
        {visual && <div className="mx-auto mt-16 max-w-5xl">{visual}</div>}
      </div>
    </section>
  );
}

// Two hand-overs get their own light instead of a plain mid-mix.
// Afternoon to Evening goes through golden hour: pale gold, then amber; they
// meet on the color halfway between the two.
const GOLDEN_HOUR = {
  meadow: "transparent, #E9CFA2 55%, #C1946B",
  ember: "transparent, #9A5A35 55%, #C1946B",
};
// Night to the close passes through Dawn's peach, so the page ends at the
// start of a new day.
const NEW_DAY = {
  dusk: "transparent, #7A4F72 45%, #F6D3C2",
  peach: "transparent, #F6D3C2",
};

// As the app's Library shows them: title, then day · hour · weather.
const PAGES = [
  { title: "Light on a field", meta: "Nov 17 · Dawn · Clear" },
  { title: "The Long Walk Home", meta: "Nov 16 · Evening · Rain" },
  { title: "A Letter I Won’t Send", meta: "Nov 12 · Night · Clear" },
];

const DETAILS = [
  "A typewriter line that stays in place while you write",
  "Nine colors that can follow the time of day, or your own photos",
  "Music and ambience you can layer, and a quiet key click",
  "A writing companion that nudges, suggests rewrites and reflects, with Apple Intelligence",
  "Titles and topic folders suggested by Apple Intelligence",
  "Plain Markdown files in iCloud Drive or a folder you choose",
  "Send to Obsidian, share, or copy as Markdown or formatted text",
];

export function StillaPage({ homeHref = "/" }: { homeHref?: string }) {
  const prefix = homeHref === "/" ? "" : homeHref;
  const hero = STILL;
  return (
    <main className={`${serif.className} min-h-screen`}>
      {/* Hero: before dawn, the hour you finally sit down. The page below the
          headline works: visitors can write in it. */}
      <section
        className="stilla-drift relative overflow-hidden px-6 pb-48 sm:pb-64"
        style={{ backgroundImage: mesh(hero), color: hero.text }}
      >
        <Fade stops={handover(STILL, AT.dawn)} edge="bottom" />
        <header className="relative mx-auto flex max-w-6xl items-center justify-between py-6">
          <Link href={homeHref} className="flex items-center gap-2.5">
            <Image
              src="/stilla/stilla-icon.png"
              alt=""
              width={30}
              height={30}
              quality={90}
              style={{ width: 30, height: 30 }}
            />
            <span className="text-[18px]">Stilla Writer</span>
          </Link>
          <Link href={`${prefix}/support`} className="text-[16px] italic opacity-80 hover:opacity-100">
            Support
          </Link>
        </header>

        <div className="relative mx-auto max-w-[680px] pt-8 sm:pt-10">
          <TypedHeadline
            text={"A quiet place\nto write."}
            className="text-[clamp(40px,5.6vw,68px)] font-light leading-[1.05] tracking-[-0.015em]"
          />
          <p className="mt-5 max-w-[540px] text-pretty text-[clamp(19px,2.2vw,22px)] italic leading-[1.55] opacity-85">
            For the hour when you finally sit down, and want nothing else in the
            room but the page.
          </p>
        </div>

        <div className="relative mt-8 sm:mt-10">
          <TryPage text={hero.text} light />
        </div>
        <p className="relative mx-auto mt-10 max-w-[680px] text-[16px] opacity-70">
          Coming to the Mac App Store
        </p>
      </section>

      <Hour at={AT.dawn} fadeTop={handover(STILL, AT.dawn)} fadeBottom={handover(AT.dawn, AT.mist)} label="Dawn" title="Begin anywhere." visual={<FirstLines />}>
        <p>
          A blank page can feel like a question you are not ready to answer.
          Stilla Writer leaves one faint line there for you, and it fades the
          moment you type.
        </p>
      </Hour>

      <Hour
        at={AT.mist}
        fadeTop={handover(AT.dawn, AT.mist)}
        fadeBottom={handover(AT.mist, AT.meadow)}
        label="Morning"
        title="Only the sentence you are writing."
        visual={
          <Image
            src="/stilla/morning-letter.png"
            alt="A letter in the Mist colors, Dear June, earlier lines faded back, the glass band holding the sentence being written"
            width={1600}
            height={1043}
            quality={90}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="h-auto w-full"
          />
        }
      >
        <p>
          The line you are on stays still, held in a soft band of glass.
          Everything you have already written steps back, so you stop rereading
          and keep going. In full screen, even the menu bar and the Dock step
          away.
        </p>
      </Hour>

      <Hour
        at={AT.meadow}
        fadeTop={handover(AT.mist, AT.meadow)}
        fadeBottom={GOLDEN_HOUR.meadow}
        label="Afternoon"
        title="Rain on the window, if you want it."
      >
        <p>
          Some days want music. Some want only the rain. Layer them, or keep
          the silence. A quiet key click follows your typing, and everything
          pauses the moment you look away.
        </p>
        <p className="pt-6 text-[clamp(20px,2.6vw,24px)] italic opacity-80">
          Soft piano, with rain on the window.
        </p>
      </Hour>

      <Hour
        at={AT.ember}
        fadeTop={GOLDEN_HOUR.ember}
        fadeBottom={handover(AT.ember, AT.dusk)}
        label="Evening"
        title="When you are stuck, it asks. It never writes for you."
        quiet
        lead={
          <p className="text-balance text-center text-[clamp(28px,4.6vw,48px)] font-light italic leading-[1.3]">
            What detail from yesterday stands out most to explore now?
          </p>
        }
      >
        <p>
          Ask for a nudge and one quiet question appears at the foot of the
          page: a prompt, not a paragraph. Your words stay yours. It runs on
          your Mac, with Apple Intelligence.
        </p>
      </Hour>

      <Hour
        // Dusk, as the app shows Night when its colors follow the time of day.
        at={AT.dusk}
        fadeTop={handover(AT.ember, AT.dusk)}
        fadeBottom={NEW_DAY.dusk}
        label="Night"
        title="Every page keeps its hour."
        visual={
          <>
            <ul className="mx-auto max-w-[640px] space-y-8 text-center">
              {PAGES.map((p) => (
                <li key={p.title}>
                  <p className="text-[clamp(24px,3.2vw,32px)] font-light italic leading-[1.25]">
                    {p.title}
                  </p>
                  <p className="mt-1.5 text-[15px] opacity-55">{p.meta}</p>
                </li>
              ))}
            </ul>
            {/* Interlude: what people write here. */}
            <p className="mx-auto mt-40 max-w-[560px] text-balance text-center text-[clamp(22px,3vw,28px)] font-light italic leading-[1.5] opacity-90">
              Journals. Letters you won&rsquo;t send. First drafts. The things you
              have not said out loud yet.
            </p>
          </>
        }
      >
        <p>
          Stilla Writer names each piece by its day, its hour and, if you like,
          the weather. Months later the folder reads like a quiet diary. Plain
          files in iCloud Drive or any folder you choose, yours to keep, to
          move, to send to Obsidian.
        </p>
      </Hour>

      {/* Close: Paper, the page at rest. */}
      <section
        className="relative px-6 pt-32 pb-16 sm:pt-48"
        style={{ backgroundImage: mesh(AT.paper), color: AT.paper.text }}
      >
        <Fade stops={NEW_DAY.peach} edge="top" />
        <div className="relative mx-auto max-w-[640px]">
          <h2 className="text-balance text-[clamp(34px,5.4vw,52px)] font-light leading-[1.08] tracking-[-0.01em]">
            What you write stays with you.
          </h2>
          <p className="mt-8 text-[20px] leading-[1.7]">
            No account. No ads. No tracking. We never see a word.
          </p>
          <Link
            href={`${prefix}/privacy`}
            className="mt-4 inline-block text-[17px] italic underline decoration-current/30 underline-offset-4 hover:decoration-current"
          >
            Read the privacy policy
          </Link>
          <p className="mt-12 text-[18px]">Coming to the Mac App Store.</p>
          <p className="mt-2 text-pretty text-[16px] leading-[1.6] opacity-70">
            Requires macOS 26 or later. Apple Intelligence features need a Mac
            that supports Apple Intelligence, with it turned on.
          </p>

          {/* Details: the one place for a plain list. */}
          <div className="mt-20 border-t border-current/15 pt-8">
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] opacity-60">Details</p>
            <ul className="mt-5 space-y-2.5 font-sans text-[15px] leading-[1.55] opacity-80">
              {DETAILS.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>

        <footer className="relative mx-auto mt-24 flex max-w-5xl flex-col items-center justify-between gap-4 border-t border-current/15 pt-8 text-[15px] opacity-75 sm:flex-row">
          <span className="text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <a href={company.baseUrl} className="hover:underline">
              {company.legalNameLong}
            </a>
          </span>
          <div className="flex gap-6 italic">
            <Link href={`${prefix}/privacy`} className="hover:underline">
              Privacy
            </Link>
            <Link href={`${prefix}/support`} className="hover:underline">
              Support
            </Link>
            <a href={`mailto:${company.supportEmail}`} className="hover:underline">
              Email
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
