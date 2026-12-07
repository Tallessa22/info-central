import Link from 'next/link'
import { ArrowLeft, ArrowRight, Search } from 'lucide-react'
import type { ReactNode } from 'react'
import { CATEGORIES, categoryPath } from '@/lib/categories'
import MobileCategories from './MobileCategories'
import styles from './portal.module.css'

export const EDITORIAL_LINKS = [
  { href: '/quem-somos', label: 'Quem somos' },
  { href: '/privacidade', label: 'Privacidade' },
  { href: '/termos', label: 'Termos de uso' },
  { href: '/correcoes', label: 'Correções' },
  { href: '/newsletter', label: 'Newsletter' },
] as const

export const REDACAO_EMAIL = 'talles18araujo@gmail.com'

export function SearchForm({ query = '' }: { query?: string }) {
  return (
    <form className={styles.search} role="search" action="/busca" method="get">
      <label className={styles.srOnly} htmlFor="portal-search">Buscar matérias no Info Central</label>
      <input id="portal-search" name="q" type="search" placeholder="Busque por um assunto" defaultValue={query} required maxLength={100} />
      <button type="submit"><Search size={16} aria-hidden="true" /> Buscar</button>
    </form>
  )
}

export default function PortalPage({ title, eyebrow, summary, children, tools }: {
  title: string; eyebrow: string; summary?: string; children: ReactNode; tools?: ReactNode
}) {
  return (
    <>
      <header className="site-header">
        <div className={`wrap header-main ${styles.head}`}>
          <Link className="brand" href="/" aria-label="Info Central, início"><span className="brand-name">INFO<span>CENTRAL</span></span></Link>
          <Link className={styles.navLink} href="/busca"><Search size={16} aria-hidden="true" /> Buscar</Link>
        </div>
        <nav className={`wrap article-category-nav ${styles.categories}`} aria-label="Editorias">
          <MobileCategories />
          <div className="wide-category-links">{CATEGORIES.map((category) => <Link key={category.slug} href={categoryPath(category.slug)}>{category.label}</Link>)}
          <Link href="/arquivo">Arquivo</Link></div>
        </nav>
      </header>
      <main className={styles.main}>
        <nav className={styles.breadcrumb} aria-label="Localização"><Link href="/">Início</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>
        <header className={styles.intro}>
          <span className={styles.kicker}>{eyebrow}</span>
          <h1>{title}</h1>
          {summary && <p>{summary}</p>}
        </header>
        {tools}
        {children}
        <Link className={styles.back} href="/"><ArrowLeft aria-hidden="true" size={16} /> Voltar para a home</Link>
      </main>
      <footer className={styles.footer}>
        <div className="wrap">
          <Link className="brand" href="/" aria-label="Info Central, início"><span className="brand-name">INFO<span>CENTRAL</span></span></Link>
          <nav aria-label="Institucional">{EDITORIAL_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}<Link href="/arquivo">Arquivo <ArrowRight size={13} aria-hidden="true" /></Link></nav>
        </div>
      </footer>
    </>
  )
}
