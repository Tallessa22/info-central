import type { Metadata } from 'next'
import PortalPage, { REDACAO_EMAIL } from '@/app/_components/PortalPage'
import LetterForm from '@/app/_components/LetterForm'

export const metadata: Metadata = { title: 'Newsletter', alternates: { canonical: '/newsletter' } }
export default function Newsletter() {
  return <PortalPage title="Newsletter" eyebrow="INFO CENTRAL" summary="Peça sua inscrição para receber novidades da Info Central.">
    <p>A inscrição é solicitada por e-mail e administrada pela redação. Preencher este formulário não inscreve você automaticamente.</p>
    <LetterForm email={REDACAO_EMAIL} mode="newsletter" />
  </PortalPage>
}
