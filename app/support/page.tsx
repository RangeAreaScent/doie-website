import type { Metadata } from "next";
import { companySupport } from "../../content/legal";
import { LegalShell } from "../../components/legal/LegalShell";
import { SupportMailTool } from "../../components/legal/SupportMailTool";

export const metadata: Metadata = {
  title: "DOIE — Support",
  alternates: { canonical: "https://doie.cc/support" },
};

export default function Page() {
  const doc = companySupport();
  return (
    <LegalShell {...doc} backLabel="Back to DOIE" backHref="/">
      <SupportMailTool />
    </LegalShell>
  );
}
