# Info Central: verificação para o AdSense, sem veiculação

O site pode ser preparado sem instalar scripts nem alterar o layout. Este projeto não carrega o AdSense, não ativa anúncios automáticos e não envia cadastro ao Google.

## Antes de pedir a análise

1. Confirme se a equipe da Vercel está em um plano que permite uso comercial, ou planeje uma hospedagem compatível. O plano Hobby não permite anúncios do AdSense. [Política da Vercel](https://vercel.com/docs/limits/fair-use-guidelines#commercial-usage).
2. Confira em quais páginas há trabalho editorial original e registre a origem, a licença e os créditos de conteúdo de terceiros. O vídeo de reação da carreta usa material externo: a atribuição não substitui autorização ou licença. Não conte com conteúdo reaproveitado como base da candidatura; revise o direito de publicar e o valor editorial antes da inscrição. [Políticas do Google](https://support.google.com/adsense/answer/10502938?hl=pt-BR).
3. Use a conta AdSense existente, se houver. Em **Sites → Novo site**, informe o endereço público do portal. Não compartilhe senha, código de acesso ou dados bancários.
4. Quando autorizado, cadastre o ID público do próprio editor na variável de ambiente de **produção** `INFOCENTRAL_ADSENSE_PUBLISHER_ID` da Vercel e faça um novo deploy. O código aceita os formatos `pub-` ou `ca-pub-` seguidos de 16 dígitos. Não use ID de exemplo.
5. No site publicado, confira que a página inicial contém `<meta name="google-adsense-account" ...>` com o seu ID e que `/ads.txt` responde HTTP 200, como texto simples, com exatamente o registro mostrado pelo painel. Sem ID válido, a meta tag não aparece e `/ads.txt` responde 404 por intenção.
6. Siga o método de verificação apresentado e, com a revisão editorial e de hospedagem concluída, solicite a análise manualmente. [Etapas oficiais do Google](https://support.google.com/adsense/answer/12169212?hl=pt-BR).

O `/robots.txt` indica o sitemap e permite rastrear páginas e a rota `/ads.txt`. A privacidade descreve cookies publicitários como futura possibilidade, sem afirmar que já estão em uso. Antes de habilitar veiculação, especifique os fornecedores em uso, configure os controles de consentimento aplicáveis, teste em celular e mantenha os anúncios fora de páginas que não cumpram as políticas. Atualize a redação da política de privacidade para refletir a operação real. [Conteúdo obrigatório no AdSense](https://support.google.com/adsense/answer/1348695?hl=pt-BR).
