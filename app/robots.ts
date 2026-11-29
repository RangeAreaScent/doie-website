import type { MetadataRoute } from "next";
import { company } from "../content/company";

// Crawling is open (launch, 2026-11-29). Subdomains serve this same file
// (middleware skips robots.txt).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${company.baseUrl}/sitemap.xml`,
  };
}
