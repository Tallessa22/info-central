import type { MetadataRoute } from 'next'
import { articles, articlePath, SITE_URL } from '@/lib/articles'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...articles.map((item) => ({
      url: SITE_URL + articlePath(item.slug),
      lastModified: item.updated ?? item.date,
    })),
  ]
}
