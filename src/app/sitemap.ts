import type { MetadataRoute } from 'next'
import { articles, articlePath, SITE_URL } from '@/lib/articles'

import { CATEGORIES, categoryPath } from '@/lib/categories'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    ...['/arquivo', '/quem-somos', '/privacidade', '/termos', '/correcoes', '/contato', '/newsletter'].map((path) => ({ url: SITE_URL + path })),
    ...CATEGORIES.map(({ slug }) => ({ url: SITE_URL + categoryPath(slug) })),
    ...articles.map((item) => ({
      url: SITE_URL + articlePath(item.slug),
      lastModified: item.updatedAt ?? item.publishedAt ?? item.date,
    })),
  ]
}
