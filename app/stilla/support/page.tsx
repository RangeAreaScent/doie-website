import type { Metadata } from "next";
import { LegalShell } from "../../../components/legal/LegalShell";
import { company } from "../../../content/company";

export const metadata: Metadata = {
  title: "Stilla Writer: Support",
  description: "Help with Stilla Writer, the quiet writing app for Mac, and how to reach us.",
  alternates: { canonical: "https://stilla.doie.cc/support" },
};

const UPDATED = "November 29, 2026";

export default function Page() {
  return (
    <LegalShell
      title="Support"
      updated={UPDATED}
      backLabel="Back to Stilla Writer"
      backHref="/"
      intro={`Stilla Writer is a quiet writing app for Mac, built by ${company.legalName}. We read every message.`}
      sections={[
        {
          heading: "Contact",
          paragraphs: [
            `Questions, problems or ideas: write to ${company.supportEmail}. It helps to mention your Mac model and macOS version.`,
          ],
          links: [{ label: company.supportEmail, href: `mailto:${company.supportEmail}` }],
        },
        {
          heading: "Where are my files?",
          paragraphs: [
            "In iCloud Drive, in the folder called Stilla, unless you chose another folder in Settings > Files. Each piece is a plain Markdown file named by its date and time of day. You can also press ⌘O in Stilla Writer to see them all.",
          ],
        },
        {
          heading: "I don't see the writing companion",
          paragraphs: [
            "The companion, automatic titles and folder suggestions use Apple Intelligence. They appear on a Mac that supports Apple Intelligence, once it is turned on in System Settings > Apple Intelligence & Siri.",
          ],
        },
        {
          heading: "How do I add the weather to file names?",
          paragraphs: [
            "Turn on Settings > Files > Add the weather to names, and allow approximate location when macOS asks. You can turn it off at any time.",
          ],
        },
        {
          heading: "How do I send a piece to Obsidian?",
          paragraphs: [
            "Use the share button at the bottom of the page and choose Send to Obsidian. The first time, pick your vault or a folder inside it. Stilla Writer writes a copy there and opens it in Obsidian.",
          ],
        },
        {
          heading: "How do I sort my writing into folders?",
          paragraphs: [
            "Press ⌘O, then the folder button next to +, and choose Sort into folders. Stilla Writer suggests a topic folder for each piece and moves nothing until you confirm. Undo last sort puts everything back.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: ["Stilla Writer has no account and collects nothing. The details are in the privacy policy."],
          links: [{ label: "Privacy Policy", href: "https://stilla.doie.cc/privacy" }],
        },
      ]}
    />
  );
}
