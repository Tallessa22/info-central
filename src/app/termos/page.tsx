import type { Metadata } from 'next'
import Link from 'next/link'
import PortalPage from '@/app/_components/PortalPage'
import styles from '@/app/_components/portal.module.css'

export const metadata: Metadata = {
  title: 'Termos de uso', description: 'Orientações para leitura, compartilhamento e reprodução de conteúdo do Info Central.',
  alternates: { canonical: '/termos' },
}

export default function TermsPage() {
  return (
    <PortalPage title="Termos de uso" eyebrow="INFO CENTRAL" summary="Informações sobre como usar e compartilhar o conteúdo do portal.">
      <div className={styles.body}>
        <section>
          <h2>Leitura e atualizações</h2>
          <p>O conteúdo do Info Central é informativo. Uma matéria pode mudar com novos fatos, decisões ou correções. Confira a data, o andamento informado no texto e as fontes antes de usar uma notícia como referência.</p>
        </section>
        <section>
          <h2>Compartilhamento e reprodução</h2>
          <p>Você pode compartilhar o link das matérias. Para reproduzir conteúdo integral ou usar imagens e outros materiais, verifique as permissões aplicáveis e, quando necessário, solicite autorização ao titular dos direitos. Créditos de terceiros aparecem junto aos materiais correspondentes.</p>
        </section>
        <section>
          <h2>Links e serviços de terceiros</h2>
          <p>O portal inclui links para fontes, plataformas sociais e serviços de áudio. Eles são mantidos por terceiros e podem mudar independentemente do Info Central.</p>
        </section>
        <section>
          <h2>Dúvidas sobre estas orientações</h2>
          <p>Use o <Link href="/quem-somos">contato da redação</Link>. Se encontrou um erro em uma matéria, consulte a <Link href="/correcoes">página de correções</Link>.</p>
        </section>
      </div>
    </PortalPage>
  )
}
