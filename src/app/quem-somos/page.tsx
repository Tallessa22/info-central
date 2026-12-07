import type { Metadata } from 'next'
import Link from 'next/link'
import PortalPage from '@/app/_components/PortalPage'
import styles from '@/app/_components/portal.module.css'

export const metadata: Metadata = {
  title: 'Quem somos', description: 'Conheça o Info Central, nossos critérios editoriais e o contato da redação.',
  alternates: { canonical: '/quem-somos' },
}

export default function AboutPage() {
  return (
    <PortalPage title="Quem somos" eyebrow="INFO CENTRAL" summary="Um site de notícias em português, com foco em explicar o que muda e por que importa.">
      <div className={styles.body}>
        <section>
          <h2>O que cobrimos</h2>
          <p>Publicamos sobre política, dinheiro público, Congresso, STF, esporte e tecnologia. As matérias trazem links para as fontes consultadas e distinguem o que foi confirmado do que está em discussão.</p>
        </section>
        <section>
          <h2>Equipe editorial</h2>
          <p>A assinatura coletiva identifica textos da redação da Info Central. O portal ainda não divulga uma lista nominal da equipe.</p>
        </section>
        <section>
          <h2>Como publicamos</h2>
          <p>Nosso critério é atribuir informações às suas fontes, identificar imagens ilustrativas e registrar mudanças relevantes. Usamos a assinatura editorial “Info Central” nas matérias assinadas pelo portal.</p>
          <p>Quando uma informação publicada está incorreta, o objetivo é corrigir a matéria e registrar a alteração para o leitor. Veja nossa <Link href="/correcoes">página de correções</Link>.</p>
        </section>
        <section>
          <h2>Contato da redação</h2>
          <p>Para sugerir uma pauta, enviar um documento ou pedir uma correção, use a <Link href="/contato">página de contato da redação</Link>. Se estiver falando de uma notícia, inclua o link da matéria.</p>
        </section>
      </div>
    </PortalPage>
  )
}
