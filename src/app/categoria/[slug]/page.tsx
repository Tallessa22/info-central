import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CATEGORIES, categoryPath, getCategory, articlesByCategory } from '@/lib/categories'
import PortalPage from '@/app/_components/PortalPage'
import ArticleList from '@/app/_components/ArticleList'

type Props = { params: { slug: string } }
export const dynamicParams = false

export function generateStaticParams() { return CATEGORIES.map(({ slug }) => ({ slug })) }
export function generateMetadata({ params }: Props): Metadata {
  const category = getCategory(params.slug)
  if (!category) notFound()
  return { title: category.label, description: category.description, alternates: { canonical: categoryPath(category.slug) } }
}

export default function CategoryPage({ params }: Props) {
  const category = getCategory(params.slug)
  if (!category) notFound()
  return (
    <PortalPage title={category.label} eyebrow="EDITORIA" summary={category.description}>
      <ArticleList items={articlesByCategory(category.slug)} />
    </PortalPage>
  )
}
