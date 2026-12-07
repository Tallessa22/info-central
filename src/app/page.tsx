import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Headphones, Play, Radio, TrendingUp } from 'lucide-react'

const image = (id: string, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

const stories = [
  {
    category: 'JUSTIÇA', title: 'Tríplex do Guarujá: Justiça bloqueia R$ 1,53 milhão para pagar dívida com espólio de Marisa Letícia',
    summary: 'A Justiça de São Paulo determinou a penhora de até R$ 1.530.455,01 dos recursos do leilão do tríplex. O detalhe que muda a história: a dívida é pelo apartamento 141-A, unidade convencional comprada por Marisa Letícia em 2005, e não pelo tríplex. O bloqueio não significa que o dinheiro já foi pago nem que Lula era dono do imóvel.',
    date: '06 DEZ, 2026', source: 'Gazeta Mercantil', sourceUrl: 'https://gazetamercantil.com/lula-triplex-guaruja-justica-bloqueio-milhao-marisa-leticia', image: 'photo-1486406146926-c627a92ad1ab', alt: 'Prédio residencial em imagem ilustrativa',
  },
  {
    category: 'TECNOLOGIA', title: 'Brasil contrata 93 projetos de baterias para guardar energia solar e usar à noite',
    summary: 'Dois leilões realizados em 2 e 4 de dezembro contrataram 2.997 MW em 93 projetos de armazenamento, com R$ 20,43 bilhões em investimentos. As baterias carregam quando há sobra de energia e devolvem à rede nos horários de pico. O início do suprimento está previsto para 1º de agosto de 2028.',
    date: '05 DEZ, 2026', source: 'UOL', sourceUrl: 'https://economia.uol.com.br/noticias/redacao/2026/12/04/leiloes-de-baterias-contratam-quase-3-gw-e-atraem-r-2043-bilhoes.ghtm', image: 'photo-1509391366360-2e959784a276', alt: 'Painéis solares em imagem ilustrativa',
  },
  {
    category: 'ESPORTE', title: 'Seleção perde para o Japão por 4 a 3',
    summary: 'A seleção brasileira feminina perdeu para o Japão por 4 a 3 em Okayama, na madrugada de 5 de dezembro, no último compromisso de 2026. Gols do Brasil: Priscila, Gio Garbelini e Raissa Bahia. Agora é preparação para a Copa de 2027, no Brasil.',
    date: '05 DEZ, 2026', source: 'UOL', sourceUrl: 'https://facebook.com/100085672534825/posts/pfbid0uNaYCGEEFXoA2DS8VJfVjkimhNj3ANP8EqgSqk3SUHEitrvqJS7GkaJXs2DraK9fl/', image: 'photo-1522778119026-d647f0596c20', alt: 'Jogadoras disputam uma partida de futebol em um estádio, em imagem ilustrativa',
  },
  {
    category: 'DINHEIRO PÚBLICO', title: 'PEC do ajuste fiscal deve prever corte de até 30% nas emendas',
    summary: 'Proposta em discussão mira as emendas parlamentares obrigatórias e promete preservar gastos sociais. O texto ainda depende de articulação no Congresso.',
    date: '02 DEZ, 2026', source: 'Folha de S.Paulo', sourceUrl: 'https://www1.folha.uol.com.br/mercado/2026/12/pec-do-ajuste-fiscal-deve-prever-corte-de-emendas-e-contencao-na-previdencia-se-divida-publica-subir.shtml', image: 'photo-1529107386315-e1a2ed48a620', alt: 'Plenário parlamentar em imagem ilustrativa',
  },
  {
    category: 'POLÍTICA', title: 'Governo cria Ministério da Segurança Pública sob comando de Alckmin',
    summary: 'A Medida Provisória nº 1.405, publicada em 4 de dezembro, cria a pasta e redefine as atribuições do Ministério da Justiça.',
    date: '04 DEZ, 2026', source: 'Casa Civil', sourceUrl: 'https://www.gov.br/casacivil/pt-br/assuntos/noticias/2026/dezembro/medida-provisoria-cria-ministerio-da-seguranca-publica-e-redefine-atribuicoes-do-ministerio-da-justica/', image: 'photo-1523995462485-3d171b5c8fa9', alt: 'Pilha de jornais impressos',
  },
  {
    category: 'STF', title: 'Dosimetria: STF registra quatro votos a favor da lei',
    summary: 'Em 4 de dezembro, o placar parcial era de 4 a 0 pela validade da lei. O julgamento virtual tem término previsto para 15 de dezembro.',
    date: '04 DEZ, 2026', source: 'Agência Brasil', sourceUrl: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/moraes-vota-favor-da-lei-da-dosimetria-e-placar-esta-4-0-no-stf', image: 'photo-1589829545856-d10d557cf95f', alt: 'Estátua da Justiça com uma balança',
  },
  {
    category: 'ESPORTE', title: 'Yuri Alberto pede rescisão de contrato com o Corinthians',
    summary: 'Atacante acionou a Justiça do Trabalho por atrasos nos pagamentos. Com 11 gols, terminou 2026 como artilheiro do clube.',
    date: '03 DEZ, 2026', source: 'ge', sourceUrl: 'https://ge.globo.com/google/amp/futebol/times/corinthians/noticia/2026/12/03/yuri-alberto-pede-rescisao-de-contrato-com-corinthians-por-atrasos-de-salarios.ghtml', image: 'photo-1522778119026-d647f0596c20', alt: 'Jogadores disputam uma partida de futebol em um estádio',
  },
]

const featured = stories[3]
const storyIds = ['triplex-guaruja', 'baterias-energia', 'selecao-feminina', 'ajuste-fiscal', 'seguranca-publica', 'dosimetria', 'corinthians']

function Brand() {
  return <Link href="#inicio" className="brand" aria-label="Info Central, início"><span className="brand-name">INFO<span>CENTRAL</span></span></Link>
}

function SectionHeading({ eyebrow, title, href, linkLabel = 'Ver todas' }: { eyebrow: string; title: string; href?: string; linkLabel?: string }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>{href && <Link className="text-link" href={href}>{linkLabel}<ArrowRight size={16} /></Link>}</div>
}

export default function Home() {
  return <main id="inicio">
    <div className="topline"><div className="wrap topline-inner"><span><span className="live-dot" /> Informação em movimento</span><a href="mailto:talles18araujo@gmail.com">Fale com a redação <ArrowUpRight size={13} /></a></div></div>

    <header className="site-header"><div className="wrap header-main"><Brand /><div className="header-right"><span className="header-note">Notícia com contexto.<br /><b>Sem ruído.</b></span><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer" className="listen-button"><Headphones size={16} /> Ouvir o podcast <ArrowUpRight size={14} /></a></div></div>
      <nav className="nav-bar wrap" aria-label="Navegação principal"><div className="nav-links"><a href="#seguranca-publica">Política</a><a href="#ajuste-fiscal">Dinheiro público</a><a href="#ajuste-fiscal">Congresso</a><a href="#dosimetria">STF</a><a href="#corinthians">Esporte</a></div><span className="nav-tag">JORNALISMO INDEPENDENTE <span>✳</span></span></nav>
    </header>

    <section className="hero wrap" aria-labelledby="hero-title"><div className="hero-copy"><div className="hero-kicker"><span className="kicker-line" /> EM DESTAQUE</div><h1 id="hero-title">{featured.title}</h1><p className="hero-summary !text-sm">{featured.summary}</p><div className="hero-meta"><span className="meta-category">DINHEIRO PÚBLICO</span></div><Link className="primary-button" href={featured.sourceUrl}>Leia na fonte <ArrowRight size={17} /></Link></div><div className="hero-image"><Image src={image('photo-1529107386315-e1a2ed48a620', 1800)} alt={featured.alt} fill priority sizes="(max-width: 800px) 100vw, 58vw" className="cover-image" /><div className="hero-image-shade" /><div className="image-caption"><span>IMAGEM ILUSTRATIVA</span><span>UNSPLASH</span></div><div className="image-badge"><span>EM PAUTA</span><b>Decisões que<br />afetam você.</b></div></div></section>

    <section className="ticker" aria-label="Manchetes rápidas"><div className="wrap ticker-inner"><span className="ticker-label"><TrendingUp size={14} /> EM PAUTA</span><div className="ticker-content"><span>{featured.title}</span><i>✳</i><span>STF abre julgamento sobre dosimetria</span><i>✳</i><span>Yuri Alberto pede rescisão de contrato</span></div><ArrowRight size={15} className="ticker-arrow" /></div></section>

    <section className="latest wrap" id="ultimas"><SectionHeading eyebrow="ACOMPANHE" title="Últimas notícias" /><div className="story-grid">{stories.map((story, index) => <article className={`story-card ${index === 0 ? 'story-feature' : ''}`} id={storyIds[index]} key={story.title}><Link href={story.sourceUrl} className="story-image"><Image src={image(story.image, 900)} alt={story.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1050px) 50vw, 25vw" className="cover-image" /><span className="story-number">0{index + 1}</span></Link><div className="story-body [&_p]:!text-sm [&_time]:!text-xs [&_.source-link]:!text-xs"><div className="story-topline"><span>{story.category}</span><time>{story.date}</time></div><h3><Link href={story.sourceUrl}>{story.title}</Link></h3><p>{story.summary}</p><a className="source-link" href={story.sourceUrl} target="_blank" rel="noreferrer">Fonte: {story.source} <ArrowUpRight size={12} /></a><Link className="story-more" href={story.sourceUrl} aria-label={`Leia: ${story.title}`}><ArrowRight size={17} /></Link></div></article>)}</div></section>

    <section className="video-section" id="videos">
      <div className="wrap">
        <SectionHeading eyebrow="INFO CENTRAL" title="Vídeos" href="https://www.instagram.com/centralnewssp" linkLabel="Ver canal" />
        <article className="video-card">
          <a
            href="https://facebook.com/reel/1138033099015429/"
            target="_blank"
            rel="noreferrer"
            className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <div className="video-poster">
              <Image
                src={image(featured.image, 700)}
                alt=""
                fill
                sizes="240px"
                className="cover-image"
              />
              <div className="video-vignette" />
              <span className="video-label">CAPA ILUSTRATIVA</span>
              <span className="play-button" aria-hidden="true"><Play size={19} fill="currentColor" /></span>
              <span className="video-duration" aria-label="Duração de 40 segundos">0:40</span>
            </div>
            <div className="video-copy">
              <h3>Ajuste fiscal: entenda a proposta</h3>
              <span className="mt-2 inline-block !text-xs !text-white">Assistir no Facebook <ArrowUpRight size={13} className="inline" aria-hidden="true" /></span>
            </div>
          </a>
        </article>
      </div>
    </section>

    <section className="podcast-section wrap" id="podcast"><div className="podcast-card"><div className="podcast-art"><div className="soundwave"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><span className="podcast-art-label">INFO CENTRAL APRESENTA</span><b>MUNDO<br /><em>DIGITAL</em><br />LUCRATIVO<span className="period">.</span></b><span className="podcast-art-small">IDEIAS PARA O PRÓXIMO CAPÍTULO</span></div><div className="podcast-copy"><span className="eyebrow">PODCAST · MUNDO DIGITAL LUCRATIVO</span><h2>Boas ideias<br />merecem ser ouvidas.</h2><p>Conversas sobre negócios digitais, criação e as possibilidades de um mundo em constante transformação.</p><div className="podcast-actions"><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer" className="spotify-button"><Radio size={17} /> Ouvir no Spotify <ArrowUpRight size={14} /></a><a className="podcast-site-link" href="https://mundo-digital-lucrativo.vercel.app" target="_blank" rel="noreferrer">Conheça o projeto <ArrowRight size={15} /></a></div></div><span className="podcast-serial">IC / PODCAST — 001</span></div></section>

    <section className="sponsor-wrap wrap" aria-label="Espaço para patrocínio"><div className="sponsor-slot"><span className="sponsor-label">ESPAÇO RESERVADO</span><span className="sponsor-placeholder">Sua marca em boa companhia.</span><a className="sponsor-contact" href="mailto:talles18araujo@gmail.com">ANUNCIE COM A GENTE <ArrowUpRight size={13} /></a></div></section>

    <section className="about-section" id="sobre"><div className="wrap about-grid"><div className="about-intro"><span className="eyebrow">QUEM SOMOS</span><h2>Informação boa<br />muda a conversa<span>.</span></h2></div><div className="about-copy"><p>Informação confiável, impactante e atualizada. Notícias e conteúdos relevantes de forma clara e objetiva.</p><div className="about-bottom"><a className="facebook-link" href="https://www.facebook.com/GIOVANAFA22" target="_blank" rel="noreferrer">Acompanhe no Facebook <ArrowUpRight size={15} /></a></div></div></div></section>

    <footer className="site-footer"><div className="wrap"><div className="footer-main"><div className="footer-brand"><Brand /><p>Informação que importa.<br />Do Brasil para você.</p></div><div className="footer-col"><span>EXPLORE</span><a href="#ultimas">Últimas notícias</a><a href="#videos">Vídeos</a><a href="#podcast">Podcast</a></div><div className="footer-col"><span>ENCONTRE A GENTE</span><a href="https://www.facebook.com/GIOVANAFA22" target="_blank" rel="noreferrer"><span>Facebook</span><ArrowUpRight size={13} /></a><a href="https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta" target="_blank" rel="noreferrer"><span>Spotify</span><ArrowUpRight size={13} /></a></div><div className="footer-contact"><span>CONTATO COMERCIAL</span><a href="mailto:talles18araujo@gmail.com">talles18araujo@gmail.com <ArrowUpRight size={15} /></a><span className="contact-note">Parcerias e publicidade</span></div></div><div className="footer-bottom"><span>© 2026 INFO CENTRAL. TODOS OS DIREITOS RESERVADOS.</span><span>JORNALISMO FEITO COM CLAREZA <span className="footer-star">✳</span></span><a href="#inicio">VOLTAR AO TOPO ↑</a></div></div></footer>
  </main>
}

