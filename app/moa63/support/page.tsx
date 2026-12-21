import type { Metadata } from "next";
import { LegalShell } from "../../../components/legal/LegalShell";
import { company } from "../../../content/company";
import { NAME, SITE } from "../../../content/lootmarker-copy";

export const metadata: Metadata = {
  title: `${NAME}: Support`,
  description: `Help with ${NAME}, the app that turns anything you notice into a trading card.`,
  alternates: { canonical: `${SITE}/support` },
};

const UPDATED = "December 21, 2026";

export default function Page() {
  return (
    <LegalShell
      title="Support"
      updated={UPDATED}
      backLabel={`Back to ${NAME}`}
      backHref="/"
      intro={`${NAME} turns anything you notice into a trading card that keeps where and when you found it. It's built by ${company.legalName}. We read every message.`}
      sections={[
        {
          heading: "Contact",
          paragraphs: [
            `Email ${company.supportEmail} for help or to report a problem. Please include your iPhone model, your iOS version, and the ${NAME} version (Settings → About).`,
          ],
          links: [
            { label: company.supportEmail, href: `mailto:${company.supportEmail}` },
          ],
        },
        {
          heading: "How do I add something?",
          paragraphs: [
            `Open the Loot tab and photograph an object, or choose a picture from your photo library. ${NAME} cuts out the subject and makes a card.`,
          ],
        },
        {
          heading: "Do I need to allow location?",
          paragraphs: [
            "No. Location only records where you found something. The app works fine without it.",
          ],
        },
        {
          heading: "How many cards are free?",
          paragraphs: [
            "The first 100. Backup, restore, and picture export stay free. Premium is a one-time purchase of $4.99. It removes the limit and adds iCloud Sync, print sheets, 4×6 photo prints, the magazine issue PDF, and more card styles. There is no subscription.",
          ],
        },
        {
          heading: "How do I restore my Premium purchase?",
          paragraphs: [
            "On a new device, open Settings and tap Restore Purchase.",
          ],
        },
        {
          heading: "How do I back up and restore my cards?",
          paragraphs: [
            "Settings → Backup → Back Up Everything saves one ZIP of your whole library. To restore, choose Restore from Backup and pick that ZIP. Restoring adds missing cards and never overwrites the ones you already have.",
          ],
        },
        {
          heading: "How do I turn on iCloud Sync?",
          paragraphs: [
            `iCloud Sync is part of Premium and is off until you turn it on. Sign in to iCloud on your iPhone. Then, in ${NAME}, open Settings, turn on iCloud Sync, and tap Back Up and Turn On. ${NAME} first saves a backup ZIP on your device. Close and reopen the app to start syncing.`,
            "Your cards and collections are then saved automatically to your own private iCloud, using your iCloud storage. Themes and app settings stay on each device.",
          ],
        },
        {
          heading: "How is iCloud Sync different from a backup?",
          paragraphs: [
            "A backup is one ZIP of your library as it was when you made it. iCloud Sync follows your library as it changes, so deletions and mistakes are copied too. Keep making backups, especially before you sign out of iCloud or change Apple Accounts.",
            "Turning sync off or deleting the app does not automatically delete the copy in iCloud. You can delete it on your iPhone, where you manage iCloud storage.",
          ],
        },
        {
          heading: "Can I get my cards out as pictures?",
          paragraphs: [
            "Yes, for free. Settings → Backup → Export All Cards as Pictures makes a ZIP with one folder per collection and an index of what each card says.",
          ],
        },
        {
          heading: "How do I print cards at the right size?",
          paragraphs: [
            `Cards are the standard trading-card size, 2.5 × 3.5 in (63.5 × 88.9 mm). In Premium, export a sheet for A4 or Letter, or a 4×6 photo. Set your printer to 100% or "Actual size". Do not use "Fit to page". The export screen also has a "Print a size test first" button, so you can measure before printing a full sheet.`,
          ],
        },
        {
          heading: `Does ${NAME} need an internet connection?`,
          paragraphs: [
            "Not to collect, cut out, or organize. Maps and place names use Apple Maps and need a connection.",
          ],
        },
      ]}
    />
  );
}
