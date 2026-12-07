import type { Metadata } from 'next'
import Link from 'next/link'
import { articlePath, articles, type Article } from '@/lib/articles'
import PortalPage, { REDACAO_EMAIL } from '@/app/_components/PortalPage'
import { editorialTimestamp, displayTimestamp } from '@/lib/dates'
import styles from '@/app/_components/portal.module.css'

export const metadata: Metadata = {
  title: 'Correções', description: 'Consulte correções publicadas e saiba como apontar erros em notícias do Info Central.',
  alternates: { canonical: '/correcoes' },
}

type CorrectionArticle = Article & { correction?: string }

export default function CorrectionsPage() {
  const entries = (articles as readonly CorrectionArticle[])
    .filter((article) => Boolean(article.correction?.trim()))
    .sort((a, b) => (b.updatedAt ?? editorialTimestamp(b)).localeCompare(a.updatedAt ?? editorialTimestamp(a)))

  return (
    <PortalPage title="Correções" eyebrow="TRANSPARÊNCIA" summary="Entenda como informar um erro e consulte as correções registradas nas matérias.">
      <div className={styles.body}>
        <section>
          <h2>Como pedir uma correção</h2>
          <p>Escreva para <a href={'mailto:' + REDACAO_EMAIL + '?subject=Corre%C3%A7%C3%A3o%20de%20mat%C3%A9ria'}>{REDACAO_EMAIL}</a>. Inclua o link, o trecho que precisa de revisão e, se tiver, um documento ou link que sustente o pedido.</p>
          <p>Correções de informação serão identificadas na matéria e listadas aqui. Uma atualização que acrescenta fatos novos não é necessariamente uma correção do texto anterior.</p>
        </section>
        <section>
          <h2>Registro de correções</h2>
          {entries.length ? entries.map((article) => (
            <article key={article.slug}>
              <p><Link href={articlePath(article.slug)}>{article.title}</Link> · <time dateTime={article.updatedAt ?? editorialTimestamp(article)}>{displayTimestamp(article.updatedAt ?? editorialTimestamp(article))}</time></p>
              <p>{article.correction}</p>
            </article>
          )) : <p>Nenhuma correção registrada nesta página até o momento.</p>}
        </section>
      </div>
    </PortalPage>
  )
}
