import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, ChevronDown, Headphones, Radio, Search } from 'lucide-react'
import { articles, articlePath, articleImage, type Article } from '@/lib/articles'
import { CATEGORIES, categoryPath, newestFirst } from '@/lib/categories'
import { EDITORIAL_LINKS, REDACAO_EMAIL } from '@/app/_components/PortalPage'
import mosaic from './mosaic.module.css'
import { FACEBOOK_PAGE, photoBlur } from '@/lib/media'
import { publicationDay } from '@/lib/dates'

const newest = newestFirst(Array.from(new Map(articles.map((item) => [item.slug, item])).values()))
const featured = newest[0]
const mainCategory = (story: Article) => {
  const labels = story.category.split('/').map((label) => label.trim())
  if (labels.includes('CONGRESSO')) return 'congresso'
  return CATEGORIES.find(({ label }) => label.toLocaleUpperCase('pt-BR') === labels[0])?.slug
}
const spotlights: Article[] = []
for (const category of ['tecnologia', 'esporte']) {
  const story = newest.find((item) => item.slug !== featured?.slug && mainCategory(item) === category)
  if (story) spotlights.push(story)
}
const homepageSlugs = new Set([featured?.slug, ...spotlights.map(({ slug }) => slug)])
for (const story of newest) {
  if (spotlights.length >= 2) break
  if (homepageSlugs.has(story.slug)) continue
  spotlights.push(story)
  homepageSlugs.add(story.slug)
}
const sectionOrder = ['politica', 'justica', 'tecnologia', 'esporte', 'dinheiro-publico', 'stf', 'congresso']
const sections = sectionOrder.flatMap((slug) => {
  const category = CATEGORIES.find((entry) => entry.slug === slug)
  const stories = newest.filter((story) => !homepageSlugs.has(story.slug) && mainCategory(story) === slug).slice(0, 3)
  return category && stories.length ? [{ ...category, stories }] : []
})
const storyIds: Record<string, string> = {
  'triplex-guaruja-penhora': 'triplex-guaruja',
  'leiloes-baterias-energia': 'baterias-energia',
  'brasil-japao-selecao-feminina': 'selecao-feminina',
  'ajuste-fiscal-emendas': 'ajuste-fiscal',
  'mp-ministerio-seguranca-publica': 'seguranca-publica',
  'lei-dosimetria-stf': 'dosimetria',
  'yuri-alberto-rescisao-corinthians': 'corinthians',
}
const cardDate = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC',
})

function Brand() {
  return <Link href="#inicio" className="brand" aria-label="Info Central, início"><span className="brand-name">INFO<span>CENTRAL</span></span></Link>
}

function SectionHeading({ eyebrow, title, href, linkLabel = 'Ver todas' }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{href && <Link className="text-link" href={href}>{linkLabel}<ArrowRight size={16} /></Link>}</div>
}

function MosaicCard({ story, variant, category }: { story: Article; variant: 'hero' | 'highlight' | 'lead' | 'detail'; category?: string }) {
  const displayCategory = category ?? CATEGORIES.find(({ slug }) => slug === mainCategory(story))?.label ?? story.category
  const Heading = variant === 'hero' ? 'h1' : 'h3'
  const day = publicationDay(story)
  return <article className={mosaic[variant]} id={storyIds[story.slug] ?? story.slug} data-mosaic-story={story.slug}>
    <Link className={mosaic.storyLink} href={articlePath(story.slug)} aria-labelledby={`titulo-${story.slug}`}>
      <div className={mosaic.photo}>
        <Image
          src={articleImage(story, variant === 'hero' ? 1450 : 900)} alt={story.alt}
          fill priority={variant === 'hero'} placeholder="blur" blurDataURL={photoBlur(story.image)}
          sizes={variant === 'hero' ? '(max-width: 720px) 100vw, 60vw' : '(max-width: 720px) 50vw, 33vw'}
          className={mosaic.image}
        />
      </div>
      <div className={mosaic.storyCopy}>
        {(variant === 'hero' || variant === 'highlight') && <span className={mosaic.tag}>{displayCategory}</span>}
        <Heading id={`titulo-${story.slug}`}>{story.title}</Heading>
        {variant === 'hero' && <p className={mosaic.summary}>{story.summary}</p>}
        <div className={mosaic.storyMeta}><time dateTime={day}>{cardDate.format(new Date(day + 'T12:00:00Z'))}</time>{variant === 'hero' && <span>Ler matéria <ArrowRight size={16} /></span>}</div>
        {variant === 'hero' && story.caption && <span className={mosaic.credit}>Imagem de apoio · {story.credit}</span>}
      </div>
    </Link>
  </article>
}

export default function Home() {
  return <main id="inicio">
    <div className={mosaic.front}>
      <div className={mosaic.topline}><div className={mosaic.shell}><span>● &nbsp; Redação Info Central</span><Link href="/contato">Fale com a redação <ArrowUpRight size={13} /></Link></div></div>
      <header className={mosaic.shell}>
        <div className={mosaic.masthead}>
          <div><Link className={mosaic.wordmark} href="/" aria-label="Info Central, início">INFO<span>CENTRAL</span></Link><p>Notícia com contexto. Sem ruído.</p></div>
          <div className={mosaic.tools}>
            <Link href="/busca"><Search size={15} aria-hidden="true" /> Buscar</Link>
            <Link className={mosaic.desktop} href="/arquivo">Arquivo</Link>
            <a className={mosaic.desktop} href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer"><Headphones size={15} aria-hidden="true" /> Ouvir podcast</a>
          </div>
        </div>
        <nav className={mosaic.nav} aria-label="Editorias">
          <Link className={mosaic.current} href="#capa" aria-current="page">Capa</Link>
          {CATEGORIES.map(({ slug, label }) => <Link className={['politica', 'justica', 'tecnologia'].includes(slug) ? undefined : mosaic.desktop} key={slug} href={categoryPath(slug)}>{label}</Link>)}
          <Link className={mosaic.desktop} href="#videos">Vídeos</Link>
          <details className={mosaic.moreNav}>
            <summary>Mais <ChevronDown size={15} aria-hidden="true" /></summary>
            <div>{CATEGORIES.map(({ slug, label }) => <Link key={slug} href={categoryPath(slug)}>{label}</Link>)}<Link href="#videos">Vídeos</Link><Link href="#podcast">Podcast</Link><Link href="/arquivo">Arquivo</Link></div>
          </details>
        </nav>
      </header>
      <div className={mosaic.shell}>
        {featured && <section className={mosaic.capa} id="capa" aria-label="Destaques da capa">
          <p className={mosaic.eyebrow}>Destaques da capa</p>
          <div className={mosaic.heroGrid}>
            <MosaicCard story={featured} variant="hero" />
            {spotlights.length > 0 && <div className={mosaic.spotlights}>{spotlights.map((story) => <MosaicCard key={story.slug} story={story} variant="highlight" />)}</div>}
          </div>
        </section>}
        <section className={mosaic.editorias} id="ultimas" aria-label="Notícias por editoria">
          <p className={mosaic.eyebrow}>Por editoria</p>
          <div className={mosaic.deskGrid}>
            {sections.map(({ slug, label, stories }) => <section key={slug} aria-labelledby={`editoria-${slug}`} className={mosaic.desk}>
              <div className={mosaic.deskHead}><h2 id={`editoria-${slug}`}>{label}</h2><Link href={categoryPath(slug)} aria-label={`Ver editoria de ${label}`}>Ver editoria <ArrowRight size={14} /></Link></div>
              <MosaicCard story={stories[0]} variant="lead" category={label} />
              {stories.length > 1 && <div className={mosaic.deskDetails}>{stories.slice(1).map((story) => <MosaicCard key={story.slug} story={story} variant="detail" category={label} />)}</div>}
            </section>)}
          </div>
          <Link href="/arquivo" className={mosaic.archive}>Ver o arquivo completo <ArrowRight size={16} /></Link>
        </section>
      </div>
    </div>

    <section className="video-section" id="videos">
      <div className="wrap">
        <SectionHeading eyebrow="INFO CENTRAL" title="Vídeos" />
        <div className="audit-video-grid">
          <article className="video-card" id="react-maioridade-penal">
            <video controls playsInline preload="none" poster="/media/react-maioridade-penal-poster.webp" aria-label="React: discussão na Câmara sobre a redução da maioridade penal">
              <source src="/media/react-maioridade-penal.mp4" type="video/mp4" />
              Seu navegador não oferece suporte a este player.
            </video>
            <div className="video-copy">
              <span>VÍDEO DE REAÇÃO · CONGRESSO</span>
              <h3>Maioridade penal: o bate-boca na Câmara e o que falta votar</h3>
              <p style={{ fontSize: 10, lineHeight: 1.6, color: '#c6d0de', margin: '8px 0 10px' }}>A comissão aprovou o parecer, mas a proposta ainda não é lei. Trecho da discussão: Sargento Fahur / X.</p>
              <Link className="text-link" href="/noticias/maioridade-penal-16-anos">Leia a matéria <ArrowRight size={14} /></Link>
              <a className="text-link" href="https://x.com/SargentoFAHUR/status/2130358297488138263" target="_blank" rel="noopener noreferrer">Veja a gravação original <ArrowUpRight size={14} /></a>
            </div>
          </article>
          <article className="video-card">
            <video controls playsInline preload="none" poster="/media/react-carreta-poster.webp" aria-label="Vídeo de reação: estrutura de comércio cede após passagem de carreta">
              <source src="/media/react-carreta.mp4" type="video/mp4" />
            </video>
            <div className="video-copy">
              <span>VÍDEO DE REAÇÃO · TRÂNSITO</span>
              <h3>Estrutura de comércio cede após passagem de carreta</h3>
              <p style={{ fontSize: 10, lineHeight: 1.6, color: '#c6d0de', margin: '8px 0 10px' }}>Local e causa não confirmados. Reação ilustrativa criada com IA.</p>
              <a className="text-link" href="https://www.tiktok.com/@jardisonbarbosa17/video/7703995698890558726" target="_blank" rel="noopener noreferrer">Vídeo original: @jardisonbarbosa17 <ArrowUpRight size={14} /></a>
            </div>
          </article>
          <article className="video-card">
            <video controls playsInline preload="none" poster="/media/baterias-poster.webp" aria-label="Reportagem sobre os leilões de baterias">
              <source src="/media/baterias-video.mp4" type="video/mp4" />
              Seu navegador não oferece suporte a este player.
            </video>
            <div className="video-copy"><h3>Leilões de baterias: o que muda na rede de energia</h3><Link className="text-link" href="/noticias/leiloes-baterias-energia">Leia a matéria <ArrowRight size={14} /></Link></div>
          </article>
        </div>
        <div className="audit-video-links">
          <a href={FACEBOOK_PAGE} target="_blank" rel="noopener noreferrer">Acompanhe no Facebook <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </section>

    <section className="podcast-section wrap" id="podcast"><div className="podcast-card"><div className="podcast-art"><div className="soundwave"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><span className="podcast-art-label">INFO CENTRAL APRESENTA</span><b>MUNDO<br /><em>DIGITAL</em><br />LUCRATIVO<span className="period">.</span></b><span className="podcast-art-small">IDEIAS PARA O PRÓXIMO CAPÍTULO</span></div><div className="podcast-copy"><span className="eyebrow">PODCAST · MUNDO DIGITAL LUCRATIVO</span><h2>Boas ideias<br />merecem ser ouvidas.</h2><p>Conversas sobre negócios digitais, criação e as possibilidades de um mundo em constante transformação.</p><div className="podcast-actions"><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer" className="spotify-button"><Radio size={17} /> Ouvir no Spotify <ArrowUpRight size={14} /></a><a className="podcast-site-link" href="https://mundo-digital-lucrativo.vercel.app" target="_blank" rel="noreferrer">Conheça o projeto <ArrowRight size={15} /></a></div></div><span className="podcast-serial">IC / PODCAST — 001</span></div></section>

    <section className="wrap mb-12" aria-label="Newsletter"><div className="sponsor-slot"><strong>Receba notícias da Info Central</strong><Link className="text-link" href="/newsletter">Pedir inscrição na newsletter <ArrowRight size={16} /></Link></div></section>
    <section className="sponsor-wrap wrap" aria-label="Espaço para patrocínio"><div className="sponsor-slot"><span className="sponsor-label">ESPAÇO RESERVADO</span><span className="sponsor-placeholder">Sua marca em boa companhia.</span><Link className="sponsor-contact" href="/contato?assunto=anuncio">ANUNCIE COM A GENTE <ArrowUpRight size={13} /></Link></div></section>

    <section className="about-section" id="sobre"><div className="wrap about-grid"><div className="about-intro"><span className="eyebrow">QUEM SOMOS</span><h2>Informação boa<br />muda a conversa<span>.</span></h2></div><div className="about-copy"><p>Informação confiável, impactante e atualizada. Notícias e conteúdos relevantes de forma clara e objetiva.</p><div className="about-bottom"><Link className="text-link" href="/quem-somos">Conheça a redação <ArrowRight size={15} /></Link><a className="facebook-link" href={FACEBOOK_PAGE} target="_blank" rel="noreferrer">Acompanhe no Facebook <ArrowUpRight size={15} /></a></div></div></div></section>

    <footer className="site-footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><Brand /><p>Informação que importa.<br />Do Brasil para você.</p></div><div className="footer-col"><span>EXPLORE</span><a href="#ultimas">Editorias</a><a href="#videos">Vídeos</a><a href="#podcast">Podcast</a></div><div className="footer-col"><span>ENCONTRE A GENTE</span><a href={FACEBOOK_PAGE} target="_blank" rel="noreferrer"><span>Acompanhe no Facebook</span><ArrowUpRight size={13} /></a><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer"><span>Spotify</span><ArrowUpRight size={13} /></a></div><div className="footer-contact"><span>CONTATO COMERCIAL</span><Link href="/contato">Fale com a redação <ArrowRight size={15} /></Link><a href={`mailto:${REDACAO_EMAIL}`}>{REDACAO_EMAIL}</a><span className="contact-note">Parcerias e publicidade</span></div></div><nav className="editorial-footer" aria-label="Institucional">{EDITORIAL_LINKS.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}<Link href="/arquivo">Arquivo</Link><Link href="/contato">Contato da redação</Link></nav><div className="footer-bottom"><span>© 2026 INFO CENTRAL. TODOS OS DIREITOS RESERVADOS.</span><span>JORNALISMO FEITO COM CLAREZA <span className="footer-star">✳</span></span><a href="#inicio">VOLTAR AO TOPO ↑</a></div></div></footer>
  </main>
}

