import type { Metadata } from 'next'
import Link from 'next/link'
import { articles } from '@/lib/articles'
import { newestFirst } from '@/lib/categories'
import PortalPage, { SearchForm } from '@/app/_components/PortalPage'
import ArticleList from '@/app/_components/ArticleList'
import styles from '@/app/_components/portal.module.css'

export const metadata: Metadata = {
  title: 'Arquivo de notícias', description: 'Consulte as notícias publicadas pelo Info Central, organizadas por ano.',
  alternates: { canonical: '/arquivo' },
}

export default function ArchivePage({ searchParams }: { searchParams: { ano?: string | string[] } }) {
  const years = Array.from(new Set(articles.map(({ date }) => date.slice(0, 4)))).sort().reverse()
  const raw = Array.isArray(searchParams.ano) ? searchParams.ano[0] : searchParams.ano
  const selected = raw && years.includes(raw) ? raw : undefined
  const displayed = selected ? [selected] : years
  const sorted = newestFirst(articles)

  return (
    <PortalPage title="Arquivo de notícias" eyebrow="ACERVO" summary="Encontre matérias já publicadas, da mais recente para a mais antiga." tools={<SearchForm />}>
      {years.length > 0 && <nav className={styles.years} aria-label="Filtrar matérias por ano">
        <Link href="/arquivo" aria-current={!selected ? 'page' : undefined}>Todos os anos</Link>
        {years.map((year) => <Link key={year} href={'/arquivo?ano=' + year} aria-current={selected === year ? 'page' : undefined}>{year}</Link>)}
      </nav>}
      {!displayed.length && <p className={styles.empty}>Nenhuma matéria publicada.</p>}
      {displayed.map((year) => (
        <section className={styles.archiveGroup} key={year} aria-labelledby={'arquivo-' + year}>
          <h2 id={'arquivo-' + year}>{year}</h2>
          <ArticleList items={sorted.filter(({ date }) => date.startsWith(year + '-'))} />
        </section>
      ))}
    </PortalPage>
  )
}
