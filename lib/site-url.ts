/** Production serves www; keep sitemap, canonicals, and JSON-LD aligned. */
export function normalizePublicSiteUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  return trimmed.replace(
    /^https:\/\/aireformas\.com(?=\/|$)/i,
    "https://www.aireformas.com",
  );
}
