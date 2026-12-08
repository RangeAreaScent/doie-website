import type { Metadata } from "next";
import { LootMarkerPage } from "../../components/lootmarker/LootMarkerPage";
import {
  APPLE_APP_ID,
  COPY,
  ALTERNATES,
  NAME,
  OG_IMAGE,
  canonicalFor,
} from "../../content/lootmarker-copy";

export const metadata: Metadata = {
  title: COPY.en.metaTitle,
  description: COPY.en.metaDescription,
  alternates: { canonical: canonicalFor("en"), languages: ALTERNATES },
  // Safari smart app banner, added once the App Store id is known.
  ...(APPLE_APP_ID && { other: { "apple-itunes-app": `app-id=${APPLE_APP_ID}` } }),
  openGraph: {
    title: COPY.en.metaTitle,
    description: COPY.en.metaDescription,
    url: canonicalFor("en"),
    siteName: NAME,
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${NAME}: collect anything` }],
  },
  twitter: {
    card: "summary_large_image",
    title: COPY.en.metaTitle,
    description: COPY.en.metaDescription,
    images: [OG_IMAGE],
  },
};

export default function Page() {
  return <LootMarkerPage lang="en" />;
}
