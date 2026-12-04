import type { Metadata } from "next";
import { LegalShell } from "../../../components/legal/LegalShell";
import { company } from "../../../content/company";

export const metadata: Metadata = {
  title: "HiSS: Privacy Policy",
  alternates: { canonical: "https://hiss.doie.cc/privacy" },
};

const LAST_UPDATED = "December 3, 2026";

export default function Page() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated={LAST_UPDATED}
      backLabel="Back to HiSS"
      backHref="/"
      intro="HiSS is built by DOIE LLC. This policy explains what data HiSS handles. In short: we collect nothing, and there are no accounts, no analytics and no ads."
      sections={[
        {
          heading: "Data we collect",
          paragraphs: [
            "HiSS does not collect, transmit, or store any personal data on our servers. There are no user accounts, no sign-in, and no analytics or advertising SDKs.",
          ],
        },
        {
          heading: "Microphone",
          paragraphs: [
            "HiSS uses the microphone only while you are recording. If you leave the app or lock your screen during a recording, it can continue, and iOS shows its recording indicator.",
          ],
        },
        {
          heading: "What stays on your device",
          paragraphs: [
            "Recordings, transcripts and settings are stored in the app's own storage on your iPhone. Transcription runs on your device using Apple's speech recognition. Your audio is not sent to Apple or to us for transcription. iOS may download language data from Apple so that transcription can work in your language.",
          ],
        },
        {
          heading: "Optional location",
          paragraphs: [
            "If Location is on in HiSS Settings, HiSS uses your location to find the name of the city you are in and saves that city name with the recording. To look up the city name, iOS sends your coordinates to Apple's location services. We never receive your location.",
          ],
        },
        {
          heading: "iCloud sync (Premium)",
          paragraphs: [
            "If you have Premium and your iPhone is signed in to iCloud, HiSS syncs your recordings and their details, such as labels and transcripts, between your devices through your own iCloud account. The sync happens between your devices and Apple's iCloud. We never receive or have access to this data.",
          ],
        },
        {
          heading: "Sharing and export",
          paragraphs: [
            "Exporting or sharing a recording sends it only to the app or person you choose.",
          ],
        },
        {
          heading: "In-app purchases",
          paragraphs: [
            "Premium is a one-time purchase processed by Apple. We do not receive your payment details.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [`Questions about this policy? Email ${company.supportEmail}.`],
        },
      ]}
    />
  );
}
