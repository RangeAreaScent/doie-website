import type { AppContent } from "../types";

// ICD Snap — standalone (medical coding). Rebuilt from the founder-reviewed
// brief at content-briefs/icd-snap.md (7-argument persuasive arc), in the
// measured tone calibrated on NIOSH. Numbers are the brief's verified figures:
// 98,403 ICD-10-CM codes, 74,879 billable, FY 2027 edition. Per the series
// rule, the brief's "backup" argument is replaced with a data-provenance card.
// Screens are the real app: Mac window captures and framed iPhone images in
// public/snap/icd-snap/creative/ (from the ICD Snap session's marketing assets).

export const icdSnap: AppContent = {
  slug: "icd-snap",
  name: "ICD Snap",
  category: "Medical",
  platforms: ["iOS", "macOS", "Windows"],
  minOS: "iOS 18+",
  targetUser:
    "Medical billers, coders, front-desk staff, medical assistants, and private-practice clinicians who pull ICD-10-CM codes many times a day",
  tagline: "Look up ICD-10-CM codes, keep the ones you use, and print them when you need to.",
  pricing: "Free · No ads · No account",

  hero: {
    badge: "FY 2027 ICD-10-CM",
    headline: { lead: "Every ICD-10-CM code,", accent: "offline." },
    subheadline:
      "Search 98,403 FY 2027 codes by name, abbreviation or code, copy one with a swipe, and keep the ones you use. Free, no ads, no account.",
    heroShot: "/snap/icd-snap/creative/hero-phone-102.webp",
    heroShotAlt:
      "ICD Snap on iPhone: search results for type 2 diabetes with a swipe-to-copy action on the second result, E11.42",
    desktopShot: "/snap/icd-snap/creative/hero-mac-105.webp",
    shotNote: "Shown in optional Premium themes.",
    ctaNote: "Free · No ads · No account · iPhone, iPad, Mac & Windows",
    downloadNote:
      "Windows: if SmartScreen shows a warning, choose More info, then Run anyway.",
  },

  trustBar: [
    "98,403 codes",
    "74,879 billable",
    "FY 2027, effective Oct 1, 2026",
    "Works offline",
    "No ads, no account, no subscription",
  ],

  features: {
    eyebrow: "Why an app",
    heading: "A simpler way to look them up, and keep them.",
    intro:
      "Every ICD-10-CM code is already free to look up online. The app just makes it easier: search on your device, copy the code or its description in a tap, keep the few dozen you use, and export when you need to.",
    items: [
      {
        title: "Type T2DM. Get the code.",
        body: "Search by name, abbreviation or code, with or without the dot. Matches are highlighted as you type, and a swipe copies the code.",
        shots: [
          {
            src: "/snap/icd-snap/creative/t2dm-105.webp",
            alt: "ICD Snap on Mac: a T2DM search lists E11.9, Type 2 diabetes mellitus without complications, with the code detail beside it",
            width: 1400,
            height: 875,
          },
        ],
        note: "Peach Pink theme (optional Premium)",
      },
      {
        title: "Browse by heading.",
        body: "Open a category like E11 and go level by level, down to the billable code. Each group shows how many billable codes it holds.",
        shots: [
          {
            src: "/snap/icd-snap/creative/browse-102.webp",
            alt: "ICD Snap on iPhone: the E11 Type 2 diabetes mellitus heading with its groups, each showing how many billable codes it holds",
            width: 520,
            height: 1010,
          },
        ],
        note: "On iPhone, iPad, Mac and Windows",
      },
      {
        title: "Saved codes stay current.",
        body: "Every October the code set changes. If a code you saved was retired, ICD Snap marks it \"Not in FY 2027\" so you don't copy it by mistake. Changed descriptions and billable flags update on their own.",
        shots: [
          {
            src: "/snap/icd-snap/creative/saved-105.webp",
            alt: "ICD Snap on Mac in a dark theme: a Back Pain Workup collection with M54.50 selected",
            width: 1400,
            height: 875,
          },
        ],
        note: "Blueberry theme (optional Premium)",
      },
      {
        title: "Notes that stay with the code.",
        body: "Add private notes, star the codes you use, group them into your own lists, and export a list as PDF or CSV.",
        shots: [
          {
            src: "/snap/icd-snap/creative/notes-105.webp",
            alt: "ICD Snap on Mac: a favorites list with a private note on J45.909, unspecified asthma",
            width: 1400,
            height: 875,
          },
        ],
      },
      {
        title: "Free, private, and yours.",
        body: "No ads, no account, no subscription. Everything is stored on your device, and search works without a connection. An optional one-time Premium purchase adds color themes (and app icons on iPhone and iPad).",
        shots: [
          {
            src: "/snap/icd-snap/creative/theme-peach.webp",
            alt: "ICD Snap on iPhone in the Peach Pink theme, showing recent codes",
            width: 520,
            height: 1010,
          },
          {
            src: "/snap/icd-snap/creative/theme-sky-102.webp",
            alt: "ICD Snap on iPhone in the Sky Blue theme, showing a Diabetes Follow-up list",
            width: 520,
            height: 1010,
          },
        ],
        note: "Optional Premium Themes",
      },
    ],
    source: {
      title: "Straight from the source",
      body: "Every code comes from the CDC/NCHS ICD-10-CM release for FY 2027, effective October 1, 2026. It is U.S. public-domain data, used as published: 98,403 codes, 74,879 of them billable.",
      link: {
        label: "ICD-10-CM at the CDC",
        href: "https://www.cdc.gov/nchs/icd/icd-10-cm/index.html",
      },
    },
  },

  desktop: {
    eyebrow: "On every platform",
    heading: "Built for the keyboard.",
    intro:
      "Search, copy and add notes without leaving the keyboard. On Mac, \u2318K opens commands, \u2318F focuses search and \u2318C copies the code.",
    shots: [
      {
        src: "/snap/icd-snap/creative/keyboard-105.webp",
        alt: "ICD Snap on Mac in a dark theme with the command palette open over a favorites list",
        caption: "Command palette",
        note: "Deep Charcoal theme (optional Premium)",
      },
    ],
    points: [
      {
        title: "iPhone and iPad",
        body: "From the App Store, for iOS 18 or later. Search, copy with a swipe, and keep your lists.",
      },
      {
        title: "Mac",
        body: "From the Mac App Store, for macOS 13 or later, on Apple silicon and Intel.",
      },
      {
        title: "Windows",
        body: "A direct download. The installer is not code-signed yet, so SmartScreen may ask you to confirm.",
      },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    heading: "From a lookup to your own library.",
    steps: [
      {
        n: "01",
        title: "Type the diagnosis",
        body: "Open ICD Snap and start typing a diagnosis or a partial code; the matches come up as you type.",
      },
      {
        n: "02",
        title: "Tap to copy",
        body: "Tap the copy button and the code is on your clipboard, ready to paste.",
      },
      {
        n: "03",
        title: "Paste, or keep it",
        body: "Paste into your EHR and move on, or star the code into a collection so it's already there tomorrow.",
      },
    ],
  },

  dataStats: {
    heading: { lead: "The whole codebook,", accent: "on your iPhone, iPad, Mac or Windows PC." },
    body: "ICD Snap includes the complete 2027 ICD-10-CM dataset, searchable on the device. No subscription, no downloads.",
    stats: [
      { num: "98,403", label: "ICD-10-CM codes" },
      { num: "74,879", label: "Billable codes" },
      { num: "2027", label: "FY edition" },
      { num: "0", label: "Ads or trackers" },
    ],
  },

  faq: [
    {
      question: "Is ICD Snap really free?",
      answer:
        "Yes. The full app is free, with no ads and no account. Search, favorites, collections, notes, and export are free on every platform, with no limits. An optional one-time Premium purchase unlocks extra themes and app icons on iPhone and iPad, and extra themes on the desktop apps.",
    },
    {
      question: "Does it work without internet?",
      answer:
        "Completely. The entire ICD-10-CM 2027 dataset ships in the app; search, favorites, and collections all work offline — including in basements, planes, and rural clinics.",
    },
    {
      question: "What data do you collect?",
      answer:
        "None. No ads, no tracking, no analytics. Your favorites, collections and notes stay on your device. The only network use is Apple's purchase service for the optional Premium unlock (and, on Windows, checking a Premium license key if you enter one).",
    },
    {
      question: "When do the codes update?",
      answer:
        "ICD Snap is updated for each new fiscal year's code set, released each October. Saved codes that were retired are flagged.",
    },
    {
      question: "Is it on Mac and Windows too?",
      answer:
        "iPhone and iPad from the App Store. Mac comes through the Mac App Store. Windows is a direct download. Same data on every platform.",
    },
    {
      question: "Is this a substitute for clinical judgment?",
      answer:
        "No. ICD Snap is a code-lookup utility for trained billing and clinical staff; code selection still requires clinical and regulatory judgment.",
    },
  ],

  brand: {
    accent: "#C15F52",
    accentDeep: "#A34A3F",
    monogram: "ic",
    icon: "/apps/icd-snap.png",
  },

  downloads: [
    // One Universal Purchase id for iPhone, iPad and Mac. The direct DMG is retired.
    { platform: "iOS", channel: "app-store", url: "https://apps.apple.com/us/app/icd-snap-search-save-icd-10/id6801937357" },
    { platform: "macOS", channel: "mac-app-store", url: "https://apps.apple.com/us/app/icd-snap-search-save-icd-10/id6801937357" },
    // Built from the private source by the public ICD-Snap-releases repo.
    {
      platform: "Windows",
      channel: "direct",
      url: "https://github.com/RangeAreaScent/ICD-Snap-releases/releases/download/v1.0.5/ICD.Snap_1.0.5_x64-setup.exe",
    },
  ],

  // Same wording as the iOS About screen, so the page and the app match.
  attribution: [
    "ICD Snap is not affiliated with, endorsed by, or sponsored by the U.S. government, CDC, or NCHS.",
  ],

  seo: {
    title: "ICD Snap: Search & Save ICD-10 | Offline ICD-10-CM lookup",
    description:
      "Search all 98,403 FY 2027 ICD-10-CM codes offline on iPhone, iPad, Mac and Windows. Copy in one swipe, save favorites and lists, export PDF or CSV. Free, no ads, no account.",
    keywords: [
      "ICD-10",
      "ICD-10-CM",
      "medical billing",
      "ICD-10 lookup",
      "ICD-10 2027",
      "offline ICD-10",
      "ICD Snap",
    ],
    appleItunesAppId: "6801937357",
    ogImage: "/snap/icd-snap/creative/og-105.jpg",
    faqSchema: true,
  },
};
