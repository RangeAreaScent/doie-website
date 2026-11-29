import type { Metadata } from "next";
import { companyPrivacy } from "../../content/legal";
import { LegalShell } from "../../components/legal/LegalShell";

export const metadata: Metadata = {
  title: "DOIE — Privacy Policy",
  alternates: { canonical: "https://doie.cc/privacy" },
};

export default function Page() {
  const doc = companyPrivacy();
  return <LegalShell {...doc} backLabel="Back to DOIE" backHref="/" />;
}
