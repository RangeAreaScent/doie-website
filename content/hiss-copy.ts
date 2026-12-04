// All HiSS marketing-page prose. Rendered by components/hiss/HissPage.tsx.
// Source language is English. Product / technical names stay in English by
// design: Apple Speech, Enhanced, Premium, AAC, TTS, iCloud, Markdown, CSV.
// WhisperKit ships in the app but is unused and hidden from users (Apple Speech
// is the only engine on the marketing surface): never put it in the copy.
// Facts checked against the HiSS 1.0.5 code (2026-12-03). No prices, no
// comparisons with other apps, never personify the app.

export type Lang = "en";

export const LANGS: Lang[] = ["en"];

export function hrefFor(_: Lang): string {
  return "/hiss";
}

export const ALTERNATES: Record<string, string> = {
  en: "/hiss",
};

type Chip = { name: string; premium: boolean };

type Copy = {
  metaTitle: string;
  metaDescription: string;
  navDownload: string;

  // Hero
  heroKicker: string;
  heroSlogan: string[];
  heroTitleA: string;
  heroTitleB: string;
  ctaHow: string;

  // Spec strip
  spec: string[];

  // Why HiSS (the idea)
  ideaKicker: string;
  ideaTitle: string;
  ideaLead: string;
  ideaItems: { t: string; b: string }[];
  ideaClose: string[];

  // Product shots
  appKicker: string;
  appTitle: string;

  // Use cases
  useKicker: string;
  useTitle: string;
  useIntro: string;
  useCases: { t: string; b: string }[];
  useFoot: string;

  // What's different
  diffKicker: string;
  diffTitle: string;
  diffIntro: string;
  diffCards: { t: string; b: string }[];

  // The stamp
  stampKicker: string;
  stampTitle: string;
  stampBody: string;
  stampPoints: { t: string; b: string }[];
  stampAlt: string;

  // Design: video, themes, meters
  charKicker: string;
  charTitle: string;
  charBody: string[];
  themesLabel: string;
  metersLabel: string;
  videoNote: string;
  videoAlt: string;
  themes: Chip[];
  meters: Chip[];

  // Features
  featKicker: string;
  featTitle: string;
  featIntro: string;
  features: { t: string; b: string }[];

  // How it works
  howKicker: string;
  howTitle: string;
  howIntro: string;

  // iPhone Duo
  duoKicker: string;
  duoTitle: string;
  duoBody: string;
  duoAlt: string;

  // Premium
  premKicker: string;
  premTitle: string;
  premIntro: string;
  premBenefits: { t: string; b: string; badge?: string }[];
  premFree: string;

  // Privacy
  privKicker: string;
  privTitle: string;
  privBody: string;
  privLink: string;

  // Download
  dlKicker: string;
  dlTitle: string;
  dlBody: string;
  dlDownloadLabel: string;
  dlFreeLabel: string;
  dlFree: string;

  footerTagline: string;
};

export const COPY: Record<Lang, Copy> = {
  en: {
    metaTitle: "HiSS: A voice recorder to keep close",
    metaDescription:
      "A voice recorder to keep close. For passing thoughts, everyday sounds, and the things you want to remember. Free for iPhone.",
    navDownload: "Download",

    heroKicker: "iPhone · Voice recorder",
    heroSlogan: ["Press.", "Record.", "Stamped.", "Organized."],
    heroTitleA: "A voice recorder",
    heroTitleB: "to keep close.",
    ctaHow: "How it works",

    spec: [
      "iPhone and iPhone Duo",
      "AAC · tuned for size & clarity",
      "About 140 KB / 30 s",
      "On-device transcription",
      "No account",
      "No analytics",
    ],

    ideaKicker: "Why HiSS",
    ideaTitle: "Some things are easier to say than write down.",
    ideaLead:
      "A thought on your way home. Something you heard and wanted to remember. A little piece of an otherwise ordinary day.",
    ideaItems: [
      {
        t: "A good pen",
        b: "Some people write more because they own one.",
      },
      {
        t: "A camera you like",
        b: "Some notice more because they carry it with them.",
      },
      {
        t: "A notebook you love",
        b: "It makes you want to write something down, even when nothing special is happening.",
      },
    ],
    ideaClose: [
      "HiSS hopes to be that kind of thing. Not an app you open because you have something to record, but one that makes you record a little more, because it's there.",
      "And it feels good to use, too.",
    ],

    appKicker: "The app",
    appTitle: "A voice memo with a stamp baked in.",

    useKicker: "Use cases",
    useTitle: "For people who log by voice.",
    useIntro:
      "The stamp turns voice memos into a scannable timeline. Light AAC files make daily use easy, so there is one less reason to think twice before hitting record.",
    useCases: [
      {
        t: "Hourly work logs",
        b: "Speak once an hour about what happened. The time stamp becomes the timeline; the transcript becomes the diary.",
      },
      {
        t: "Fieldwork",
        b: "Observations with the time spoken at the start and the city noted. No manual timestamping, no writing while gloved or muddy.",
      },
      {
        t: "Research notes",
        b: "Interview snippets, lab observations, half-formed hypotheses. Later, search for the words you said.",
      },
      {
        t: "Travel",
        b: "Turn Location on and the city is saved with every clip. Retrace a trip by sound, months after you're home.",
      },
      {
        t: "Everyday",
        b: "About 28 MB for a hundred one-minute recordings.* Record freely, and let your recordings pile up.",
      },
    ],
    useFoot: "* Based on 100 × 1-minute recordings.",

    diffKicker: "What makes it different",
    diffTitle: "The plain voice recorder, upgraded quietly.",
    diffIntro:
      "Every feature earns its place. No signup, no clutter. Just the parts a voice memo needs, plus a few that turn a folder of clips into an archive you can find things in.",
    diffCards: [
      {
        t: "Spoken stamps, in the audio",
        b: "Date, year, time and label are spoken into the start of the file. No manual labeling later.",
      },
      {
        t: "Transcription, on device",
        b: "Apple's speech recognition turns recordings into text on your iPhone. English, Korean, Japanese and Chinese.",
      },
      {
        t: "Take it anywhere",
        b: "Audio, plain text, Markdown for Obsidian, Bear or Notion, CSV for spreadsheets, or copy the transcript to your clipboard.",
      },
      {
        t: "Light and private",
        b: "About 140 KB per 30 s. No account, no analytics. If a call or alarm interrupts a recording, it is saved up to that point.",
      },
    ],

    stampKicker: "The stamp",
    stampTitle: "Filename dies. The voice doesn't.",
    stampBody:
      "You choose what gets voiced: Date, Year, Time, Label. HiSS speaks it into the first seconds of the file. Rename it, move it, hand it to someone in a year, and the recording still tells you when it was and what it was for. No metadata to lose.",
    stampPoints: [
      { t: "You choose", b: "Turn Date, Year, Time and Label on or off." },
      { t: "In the audio", b: "The stamp is part of the .m4a, not the file metadata." },
      { t: "Review by ear", b: "Skim months of memos in seconds. The stamp is the anchor." },
    ],
    stampAlt:
      "The stamp keys DATE, YEAR, TIME and LABEL, and the four label keys A to D, named journal, idea, meeting and language.",

    charKicker: "Design",
    charTitle: "It feels like using a real recorder.",
    charBody: [
      "A brushed-metal body. Keycap buttons that react the moment you press them. A recessed display, and a frequency meter that moves with your voice across a slotted grille.",
      "There's something satisfying about using a real recorder. HiSS brings a little of that to your iPhone.",
    ],
    themesLabel: "Five themes",
    metersLabel: "Five meters",
    videoNote:
      "In the clip, themes and meters other than Default and Slots are Premium.",
    videoAlt: "The recorder in use: keys, display and meter.",
    themes: [
      { name: "Default", premium: false },
      { name: "Mech", premium: true },
      { name: "Ember", premium: true },
      { name: "Dusk", premium: true },
      { name: "Iris", premium: true },
    ],
    meters: [
      { name: "Slots", premium: false },
      { name: "Vertical", premium: true },
      { name: "Dots", premium: true },
      { name: "Blocks", premium: true },
      { name: "CRT", premium: true },
    ],

    featKicker: "Features",
    featTitle: "Built like an instrument, not an app you swipe past.",
    featIntro:
      "Every screen answers a real recording question: how long, which label, what was said, where it went.",
    features: [
      {
        t: "Instant capture with stamped context",
        b: "Press REC. The date, time and label are spoken into the start of the file while the mic is already recording. No warm-up, no dialog.",
      },
      {
        t: "Sometimes you'd rather read a recording than listen to it",
        b: "HiSS turns your recordings into text on your iPhone, using Apple's speech recognition. Your audio doesn't leave your device for transcription. Listen back and the sentence you are hearing lights up; tap any sentence to jump to that moment.",
      },
      {
        t: "A little less to organize",
        b: "A calendar remembers the days you recorded. Labels keep related recordings together. Search finds a recording by its label, time, city, or the words you said.",
      },
      {
        t: "Your recordings don't have to live in HiSS",
        b: "Export audio, plain text, Markdown or CSV. Markdown drops into Obsidian, Bear or Notion with tags, and CSV opens in Numbers or Excel. Or simply copy what you need.",
      },
    ],

    howKicker: "How it works",
    howTitle: "One tap. The rest is baked in.",
    howIntro:
      "The stamp is spoken while the mic is already capturing, so there is no dialog in between. Everything is saved as one AAC file, then transcription runs in the background if you want it.",

    duoKicker: "iPhone Duo",
    duoTitle: "More room on iPhone Duo.",
    duoBody:
      "Unfold your iPhone Duo and the recorder stays on the right, with Log and Settings on the left. Fold it and it's the same recorder on one screen.",
    duoAlt:
      "iPhone Duo unfolded: the Log calendar on the left and the recorder on the right.",

    premKicker: "Premium",
    premTitle: "If you love using HiSS.",
    premIntro:
      "Recording, voice stamps, on-device transcription and every export format are free. If HiSS finds a place in your everyday life, Premium is an optional way to support its development, with a thank-you in return.",
    premBenefits: [
      {
        t: "Four more themes",
        b: "Mech, Ember, Dusk and Iris. Other personalities for the same recorder.",
        badge: "Premium",
      },
      {
        t: "Four more meters",
        b: "Vertical, Dots, Blocks and CRT, in the colors of your theme.",
        badge: "Premium",
      },
      {
        t: "iCloud sync",
        b: "Your recordings and their details on every iPhone signed in to your iCloud account.",
        badge: "Premium",
      },
    ],
    premFree: "Premium is a paid in-app purchase. One purchase, no subscription.",

    privKicker: "Privacy",
    privTitle: "A private place.",
    privBody:
      "Recordings are stored on your iPhone, and transcription happens on your iPhone. Your recordings leave your iPhone only when you share them, or through Premium's iCloud sync, which uses your own iCloud account. Some things are just for you.",
    privLink: "Read the privacy policy",

    dlKicker: "Download",
    dlTitle: "HiSS: A voice recorder to keep close.",
    dlBody:
      "The core is free. Premium is an optional in-app purchase.",
    dlDownloadLabel: "Download",
    dlFreeLabel: "Price",
    dlFree: "Free · Premium is optional",

    footerTagline: "A voice recorder to keep close.",
  },
};
