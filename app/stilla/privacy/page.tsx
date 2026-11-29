import type { Metadata } from "next";
import { LegalShell } from "../../../components/legal/LegalShell";
import { company } from "../../../content/company";

export const metadata: Metadata = {
  title: "Stilla Writer: Privacy Policy",
  description: "Stilla Writer has no account and collects nothing. Your writing stays in files you can see.",
  alternates: { canonical: "https://stilla.doie.cc/privacy" },
};

// Text from the app session's draft (Stilla/AppStore/privacy-policy.md),
// written from what the code actually does. Set the date when it is published.
const LAST_UPDATED = "November 29, 2026";

export default function Page() {
  return (
    <LegalShell
      title="Privacy Policy"
      updated={LAST_UPDATED}
      backLabel="Back to Stilla Writer"
      backHref="/"
      intro={`Stilla Writer is a writing app for Mac made by ${company.legalName} ("we"). This page explains what happens to your writing and to anything else Stilla Writer touches.`}
      sections={[
        {
          heading: "The short version",
          paragraphs: [
            "No account. No ads. No analytics. No tracking.",
            "We never receive your writing or anything about you.",
            "Your writing is saved as plain text files in places you can see: the Stilla folder in iCloud Drive, or a folder you choose.",
            "A few optional features use Apple's services. They are off until you turn them on, and each is described below.",
          ],
        },
        {
          heading: "Your writing",
          paragraphs: [
            "Stilla Writer saves each piece as a plain Markdown file. By default the files go to the Stilla folder in your iCloud Drive, where Apple stores and syncs them under your Apple Account. If iCloud Drive is not available, they go to your Mac's Documents folder. You can also choose a different folder in Settings.",
            "We have no access to these files. Deleting the app does not delete them.",
          ],
        },
        {
          heading: "Features that work on your Mac",
          paragraphs: [
            "Apple Intelligence. Stilla Writer can suggest a title for a file, offer a prompt when you are stuck, rewrite a selection, reflect on a piece, suggest topic folders for your writing, and pick a background photo that suits what you are writing. These features use the language model that Apple Intelligence runs on your Mac. The text they read is processed on your Mac and is not sent anywhere.",
            "Photos you add. Photos you choose as backgrounds are copied into Stilla Writer's own storage on your Mac. Stilla Writer looks at them on your Mac (to find a calm place for the text and to describe the scene in a few words). They are not uploaded.",
            "Sounds. Music, ambience and typing sounds are built into the app. Nothing is streamed.",
          ],
        },
        {
          heading: "Weather in file names (off by default)",
          paragraphs: [
            "When you turn this on, Stilla Writer asks for permission to use your approximate location (about 3 km accuracy). It sends that location to Apple's WeatherKit service to get the current weather, and adds one word such as \"Cloudy\" to the names of new files. Stilla Writer does not store your location, and we never receive it. Apple's handling of WeatherKit requests is covered by Apple's privacy policy. You can turn the option off at any time, and you can withdraw location access in System Settings > Privacy & Security > Location Services.",
            "To show the Apple Weather attribution, Stilla Writer loads the Apple Weather logo from Apple. That request does not include your writing or your location.",
          ],
          links: [{ label: "Apple privacy policy", href: "https://www.apple.com/legal/privacy/" }],
        },
        {
          heading: "Reflect with Private Cloud Compute (off by default)",
          paragraphs: [
            "When you turn this on and ask Stilla Writer to reflect on a piece, the piece is sent to Apple's Private Cloud Compute so that a larger model can read all of it. Apple states that data sent to Private Cloud Compute is used only to answer the request and is not stored or made accessible to Apple. We do not receive it. If Private Cloud Compute is not available, the reflection is done on your Mac instead.",
          ],
          links: [
            {
              label: "Apple Private Cloud Compute",
              href: "https://security.apple.com/blog/private-cloud-compute/",
            },
          ],
        },
        {
          heading: "Sharing and exporting",
          paragraphs: [
            "Nothing leaves Stilla Writer unless you send it. When you use Send to Obsidian, Stilla Writer writes a copy of the piece into the folder you chose for Obsidian. When you use Share or Copy, the text goes to the app or service you pick, and that app's own privacy policy applies.",
          ],
        },
        {
          heading: "Information we collect",
          paragraphs: [
            "None. Stilla Writer contains no analytics, advertising or crash-reporting code of its own. If you have chosen in macOS to share analytics with app developers, Apple may share crash reports with us. Those reports describe how the app stopped; they do not include your writing.",
          ],
        },
        {
          heading: "Children",
          paragraphs: ["Stilla Writer does not collect personal information from anyone, including children."],
        },
        {
          heading: "Changes to this policy",
          paragraphs: ["If this policy changes, we will update this page and the date at the top."],
        },
        {
          heading: "Contact",
          paragraphs: [`${company.legalName}, ${company.supportEmail}`],
          links: [{ label: company.supportEmail, href: `mailto:${company.supportEmail}` }],
        },
      ]}
    />
  );
}
