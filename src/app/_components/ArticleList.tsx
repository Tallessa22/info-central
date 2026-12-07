import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { articleImage, articlePath, type Article } from '@/lib/articles'
import CategoryLabels from './CategoryLabels'
import { photoBlur } from '@/lib/media'
import styles from './portal.module.css'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' })
export function listArticleDate(date: string) { return dateFormatter.format(new Date(date + 'T12:00:00Z')) }

export default function ArticleList({ items, empty = 'Ainda não há notícias nesta seção.' }: { items: readonly Article[]; empty?: string }) {
  if (!items.length) return <p className={styles.empty}>{empty}</p>
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.slug}>
          <Link className={styles.card} href={articlePath(item.slug)}>
            <span className={styles.cover}><Image src={articleImage(item, 390)} alt="" fill placeholder="blur" blurDataURL={photoBlur(item.image)} sizes="(max-width: 580px) 100px, 170px" /></span>
            <span className={styles.cardContent}>
              <span className={styles.cardMeta}><CategoryLabels article={item} /><time dateTime={item.date}>{listArticleDate(item.date)}</time></span>
              <strong>{item.title}</strong>
              <span className={styles.cardDescription}>{item.summary}</span>
              <span className={styles.cardStatus}>{item.status}</span>
            </span>
            <ArrowRight className={styles.cardArrow} size={17} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
