import type { Metadata } from "next";
import { LegalShell } from "../../../components/legal/LegalShell";
import { company } from "../../../content/company";

export const metadata: Metadata = {
  title: "Wren Words — Support",
  alternates: { canonical: "https://wren.doie.cc/support" },
};

const UPDATED = "December 30, 2026";
const CONTACT = company.supportEmail;

export default function Page() {
  return (
    <LegalShell
      title="Support"
      updated={UPDATED}
      backLabel="Back to Wren"
      backHref="/"
      intro="Wren Words is a notes and review app for learning a language, on iPhone, iPad and Mac. It's built by DOIE LLC. We read every message."
      sections={[
        {
          heading: "Contact",
          paragraphs: [
            `Email ${CONTACT} for help or to report a problem. It helps to include your device model, the iOS or macOS version, and the Wren Words version.`,
          ],
          links: [{ label: CONTACT, href: `mailto:${CONTACT}` }],
        },
        {
          heading: "Do I need an account or an API key?",
          paragraphs: [
            "There's no Wren Words account. On supported devices with Apple Intelligence and iOS, iPadOS or macOS 27 or later, AI replies work without an API key.",
            "On other devices, you use your own API key from Anthropic (Claude), Google (Gemini), or OpenAI (ChatGPT). The provider bills you directly. Your key is stored in the device Keychain.",
            "Without either one, the AI features don't work, but your saved notes and reviews still do.",
          ],
        },
        {
          heading: "What is Wren Plus?",
          paragraphs: [
            "Wren Plus is an optional one-time purchase that adds iCloud sync and three extra themes. It is not a subscription, and every learning feature works without it. One purchase covers iPhone, iPad and Mac on the same Apple Account, and it supports Family Sharing.",
            "If you already bought it, open Settings, then Wren Plus, and choose Restore Purchases.",
          ],
        },
        {
          heading: "How do I back up or restore my data?",
          paragraphs: [
            "Your sessions, vocabulary cards, notes, and progress are stored on your device. You can export a single backup file and restore from it later. That file is only ever handled by you.",
          ],
        },
        {
          heading: "How do I delete my data?",
          paragraphs: [
            "Your sessions, vocabulary cards, notes, and progress live on your own device, so deleting the app removes them from that device. If you turned on iCloud sync, the synced data stays in your iCloud until you delete it in your iCloud settings. You can also delete profiles inside the app. Saved API keys are kept in the device Keychain, which iOS may not clear when an app is deleted.",
          ],
        },
        {
          heading: "Where does my data go?",
          paragraphs: [
            "DOIE does not receive or store your data. When you use the AI features, text is sent directly from your device to Apple's Private Cloud Compute or to the AI provider you chose, under that provider's own terms. If you turn on the optional iCloud sync, your notes are also kept in your own iCloud. The full details are in the privacy policy.",
          ],
          links: [
            { label: "Privacy Policy", href: "https://wren.doie.cc/privacy" },
          ],
        },
        {
          heading: "Something isn't working",
          paragraphs: [
            `Send us a note at ${CONTACT} describing what happened and what you expected. Screenshots are welcome.`,
          ],
        },
      ]}
    />
  );
}
