import type { Metadata } from "next";
import { LegalShell } from "../../../components/legal/LegalShell";
import { company } from "../../../content/company";
import { NAME, SITE } from "../../../content/lootmarker-copy";

export const metadata: Metadata = {
  title: `${NAME}: Privacy Policy`,
  description: `${NAME} collects no data and has no server of its own. Your photos and cards stay on your device, unless you turn on iCloud Sync to your own private iCloud.`,
  alternates: { canonical: `${SITE}/privacy` },
};

const LAST_UPDATED = "December 21, 2026";

export default function Page() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated={LAST_UPDATED}
      backLabel={`Back to ${NAME}`}
      backHref="/"
      intro={`${NAME} is built by ${company.legalName} (${company.state}). This policy explains what data ${NAME} handles. In short: it collects nothing, and has no server of its own.`}
      sections={[
        {
          heading: "Data we collect",
          paragraphs: [
            `${NAME} does not collect, transmit, or store any personal data on any server of ours. There are no user accounts, no analytics, no advertising, no tracking, and no third-party SDKs that collect data.`,
          ],
        },
        {
          heading: "What stays on your device",
          paragraphs: [
            "Your photos, cut-outs, cards, titles, categories, notes, collections, and settings are stored on your device. If you allow location access, the place where you found each item is saved with the card on your device. Location is optional, and the app works without it.",
            "If you turn on iCloud Sync, your cards and collections, including those places, are also saved to your own private iCloud. See below.",
          ],
        },
        {
          heading: "iCloud Sync",
          paragraphs: [
            `iCloud Sync is an optional Premium feature. It is off until you turn it on in Settings, and it starts after you close and reopen ${NAME}.`,
            `When it is on, your cards (photos, cut-outs, titles, what you wrote, and where and when you found them) and your collections are saved automatically to your own private iCloud, using Apple CloudKit. ${company.legalName} cannot access them, and we still have no server of our own. Themes and app settings stay on each device. Sync uses your iCloud storage.`,
            "iCloud Sync is not a backup: deletions and mistakes sync too. A backup ZIP is saved on your device before sync is turned on. We recommend backing up before you sign out of iCloud or change Apple Accounts.",
            "Turning sync off or deleting the app does not automatically delete the copy in iCloud. You can delete it on your iPhone, where you manage iCloud storage. Apple handles your iCloud data under its own privacy policy.",
          ],
          links: [
            {
              label: "Apple privacy policy",
              href: "https://www.apple.com/legal/privacy/",
            },
          ],
        },
        {
          heading: "Camera, photos, and location",
          paragraphs: [
            `${NAME} asks for camera access to photograph the things you collect, photo library access if you import a picture, and location access (only while you use the app) to record where you found an item. You can turn each off in Settings at any time.`,
          ],
        },
        {
          heading: "On-device processing",
          paragraphs: [
            "Cutting out the subject, straightening flat objects, and suggesting titles and categories all run on your device. No server of ours is involved, and we never receive your pictures.",
          ],
        },
        {
          heading: "Maps and place names",
          paragraphs: [
            "The map on the back of a card, and the place name shown for a location, are provided by Apple Maps. To show them, your device may send coordinates to Apple. This is handled by Apple under its own privacy policy. We do not receive it.",
          ],
          links: [
            {
              label: "Apple privacy policy",
              href: "https://www.apple.com/legal/privacy/",
            },
          ],
        },
        {
          heading: "Backups and exports",
          paragraphs: [
            "When you back up your library or export cards as pictures, the app creates a file on your device and opens the share sheet. Where it goes is your choice. Exported pictures include a location only if you turn that option on.",
          ],
        },
        {
          heading: "In-app purchase",
          paragraphs: [
            "Premium is a one-time purchase handled by Apple. Your payment details never reach DOIE LLC. Apple only tells the app whether the purchase exists, so Premium features can be unlocked.",
          ],
        },
        {
          heading: "Third parties",
          paragraphs: [
            `Your data is not shared with anyone, because we do not collect it. The app is distributed through the Apple App Store, whose own terms govern the download.`,
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            `${NAME} does not collect data from anyone, including children.`,
          ],
        },
        {
          heading: "Changes",
          paragraphs: [
            "If this policy changes, we will update this page and the date above.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [`Questions: ${company.supportEmail}`],
          links: [
            { label: company.supportEmail, href: `mailto:${company.supportEmail}` },
          ],
        },
      ]}
    />
  );
}
