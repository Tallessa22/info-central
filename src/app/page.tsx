import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Headphones, Radio } from 'lucide-react'
import { articles, articlePath, articleImage } from '@/lib/articles'
import { CATEGORIES, categoryPath, newestFirst } from '@/lib/categories'
import { EDITORIAL_LINKS, SearchForm, REDACAO_EMAIL } from '@/app/_components/PortalPage'
import CategoryLabels from '@/app/_components/CategoryLabels'
import MobileCategories from '@/app/_components/MobileCategories'
import { FACEBOOK_PAGE, photoBlur } from '@/lib/media'
import { publicationDay } from '@/lib/dates'

const newest = newestFirst(Array.from(new Map(articles.map((item) => [item.slug, item])).values()))
const featured = articles.find(({ slug }) => slug === 'ajuste-fiscal-emendas')!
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

export default function Home() {
  return <main id="inicio">
    <div className="topline"><div className="wrap topline-inner"><span><span className="live-dot" /> Redação Info Central</span><Link href="/contato">Fale com a redação <ArrowUpRight size={13} /></Link></div></div>

    <header className="site-header"><div className="wrap header-main"><Brand /><div className="header-right"><span className="header-note">Notícia com contexto.<br /><b>Sem ruído.</b></span><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer" className="listen-button"><Headphones size={16} /> Ouvir o podcast <ArrowUpRight size={14} /></a></div></div>
      <nav className="nav-bar wrap" aria-label="Navegação principal"><MobileCategories /><div className="nav-links">{CATEGORIES.map(({ slug, label }) => <Link key={slug} href={categoryPath(slug)}>{label}</Link>)}<Link href="/arquivo">Arquivo</Link></div><span className="nav-tag">JORNALISMO INDEPENDENTE <span>✳</span></span></nav>
    </header>

    <section className="hero wrap" aria-labelledby="hero-title"><div className="hero-copy"><div className="hero-kicker"><span className="kicker-line" /> EM DESTAQUE</div><h1 id="hero-title">{featured.title}</h1><p className="hero-summary !text-sm">{featured.summary}</p><div className="hero-meta"><span className="meta-category">{featured.category}</span><span>{featured.status}</span></div><Link className="primary-button" href={articlePath(featured.slug)}>Leia a matéria <ArrowRight size={17} /></Link></div><div className="hero-image"><Image src={articleImage(featured, 1450)} alt={featured.alt} fill priority placeholder="blur" blurDataURL={photoBlur(featured.image)} sizes="(max-width: 800px) 100vw, 58vw" className="cover-image" /><div className="hero-image-shade" /><div className="image-caption"><span>IMAGEM ILUSTRATIVA</span><span>{featured.credit}</span></div></div></section>

    <div className="wrap search-home"><SearchForm /></div>

    <section className="latest wrap" id="ultimas"><SectionHeading eyebrow="ACOMPANHE" title="Últimas notícias" href="/arquivo" linkLabel="Ver arquivo" /><div className="story-grid">{newest.map((story, index) => <article className={`story-card ${index === 0 ? 'story-feature' : ''}`} id={storyIds[story.slug] ?? story.slug} key={story.slug}>
      <Link className="story-card-link" href={articlePath(story.slug)} aria-labelledby={`titulo-${story.slug}`}>
        <div className="story-image"><Image src={articleImage(story, 900)} alt={story.alt} fill placeholder="blur" blurDataURL={photoBlur(story.image)} sizes="(max-width: 620px) 38vw, (max-width: 900px) 50vw, 25vw" className="cover-image" /><span className="story-number">{String(index + 1).padStart(2, '0')}</span></div>
        <div className="story-body [&_p]:!text-sm [&_time]:!text-xs">
          <div className="story-topline"><CategoryLabels article={story} /><time dateTime={publicationDay(story)}>{cardDate.format(new Date(publicationDay(story) + 'T12:00:00Z')).toUpperCase()}</time></div>
          <h3 id={`titulo-${story.slug}`}>{story.title}</h3><p>{story.summary}</p>
          <span className="story-status">{story.status}</span><span className="story-more" aria-hidden="true"><ArrowRight size={17} /></span>
        </div>
      </Link>
    </article>)}</div></section>

    <section className="video-section" id="videos">
      <div className="wrap">
        <SectionHeading eyebrow="INFO CENTRAL" title="Vídeos" />
        <div className="audit-video-grid">
          <article className="video-card">
            <iframe src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Freel%2F3754000898106566%2F&show_text=false&width=500&height=889" width="500" height="889" style={{ width: '100%', aspectRatio: '9 / 16', display: 'block', border: 0, background: '#07172d' }} scrolling="no" frameBorder="0" allowFullScreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy" title="Vídeo de reação: estrutura de comércio cede após passagem de carreta" />
            <div className="video-copy"><span>VÍDEO DE REAÇÃO · TRÂNSITO</span><h3>Estrutura de comércio cede após passagem de carreta</h3><p style={{ fontSize: 10, lineHeight: 1.6, color: '#c6d0de', margin: '8px 0 10px' }}>Local e causa não confirmados.</p><a className="text-link" href="https://facebook.com/reel/3754000898106566/" target="_blank" rel="noopener noreferrer">Ver no Facebook <ArrowUpRight size={14} /></a></div>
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

    <footer className="site-footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><Brand /><p>Informação que importa.<br />Do Brasil para você.</p></div><div className="footer-col"><span>EXPLORE</span><a href="#ultimas">Últimas notícias</a><a href="#videos">Vídeos</a><a href="#podcast">Podcast</a></div><div className="footer-col"><span>ENCONTRE A GENTE</span><a href={FACEBOOK_PAGE} target="_blank" rel="noreferrer"><span>Acompanhe no Facebook</span><ArrowUpRight size={13} /></a><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer"><span>Spotify</span><ArrowUpRight size={13} /></a></div><div className="footer-contact"><span>CONTATO COMERCIAL</span><Link href="/contato">Fale com a redação <ArrowRight size={15} /></Link><a href={`mailto:${REDACAO_EMAIL}`}>{REDACAO_EMAIL}</a><span className="contact-note">Parcerias e publicidade</span></div></div><nav className="editorial-footer" aria-label="Institucional">{EDITORIAL_LINKS.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}<Link href="/arquivo">Arquivo</Link><Link href="/contato">Contato da redação</Link></nav><div className="footer-bottom"><span>© 2026 INFO CENTRAL. TODOS OS DIREITOS RESERVADOS.</span><span>JORNALISMO FEITO COM CLAREZA <span className="footer-star">✳</span></span><a href="#inicio">VOLTAR AO TOPO ↑</a></div></div></footer>
  </main>
}

