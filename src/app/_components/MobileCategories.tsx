import Link from 'next/link'
import { Menu } from 'lucide-react'
import { CATEGORIES, categoryPath } from '@/lib/categories'

export default function MobileCategories() {
  return <details className="mobile-categories">
    <summary><Menu aria-hidden="true" size={17} /> Editorias</summary>
    <div className="mobile-category-links">
      {CATEGORIES.map(({ slug, label }) => <Link href={categoryPath(slug)} key={slug}>{label}</Link>)}
      <Link href="/arquivo">Arquivo</Link>
    </div>
  </details>
}
