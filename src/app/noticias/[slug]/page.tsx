import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Headphones } from 'lucide-react'
import { articles, getArticle, articlePath, articleImage, readingMinutes, SITE_URL, SPOTIFY_URL } from '@/lib/articles'
import { EDITORIAL_LINKS } from '@/app/_components/PortalPage'
import { editorialTimestamp, displayTimestamp } from '@/lib/dates'
import { photoBlur } from '@/lib/media'
import ShareLinks from './ShareLinks'
import styles from './article.module.css'

type ArticlePageProps = { params: { slug: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: ArticlePageProps): Metadata {
  const item = getArticle(params.slug)
  if (!item) notFound()
  const url = new URL(articlePath(item.slug), SITE_URL).href
  const image = new URL(articleImage(item, 1400), SITE_URL).href
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: item.title,
      description: item.summary,
      siteName: 'Info Central',
      locale: 'pt_BR',
      publishedTime: editorialTimestamp(item),
      ...(item.updatedAt ? { modifiedTime: item.updatedAt } : {}),
      authors: ['Info Central'],
      section: item.category,
      images: [{ url: image, alt: item.alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: item.title,
      description: item.summary,
      images: [{ url: image, alt: item.alt }],
    },
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const item = getArticle(params.slug)
  if (!item) notFound()
  const url = new URL(articlePath(item.slug), SITE_URL).href
  const related = item.related
    .filter((slug) => slug !== item.slug)
    .map(getArticle)
    .filter((story): story is NonNullable<typeof story> => story !== undefined)

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: item.title,
    description: item.summary,
    articleSection: item.category,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [new URL(articleImage(item, 1400), SITE_URL).href],
    author: { '@type': 'Organization', name: 'Info Central', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Info Central', url: SITE_URL },
    datePublished: editorialTimestamp(item),
    ...(item.updatedAt ? { dateModified: item.updatedAt } : {}),
    inLanguage: 'pt-BR',
  }

  return (
    <>
      <header className="site-header">
        <div className={`wrap header-main ${styles.siteHeader}`}>
          <Link className="brand" href="/" aria-label="Info Central, início"><span className="brand-name">INFO<span>CENTRAL</span></span></Link>
          <Link className={styles.navHome} href="/">Início <ArrowRight size={13} aria-hidden="true" /></Link>
        </div>
      </header>
      <main className={styles.main}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        <nav className={styles.breadcrumb} aria-label="Localização">
          <Link href="/">Início</Link><span aria-hidden="true">/</span>
          <Link href="/#ultimas">Notícias</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{item.category}</span>
        </nav>

        <article aria-labelledby="materia-titulo">
          <header className={styles.articleHeader}>
            <div className={styles.tags}>
              <span className={styles.category}>{item.category}</span>
              <span className={styles.status}>{item.status}</span>
            </div>
            <h1 id="materia-titulo">{item.title}</h1>
            <p className={styles.summary}>{item.summary}</p>
            <div className={styles.details}>
              <span className={styles.byline}>Por <strong>Info Central</strong></span>
              <span>
                Publicado em <time dateTime={editorialTimestamp(item)}>{displayTimestamp(editorialTimestamp(item))}</time>
              </span>
              
              <span>{readingMinutes(item)} min de leitura</span>
            </div>
            {item.updatedAt && item.correction && <p className="article-update"><strong>Atualizado em <time dateTime={item.updatedAt}>{displayTimestamp(item.updatedAt)}</time>:</strong> {item.correction.charAt(0).toLowerCase() + item.correction.slice(1)}</p>}
          </header>

          <figure className={styles.figure}>
            <div className={styles.heroImage}>
              <Image src={articleImage(item, 1500)} alt={item.alt} fill priority style={item.imageType === 'real' ? { objectFit: 'contain' } : undefined} placeholder={photoBlur(item.image) ? 'blur' : 'empty'} blurDataURL={photoBlur(item.image)} sizes="(max-width: 640px) calc(100vw - 36px), (max-width: 970px) calc(100vw - 64px), 920px" />
            </div>
            <figcaption>
              <span><strong>{item.imageType === 'real' ? 'Imagem real.' : 'Imagem ilustrativa.'}</strong> {item.caption}</span>
              <span className={styles.credit}>Crédito: {item.creditUrl ? <a href={item.creditUrl} target="_blank" rel="noopener noreferrer">{item.credit}</a> : item.credit}{item.licenseUrl && <> · <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">{item.license}</a> · redimensionada</>}</span>
            </figcaption>
          </figure>

          <div className={styles.body}>
            <p className={styles.lead}>{item.lead}</p>
            {item.video && (
              <section className={styles.articleVideo} aria-labelledby="video-da-materia">
                <h2 id="video-da-materia">{item.video.title}</h2>
                <video controls playsInline preload="metadata" poster={item.video.poster} aria-labelledby="video-da-materia" aria-describedby="resumo-do-video">
                  <source src={item.video.src} type="video/mp4" />
                  <a href={item.video.src}>Abrir o vídeo em MP4</a>
                </video>
                <p id="resumo-do-video">{item.video.summary}</p>
              </section>
            )}

            {item.keyPoints && <section aria-labelledby="em-resumo" className="article-update">
              <h2 id="em-resumo">Em resumo</h2>
              <ul>{item.keyPoints.map((point) => <li key={point}>{point}</li>)}</ul>
            </section>}
            {item.comparison && <section className={styles.articleSection} aria-labelledby="comparativo">
              <h2 id="comparativo">{item.comparison.title ?? 'Comparação entre 2026 e 2027'}</h2>
              <div className={styles.tableWrap}>
                <table className={styles.comparisonTable}>
                  <thead><tr>{item.comparison.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
                  <tbody>{item.comparison.rows.map((row) => <tr key={row.join('|')}>{row.map((cell, index) => index === 0 ? <th key={cell} scope="row">{cell}</th> : <td key={cell}>{cell}</td>)}</tr>)}</tbody>
                </table>
              </div>
              {item.comparison.note && <p className={styles.tableNote}>{item.comparison.note}</p>}
            </section>}
            {item.sections.map(({ heading, paragraphs }) => (
              <section className={styles.articleSection} key={heading}>
                <h2>{heading}</h2>
                {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </section>
            ))}
            <section className={styles.sources} aria-labelledby="fontes">
              <h2 id="fontes">Fontes</h2>
              <ul>
                {item.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.name} <ArrowUpRight size={15} aria-hidden="true" /><span className={styles.srOnly}> (nova aba)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
            <ShareLinks title={item.title} url={url} />
          </div>
        </article>

        {related.length > 0 && (
          <section className={styles.related} aria-labelledby="leia-tambem">
            <span className={styles.kicker}>CONTINUE LENDO</span>
            <h2 id="leia-tambem">Leia também</h2>
            <ul>
              {related.map((story) => (
                <li key={story.slug}>
                  <Link href={articlePath(story.slug)}>
                    <span className={styles.kicker}>{story.category}</span>
                    <strong>{story.title}</strong>
                    <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <aside className={styles.podcast} aria-labelledby="podcast-artigo">
          <span className={styles.kicker}>PODCAST</span>
          <h2 id="podcast-artigo">Mundo Digital Lucrativo</h2>
          <p>Conversas sobre negócios digitais, criação e renda na internet.</p>
          <a href={SPOTIFY_URL} target="_blank" rel="noopener noreferrer"><Headphones size={16} aria-hidden="true" /> Ouvir no Spotify <ArrowUpRight size={14} aria-hidden="true" /><span className={styles.srOnly}> (nova aba)</span></a>
        </aside>
        <Link className={styles.back} href="/"><ArrowLeft size={16} aria-hidden="true" /> Voltar para a home</Link>
      </main>

      <footer className={styles.footer}>
        <div className="wrap">
          <Link className="brand" href="/" aria-label="Info Central, início"><span className="brand-name">INFO<span>CENTRAL</span></span></Link>
          <nav className="editorial-footer" aria-label="Institucional">{EDITORIAL_LINKS.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}<Link href="/contato">Contato da redação</Link></nav>
        </div>
      </footer>
    </>
  )
}
