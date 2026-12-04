import type { Metadata } from "next";
import { headers } from "next/headers";
import { HissPage } from "../../components/hiss/HissPage";
import { COPY } from "../../content/hiss-copy";

// Canonical origin is hiss.doie.cc. Middleware redirects doie.cc/hiss/* → here,
// so the metadata canonical always points at the subdomain regardless of how
// the request arrived.
export const metadata: Metadata = {
  title: COPY.en.metaTitle,
  description: COPY.en.metaDescription,
  alternates: { canonical: "https://hiss.doie.cc/" },
  openGraph: {
    title: COPY.en.metaTitle,
    description: COPY.en.metaDescription,
    url: "https://hiss.doie.cc/",
    siteName: "HiSS",
    type: "website",
    images: [{ url: "https://hiss.doie.cc/hiss/og.jpg", width: 1200, height: 630, alt: "HiSS: Press. Record. Stamped." }],
  },
  twitter: {
    card: "summary_large_image",
    title: COPY.en.metaTitle,
    description: COPY.en.metaDescription,
    images: ["https://hiss.doie.cc/hiss/og.jpg"],
  },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "HiSS",
  alternateName: "HiSS: Voice Recorder & Labels",
  description: COPY.en.metaDescription,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "iOS",
  url: "https://hiss.doie.cc/",
  downloadUrl: "https://apps.apple.com/app/id6796030377",
  image: "https://hiss.doie.cc/hiss/hiss-icon.png",
  inLanguage: "en",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@type": "Organization", name: "DOIE LLC", url: "https://doie.cc" },
};

export default async function Page() {
  const hdrs = await headers();
  const host = (hdrs.get("host") || "").toLowerCase();
  const isSubdomain = host.startsWith("hiss.");
  // When served from hiss.doie.cc, the logo link should point at "/" so the
  // URL bar stays subdomain-only. On the fallback doie.cc/hiss it stays /hiss.
  const homeHref = isSubdomain ? "/" : "/hiss";
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }}
      />
      <HissPage lang="en" homeHref={homeHref} />
    </>
  );
}
