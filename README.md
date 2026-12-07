# Info Central

Portal editorial responsivo para o canal Info Central, desenvolvido com Next.js 14, App Router, TypeScript e Tailwind CSS.

## Desenvolvimento

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Produção

```bash
npm run build
npm start
```

## Deploy na Vercel

Importe este repositório na equipe desejada da Vercel, configure a branch `main` como Production Branch e confirme o framework Next.js. Depois de conectar o GitHub, cada push na `main` publica uma nova versão.

## Formulários opcionais: contato e newsletter

Sem configuração adicional, `/contato` e `/newsletter` preparam um rascunho de e-mail. O visitante ainda precisa abrir seu aplicativo de e-mail e enviar o rascunho. Nenhum serviço recebe os dados automaticamente nesse modo.

Para ativar o encaminhamento direto, **somente quando o responsável pelo portal autorizar**:

1. No painel da [Formspree](https://formspree.io/), crie dois formulários separados, um para **Contato da redação** e outro para **Pedidos de newsletter**. Configure e confirme o endereço autorizado da redação como destinatário. No painel, revise notificações, filtros de spam e permissões de acesso às respostas.
2. Copie o *endpoint de recebimento* de cada formulário no formato `https://formspree.io/f/SEU_ID`. Não copie as chaves de API nem configure um redirecionamento de resposta. A [documentação de envio JSON da Formspree](https://help.formspree.io/pt-br/articles/building-your-form/submit-forms-with-javascript-ajax/) explica a integração.
3. Na Vercel, abra o projeto **info-central** → **Settings** → **Environment Variables**. Configure `INFOCENTRAL_CONTACT_ENDPOINT` com o endereço do formulário de contato e `INFOCENTRAL_NEWSLETTER_ENDPOINT` com o da newsletter, no ambiente escolhido. Teste primeiro em **Preview**, com formulários/destinatário de teste. Quando estiver aprovado, configure **Production**. Não use prefixo `NEXT_PUBLIC_` e não coloque os valores no Git. Os formulários são independentes; a variável ausente ou inválida preserva o modo de rascunho para aquela página.
4. Faça um novo deploy após configurar as variáveis. Em cada página, verifique o aviso de envio direto. Envie uma mensagem de teste com seus próprios dados; confirme que o painel da Formspree recebeu o envio e que chegou a notificação ao endereço autorizado. Para a newsletter, confirme também que o formulário exige a caixa de consentimento e que o registro recebido contém essa informação.
5. Antes de ativar em produção, revise a política de privacidade para o uso do provedor e cuide da proteção contra abuso: mantenha os filtros do provedor ativos, monitore os limites de envio e avalie limite de requisições nas duas rotas da Vercel. Não ative um CAPTCHA do provedor sem adaptar e verificar o fluxo do site. Para desativar o encaminhamento, remova a variável correspondente e faça novo deploy.

O navegador envia apenas a `POST /api/contato` ou `POST /api/newsletter`. O servidor valida os campos e encaminha apenas ao endpoint Formspree configurado, sem expô-lo na página. A confirmação no site significa **recebimento pelo serviço de formulários**, não comprovação de entrega na caixa de entrada. Nenhum cadastro automático, disparo ou campanha de e-mail é feito: a redação precisa administrar a lista, validar o consentimento, efetuar os envios e atender pedidos de cancelamento. Se a operação for automatizada no futuro, será necessária uma integração distinta com um serviço de mailing e seu fluxo de descadastro.

## Cadastro editorial das matérias

O conteúdo fica em `src/lib/articles.ts`. O campo `publishedAt` registra a publicação original da notícia na Info Central e é usado tanto pelo card da home quanto pela matéria. Use `YYYY-MM-DD` quando só a data estiver documentada, ou ISO 8601 com fuso explícito quando houver uma hora verificável da publicação original. O campo `date` preserva a mesma data civil para o arquivo e serve de fallback legado. Não use a hora de um commit de migração ou de criação tardia da página interna como se fosse a hora em que a notícia foi publicada.

Se houver alteração editorial, preencha `updatedAt` com a data e hora reais da atualização, também com fuso explícito. Para corrigir uma informação incorreta, acrescente uma nota no campo `correction`, explicando objetivamente o que mudou; a nota entra no registro público de correções.

Salve a imagem de cada matéria em `public/media/`, use uma imagem local distinta com legenda, crédito e indicação de imagem ilustrativa quando couber. Cadastre uma miniatura base64 individual em `src/lib/media.ts` para a pré-visualização durante o carregamento.
