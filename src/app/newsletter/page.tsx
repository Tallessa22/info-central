import type { Metadata } from 'next'
import PortalPage, { REDACAO_EMAIL } from '@/app/_components/PortalPage'
import LetterForm from '@/app/_components/LetterForm'
import { formEndpoint } from '@/app/api/_forms/server'

export const metadata: Metadata = { title: 'Newsletter', alternates: { canonical: '/newsletter' } }
export const dynamic = 'force-dynamic'

export default function Newsletter() {
  const direct = Boolean(formEndpoint('newsletter'))
  return <PortalPage title="Newsletter" eyebrow="INFO CENTRAL" summary="Peça sua inscrição para receber novidades da Info Central.">
    {direct
      ? <p>O formulário encaminha seu pedido à redação pelo serviço Formspree. Preencher este formulário não inscreve você automaticamente.</p>
      : <p>A inscrição é solicitada por e-mail e administrada pela redação. Preencher este formulário não inscreve você automaticamente.</p>}
    <LetterForm email={REDACAO_EMAIL} mode="newsletter" direct={direct} />
  </PortalPage>
}
