import type { Metadata } from 'next'
import PortalPage, { REDACAO_EMAIL } from '@/app/_components/PortalPage'
import LetterForm from '@/app/_components/LetterForm'

export const metadata: Metadata = { title: 'Contato da redação', alternates: { canonical: '/contato' } }
export default function Contact({ searchParams }: { searchParams: { assunto?: string } }) {
  return <PortalPage title="Contato da redação" eyebrow="INFO CENTRAL" summary="Sugira uma pauta, aponte um erro ou fale sobre publicidade.">
    <p>O formulário prepara um e-mail para a redação. Você confere e envia no seu aplicativo de e-mail.</p>
    <LetterForm email={REDACAO_EMAIL} mode="contato" ad={searchParams.assunto === 'anuncio'} />
    <p>E-mail de contato da redação: <a href={`mailto:${REDACAO_EMAIL}`}>{REDACAO_EMAIL}</a>.</p>
  </PortalPage>
}
