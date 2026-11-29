import type { Metadata } from "next";
import { headers } from "next/headers";
import { StillaPage } from "../../components/stilla/StillaPage";

// Canonical origin is stilla.doie.cc; middleware 308s doie.cc/stilla/* here.
// App name is "Stilla Writer" (Ryan, 2026-11-29). The iCloud Drive folder is still "Stilla".
const TITLE = "Stilla Writer: a quiet place to write";
const DESCRIPTION =
  "A writing app for Mac. One line in front of you, soft backgrounds and sound, and your words saved as plain files you own. No account, no ads.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://stilla.doie.cc/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://stilla.doie.cc/",
    siteName: "Stilla Writer",
    type: "website",
  },
};

export default async function Page() {
  const host = ((await headers()).get("host") || "").toLowerCase();
  const homeHref = host.startsWith("stilla.") ? "/" : "/stilla";
  return <StillaPage homeHref={homeHref} />;
}
