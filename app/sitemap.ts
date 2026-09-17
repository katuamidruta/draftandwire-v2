import type { MetadataRoute } from "next"

export const dynamic = "force-static"

const BASE = "https://draftandwire.com"

// One-page site: the home page is the only indexable route. The former
// /services/, /about/ and /contact/ pages were folded into it on 2026-09-18
// and now 301 to their section anchors via public/_redirects.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${BASE}/`, changeFrequency: "monthly", priority: 1 }]
}
