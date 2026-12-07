import type { Metadata } from 'next'
import { articles } from '@/lib/articles'
import { newestFirst } from '@/lib/categories'
import PortalPage, { SearchForm } from '@/app/_components/PortalPage'
import ArticleList from '@/app/_components/ArticleList'
import styles from '@/app/_components/portal.module.css'

export const metadata: Metadata = {
  title: 'Busca', description: 'Pesquise as matérias do Info Central.', robots: { index: false, follow: true },
}

const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()
function flattenQuery(query?: string | string[]) { return (Array.isArray(query) ? query[0] : query ?? '').trim().slice(0, 100) }

export default function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const query = flattenQuery(searchParams.q)
  const tokens = normalize(query).split(' ').filter(Boolean)
  const items = !tokens.length ? [] : newestFirst(articles).map((article) => {
    const title = normalize(article.title)
    const summary = normalize([article.summary, article.category, article.status].join(' '))
    const body = normalize([article.slug, article.lead, ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(' '))
    const matches = tokens.map((token) => title.includes(token) ? 6 : summary.includes(token) ? 3 : body.includes(token) ? 1 : 0)
    return { article, score: matches.every(Boolean) ? matches.reduce<number>((a, b) => a + b, 0) : 0 }
  }).filter((result) => result.score > 0).sort((a, b) => b.score - a.score).map(({ article }) => article)

  return (
    <PortalPage title="Busca" eyebrow="ENCONTRE UMA MATÉRIA" summary="Busque por títulos, temas ou palavras que aparecem nas matérias." tools={<SearchForm query={query} />}>
      {query ? (
        <>
          <p className={styles.results}>{items.length} {items.length === 1 ? 'matéria encontrada' : 'matérias encontradas'} para “{query}”.</p>
          <ArticleList items={items} empty="Nenhuma matéria corresponde à busca. Experimente um termo mais curto ou outro assunto." />
        </>
      ) : <p className={styles.empty}>Digite uma palavra ou assunto para começar.</p>}
    </PortalPage>
  )
}
