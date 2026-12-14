import type { AppContent } from "../types";

// Tax Law Snap — region-picker app. From content-briefs/tax-law-snap.md. Value
// prop is region-agnostic (shared shell); per-region coverage lives in the
// Regions section. Measured tone. backup → provenance; arg 7 → SupportBand.
// No sibling row (regions live inside). No screenshots yet → placeholder hero
// + copy-only desktop band.
// Renamed from Tax Snap (slug: tax-snap) 2026-09-22 — a redirect from the old
// slug is in next.config.mjs since the native iOS app's AppLinks.privacyPolicy
// and its live App Store Connect Privacy Policy URL both still hardcode the
// old /snap/tax-snap/privacy path.
// 2026-09-22: IRS Snap folded in as the US region (its standalone
// content/apps/irs-snap.ts is retired, redirected to this page).
// 1.3 (live 2026-12-13): six regions, all bundled in the app. Counts and
// current-to dates follow the iOS repo's
// app-store-metadata/ASC_COPY_1.3.md. Do not call the app free or official,
// and do not announce a Windows version yet.

// Licence notices, shared by the privacy page, the support page, and the
// footer. After each region label the text is copied word for word from the
// app (RegionCapabilities.licenceNotices and the US data source text). Do not
// edit the wording here; change it only when the app changes.
const ATTRIBUTION = [
  "United States: The Internal Revenue Code (26 USC) is sourced from uscode.house.gov, the Treasury Regulations (26 CFR) from ecfr.gov, and the IRS forms and publications index from irs.gov. All are in the public domain.",
  "United Kingdom: Contains public sector information licensed under the Open Government Licence v3.0. Licence: https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/",
  "Australia: Acts: licensed under CC BY 4.0. Based on content from the Federal Register of Legislation at 8 December 2026. For the latest information on Australian Government legislation please go to https://www.legislation.gov.au. Licence: https://creativecommons.org/licenses/by/4.0/",
  "Australia: ATO rulings, guidance, forms and rates: © Australian Taxation Office for the Commonwealth of Australia. You are free to copy, adapt, modify, transmit and distribute this material as you wish (but not in any way that suggests the ATO or the Commonwealth endorses you or any of your services or products).",
  "Ireland: Information provided courtesy of the Revenue Commissioners under a Creative Commons Attribution 4.0 International (CC BY 4.0) licence: https://creativecommons.org/licenses/by/4.0/",
  "Ireland: Value-Added Tax Consolidation Act 2010: © Houses of the Oireachtas, re-used under the Oireachtas (Open Data) PSI Licence (CC BY 4.0). Consolidated to 1 August 2026 by the Law Reform Commission. This is not the official text of the Act or an official restatement. https://www.oireachtas.ie/en/open-data/license/",
  "Ireland: Layout and formatting changed. Footnote marks and annotations removed.",
  "Canada: Contains information licensed under the Open Government Licence – Canada. Licence: https://open.canada.ca/en/open-government-licence-canada",
  "Canada: Acts and regulations are reproduced from the Justice Laws Website, as current there to: Income Tax Act, Canada Pension Plan and Income Tax Regulations November 12, 2026; Excise Tax Act October 29, 2026; Employment Insurance Act June 21, 2026. This is not the version the Department of Justice publishes. For the current law see https://laws-lois.justice.gc.ca.",
  "Canada: Rates are taken from Canada Revenue Agency pages and checked against Quebec Finance, British Columbia, Saskatchewan and Manitoba government pages. The Open Government Licence statement above does not cover them. Contains information from the Government of Manitoba, licensed under the OpenMB Information and Data Use License (Manitoba.ca/OpenMB).",
  "New Zealand: New Zealand Acts: there is no copyright in New Zealand legislation. Source: legislation.govt.nz (Parliamentary Counsel Office), as at the date shown on each section. This is a reproduction and may differ from the current law. Check https://www.legislation.govt.nz.",
  "New Zealand: Inland Revenue material: Crown copyright, Inland Revenue (New Zealand), licensed under the Creative Commons Attribution 4.0 International licence (https://creativecommons.org/licenses/by/4.0/). Source: https://www.taxtechnical.ird.govt.nz and https://www.ird.govt.nz, downloaded 9 December 2026. Text was converted to plain text for offline search, so layout and images differ from the originals. This app is independent of Inland Revenue and is not endorsed by it.",
  "Tax Law Snap is an independent app. It is not affiliated with or endorsed by the IRS, HMRC, the ATO, the Irish Revenue Commissioners, the Canada Revenue Agency, the Department of Justice Canada, or Inland Revenue (New Zealand).",
];

const ATTRIBUTION_LINKS = [
  { label: "uscode.house.gov", href: "https://uscode.house.gov" },
  { label: "ecfr.gov", href: "https://www.ecfr.gov" },
  { label: "irs.gov", href: "https://www.irs.gov" },
  { label: "legislation.gov.uk", href: "https://www.legislation.gov.uk" },
  { label: "gov.uk", href: "https://www.gov.uk" },
  { label: "Open Government Licence v3.0", href: "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/" },
  { label: "Federal Register of Legislation", href: "https://www.legislation.gov.au" },
  { label: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" },
  { label: "Oireachtas (Open Data) PSI Licence", href: "https://www.oireachtas.ie/en/open-data/license/" },
  { label: "Open Government Licence (Canada)", href: "https://open.canada.ca/en/open-government-licence-canada" },
  { label: "Justice Laws Website", href: "https://laws-lois.justice.gc.ca" },
  { label: "OpenMB Licence", href: "https://www.manitoba.ca/OpenMB" },
  { label: "legislation.govt.nz", href: "https://www.legislation.govt.nz" },
  { label: "Inland Revenue Tax Technical", href: "https://www.taxtechnical.ird.govt.nz" },
];

export const taxLawSnap: AppContent = {
  slug: "tax-law-snap",
  name: "Tax Law Snap",
  category: "Finance / Business",
  platforms: ["iOS", "macOS"],
  minOS: "iOS 18+",
  targetUser:
    "Accountants, tax advisers, tax agents, and tax attorneys who work from the source in the United States, the United Kingdom, Australia, Ireland, Canada, or New Zealand.",
  tagline: "Look up tax law, guidance, and rates for your jurisdiction, and keep the ones you use.",
  pricing: "One-time supporter unlock",

  hero: {
    badge: "US · UK · AU · IE · CA · NZ",
    headline: { lead: "Tax statutes, manuals, rulings, and rates,", accent: "for your jurisdiction." },
    subheadline:
      "Tax law, guidance, and rate tables for the jurisdiction you work in, searchable on your phone. Copy a citation in a tap, keep the sources you cite often, and export when you need to. No ads, no account.",
    heroShot: "/snap/tax-law-snap/screenshots/search.png",
    heroShotAlt:
      "Tax Law Snap on iPhone: a search for charitable contribution showing IRC sections, regulations, forms and publications with type badges.",
    ctaNote: "No ads · No account · No subscription · iPhone & Mac",
  },

  trustBar: [
    "6 jurisdictions in one app",
    "Per-region citations",
    "Works offline",
    "No ads, no account",
  ],

  features: {
    eyebrow: "Why an app",
    heading: "A simpler way to look them up, and keep them.",
    intro:
      "These sources can be read online. The app makes them easier to work with: search on your phone, copy the citation in a tap, keep the handful you cite often, and export or print when you need to.",
    items: [
      {
        title: "Search, then copy the citation in a tap",
        body: "Type a section number, a manual or ruling ID, or a plain-English topic, and the matches come up. Section text renders in place, and guidance keeps its authority reference. One tap copies the citation, ready for a file note or an advice letter.",
      },
      {
        title: "Keep the sources you cite often",
        body: "Most work comes back to the same few dozen sources. Star them as favourites and group them into collections that match how you work: one per client, one per recurring question, or one per return type.",
      },
      {
        title: "Citations for each region",
        body: "The copy format follows the jurisdiction, whether that is a US Code section or Treasury regulation, an Act and section number, or OSCOLA Ireland. Copy the citation, the citation and heading, or the full text.",
      },
      {
        title: "Export or print your sets",
        body: "Export a single item as a clean PDF, or a whole collection as PDF or CSV for your working papers. Hand a new joiner the standard sources for a client, or keep a topic set close.",
      },
      {
        title: "Works offline",
        body: "The text for every region is stored in the app, so search and citations keep working without a signal. IRS form and publication PDFs and ATO form pages open on the agency's site and need a connection.",
      },
      {
        title: "Straight from the source",
        body: "Each region is built from the legislation and tax authority sources for that country, and the app shows where the data came from and how current it is. Tax Law Snap is an independent app and is not affiliated with any tax authority or government.",
      },
    ],
  },

  regions: {
    eyebrow: "Regions",
    heading: "One app, the jurisdiction you work in.",
    intro:
      "Tax Law Snap covers six jurisdictions in one app. All of them are included, and you can switch at any time. Favourites, collections, and notes are kept separately for each region.",
    items: [
      {
        code: "US",
        name: "United States",
        authority: "IRS",
        license: "Public domain (US Code + eCFR + irs.gov)",
        note: "One index spans the Code, the regs, the forms, and the publications.",
        stats: [
          { value: "8,304", label: "IRC + Treasury reg provisions" },
          { value: "1,036", label: "IRS Forms, schedules & notices" },
          { value: "978", label: "IRS Publications" },
        ],
      },
      {
        code: "UK",
        name: "United Kingdom",
        authority: "HMRC",
        license: "Open Government Licence v3.0",
        note: "12 core tax Acts, HMRC manuals, and rates.",
        stats: [
          { value: "9,700+", label: "Act sections (12 Acts)" },
          { value: "16,300+", label: "HMRC manual pages" },
          { value: "10", label: "tax years of rates, 2017-18 to 2026-27" },
        ],
      },
      {
        code: "AU",
        name: "Australia",
        authority: "ATO",
        license: "CC BY 4.0 (Acts) · © ATO",
        note: "ATO material as at June 2026, with selected later updates to rulings and guidelines to 9 December 2026. ATO guidance pages and forms are as at June 2026.",
        stats: [
          { value: "9,000+", label: "Act sections (10 core Acts)" },
          { value: "2,100+", label: "ATO rulings, compliance guidelines, and practice statements" },
          { value: "5,900+", label: "ATO guidance pages" },
        ],
      },
      {
        code: "IE",
        name: "Ireland",
        authority: "Revenue",
        license: "CC BY 4.0",
        note: "Revenue's Notes for Guidance on TCA 1997, SDCA 1999, and CATCA 2003 explain each provision and are not the text of the Acts. Also the VAT Consolidation Act 2010, revised to 1 August 2026. No forms and no PRSI.",
        stats: [
          { value: "1,300+", label: "Tax and Duty Manuals" },
          { value: "1,500+", label: "eBriefs" },
          { value: "2022 to 2026", label: "Rate tables" },
        ],
      },
      {
        code: "CA",
        name: "Canada",
        authority: "CRA",
        license: "Open Government Licence (Canada)",
        note: "Federal tax Acts, the Income Tax Regulations with CCA classes, and federal, provincial, and territorial rates. 2027 rates are federal only. English only. No forms or agency guidance.",
        stats: [
          { value: "2,200+", label: "Sections of Acts and Regulations" },
          { value: "4", label: "Federal tax Acts, plus the Income Tax Regulations" },
          { value: "2024 to 2027", label: "Rates and limits" },
        ],
      },
      {
        code: "NZ",
        name: "New Zealand",
        authority: "Inland Revenue",
        license: "CC BY 4.0 (Inland Revenue)",
        note: "Includes expired and withdrawn rulings, each labelled with its status, an index of Tax Information Bulletins with links, and rates for 2024-25 to 2026-27. No forms.",
        stats: [
          { value: "4,900+", label: "Act sections (4 Acts)" },
          { value: "1,000+", label: "Inland Revenue rulings and statements" },
          { value: "3", label: "years of rates" },
        ],
      },
    ],
  },

  desktop: {
    eyebrow: "On the Mac",
    heading: "The workbench where the file gets built.",
    intro:
      "The Mac app works from the same region data, and adds what a wide screen and a keyboard allow. It is where the deliverable gets made.",
    points: [
      {
        title: "Deeper, full-text search",
        body: "Full-text search runs across the body text, not just titles, with list and detail side by side in split view.",
      },
      {
        title: "Native PDF & CSV export",
        body: "Export a section, guidance page, or rate as a print-ready PDF, and a whole client collection as PDF or CSV for your working papers.",
      },
      {
        title: "Keyboard-first use",
        body: "A ⌘K command palette, ⌘1–6 tab shortcuts, ⌘F/⌘C/⌘D, and a native menu bar, built for a tool you use many times a day.",
      },
    ],
  },

  support: {
    eyebrow: "Pricing",
    heading: "No subscription. Support is a choice.",
    body: "Every reference and search feature is included. An optional one-time Supporter purchase unlocks premium themes, app icons, and backup and restore of your favourites, collections, and notes. Nothing else is gated. Buy it once and it unlocks on your iPhone, iPad, and Mac with the same Apple Account.",
    free: "System · Light · Dark",
    freeLabel: "Included",
    themes: [
      { name: "Nectarine", hex: "#D7897F" },
      { name: "Pêche", hex: "#F9B95C" },
      { name: "Menthe", hex: "#96C7B3" },
      { name: "Lagune", hex: "#6398A9" },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    heading: "From a jurisdiction to your practice reference.",
    steps: [
      {
        n: "01",
        title: "Pick your jurisdiction",
        body: "Choose United States, United Kingdom, Australia, Ireland, Canada, or New Zealand. Switch at any time in Settings.",
      },
      {
        n: "02",
        title: "Search the source",
        body: "Type a section, a manual or ruling ID, or a topic. The matches come from the index on your device, with the citation included.",
      },
      {
        n: "03",
        title: "Keep and export",
        body: "Star what you reach for and file it in a client collection you can recall any time, then export it as a clean PDF or CSV when the file needs it.",
      },
    ],
  },

  dataStats: {
    heading: { lead: "Every region,", accent: "on your phone." },
    body: "Tax Law Snap carries each jurisdiction's law, guidance, and rate tables inside the app, indexed for search. One app; regions live inside.",
    stats: [
      { num: "6", label: "Jurisdictions in one app" },
      { num: "1", label: "App (regions inside)" },
      { num: "0", label: "Network requests for lookups" },
      { num: "0", label: "Subscriptions" },
    ],
  },

  faq: [
    {
      question: "Which countries does Tax Law Snap cover?",
      answer:
        "Six jurisdictions: the United States, the United Kingdom, Australia, Ireland, Canada, and New Zealand. Ireland holds Revenue's Notes for Guidance, which explain the Acts and are not the text of the Acts. Canada has federal law, regulations, and rates, with no forms or agency guidance.",
    },
    {
      question: "Can I use more than one jurisdiction?",
      answer:
        "Yes. All six regions are included in the app. Your favourites, collections, and notes are kept separately for each region.",
    },
    {
      question: "How do I switch regions?",
      answer:
        "In Settings, choose Region. Search, browsing, citations, and rates then follow that jurisdiction. There is nothing else to install or buy.",
    },
    {
      question: "Does it work offline?",
      answer:
        "Yes. The bundled text, guidance, and rates for every region work with no signal. IRS form and publication PDFs and ATO form pages open on the agency's site and need a connection, and New Zealand bulletins are an index with links.",
    },
    {
      question: "What data do you collect?",
      answer:
        "None. Your favourites, collections, and notes stay on your device.",
    },
    {
      question: "How current is the data, and is there a Mac app?",
      answer:
        "The app shows the dates for each region. Australian ATO material is as at June 2026, with selected later updates to rulings and guidelines to 9 December 2026. Canadian Acts are current on the Justice Laws Website to between June 21 and November 12, 2026. The Irish VAT Consolidation Act 2010 is revised to 1 August 2026. There is a Mac app on the Mac App Store.",
    },
    {
      question: "Is this a substitute for professional tax advice?",
      answer:
        "No. Tax Law Snap is a reference tool for trained professionals. It is not affiliated with or endorsed by any tax authority or government. Verify against the current source; specific matters still require a qualified adviser's judgement.",
    },
  ],

  brand: {
    accent: "#618B3F",
    accentDeep: "#4E7231",
    monogram: "tl",
    icon: "/apps/tax-law-snap.png",
  },

  downloads: [
    { platform: "iOS", channel: "app-store", url: "https://apps.apple.com/us/app/tax-law-snap/id6814816725" },
    { platform: "macOS", channel: "mac-app-store", url: "https://apps.apple.com/us/app/tax-law-snap/id6814816725" },
  ],

  attribution: ATTRIBUTION,
  attributionLinks: ATTRIBUTION_LINKS,
  legalUpdated: "December 14, 2026",
  supportSections: [
    {
      heading: "Regions and data sources",
      paragraphs: [
        "Tax Law Snap covers the United States, the United Kingdom, Australia, Ireland, Canada, and New Zealand. You can switch regions in Settings.",
        "Ireland holds Revenue's Notes for Guidance, which explain the Acts and are not the text of the Acts. Canada has federal law, regulations, and rates, with no forms or agency guidance.",
        "If you spot an error in a region's data, email us the region, the source, and the section or ruling number so we can check it against the original.",
      ],
    },
    {
      heading: "Data source & attribution",
      paragraphs: ATTRIBUTION,
      links: ATTRIBUTION_LINKS,
    },
  ],

  seo: {
    title: "Tax Law Snap: tax law, guidance, and rates for six jurisdictions",
    description:
      "Tax law, guidance, and rates for the US, the UK, Australia, Ireland, Canada, and New Zealand in one app. Search offline on iPhone and Mac, copy the citation, keep saved collections, and export PDF or CSV. No ads, no account, no subscription.",
    keywords: [
      "tax lookup",
      "tax legislation",
      "Internal Revenue Code",
      "IRC lookup",
      "HMRC manuals",
      "ATO rulings",
      "Irish tax",
      "Canada Income Tax Act",
      "New Zealand tax",
      "tax research app",
      "Tax Law Snap",
    ],
  },
};
