// All marketing-page prose for the app (name in NAME below). English is the source; the scaffolding
// mirrors wren-copy so localizations can be added later by dropping in a new
// COPY[lang] entry. Product names + fixed technical terms (CoreML, U²-Net,
// OpenCV, iCloud, App Store, iOS) stay in English by design.

// The product name lives here and nowhere else. Rename it once and the landing
// page, the metadata, and the privacy and support pages all follow.
export const NAME = "moa63";

// Set to the App Store URL after release. While null the download card shows
// "Coming soon" instead of a link.
export const APP_STORE_URL: string | null = null;

// Numeric App Store id (the digits after "id" in the App Store URL). Once set,
// the page adds the Safari smart app banner (apple-itunes-app).
export const APPLE_APP_ID: string | null = null;

export type Lang = "en";

export const LANGS: Lang[] = ["en"];

// Loot Marker lives on its own subdomain, moa63.doie.cc. The host
// rewrite in middleware.ts maps subdomain-root requests onto the /moa63
// route tree. In-page links use the root-relative "/"; metadata URLs must be
// ABSOLUTE (metadataBase is https://doie.cc, so a relative path would resolve
// to the wrong host).
export const SITE = "https://moa63.doie.cc";

// Social preview image, 1200 × 630. Absolute, because metadataBase is
// https://doie.cc and a relative path would resolve to the wrong host.
export const OG_IMAGE = `${SITE}/moa63/og.png`;

export const LOCALES: { code: Lang; short: string; label: string; href: string }[] = [
  { code: "en", short: "EN", label: "English", href: "/" },
];

export function hrefFor(lang: Lang): string {
  return lang === "en" ? "/" : `/${lang}`;
}

export function canonicalFor(lang: Lang): string {
  return lang === "en" ? `${SITE}/` : `${SITE}/${lang}`;
}

export const ALTERNATES: Record<string, string> = Object.fromEntries(
  LOCALES.map((l) => [l.code, canonicalFor(l.code)]),
);

export type Card = { t: string; b: string };
export type Step = { label: string; t: string; b: string };
export type Out = { t: string; b: string; tier: "Free" | "Premium" };
export type Plan = { name: string; price: string; blurb: string; items: string[] };
export type Faq = { q: string; a: string };

export type LootMarkerCopy = {
  metaTitle: string;
  metaDescription: string;
  navDownload: string;
  navSoon: string;
  // hero
  heroKicker: string;
  heroTitleA: string;
  heroTitleB: string;
  heroSub: string;
  ctaDownload: string;
  ctaSoon: string;
  ctaStory: string;
  heroFacts: string[];
  flipToBack: string;
  flipToFront: string;
  flipHint: string;
  heroCaption: string;
  // the moment (scroll story)
  storyKicker: string;
  storyTitle: string;
  steps: Step[];
  stageLabels: string[];
  // years later
  timeKicker: string;
  timeTitle: string;
  timeBody: string;
  timeCols: { when: string; label: string; count: number }[];
  timeNote: string;
  timeClosing: string;
  // in your hands
  holdKicker: string;
  holdTitle: string;
  holdBody: string;
  holdSheetNote: string;
  holdItems: Out[];
  // gallery (shown once real screenshots exist)
  appKicker: string;
  appTitle: string;
  appIntro: string;
  galMore: string;
  galCaptions: string[];
  // privacy
  privKicker: string;
  privTitle: string;
  privBody: string;
  privLink: string;
  // free / premium
  planKicker: string;
  planTitle: string;
  planIntro: string;
  plans: Plan[];
  planNote: string;
  // faq
  faqKicker: string;
  faqTitle: string;
  faqMore: string;
  faq: Faq[];
  // why we made it
  noteKicker: string;
  noteParas: string[];
  noteBy: string;
  // download / close
  dlKicker: string;
  dlTitle: string;
  dlBody: string;
  dlDownloadLabel: string;
  dlRequiresLabel: string;
  dlRequires: string;
  dlDevices: string;
  // footer
  footerTagline: string;
  footerPrivacy: string;
  footerSupport: string;
};

const en: LootMarkerCopy = {
  metaTitle: `${NAME}: collect anything`,
  metaDescription: `Some things you can't take home. Photograph them and ${NAME} makes a card that remembers where and when. Print it at standard trading-card size. No account.`,

  navDownload: "Download",
  navSoon: "Coming soon",

  heroKicker: "Collect anything · iOS",
  heroTitleA: "Collect",
  heroTitleB: "anything.",
  heroSub:
    "A sign on a fence. A plate in a parking lot. A ticket you almost threw away. Photograph it, and it becomes a card that remembers where and when.",
  ctaDownload: "Get the app",
  ctaSoon: "Coming soon",
  ctaStory: "See how it goes",
  heroFacts: ["iOS 27+", "No account", "Free for 100 cards"],
  flipToBack: "Turn the card over",
  flipToFront: "Show the front of the card",
  flipHint: "Turn it over",
  heroCaption: "Illustration · standard trading-card size, shown to scale",

  storyKicker: "The moment",
  storyTitle: "You can't take it home. You can keep it.",
  steps: [
    {
      label: "01 · You notice it",
      t: "A sign, leaning on a fence.",
      b: "You can't carry it off, so you take a photograph. Point, tap. That's all you do.",
    },
    {
      label: "02 · It becomes a card",
      t: "Lifted out of the picture.",
      b: "A model on your phone separates the subject from its background. Flat things like signs and tickets are straightened too. What's left is a card in the standard trading-card size, 2.5 × 3.5 in.",
    },
    {
      label: "03 · It remembers",
      t: "The back keeps the day.",
      b: "A map of where you stood, the date, a category, and a note in your own words. Location is optional, and the app works without it. Maps and place names come from Apple Maps.",
    },
  ],
  stageLabels: [
    "A photograph of a diamond sign leaning on a fence, tilted, with a patterned background.",
    "The same sign, cut out, upright, on the front of a card with a title, a place and a date.",
    "The back of the card, with a map and a pin above a handwritten-style note.",
  ],

  timeKicker: "Years later",
  timeTitle: "Give it a few years.",
  timeBody:
    "A camera roll keeps rectangles in a long scroll and forgets what you were collecting. Here, cards gather into collections you named. Search keeps working with thousands of cards, a map shows where each one came from, and a daily magazine issue brings older finds back.",
  timeCols: [
    { when: "A month in", label: "9 cards", count: 9 },
    { when: "A year in", label: "36 cards", count: 36 },
    { when: "Years in", label: "100+ cards", count: 108 },
  ],
  timeNote: "Illustration. Card counts are examples.",
  timeClosing: "Every one still knows where it was found.",

  holdKicker: "In your hands",
  holdTitle: "A sheet is a page of your binder.",
  holdBody:
    "Cards are the standard trading-card size, 2.5 × 3.5 in (63.5 × 88.9 mm). Nine fit on an A4 or Letter sheet at true size, with crop marks, so one sheet is one binder page. Set your printer to 100%, cut on the marks, and slide them into sleeves.",
  holdSheetNote:
    "Set your printer to 100% (Actual size), not Fit to page. A size-test page lets you measure before you print a full sheet.",
  holdItems: [
    {
      t: "Print sheets",
      b: "A4 or Letter, nine cards a sheet at true size, with crop marks.",
      tier: "Premium",
    },
    {
      t: "4×6 photo prints",
      b: "Two cards on one 4×6 photo print.",
      tier: "Premium",
    },
    {
      t: "Magazine issue PDF",
      b: "Today's issue of your magazine, as a PDF.",
      tier: "Premium",
    },
    {
      t: "Back up everything",
      b: "One ZIP of your whole library. Restoring adds missing cards and never overwrites the ones you have.",
      tier: "Free",
    },
    {
      t: "Export as pictures",
      b: "Every card as its own picture, in one folder per collection, with an index of what each one says.",
      tier: "Free",
    },
    {
      t: "Save one card",
      b: "Save any card as a picture and share it from the share sheet.",
      tier: "Free",
    },
  ],

  appKicker: "The app",
  appTitle: "Point, tap, and it's yours.",
  appIntro:
    "Every shot is cut out, given a card, and filed in the collection you're working on.",
  galMore: "More shots soon",
  galCaptions: [
    "Collect anything.",
    "Point, tap, and it's cut out.",
    "Every find remembers where and when.",
    "A new issue, every day.",
    "Thousands of cards, still easy to find.",
    "Print it at true trading-card size.",
  ],

  privKicker: "Yours alone",
  privTitle: "What catches your eye is your own business.",
  privBody:
    "Cut-outs run on your device with a bundled model, so no server of ours ever sees your photos. There is no account, no analytics and no ads. Maps and place names use Apple Maps, which means your device may send coordinates to Apple. Back up with one ZIP, or export every card as a picture, whenever you like.",
  privLink: "Read the privacy policy",

  planKicker: "Free and Premium",
  planTitle: "Your cards are never held hostage.",
  planIntro:
    "Backup, restore and picture export are free, at any size. Premium is a one-time purchase for scale and print. There is no subscription.",
  plans: [
    {
      name: "Free",
      price: "$0",
      blurb: "Everything you need to start, and to leave with your cards.",
      items: [
        "The first 100 cards",
        "Backup and restore",
        "Export as pictures",
        "One default card design",
      ],
    },
    {
      name: "Premium",
      price: "$4.99",
      blurb: "One time. For when the collection grows, or leaves the phone.",
      items: [
        "No card limit",
        "iCloud Sync",
        "Print sheets, A4 and Letter",
        "4×6 photo prints",
        "Magazine issue PDF",
        "More card styles",
      ],
    },
  ],
  planNote:
    "At 100 cards, everything you have stays viewable and exportable. Adding more cards asks for Premium.",

  faqKicker: "Questions",
  faqTitle: "Frequently asked.",
  faqMore: "More answers on the support page",
  faq: [
    {
      q: "Do I need an account?",
      a: `No. ${NAME} has no accounts, no analytics and no ads, and no server of its own.`,
    },
    {
      q: "Does it need an internet connection?",
      a: "Not to collect, cut out, or organize. Maps and place names use Apple Maps and need a connection.",
    },
    {
      q: "Do I have to allow location?",
      a: "No. Location only records where you found something. The app works fine without it, and if you allow it, the place is saved with the card on your phone. With iCloud Sync on, it is also saved automatically to your own private iCloud.",
    },
    {
      q: "How many cards are free?",
      a: "The first 100. Backup, restore and picture export stay free. Premium is a one-time purchase of $4.99 that removes the limit and adds iCloud Sync, print sheets, 4×6 photo prints, the magazine issue PDF and more card styles.",
    },
    {
      q: "Can I get my cards out of the app?",
      a: "Yes, for free. Back up everything as one ZIP, or export every card as its own picture, in folders by collection, with an index of what each card says.",
    },
    {
      q: "How do I print cards at the right size?",
      a: "Cards are the standard trading-card size, 2.5 × 3.5 in. In Premium, export a sheet for A4 or Letter, or a 4×6 photo. Set your printer to 100% or Actual size, not Fit to page. A size-test page lets you measure first.",
    },
    {
      q: "What do I need to run it?",
      a: "An iPhone or iPad with iOS 27 or later.",
    },
  ],

  noteKicker: "Why we made it",
  noteParas: [
    "We live in a flood of photographs. Quality isn't a problem, and neither is storage. What's harder to find is the feeling of collecting a moment as your own, whether it's an object, a person or a place.",
    "So we asked what a moment would look like in a familiar, standard shape: a card.",
    "One card can't explain a moment to everyone. But you know the story behind it, and you can keep it in order. We believe it can give back some of the feeling of collecting what you remember.",
  ],
  noteBy: "DOIE LLC",

  dlKicker: "Download",
  dlTitle: "Start with the next thing you notice.",
  dlBody: `${NAME} is free for your first hundred cards. A one-time $4.99 unlock removes the limit and adds print sheets. There is no subscription.`,
  dlDownloadLabel: "Coming soon",
  dlRequiresLabel: "Requires",
  dlRequires: "iOS 27+",
  dlDevices: "iPhone · iPad",

  footerTagline: "A collection of anything you notice",
  footerPrivacy: "Privacy",
  footerSupport: "Support",
};

export const COPY: Record<Lang, LootMarkerCopy> = { en };
