import type { Metadata } from 'next'
import Link from 'next/link'
import PortalPage, { REDACAO_EMAIL } from '@/app/_components/PortalPage'
import styles from '@/app/_components/portal.module.css'

export const metadata: Metadata = {
  title: 'Privacidade', description: 'Saiba como o Info Central trata informações de leitores e de inscritos na newsletter.',
  alternates: { canonical: '/privacidade' },
}

export default function PrivacyPage() {
  return (
    <PortalPage title="Privacidade" eyebrow="INFO CENTRAL" summary="O que usamos quando você navega, fala com a redação ou se inscreve para receber notícias.">
      <div className={styles.body}>
        <section>
          <h2>Navegação e serviços externos</h2>
          <p>Você pode ler as notícias sem criar uma conta. O provedor que hospeda o portal pode processar dados técnicos de acesso e registros necessários para operação e segurança. A busca funciona com os termos enviados no endereço da página.</p>
          <p>Ao abrir um link de fonte, de vídeo, de compartilhamento ou do podcast, você vai para outro serviço, que aplica suas próprias regras de privacidade.</p>
        </section>
        <section>
          <h2>Publicidade e cookies</h2>
          <p>O Info Central ainda não exibe anúncios do Google AdSense. Se o serviço for ativado, o Google e outros fornecedores de publicidade poderão usar cookies para veicular anúncios com base em visitas anteriores a este portal ou a outros sites. O Google e seus parceiros podem usar esses dados para personalizar anúncios.</p>
          <p>Você pode gerenciar a personalização nas <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">configurações de anúncios do Google</a>. Antes de ativar publicidade, o Info Central informará quais fornecedores estarão em uso e oferecerá os controles de consentimento aplicáveis.</p>
        </section>
        <section>
          <h2>Cadastro para receber notícias</h2>
          <p>No modo atual, o formulário prepara a solicitação no seu aplicativo de e-mail e não transmite seus dados automaticamente. Se o envio direto for ativado, o formulário informará isso antes do envio e o provedor configurado processará os dados para entregar o pedido à redação. Se você enviar o pedido, a redação usa o endereço de e-mail e o registro da inscrição para administrar a lista e enviar os conteúdos solicitados. A inscrição é opcional e não é necessária para ler o portal.</p>
          <p>Se quiser parar de receber os envios ou pedir a retirada do e-mail da lista, escreva para <a href={'mailto:' + REDACAO_EMAIL + '?subject=Cancelar%20newsletter'}>{REDACAO_EMAIL}</a> a partir do endereço que cadastrou.</p>
        </section>
        <section>
          <h2>Fale com a redação</h2>
          <p>Usamos as informações que você envia por e-mail para tratar do seu pedido. Evite mandar senhas, dados financeiros ou outros documentos pessoais sem necessidade. Para pedir informações sobre os seus dados, atualização ou exclusão, use o <Link href="/quem-somos">contato da redação</Link>.</p>
        </section>
      </div>
    </PortalPage>
  )
}
