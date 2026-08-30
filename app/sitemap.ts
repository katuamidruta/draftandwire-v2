import type { MetadataRoute } from "next"

export const dynamic = "force-static"

const BASE = "https://draftandwire.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${BASE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/services/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about/`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/contact/`, changeFrequency: "yearly", priority: 0.8 },
  ]
}
