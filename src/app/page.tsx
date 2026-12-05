import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, Headphones, Instagram, Play, Radio, TrendingUp, Youtube } from 'lucide-react'

const image = (id: string, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

const stories = [
  {
    category: 'DINHEIRO PÚBLICO', title: 'PEC do ajuste fiscal deve prever corte de 30% nas emendas',
    summary: 'Proposta em discussão mira as emendas parlamentares obrigatórias e promete preservar gastos sociais. O texto ainda depende de articulação no Congresso.',
    date: '02 DEZ, 2026', source: 'Folha de S.Paulo', sourceUrl: 'https://www1.folha.uol.com.br/mercado/2026/12/pec-do-ajuste-fiscal-deve-prever-corte-de-emendas-e-contencao-na-previdencia-se-divida-publica-subir.shtml', image: 'photo-1529107386315-e1a2ed48a620', alt: 'Cúpula do Congresso Nacional em Brasília',
  },
  {
    category: 'POLÍTICA', title: 'PEC da Segurança Pública abre caminho para nova pasta sob comando de Alckmin',
    summary: 'Promulgada pelo Congresso, a emenda reorganiza a atuação federal na área. O vice-presidente disse que assumirá o comando do novo ministério.',
    date: '03 DEZ, 2026', source: 'Planalto', sourceUrl: 'https://www.gov.br/planalto/pt-br/vice-presidencia/central-de-conteudo/discursos/palavras-do-vice-presidente-durante-a-promulgacao-da-pec-da-seguranca-publica-3-de-dezembro-de-2026', image: 'photo-1523995462485-3d171b5c8fa9', alt: 'Palácio do Planalto, sede do governo federal',
  },
  {
    category: 'STF', title: 'Lei da Dosimetria: STF começa julgamento em plenário virtual',
    summary: 'A análise está prevista de 4 a 15 de dezembro e discute a validade da lei. Uma eventual redução de pena não equivale a absolvição ou anistia.',
    date: '04 DEZ, 2026', source: 'JOTA', sourceUrl: 'https://www.jota.info/stf/do-supremo/moraes-vota-pela-validade-da-lei-da-dosimetria-e-diz-que-plenamente-compativel-com-a-constituicao', image: 'photo-1589829545856-d10d557cf95f', alt: 'Fachada de um edifício de tribunal',
  },
  {
    category: 'ESPORTE', title: 'Yuri Alberto pede rescisão de contrato com o Corinthians',
    summary: 'Atacante acionou a Justiça do Trabalho por atrasos nos pagamentos. Com 11 gols, terminou 2026 como artilheiro do clube.',
    date: '03 DEZ, 2026', source: 'ge', sourceUrl: 'https://ge.globo.com/google/amp/futebol/times/corinthians/noticia/2026/12/03/yuri-alberto-pede-rescisao-de-contrato-com-corinthians-por-atrasos-de-salarios.ghtml', image: 'photo-1522778119026-d647f0596c20', alt: 'Jogadores disputam uma partida de futebol em um estádio',
  },
]

const videoItems = [
  { title: 'O que muda com a nova proposta de ajuste fiscal?', duration: '1:24', image: 'photo-1529107386315-e1a2ed48a620', label: 'ENTENDA' },
  { title: 'STF e dosimetria: os próximos passos do julgamento', duration: '0:58', image: 'photo-1589829545856-d10d557cf95f', label: 'EM 1 MINUTO' },
  { title: 'Yuri Alberto pede rescisão: o que se sabe até agora', duration: '1:12', image: 'photo-1522778119026-d647f0596c20', label: 'GIRO ESPORTIVO' },
]

function Brand() {
  return <Link href="#inicio" className="brand" aria-label="Info Central, início"><span className="brand-mark">IC<span>.</span></span><span className="brand-name">INFO<span>CENTRAL</span></span></Link>
}

function SectionHeading({ eyebrow, title, href, linkLabel = 'Ver todas' }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{href && <Link className="text-link" href={href}>{linkLabel}<ArrowRight size={16} /></Link>}</div>
}

export default function Home() {
  return <main id="inicio">
    <div className="topline"><div className="wrap topline-inner"><span><span className="live-dot" /> Informação em movimento</span><span className="topline-date">SEXTA-FEIRA, 4 DE DEZEMBRO DE 2026</span><a href="mailto:talles18araujo@gmail.com">Fale com a redação <ArrowUpRight size={13} /></a></div></div>

    <header className="site-header"><div className="wrap header-main"><Brand /><div className="header-right"><span className="header-note">Notícia com contexto.<br /><b>Sem ruído.</b></span><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer" className="listen-button"><Headphones size={16} /> Ouvir o podcast <ArrowUpRight size={14} /></a></div></div>
      <nav className="nav-bar wrap" aria-label="Navegação principal"><div className="nav-links"><a href="#ultimas">Política</a><a href="#ultimas">Dinheiro público</a><a href="#ultimas">Congresso</a><a href="#ultimas">STF</a><a href="#ultimas">Esporte</a></div><span className="nav-tag">JORNALISMO INDEPENDENTE <span>✳</span></span></nav>
    </header>

    <section className="hero wrap" aria-labelledby="hero-title"><div className="hero-copy"><div className="hero-kicker"><span className="kicker-line" /> DESTAQUE DO DIA <span className="kicker-date">04.12.26</span></div><h1 id="hero-title">Ajuste fiscal: governo envia PEC ao Congresso com corte nas emendas</h1><p className="hero-summary">Texto prevê redução de até 30% e mantém de fora os recursos para saúde e educação. Proposta deve chegar ao Senado na segunda.</p><div className="hero-meta"><span className="meta-category">DINHEIRO PÚBLICO</span><span className="meta-divider" /> <span><Clock3 size={14} /> 4 min de leitura</span></div><Link className="primary-button" href="#ultimas">Leia a matéria <ArrowRight size={17} /></Link><div className="hero-index"><span>01</span><span className="index-rule" /><span>04</span><ArrowDown size={14} /></div></div><div className="hero-image"><Image src={image('photo-1529107386315-e1a2ed48a620', 1800)} alt="Edifício do Congresso Nacional em Brasília ao entardecer" fill priority sizes="(max-width: 800px) 100vw, 58vw" className="cover-image" /><div className="hero-image-shade" /><div className="image-caption"><span>BRASÍLIA · DF</span><span>FOTO: ARQUIVO / INFO CENTRAL</span></div><div className="image-badge"><span>EM PAUTA</span><b>Decisões que<br />afetam você.</b></div></div></section>

    <section className="ticker" aria-label="Manchetes rápidas"><div className="wrap ticker-inner"><span className="ticker-label"><TrendingUp size={14} /> AGORA</span><div className="ticker-content"><span>Governo envia proposta de ajuste fiscal ao Congresso</span><i>✳</i><span>STF abre julgamento sobre dosimetria</span><i>✳</i><span>Yuri Alberto pede rescisão de contrato</span></div><ArrowRight size={15} className="ticker-arrow" /></div></section>

    <section className="latest wrap" id="ultimas"><SectionHeading eyebrow="ACOMPANHE" title="Últimas notícias" href="#ultimas" linkLabel="Mais notícias" /><div className="story-grid">{stories.map((story, index) => <article className={`story-card ${index === 0 ? 'story-feature' : ''}`} key={story.title}><Link href="#sobre" className="story-image"><Image src={image(story.image, 900)} alt={story.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 25vw" className="cover-image" /><span className="story-number">0{index + 1}</span></Link><div className="story-body"><div className="story-topline"><span>{story.category}</span><time>{story.date}</time></div><h3><Link href="#sobre">{story.title}</Link></h3><p>{story.summary}</p><a className="source-link" href={story.sourceUrl} target="_blank" rel="noreferrer">Fonte: {story.source} <ArrowUpRight size={12} /></a><Link className="story-more" href="#sobre" aria-label={`Leia: ${story.title}`}><ArrowRight size={17} /></Link></div></article>)}</div></section>

    <section className="video-section" id="videos"><div className="wrap"><SectionHeading eyebrow="DIRETO AO PONTO" title="Vídeos" href="https://www.instagram.com/" linkLabel="Ver canal" /><div className="video-grid">{videoItems.map((video, index) => <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="video-card" key={video.title}><div className="video-poster"><Image src={image(video.image, 700)} alt={`Imagem de capa: ${video.title}`} fill sizes="(max-width: 700px) 70vw, 24vw" className="cover-image" /><div className="video-vignette" /><span className="video-label">{video.label}</span><span className="play-button"><Play size={19} fill="currentColor" /></span><span className="video-duration">{video.duration}</span><span className="video-vertical">IC<span>.</span></span></div><div className="video-copy"><span>0{index + 1} / VÍDEO</span><h3>{video.title}</h3></div></a>)}</div></div></section>

    <section className="podcast-section wrap" id="podcast"><div className="podcast-card"><div className="podcast-art"><div className="soundwave"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><span className="podcast-art-label">INFO CENTRAL APRESENTA</span><b>MUNDO<br /><em>DIGITAL</em><br />LUCRATIVO<span className="period">.</span></b><span className="podcast-art-small">IDEIAS PARA O PRÓXIMO CAPÍTULO</span></div><div className="podcast-copy"><span className="eyebrow">PODCAST · MUNDO DIGITAL LUCRATIVO</span><h2>Boas ideias<br />merecem ser ouvidas.</h2><p>Conversas sobre negócios digitais, criação e as possibilidades de um mundo em constante transformação.</p><div className="podcast-actions"><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer" className="spotify-button"><Radio size={17} /> Ouvir no Spotify <ArrowUpRight size={14} /></a><a className="podcast-site-link" href="https://mundo-digital-lucrativo.vercel.app" target="_blank" rel="noreferrer">Conheça o projeto <ArrowRight size={15} /></a></div></div><span className="podcast-serial">IC / PODCAST — 001</span></div></section>

    <section className="sponsor-wrap wrap" aria-label="Espaço para patrocínio"><div className="sponsor-slot"><span className="sponsor-label">ESPAÇO RESERVADO</span><span className="sponsor-placeholder">Sua marca em boa companhia.</span><span className="sponsor-contact">ANUNCIE COM A GENTE <ArrowUpRight size={13} /></span></div></section>

    <section className="about-section" id="sobre"><div className="wrap about-grid"><div className="about-intro"><span className="eyebrow">QUEM SOMOS</span><h2>Informação boa<br />muda a conversa<span>.</span></h2></div><div className="about-copy"><p>Informação confiável, impactante e atualizada. Notícias e conteúdos relevantes de forma clara e objetiva.</p><div className="about-bottom"><a className="facebook-link" href="https://www.facebook.com/GIOVANAFA22" target="_blank" rel="noreferrer">Acompanhe no Facebook <ArrowUpRight size={15} /></a><div className="affiliate-note"><span>CURADORIA INFO CENTRAL</span><p>Indicações úteis, escolhidas com cuidado.</p><span className="affiliate-muted">Links de afiliados em breve</span></div></div></div></div></section>

    <footer className="site-footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><Brand /><p>Informação que importa.<br />Do Brasil para você.</p></div><div className="footer-col"><span>EXPLORE</span><a href="#ultimas">Últimas notícias</a><a href="#videos">Vídeos</a><a href="#podcast">Podcast</a></div><div className="footer-col"><span>ENCONTRE A GENTE</span><a href="https://www.facebook.com/GIOVANAFA22" target="_blank" rel="noreferrer"><span>Facebook</span><ArrowUpRight size={13} /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><span>Instagram</span><ArrowUpRight size={13} /></a><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer"><span>Spotify</span><ArrowUpRight size={13} /></a></div><div className="footer-contact"><span>CONTATO COMERCIAL</span><a href="mailto:talles18araujo@gmail.com">talles18araujo@gmail.com <ArrowUpRight size={15} /></a><span className="contact-note">Parcerias e publicidade</span></div></div><div className="footer-bottom"><span>© 2026 INFO CENTRAL. TODOS OS DIREITOS RESERVADOS.</span><span>JORNALISMO FEITO COM CLAREZA <span className="footer-star">✳</span></span><a href="#inicio">VOLTAR AO TOPO ↑</a></div></div></footer>
  </main>
}

