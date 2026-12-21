export type Article = {
  slug: string
  category: string
  title: string
  summary: string
  date: string
  /** Original editorial publication: YYYY-MM-DD, or ISO 8601 with offset if the time is verified. */
  publishedAt: string | null
  updatedAt?: string
  correction?: string
  creditUrl?: string
  license?: string
  licenseUrl?: string
  keyPoints?: string[]
  comparison?: { title?: string; headers: string[]; rows: string[][]; note?: string }
  video?: { src: string; poster: string; title: string; summary: string }
  status: string
  image: string
  imageType?: 'real' | 'illustrative'
  alt: string
  caption: string
  credit: string
  lead: string
  sections: { heading: string; paragraphs: string[] }[]
  sources: { name: string; url: string }[]
  related: string[]
}

export const SITE_URL = 'https://info-central.vercel.app'
export const SPOTIFY_URL = 'https://open.spotify.com/show/6b0Z3EH6ovpnc1wL0Ya0ta'

const housing = '/media/edificio.webp'
const court = '/media/justica.webp'
const cc2 = 'https://creativecommons.org/licenses/by/2.0/'

export const articles: Article[] = [
  {
    "slug": "lula-critica-adiamento-escala-5x2",
    "category": "POLÍTICA",
    "title": "Lula critica tentativa de empresários de adiar a escala 5×2 no STF",
    "summary": "Em transmissão com André Janones, presidente defendeu a mudança e disse que governo e sindicatos podem negociar dificuldades de categorias específicas.",
    "date": "2026-12-20",
    "publishedAt": "2026-12-20",
    "status": "Transição em vigor",
    "image": "/media/lula-critica-adiamento-escala-5x2.webp",
    "imageType": "real",
    "alt": "Lula segura um exemplar da Constituição ao lado de parlamentares no Senado",
    "caption": "Foto de arquivo: Lula na cerimônia de promulgação da emenda sobre o fim da escala 6×1, em 16 de outubro de 2026.",
    "credit": "Ricardo Stuckert / Lula Oficial",
    "keyPoints": [
      "Lula criticou a tentativa de adiar a transição.",
      "O STF manteve o início da adoção da escala 5×2 em 16 de dezembro.",
      "A primeira etapa prevê jornada semanal de até 42 horas e dois dias de descanso remunerado."
    ],
    "lead": "O presidente Luiz Inácio Lula da Silva (PT) criticou, neste domingo (20), a tentativa de entidades empresariais de adiar no Supremo Tribunal Federal (STF) o início da escala 5×2. A declaração foi feita em transmissão ao vivo com o deputado federal André Janones (Rede-MG). O STF manteve o início da transição em 16 de dezembro.",
    "sections": [
      {
        "heading": "O que Lula disse",
        "paragraphs": [
          "Lula afirmou que entidades empresariais tentaram usar o Supremo para atrasar uma mudança comemorada por trabalhadores. Na transmissão, Janones mostrou vídeos de pessoas celebrando a nova escala.",
          "O presidente reconheceu que podem surgir dificuldades em algumas categorias. Segundo ele, o Ministério do Trabalho e os sindicatos estão preparados para negociar com os empregadores. A fala não anunciou mudança nas regras."
        ]
      },
      {
        "heading": "O que o STF decidiu",
        "paragraphs": [
          "O Supremo analisou ações que questionavam as regras de transição e manteve o dia 16 de dezembro como início da primeira etapa. A redução da jornada vem de uma emenda constitucional promulgada pelo Congresso; o julgamento tratou de como essa mudança começa a valer."
        ]
      },
      {
        "heading": "O que muda para o trabalhador",
        "paragraphs": [
          "Na primeira etapa da transição, o limite semanal passa de 44 para 42 horas, com dois dias de descanso remunerado, sem redução salarial. O teto de 40 horas semanais está previsto para 16 de dezembro de 2027.",
          "A forma de distribuir as horas pode depender das regras de transição e dos acordos da categoria. A declaração de Lula no domingo não alterou esse calendário."
        ]
      }
    ],
    "sources": [
      {
        "name": "UOL — Declarações de Lula na transmissão com André Janones",
        "url": "https://noticias.uol.com.br/politica/ultimas-noticias/2026/12/20/lamento-que-empresarios-tenham-tentado-atrasar-a-5x2-no-stf-diz-lula.htm"
      },
      {
        "name": "STF — Decisão sobre o início da transição para a escala 5×2",
        "url": "https://noticias.stf.jus.br/postsnoticias/stf-tem-maioria-para-manter-inicio-da-jornada-5x2-nesta-quarta-feira-16/"
      },
      {
        "name": "STF — Entenda as regras de transição",
        "url": "https://noticias.stf.jus.br/postsnoticias/entenda-stf-vai-decidir-regras-de-transicao-para-implementacao-da-jornada-5x2/"
      }
    ],
    "related": [
      "escala-5x2-stf"
    ],
    "creditUrl": "https://commons.wikimedia.org/wiki/File%3A16.10.2026_-_Cerim%C3%B4nia_de_Promulga%C3%A7%C3%A3o_das_Propostas_de_Emenda_%C3%A0_Constitui%C3%A7%C3%A3o_que_P%C3%B5em_Fim_%C3%A0_Escala_de_Trabalho_6x1_e_Estabelecem_a_Aposentadoria_Diferenciada_para_Agentes_%2855593292876%29.jpg",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  {
    "slug": "bill-kober-98-anos-25-flexoes-guinness",
    "category": "MUNDO / CURIOSIDADES",
    "date": "2026-12-16",
    "publishedAt": "2026-12-16T14:45:07-03:00",
    "title": "Aos 98 anos, Bill Kober faz 25 flexões seguidas e entra para o Guinness; veja como ele conseguiu",
    "summary": "Britânico estabeleceu uma nova marca mundial aos 98 anos e 165 dias. O resultado foi divulgado pelo Guinness em 15 de dezembro.",
    "status": "Recorde confirmado",
    "image": "/media/bill-kober-98-anos-guinness.webp",
    "imageType": "real",
    "alt": "Bill Kober segurando o certificado do Guinness e realizando uma flexão",
    "caption": "Montagem de duas imagens de Bill Kober, com seu certificado e durante uma flexão.",
    "credit": "Reprodução / imagem enviada à redação",
    "lead": "Aos 98 anos e 165 dias, o britânico Bill Kober completou 25 flexões consecutivas e conquistou um título inédito do Guinness World Records. A tentativa ocorreu em Suffolk, na Inglaterra, em 25 de novembro de 2026. O reconhecimento foi divulgado em 15 de dezembro.",
    "keyPoints": [
      "Bill Kober tornou-se o primeiro titular da categoria masculina de pessoa mais velha a realizar 25 flexões.",
      "O feito foi registrado em 25 de novembro, aos 98 anos e 165 dias.",
      "O britânico costuma fazer duas séries de 20 flexões por dia, segundo relatos publicados sobre sua rotina."
    ],
    "sections": [
      {
        "heading": "O que exatamente ele conquistou?",
        "paragraphs": [
          "A categoria reconhece a idade de quem consegue completar 25 flexões consecutivas. Kober estabeleceu a marca inaugural, sem precisar superar um recordista anterior. O Guinness confirmou o feito em seu canal oficial.",
          "Nascido em 13 de junho de 1928, o britânico realizou a tentativa diante de apoiadores, que torceram por ele durante o exercício."
        ]
      },
      {
        "heading": "Veja como ele conseguiu",
        "paragraphs": [
          "Kober tem o hábito de praticar flexões desde a juventude. De acordo com a cobertura do portal britânico Men's Health e do jornal local Ipswich.co.uk, ele mantém uma rotina que inclui exercícios frequentes. Faz 20 flexões pela manhã e outras 20 à noite, além de caminhar regularmente, segundo relatos sobre sua preparação.",
          "O Guinness procurou a família depois de uma reportagem da BBC Suffolk sobre sua rotina de exercícios. A equipe trabalhou com a nora de Kober, Lynne, para organizar a tentativa oficial."
        ]
      },
      {
        "heading": "As últimas cinco foram as mais difíceis",
        "paragraphs": [
          "Embora tenha considerado o feito relativamente fácil, Kober relatou que as últimas cinco repetições foram as mais exigentes. A torcida no local também tornou mais difícil acompanhar a contagem.",
          "Ele já manifestou interesse em tentar superar sua própria marca quando completar 99 anos. Uma eventual nova tentativa ainda depende de realização e confirmação."
        ]
      },
      {
        "heading": "Uma curiosidade que chama atenção",
        "paragraphs": [
          "O caso mostra uma trajetória pessoal de prática e persistência ao longo de muitos anos. A rotina de Kober é uma experiência individual e não deve ser tratada como uma meta universal de exercício."
        ]
      }
    ],
    "comparison": {
      "title": "O recorde em números",
      "headers": [
        "Informação",
        "Registro"
      ],
      "rows": [
        [
          "Idade na tentativa",
          "98 anos e 165 dias"
        ],
        [
          "Flexões consecutivas",
          "25"
        ],
        [
          "Local",
          "Suffolk, Inglaterra"
        ],
        [
          "Data da tentativa",
          "25/11/2026"
        ],
        [
          "Divulgação do Guinness",
          "15/12/2026"
        ]
      ],
      "note": "Fonte: Guinness World Records e cobertura local."
    },
    "sources": [
      {
        "name": "Guinness World Records — vídeo oficial",
        "url": "https://www.youtube.com/watch?v=XAFWvGtCHBo"
      },
      {
        "name": "Suffolk Coast News — categoria e tentativa",
        "url": "https://www.suffolkcoastnews.co.uk/bill-kober-guinness-world-record-press-ups/"
      },
      {
        "name": "Ipswich.co.uk — relato sobre o novo recorde",
        "url": "https://www.ipswich.co.uk/suffolk-man-98-sets-guinness-world-record-for-25-press-ups-in-a-row/"
      },
      {
        "name": "Men’s Health — rotina de exercícios",
        "url": "https://www.menshealth.com/uk/fitness/a74716810/98-year-old-bill-kober-push-up-world-record/"
      },
      {
        "name": "The Independent — declaração e contexto",
        "url": "https://www.the-independent.com/news/uk/home-news/bill-kober-press-ups-guinness-world-records-b3102570.html"
      }
    ],
    "related": [
      "lula-g20-miami-guerras-15-bilhoes",
      "escala-5x2-stf"
    ]
  },
  {
    "slug": "lula-g20-miami-guerras-15-bilhoes",
    "category": "MUNDO / ECONOMIA",
    "date": "2026-12-15",
    "publishedAt": "2026-12-15T20:54:32-03:00",
    "title": "Lula pede a palavra no G20, cobra fim das guerras e diz que Brasil gastou quase US$ 15 bilhões",
    "summary": "Presidente brasileiro se manifestou quando Donald Trump se preparava para encerrar uma sessão em Miami. Lula relacionou os conflitos internacionais ao custo de combustíveis e alimentos.",
    "status": "Declaração presidencial",
    "image": "/media/lula-g20-miami-guerras.webp",
    "alt": "Ilustração fotográfica de caminhão, posto de combustível e porto comercial ao entardecer",
    "caption": "Imagem ilustrativa gerada com inteligência artificial sobre os impactos econômicos dos conflitos internacionais no transporte e nos combustíveis.",
    "credit": "Info Central",
    "lead": "O presidente Luiz Inácio Lula da Silva (PT) pediu a palavra durante uma sessão da cúpula do G20 nesta terça-feira (15), em Miami, nos Estados Unidos, para cobrar o fim das guerras e criticar as prioridades energéticas defendidas pelo governo de Donald Trump. Segundo Lula, o Brasil gastou aproximadamente US$ 15 bilhões para amortecer os efeitos econômicos dos conflitos sobre a população. A cifra corresponde a cerca de R$ 86 bilhões na conversão citada pela Folha de S.Paulo, mas não foi confirmada por um demonstrativo oficial consolidado consultado pela Info Central.",
    "keyPoints": [
      "Lula pediu a palavra quando Trump encaminhava o encerramento da sessão e defendeu o fim dos conflitos envolvendo Irã e Rússia.",
      "Segundo o presidente, o Brasil gastou cerca de US$ 15 bilhões para conter os impactos econômicos da guerra.",
      "O governo adotou desonerações e subsídios aos combustíveis em 2026. O valor acumulado citado por Lula ainda exige verificação independente."
    ],
    "sections": [
      {
        "heading": "O momento em que Lula pediu a palavra",
        "paragraphs": [
          "Trump alterou a dinâmica da reunião, permitindo que os participantes solicitassem a palavra durante as discussões. Quando se preparava para encerrar a sessão, o secretário de Energia americano, Chris Wright, informou que Lula desejava falar. O anfitrião concedeu a palavra ao presidente brasileiro.",
          "Lula aproveitou a oportunidade para criticar as prioridades energéticas da cúpula, apontar os efeitos econômicos das guerras e defender soluções diplomáticas."
        ]
      },
      {
        "heading": "Os quase US$ 15 bilhões mencionados por Lula",
        "paragraphs": [
          "O presidente atribuiu o montante às medidas para proteger a população dos efeitos econômicos da guerra. O valor foi relatado no discurso e não deve ser interpretado como um total fiscal independentemente comprovado.",
          "O Ministério da Fazenda publicou medidas de redução tributária e subvenção para combustíveis ao longo de 2026. Em novembro, por exemplo, estimou em R$ 2,76 bilhões o impacto fiscal da extensão temporária de desonerações de gasolina e etanol. Essa cifra corresponde a uma medida específica, sem comprovar o total citado por Lula."
        ]
      },
      {
        "heading": "Como uma guerra distante afeta o bolso dos brasileiros?",
        "paragraphs": [
          "Instabilidade em regiões produtoras de petróleo ou em rotas comerciais pode pressionar o preço internacional da energia. O aumento do diesel pode encarecer o transporte de mercadorias e, dependendo das condições de mercado, influenciar os preços de alimentos e outros produtos.",
          "A intensidade do repasse depende de fatores como câmbio, tributos, margens das empresas e demanda. O Banco Central aponta que parte dos custos adicionais pode ser absorvida pelas empresas, ao menos no curto e médio prazo."
        ]
      },
      {
        "heading": "Lula critica a dependência do petróleo",
        "paragraphs": [
          "O presidente também criticou a ausência do debate climático entre as prioridades do G20 e defendeu investimentos em fontes de energia mais limpas. A manifestação expôs diferenças entre a agenda energética brasileira e a defendida pela administração americana."
        ]
      },
      {
        "heading": "O que acontece agora?",
        "paragraphs": [
          "O efeito diplomático das declarações depende das negociações entre os países envolvidos. Não há evidência, nas fontes consultadas, de que a intervenção tenha alterado o curso dos conflitos.",
          "No Brasil, o acompanhamento dos preços dos combustíveis e dos efeitos fiscais das medidas governamentais ajudará a avaliar os impactos sobre o custo de vida."
        ]
      }
    ],
    "comparison": {
      "title": "Medidas adotadas em 2026",
      "headers": [
        "Medida",
        "Objetivo"
      ],
      "rows": [
        [
          "Subvenções ao diesel",
          "Atenuar custos de abastecimento e transporte"
        ],
        [
          "Desoneração da gasolina",
          "Conter pressões sobre preços"
        ],
        [
          "Incentivos ao etanol",
          "Preservar competitividade"
        ],
        [
          "Subvenção ao GLP importado",
          "Reduzir impactos sobre consumidores"
        ]
      ],
      "note": "Fontes: Ministério da Fazenda. Medidas de períodos distintos; a tabela não comprova o montante acumulado declarado."
    },
    "sources": [
      {
        "name": "Folha de S.Paulo — manifestação de Lula no G20",
        "url": "https://www1.folha.uol.com.br/mundo/2026/12/em-tom-irritado-lula-critica-prioridades-do-g20-cobra-fim-de-guerras-e-enfase-a-crise-do-clima.shtml"
      },
      {
        "name": "Gazeta do Povo — pedido da palavra na sessão",
        "url": "https://www.gazetadopovo.com.br/mundo/lula-pede-a-palavra-quando-trump-se-preparava-para-encerrar-sessao-do-g20-e-critica-agenda-dos-eua/"
      },
      {
        "name": "Veja — discurso sobre energia e conflitos",
        "url": "https://veja.abril.com.br/mundo/lula-critica-cerco-energetico-a-cuba-e-chama-foco-no-petroleo-de-veneno-para-economia/"
      },
      {
        "name": "Ministério da Fazenda — medidas para combustíveis",
        "url": "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/setembro/governo-federal-adota-novas-medidas-para-combustiveis-frente-a-oscilacoes-do-petroleo"
      },
      {
        "name": "Ministério da Fazenda — desoneração de gasolina e etanol",
        "url": "https://www.gov.br/fazenda/pt-br/assuntos/noticias/2026/novembro/governo-federal-prorroga-ate-9-de-dezembro-a-desoneracao-da-gasolina-e-do-etanol/"
      },
      {
        "name": "Banco Central — relatório de política monetária de setembro de 2026",
        "url": "https://aprendervalor.bcb.gov.br/content/ri/relatorioinflacao/202609/rpm202609b6p.pdf#page=5"
      },
      {
        "name": "Agência Brasil — participação brasileira no G20",
        "url": "https://agenciabrasil.ebc.com.br/internacional/noticia/2026-12/lula-viaja-para-o-g20-e-preve-reunioes-com-china-mexico-e-canada"
      },
      {
        "name": "Reuters — divergências climáticas",
        "url": "https://www.bol.uol.com.br/noticias/2026/12/15/lula-cobra-paises-do-g20-por-ignorarem-discussao-sobre-clima.htm"
      }
    ],
    "related": [
      "salario-minimo-1743-2027",
      "escala-5x2-stf"
    ]
  },
  {
    "slug": "escala-5x2-stf",
    "category": "STF / TRABALHO",
    "date": "2026-12-14",
    "publishedAt": "2026-12-14",
    "title": "STF encerra julgamento por 7 a 3 e mantém início da transição para a escala 5×2",
    "summary": "A primeira etapa começa em 16 de dezembro, com limite geral de 42 horas semanais e dois dias de descanso remunerado, sem redução salarial.",
    "status": "Julgamento concluído",
    "image": "/media/escala-5x2-stf.webp",
    "alt": "Ilustração de um trabalhador visto de costas saindo do local de trabalho ao fim do turno",
    "caption": "Imagem ilustrativa gerada com inteligência artificial. Não retrata uma pessoa ou local do caso.",
    "credit": "Info Central",
    "lead": "O Supremo Tribunal Federal (STF) concluiu em 15 de dezembro o julgamento sobre a transição da escala 6×1 para a 5×2. Por 7 votos a 3, prevaleceu o voto do relator, ministro Flávio Dino, e foi mantido o início da primeira etapa em 16 de dezembro de 2026. O limite geral cai de 44 para 42 horas semanais, com dois dias de descanso remunerado e sem redução salarial.",
    "keyPoints": [
      "O julgamento foi concluído em 15 de dezembro. O voto do relator prevaleceu por 7 a 3.",
      "A primeira etapa da transição começa em 16 de dezembro de 2026, com limite geral de 42 horas por semana.",
      "O calendário prevê a redução do limite geral para 40 horas semanais em 16 de dezembro de 2027."
    ],
    "sections": [
      {
        "heading": "O que muda para quem trabalha",
        "paragraphs": [
          "Na primeira etapa da Emenda Constitucional 141/2026, o limite geral da jornada cai de 44 para 42 horas por semana. São dois dias de descanso remunerado, sem corte de salário. As folgas não precisam cair sempre no sábado e no domingo.",
          "A passagem para o limite geral de 40 horas por semana está prevista para 16 de dezembro de 2027."
        ]
      },
      {
        "heading": "O que o STF decidiu",
        "paragraphs": [
          "A emenda já havia sido promulgada pelo Congresso. Ao analisar em conjunto as ADIs 8041, 8042, 8051 e 8052, o STF examinou as regras de implementação e manteve o cronograma da mudança.",
          "Durante a transição, na ausência de acordo ou convenção coletiva, o voto vencedor admite distribuir as 42 horas em cinco jornadas de até 8 horas e 24 minutos. Nessa hipótese, os 24 minutos além da oitava hora não geram automaticamente adicional de hora extra."
        ]
      },
      {
        "heading": "O que vem agora",
        "paragraphs": [
          "A primeira etapa começa em 16 de dezembro de 2026. A distribuição dos horários e das folgas deve observar as regras aplicáveis à categoria e os acordos ou convenções coletivas, quando houver."
        ]
      }
    ],
    "sources": [
      {
        "name": "STF — regras de transição e calendário",
        "url": "https://noticias.stf.jus.br/postsnoticias/entenda-stf-vai-decidir-regras-de-transicao-para-implementacao-da-jornada-5x2/"
      },
      {
        "name": "Câmara dos Deputados — Emenda Constitucional 141/2026",
        "url": "https://www2.camara.leg.br/legin/fed/emecon/2026/emendaconstitucional-141-16-outubro-2026-800062-norma-pl.html"
      },
      {
        "name": "STF — ADI 8041, uma das ações do julgamento conjunto",
        "url": "https://portal.stf.jus.br/processos/detalhe.asp?incidente=7740896"
      },
      {
        "name": "Folha de S.Paulo — resultado do julgamento",
        "url": "https://www1.folha.uol.com.br/mercado/2026/12/stf-tem-cinco-votos-contra-adiamento-da-nova-escala-5x2-zanin-acompanha-relator.shtml"
      },
      {
        "name": "Terra, com informações do Estadão Conteúdo — placar e regras da transição",
        "url": "https://www.terra.com.br/economia/stf-tem-6-a-2-para-que-escala-5x2-comece-na-quarta-julgamento-esta-em-andamento,3e361d1c106f9b4404eaf049af01ae21d63o7tci.html"
      }
    ],
    "related": [
      "salario-minimo-1743-2027",
      "stf-pautas-bomba-sumula"
    ],
    "updatedAt": "2026-12-16T01:41:48-03:00",
    "correction": "Resultado final de 7 a 3, com manutenção do início da transição em 16 de dezembro."
  },
  {
    slug: 'coreia-do-norte-exercito-de-hackers', category: 'MUNDO / TECNOLOGIA', date: '2026-12-13', publishedAt: '2026-12-13T01:44:09-03:00',
    title: 'Como a Coreia do Norte construiu um exército de hackers capaz de roubar bilhões',
    summary: 'Seleção de estudantes desde a adolescência, treinamento especializado e incentivos do governo ajudam a explicar a formação das equipes de operações digitais de Kim Jong-un.',
    status: 'Segurança internacional',
    image: '/media/coreia-do-norte-hackers.webp',
    alt: 'Ilustração de Kim Jong-un ao lado da bandeira norte-coreana e de operadores diante de computadores',
    caption: 'Montagem ilustrativa gerada por inteligência artificial. A imagem não retrata uma operação real.',
    credit: 'Info Central',
    lead: 'Em um país onde o acesso à internet é restrito para a maioria da população, um grupo de adolescentes recebe formação avançada em computação. É nessa seleção escolar que começa a trajetória de parte dos especialistas que atuam em operações de espionagem e ataques financeiros atribuídos à Coreia do Norte.',
    keyPoints: [
      'Segundo fontes ouvidas pela Reuters, cerca de 200 jovens são selecionados por ano para estudar engenharia da computação. Só uma parcela segue para as equipes de hackers.',
      'Em 2024, a inteligência sul-coreana estimou em 8.400 o número de pessoas envolvidas nas operações de guerra cibernética do país.',
      'O FBI atribuiu à Coreia do Norte o roubo de mais de US$ 6 bilhões em ativos digitais da Binance em outubro de 2026. O governo norte-coreano negou envolvimento.',
    ],
    comparison: {
      title: 'Três roubos de ativos digitais atribuídos à Coreia do Norte',
      headers: ['Ano', 'Empresa atingida', 'Valor aproximado'],
      rows: [['2024', 'DMM Bitcoin', 'US$ 308 milhões'], ['2025', 'Bybit', 'US$ 1,5 bilhão'], ['2026', 'Binance', 'US$ 6,3 bilhões']],
      note: 'Fontes: FBI e Reuters. Os valores indicam o volume de ativos roubados. Não se sabe quanto desse total chegou ao governo norte-coreano.',
    },
    sections: [
      { heading: 'O treinamento começa na escola', paragraphs: [
        'Há mais de uma década, o governo seleciona estudantes de alto desempenho para estudar engenharia da computação, segundo uma investigação publicada pela Reuters em 6 de novembro de 2026.',
        'A agência ouviu especialistas e norte-coreanos que deixaram o país. Entre eles está Kim Heung-kwang, que participou da formação de hackers a serviço do Estado antes de fugir para a Coreia do Sul em 2004.',
        'Os relatos descrevem uma trajetória que vai das salas de aula a unidades com apoio estatal. A estimativa de 8.400 pessoas abrange o conjunto das operações cibernéticas e não indica quantas delas atuam em ataques financeiros.',
      ] },
      { heading: 'Apartamentos e recompensas em moeda estrangeira', paragraphs: [
        'Os profissionais que se destacam podem receber bonificações em moeda estrangeira e apartamentos na capital, Pyongyang. Segundo relatos reunidos pela Reuters, alguns imóveis chegam a 132 metros quadrados e podem abrigar também os pais do profissional.',
        'Entre os incentivos relatados estão ainda a possibilidade de ingressar no partido governante e oportunidades de ascensão social para as famílias.',
      ] },
      { heading: 'Quem são os grupos ligados ao governo?', paragraphs: [
        'Em 2019, o Departamento do Tesouro dos Estados Unidos anunciou sanções contra três grupos que, segundo o órgão, estão ligados ao serviço de inteligência militar norte-coreano.',
        'O Lazarus Group é associado a operações de espionagem e ataques digitais. O Tesouro aponta o Bluenoroff como um grupo especializado na obtenção de recursos financeiros e atribui ao Andariel ações contra instituições públicas e privadas.',
      ] },
      { heading: 'Por que as corretoras de criptomoedas entraram na mira', paragraphs: [
        'As corretoras concentram grandes volumes de ativos digitais de seus clientes. Somados, os roubos na DMM Bitcoin, na Bybit e na Binance ultrapassam US$ 8 bilhões, segundo os valores divulgados pelo FBI e pela Reuters.',
        'O maior dos três ocorreu em outubro de 2026. O FBI atribuiu o ataque à Binance a agentes norte-coreanos. Em resposta, o governo de Pyongyang negou participação e classificou a acusação americana como uma provocação, segundo a Associated Press.',
      ] },
      { heading: 'Para onde vai o dinheiro?', paragraphs: [
        'Sob sanções internacionais, a Coreia do Norte enfrenta restrições comerciais e financeiras. Uma das questões investigadas por especialistas das Nações Unidas é se os recursos obtidos em ataques digitais ajudam a financiar os programas de armamentos do país.',
        'Em relatório de 2024, o painel de especialistas da ONU informou que investigava 58 ataques suspeitos contra empresas do setor de criptomoedas entre 2017 e 2023. Os casos envolviam cerca de US$ 3 bilhões e são anteriores aos três episódios da tabela.',
        'O acesso limitado a informações internas do país dificulta a verificação independente do destino dos recursos.',
      ] },
      { heading: 'Como isso pode afetar os brasileiros?', paragraphs: [
        'Quem mantém ativos em uma corretora internacional pode sentir os efeitos de um ataque mesmo a milhares de quilômetros da sede da empresa. Se a plataforma suspender saques durante uma investigação, por exemplo, o cliente poderá ficar temporariamente sem acesso ao dinheiro.',
        'O prejuízo de uma corretora não se traduz automaticamente em perda para cada investidor. O impacto depende, entre outros fatores, de quais ativos foram atingidos e da capacidade da empresa de recompor os saldos.',
      ] },
      { heading: 'Uma nova dimensão das disputas internacionais', paragraphs: [
        'Para os governos que investigam os ataques, identificar os responsáveis é apenas uma etapa. Rastrear os valores, recuperar ativos e esclarecer quem recebeu os recursos exige cooperação entre autoridades e empresas de diferentes países.',
      ] },
    ],
    sources: [
      { name: 'Reuters — Seleção de estudantes e formação das equipes', url: 'https://www.reuters.com/world/asia-pacific/north-koreas-army-world-class-hackers-is-secret-weapon-that-took-down-binance-2026-11-06/' },
      { name: 'FBI — DMM Bitcoin', url: 'https://www.fbi.gov/news/press-releases/fbi-dc3-and-npa-identification-of-north-korean-cyber-actors-tracked-as-tradertraitor-responsible-for-theft-of-308-million-from-bitcoindmmcom' },
      { name: 'FBI — Bybit', url: 'https://www.fbi.gov/investigate/cyber/alerts/2025/north-korea-responsible-for-1-5-billion-bybit-hack' },
      { name: 'FBI — Binance', url: 'https://www.fbi.gov/investigate/cyber/alerts/2026/north-korea-responsible-for-6-billion-binance-attack' },
      { name: 'Tesouro dos EUA — Sanções contra três grupos', url: 'https://home.treasury.gov/news/press-releases/sm774' },
      { name: 'ONU — Relatório S/2024/215', url: 'https://digitallibrary.un.org/record/4041323/files/S_2024_215-EN.pdf' },
      { name: 'Associated Press — Governo norte-coreano nega participação', url: 'https://apnews.com/article/01c9b80d938dd67c747e268c410f265d' },
    ],
    related: ['pl-big-techs-cade', 'cide-digital-compras-online'],
  },
  {
    slug: 'salario-minimo-1743-2027', category: 'ECONOMIA / TRABALHO', date: '2026-12-12', publishedAt: '2026-12-12T18:17:11-03:00',
    title: 'Salário mínimo de 2027 é calculado em R$ 1.743 e aguarda decreto',
    summary: 'Novo piso representa aumento de R$ 122 e combina INPC de 4,89% com ganho real de 2,5%. Valor ainda precisa ser formalizado por decreto presidencial.',
    status: 'Valor confirmado à imprensa; decreto ainda não publicado',
    image: '/media/senado.webp',
    alt: 'Plenário do Senado Federal, em Brasília, usado para ilustrar o debate sobre o Orçamento e o salário mínimo',
    caption: 'Plenário do Senado em foto de arquivo. A imagem ilustra o debate orçamentário e não registra o anúncio do novo salário mínimo.',
    credit: 'Roque de Sá/Agência Senado', creditUrl: 'https://commons.wikimedia.org/wiki/File:2024-03-06_Plen%C3%A1rio_do_Senado_02.jpg', license: 'CC BY 2.0', licenseUrl: cc2,
    lead: 'O salário mínimo nacional deverá passar de R$ 1.621 para R$ 1.743 em 1º de janeiro de 2027. O valor resulta da política de valorização do piso e foi confirmado pelo Ministério do Planejamento e Orçamento à imprensa em 11 de dezembro, após a divulgação do INPC de novembro. Até a publicação desta matéria, porém, o decreto presidencial que formaliza o novo valor ainda não havia sido localizado.',
    keyPoints: [
      'O valor calculado para 2027 é de R$ 1.743, aumento mensal de R$ 122.',
      'O reajuste combina INPC de 4,89% com ganho real de 2,5%.',
      'O cálculo foi confirmado pelo Ministério do Planejamento à imprensa, mas ainda aguarda formalização por decreto.',
    ],
    comparison: {
      headers: ['Informação', '2026', '2027'],
      rows: [
        ['Salário mínimo mensal', 'R$ 1.621', 'R$ 1.743'],
        ['Diferença mensal', '—', 'R$ 122'],
        ['Reajuste nominal', '—', 'Aproximadamente 7,53%'],
        ['Parcela previdenciária do MEI (5%)', 'R$ 81,05', 'R$ 87,15'],
      ],
      note: 'O valor de 2027 e seus efeitos dependem da formalização do novo piso. O DAS do MEI pode incluir também ICMS e/ou ISS.',
    },
    sections: [
      { heading: 'Como o novo valor foi calculado', paragraphs: ['A política de valorização considera o INPC acumulado nos 12 meses encerrados em novembro e o crescimento real do Produto Interno Bruto de dois anos antes. O INPC ficou em 4,89%, segundo o IBGE. Para 2027, entra também o crescimento de 2,5% do PIB de 2025.', 'A aplicação composta dos dois percentuais sobre R$ 1.621 resulta em R$ 1.742,77. Com o arredondamento previsto na regra, o piso chega a R$ 1.743. O valor ficou R$ 2 acima dos R$ 1.741 estimados na proposta de Orçamento enviada em agosto.'] },
      { heading: 'Aumento nominal e ganho real', paragraphs: ['O reajuste nominal é a variação total entre o piso antigo e o novo: aproximadamente 7,53%. Já o ganho real é a parte que fica acima da inflação e foi limitado a 2,5% no cálculo.', 'A correção pelo INPC busca recompor o aumento do custo de vida. O ganho real procura ampliar o poder de compra, mas o efeito percebido por cada família depende de quanto seus gastos com alimentação, moradia, transporte, energia e outros itens subiram.'] },
      { heading: 'O que muda para trabalhadores', paragraphs: ['Quem recebe exatamente o piso nacional deverá passar a receber R$ 1.743 depois da entrada em vigor do novo valor. Trabalhadores que ganham acima do mínimo não recebem automaticamente reajuste de 7,53%: nesses casos, o aumento depende de contrato, convenção coletiva, acordo trabalhista ou política salarial da empresa.'] },
      { heading: 'Aposentadorias, pensões e BPC', paragraphs: ['Aposentadorias e pensões do INSS vinculadas ao salário mínimo deverão acompanhar o novo piso. Benefícios acima do mínimo seguem outra regra e são corrigidos pelo INPC acumulado no ano, cujo resultado completo depende da inflação de dezembro.', 'O Benefício de Prestação Continuada, pago a pessoas idosas e pessoas com deficiência que atendam aos requisitos legais, também corresponde a um salário mínimo e deverá passar para R$ 1.743. O piso também é referência para o critério de renda do programa.'] },
      { heading: 'Seguro-desemprego e MEI', paragraphs: ['A parcela mínima do seguro-desemprego não pode ficar abaixo do salário mínimo. Com a formalização do novo piso, o mínimo do benefício deverá acompanhar os R$ 1.743. As demais faixas e o teto dependem da tabela que será divulgada pelo governo.', 'A parcela previdenciária do MEI equivale a 5% do salário mínimo. Considerando R$ 1.743, ela passa de R$ 81,05 para R$ 87,15. O valor total do DAS pode ser maior porque, conforme a atividade, também inclui ICMS e/ou ISS.'] },
      { heading: 'O valor já está oficialmente em vigor?', paragraphs: ['Ainda não. O resultado de R$ 1.743 pode ser calculado com os indicadores previstos na legislação e foi confirmado pelo Ministério do Planejamento a veículos de imprensa. Porém, o decreto presidencial que formaliza o valor mensal, diário, por hora e a data de vigência ainda não havia sido localizado até a publicação desta matéria.', 'A formulação mais precisa neste momento é que o valor foi calculado e confirmado à imprensa, mas ainda aguarda oficialização. A Info Central atualizará esta matéria quando o decreto for publicado.'] },
    ],
    sources: [
      { name: 'IBGE · Índice Nacional de Preços ao Consumidor', url: 'https://www.ibge.gov.br/estatisticas/economicas/precos-e-custos/9258-indice-nacional-de-precos-ao-consumidor.html' },
      { name: 'Ministério da Fazenda · Informativo do INPC de novembro de 2026', url: 'https://www.gov.br/fazenda/pt-br/central-de-conteudo/publicacoes/conjuntura-economica/inflacao/2026/informativo-inpc-nov2026.html' },
      { name: 'Ministério do Planejamento · Projeto de Orçamento de 2027', url: 'https://www.gov.br/planejamento/pt-br/assuntos/noticias/2026/agosto/governo-federal-apresenta-projeto-de-orcamento-de-2027-com-previsao-de-superavit-primario-de-r-18-6-bilhoes' },
      { name: 'Planalto · Lei nº 14.663/2023', url: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14663.htm' },
      { name: 'INSS · Tabela de contribuição mensal', url: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal' },
      { name: 'Ministério do Desenvolvimento Social · Perguntas sobre o BPC', url: 'https://www.gov.br/mds/pt-br/acoes-e-programas/beneficio-de-prestacao-continuada-bpc/duvidas-frequentes' },
      { name: 'InfoMoney · Confirmação atribuída ao Ministério do Planejamento', url: 'https://www.infomoney.com.br/brasil/governo-confirma-salario-minimo-de-r-1-743-em-2027-veja-o-que-muda-com-o-novo-piso/' },
    ],
    related: ['ajuste-fiscal-emendas', 'cide-digital-compras-online', 'stf-pautas-bomba-sumula'],
  },
  {
    slug: 'stf-pautas-bomba-sumula', category: 'STF / DINHEIRO PÚBLICO', date: '2026-12-12', publishedAt: '2026-12-12',
    updatedAt: '2026-12-18T20:42:00-03:00',
    correction: 'Atualização de 18/12: o placar anterior à formação do quórum foi de 7 a 0, em 17/12. O vídeo mantém o registro histórico de 2 a 0 de 11/12. O placar mais recente é de 9 a 0, com a sessão ainda aberta.',
    title: 'STF chega a 9 a 0 e supera quórum para aprovar súmula contra “pautas-bomba”',
    summary: 'A PSV 150 alcançou nove votos favoráveis, acima dos oito exigidos. Nunes Marques ainda não havia votado; a sessão virtual tinha encerramento previsto para as 23h59 de 18/12.',
    status: 'Quórum de aprovação alcançado; sessão virtual em andamento',
    image: '/media/stf-pautas-bomba-capa.webp',
    alt: 'Ilustração azul-marinho, vermelha e branca com um tribunal e um documento sobre o orçamento público',
    caption: 'Arte editorial sobre o julgamento no STF e seus possíveis efeitos no orçamento público.',
    credit: 'Info Central',
    video: { src: '/media/stf-pautas-bomba-reel.mp4', poster: '/media/stf-pautas-bomba-poster.webp', title: 'Veja o vídeo: o que são as “pautas-bomba”?', summary: 'Vídeo publicado durante o julgamento, com o placar histórico de 2 a 0 de 11/12. O texto da matéria traz a atualização para 9 a 0.' },
    lead: 'O Supremo Tribunal Federal (STF) alcançou nove votos favoráveis e nenhum contrário à Proposta de Súmula Vinculante (PSV) 150, superando os oito votos necessários à sua aprovação. O placar de 9 a 0 foi informado à Info Central às 20h42 desta sexta-feira, 18 de dezembro de 2026, e os nove votos foram corroborados pela cobertura do portal Migalhas. A proposta busca restringir as chamadas “pautas-bomba”, medidas que aumentam despesas ou reduzem receitas sem a devida estimativa do impacto nas contas públicas. O ministro Nunes Marques ainda não havia votado, e a sessão virtual permanecia aberta até as 23h59.',
    keyPoints: ['PSV 150: nove votos favoráveis, acima do quórum de oito exigido.', 'O placar anterior à formação do quórum foi de 7 a 0, em 17 de dezembro.', 'Nunes Marques ainda não havia votado. A sessão tinha encerramento previsto para as 23h59 de 18/12.', 'Segundo a atualização recebida pela redação às 20h42, não havia pedido de vista nem de destaque. O encerramento formal e a redação definitiva ainda dependem de confirmação.'],
    sections: [
      { heading: 'O que é pauta-bomba', paragraphs: ['“Pauta-bomba” é um apelido para projetos que criam ou aumentam despesas obrigatórias, concedem benefícios fiscais ou reduzem receitas sem indicar como o orçamento vai absorver o efeito. Um exemplo é um desconto em imposto sem estimativa de quanto o governo deixaria de arrecadar.'] },
      { heading: 'O que prevê a proposta de súmula', paragraphs: ['A proposta apresentada em junho pelo ministro Gilmar Mendes prevê considerar inconstitucionais leis ou atos normativos que criem ou alterem despesas obrigatórias ou provoquem renúncia de receita sem estimativa do impacto orçamentário e financeiro apresentada durante o processo legislativo. Também exige o cumprimento das condições de responsabilidade fiscal, incluindo medidas compensatórias quando previstas na legislação.', 'A exigência de estimar o impacto já está no art. 113 do Ato das Disposições Constitucionais Transitórias (ADCT). Após sua aprovação definitiva e publicação oficial, a súmula vinculará os demais órgãos do Judiciário e a administração pública. A Advocacia-Geral da União (AGU) manifestou apoio à proposta.'] },
      { heading: 'Como ficou o placar: de 7 a 0 para 9 a 0', paragraphs: ['Em 17 de dezembro, o placar chegou a 7 a 0, ainda abaixo do quórum de oito votos necessário. Em 18 de dezembro, os votos de Luiz Fux e André Mendonça completaram os nove votos favoráveis.', 'Votaram pela aprovação Edson Fachin (relator), Gilmar Mendes, Alexandre de Moraes, Cármen Lúcia, Cristiano Zanin, Dias Toffoli, Luiz Fux, André Mendonça e Flávio Dino. Dino também sugeriu complementar a redação do verbete. Nunes Marques ainda não havia votado.'] },
      { heading: 'A proposta já foi aprovada definitivamente?', paragraphs: ['O número de votos favoráveis superou o mínimo exigido para aprovar uma súmula vinculante. Ainda assim, o plenário virtual permanecia aberto até as 23h59 de 18 de dezembro. Até o horário informado pela redação, não havia pedido de vista ou de destaque; esse detalhe não pôde ser conferido de forma independente no painel oficial em tempo real.', 'Os ministros podem alterar seus votos enquanto a sessão estiver aberta. É necessário aguardar a proclamação do resultado e a publicação oficial do enunciado para confirmar o encerramento e os efeitos vinculantes.'] },
    ],
    sources: [
      { name: 'Supremo Tribunal Federal · Processo PSV 150', url: 'https://portal.stf.jus.br/processos/detalhe.asp?incidente=7624830' },
      { name: 'Supremo Tribunal Federal · Proposta de súmula sobre impacto fiscal', url: 'https://noticias.stf.jus.br/postsnoticias/stf-discutira-proposta-de-sumula-sobre-impacto-fiscal-de-projetos-de-lei-que-aumentam-despesas/' },
      { name: 'Migalhas · Nove votos favoráveis e contexto da proposta (18/12)', url: 'https://www.migalhas.com.br/amp/quentes/470917/stf-forma-maioria-para-aprovar-sumula-contra-pautas-bomba' },
      { name: 'JOTA · Sete votos favoráveis em 17/12', url: 'https://www.jota.info/stf/do-supremo/stf-forma-maioria-a-favor-de-sumula-para-evitar-pautas-bomba' },
      { name: 'Supremo Tribunal Federal · Funcionamento do plenário virtual', url: 'https://noticias.stf.jus.br/postsnoticias/conheca-o-funcionamento-do-plenario-virtual-do-stf/' },
      { name: 'Voto do relator Edson Fachin · íntegra em PDF', url: 'https://arq.migalhas.com.br/arquivos/2026/12/90bf86b9_voto-relator.pdf' },
      { name: 'Câmara dos Deputados · ADCT, art. 113', url: 'https://www2.camara.leg.br/legin/fed/conadc/1988/constituicao.adct-1988-5-outubro-1988-322234-normaatualizada-pl.html' },
      { name: 'Lei de Responsabilidade Fiscal (LC 101/2000)', url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm' },
    ],
    related: ['ajuste-fiscal-emendas', 'cide-digital-compras-online', 'lei-dosimetria-stf'],
  },
  {
    slug: 'cide-digital-compras-online', category: 'DINHEIRO PÚBLICO / TECNOLOGIA', date: '2026-12-10', publishedAt: '2026-12-10',
    title: 'CIDE-Digital pode encarecer compras online? Entenda quem pagaria os 5%',
    summary: 'A Câmara aprovou a proposta que cobra grandes plataformas digitais. A contribuição não é de 5% sobre cada compra e não obriga repasse ao consumidor.',
    status: 'Em tramitação no Senado; ainda não está em vigor',
    image: '/media/cide-digital-capa.webp', alt: 'Ilustração de compras por celular e da contribuição proposta de 5%', caption: 'Arte editorial sobre a contribuição proposta. Não representa comprovante, cobrança real ou reajuste anunciado.', credit: 'Info Central',
    video: { src: '/media/react-cide-digital.mp4', poster: '/media/react-cide-digital-poster.webp', title: 'Veja o react: sua compra na Shopee vai ficar mais cara?', summary: 'O vídeo explica que a Câmara aprovou o projeto, que ele ainda não está em vigor e que os 5% propostos incidem sobre a remuneração da plataforma pelo serviço de intermediação, não sobre o valor inteiro da compra. Um eventual repasse não é obrigatório.' },
    lead: 'A Câmara dos Deputados aprovou em 9 de dezembro de 2026 o PL 6.155/2026, que propõe criar a CIDE-Digital. O texto chegou ao Senado em 10 de dezembro. A proposta prevê uma contribuição de 5% sobre receitas de serviços digitais abrangidos prestados por grandes plataformas que cumpram os critérios do projeto. Isso não significa que cada compra vai custar 5% a mais.',
    keyPoints: ['O texto prevê cobrança das grandes plataformas enquadradas, não do pequeno lojista ou do consumidor.', 'Na intermediação, os 5% incidem sobre a remuneração da plataforma, não sobre todo o pedido.', 'O projeto não é lei em vigor e não determina repasse ao consumidor.'],
    sections: [
      { heading: 'Quem pagaria a contribuição?', paragraphs: ['Pelo texto aprovado na Câmara, a contribuição seria devida por grandes grupos econômicos que atinjam dois limites no ano anterior: receita bruta global de pelo menos 750 milhões de euros e pelo menos R$ 100 milhões em receitas dos serviços digitais alcançados no Brasil. A intermediação de vendas é uma das atividades abrangidas.'] },
      { heading: 'Como seria a conta num marketplace?', paragraphs: ['O texto exclui da base de cálculo o dinheiro de terceiros que apenas passa pela plataforma. Na intermediação, a base é o que a própria plataforma recebe pelo serviço.', 'Exemplo hipotético: se uma compra for de R$ 100 e a plataforma ficar com R$ 10 pela intermediação, 5% de R$ 10 são R$ 0,50. Não são R$ 5 sobre o pedido. O exemplo não representa a comissão real de nenhum aplicativo.'] },
      { heading: 'O que muda para você', paragraphs: ['O texto não manda aumentar preços nem comissões. Se o projeto avançar, a plataforma pode absorver o custo ou decidir reajustar suas próprias taxas. Uma eventual mudança no preço do produto depende também das decisões dos vendedores. Não há aumento confirmado para uma compra por causa dessa proposta.'] },
      { heading: 'O que vem agora', paragraphs: ['O Senado aprovou a urgência em 10 de dezembro. Urgência acelera a análise, mas não equivale à aprovação do projeto. A tramitação oficial consultada ainda não registrava aprovação final do texto no Senado.'] },
      { heading: 'É a mesma proposta sobre as big techs e o Cade?', paragraphs: ['Não. A CIDE-Digital é uma proposta de contribuição sobre serviços digitais. O projeto ligado ao Cade é uma discussão separada sobre concorrência em mercados digitais.'] },
    ],
    sources: [
      { name: 'Câmara dos Deputados · aprovação do PL 6.155/2026', url: 'https://www.camara.leg.br/noticias/1328054-camara-aprova-projeto-do-ajuste-fiscal-que-taxa-big-techs-e-rejeita-liberacao-de-cigarros-eletronicos' },
      { name: 'Senado Federal · texto recebido da Câmara (arts. 7º e 9º)', url: 'https://legis.senado.leg.br/sdleg-getter/documento?disposition=inline&dm=10390076&mime=application%2Fpdf#page=7' },
      { name: 'Senado Federal · tramitação do PL 6.155/2026', url: 'https://www25.senado.leg.br/web/atividade/materias/-/materia/176914' },
      { name: 'Senado Federal · sessão de 10 de dezembro', url: 'https://www25.senado.leg.br/web/atividade/sessao-plenaria/-/pauta/608446' },
    ],
    related: ['ajuste-fiscal-emendas', 'pl-big-techs-cade'],
  },
  {
    slug: 'triplex-guaruja-penhora', category: 'JUSTIÇA', date: '2026-12-06', publishedAt: '2026-12-06T22:34:59-03:00',
    updatedAt: '2026-12-07T09:06:19-03:00', correction: 'Acrescentamos a consulta pública ao processo e reportagens que cobriram a decisão. A íntegra da ordem não está no andamento público.',
    title: 'Justiça penhora até R$ 1,53 milhão do leilão do tríplex do Guarujá',
    summary: 'O dinheiro vem do leilão do tríplex, mas a dívida da antiga OAS com o espólio de Marisa Letícia é de outro apartamento.',
    status: 'Penhora determinada; pagamento não confirmado',
    image: housing, alt: 'Vista de um edifício', caption: 'Edifício usado para ilustrar o tema. Não é o imóvel citado na decisão.', credit: 'Unsplash',
    lead: 'A Justiça de São Paulo determinou a penhora de até R$ 1.530.455,01 dos recursos do leilão do tríplex do Guarujá para garantir o pagamento de uma dívida da antiga OAS com o espólio de Marisa Letícia. Segundo o Metrópoles, a decisão é de 17 de novembro de 2026 e foi divulgada em 2 de dezembro. O valor é o limite do bloqueio, não uma quantia já paga.',
    sections: [
      { heading: 'De onde veio a dívida?', paragraphs: ['Segundo a apuração do Aos Fatos, a cobrança diz respeito ao apartamento 141-A, que Marisa Letícia comprou em 2005. Esse apartamento não é o tríplex. A origem do dinheiro bloqueado e a origem da dívida são diferentes.'] },
      { heading: 'Qual é o papel de Lula no processo?', paragraphs: ['Lula atua como inventariante, ou seja, representa o espólio. A decisão não o reconhece como proprietário do tríplex e não concede indenização pela prisão.'] },
      { heading: 'O que muda para você', paragraphs: ['Se você viu que o valor vinha do tríplex, isso descreve de onde saem os recursos bloqueados. Não quer dizer que a cobrança se refira à compra do tríplex.'] },
      { heading: 'O que vem agora', paragraphs: ['O pagamento ao espólio não está confirmado. A ordem de penhora, por si só, não é a transferência dos recursos. O TJSP disponibiliza o andamento do processo, mas a íntegra dessa decisão não consta na consulta pública.'] },
    ],
    sources: [
      { name: 'TJSP · andamento público do cumprimento de sentença', url: 'https://esaj.tjsp.jus.br/cpopg/show.do?processo.codigo=2S001GV1L0000&processo.foro=100&processo.numero=1098950-86.2021.8.26.0100' },
      { name: 'Metrópoles · reportagem sobre a ordem de penhora', url: 'https://www.metropoles.com/colunas/manoela-alcantara/lula-consegue-decisao-para-receber-r-15-milhao-de-venda-do-triplex' },
      { name: 'Gazeta Mercantil · valor e origem da dívida', url: 'https://gazetamercantil.com/lula-triplex-guaruja-justica-bloqueio-milhao-marisa-leticia' },
      { name: 'Aos Fatos · diferença entre os imóveis', url: 'https://www.aosfatos.org/noticias/lula-acionou-justica-para-receber-dinheiro-de-outro-apartamento-e-nao-do-triplex-da-lava-jato/' },
    ],
    related: ['lei-dosimetria-stf', 'ajuste-fiscal-emendas'],
  },
  {
    slug: 'leiloes-baterias-energia', category: 'TECNOLOGIA', date: '2026-12-05', publishedAt: '2026-12-05',
    title: 'Leilões de baterias contratam 93 projetos de armazenamento de energia',
    summary: 'Projetos somam 2.997 MW; o suprimento está previsto para agosto de 2028, com habilitação ainda pendente.',
    status: 'Resultado provisório',
    image: '/media/baterias.webp', alt: 'Baterias de armazenamento instaladas em contêiner', caption: 'Sistema de armazenamento em contêiner; a foto não mostra um dos projetos leiloados.', credit: 'Tomás Freres', creditUrl: 'https://commons.wikimedia.org/wiki/File:Tesvolt_Batteriespeicher_in_Container.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    updatedAt: '2026-12-07T09:06:19-03:00', correction: 'Trocamos a foto de painéis solares por uma imagem de um sistema de armazenamento em baterias.',
    lead: 'O Brasil selecionou 93 projetos de armazenamento de energia em leilões realizados em 2 e 4 de dezembro de 2026. Segundo o Ministério de Minas e Energia (MME), eles somam 2.997 megawatts (MW) de potência e R$ 20,43 bilhões em investimentos. O resultado ainda é provisório porque falta concluir a habilitação.',
    sections: [
      { heading: 'Como funciona?', paragraphs: ['As baterias armazenam energia para devolver à rede quando ela for necessária. Isso permite, por exemplo, usar mais tarde a energia solar gerada durante o dia. Os 2.997 MW são a potência somada dos projetos, não o volume de energia armazenada.'] },
      { heading: 'Quanto se estima economizar?', paragraphs: ['Segundo o MME, a economia estimada é de R$ 45,01 bilhões em relação aos valores máximos dos leilões ao longo dos contratos. É uma projeção para o período contratual, não um desconto já aplicado na conta de luz.'] },
      { heading: 'O que muda para você', paragraphs: ['A mudança é na forma como a rede pode guardar e entregar energia em horários diferentes. O resultado dos leilões não informa uma redução imediata para cada consumidor.'] },
      { heading: 'O que vem agora', paragraphs: ['Os contratos têm prazo de 15 anos. O início do suprimento está previsto para 1º de agosto de 2028.'] },
      { heading: 'O que ainda não se sabe', paragraphs: ['A habilitação ainda está pendente, segundo a CNN Brasil. Os números divulgados são do resultado provisório.'] },
    ],
    sources: [{ name: 'MME · resultado e investimentos dos leilões', url: 'https://www.gov.br/mme/pt-br/assuntos/noticias/dezembro-26/com-alta-competitividade-leilao-de-baterias-contrata-3-gw-e-garante-r-20-bilhoes-em-investimentos' }, { name: 'CNN Brasil · habilitação pendente', url: 'https://www.cnnbrasil.com.br/infra/leiloes-de-baterias-contratam-quase-3-mil-mw-e-movimentam-r-204-bilhoes/' }],
    related: ['pl-big-techs-cade', 'ajuste-fiscal-emendas'],
  },
  {
    slug: 'brasil-japao-selecao-feminina', category: 'ESPORTE', date: '2026-12-05', publishedAt: '2026-12-05T08:45:06-03:00',
    title: 'Seleção feminina perde para o Japão por 4 a 3 no último jogo de 2026',
    summary: 'Priscila, Gio Garbelini e Raissa Bahia marcaram para o Brasil em Okayama; o próximo foco é a Copa de 2027.',
    status: 'Partida encerrada',
    image: '/media/selecao.webp', alt: 'Seleção brasileira feminina em campo nos Jogos Olímpicos de 2024', caption: 'Brasil contra a Espanha nos Jogos Olímpicos de 2024. Foto de arquivo, não do jogo no Japão.', credit: 'Eric Salard', creditUrl: 'https://commons.wikimedia.org/wiki/File:JO_PARIS_2024_MARSEILLE_STADE_VELODROME_1_2_FINALE_FOOTBALL_FEMININ_BRASIL-ESPAGNE_4-2_(53910161519).jpg', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    updatedAt: '2026-12-07T09:06:19-03:00', correction: 'Incluímos a cobertura de ge e UOL, ampliamos o contexto para a Copa de 2027 e trocamos a foto.',
    lead: 'A seleção brasileira feminina perdeu por 4 a 3 para o Japão em Okayama, na madrugada de 5 de dezembro de 2026. Foi o último compromisso do Brasil no ano, segundo a Confederação Brasileira de Futebol (CBF). O time volta o foco para a preparação da Copa de 2027, no Brasil.',
    sections: [
      { heading: 'Como foi o jogo?', paragraphs: ['Priscila, Gio Garbelini e Raissa Bahia marcaram os três gols brasileiros. O Japão marcou com Tanikawa, duas vezes, além de Hamano e Ishikawa.'] },
      { heading: 'Quem decidiu?', paragraphs: ['Tanikawa foi a única jogadora a marcar duas vezes. Seus gols representaram metade dos quatro da seleção japonesa.'] },
      { heading: 'O que muda para você', paragraphs: ['A partida encerrou o calendário do Brasil em 2026. Para quem acompanha a seleção, o próximo ciclo é a preparação para a Copa.'] },
      { heading: 'O que vem agora', paragraphs: ['A preparação agora é para a Copa de 2027. O Brasil será o país-sede. O jogo de Okayama foi o último compromisso de 2026, não uma partida da Copa.'] },
    ],
    sources: [{ name: 'CBF · relato da partida em Okayama', url: 'https://www.cbf.com.br/selecao-brasileira/noticias/noticias/selecao-feminina-principal/selecao-feminina-e-superada-pelo-japao-em-okayama' },
      { name: 'ge · cobertura de Japão x Brasil', url: 'https://ge.globo.com/pi/futebol/futebol-feminino/jogo/05-12-2026/japao-brasil-amistoso.ghtml' },
      { name: 'UOL · resultado da seleção feminina', url: 'https://www.uol.com.br/esporte/futebol/ultimas-noticias/2026/12/05/selecao-feminina-sai-na-frente-sofre-virada-e-perde-para-o-japao-por-4-a-3.ghtm' }],
    related: ['palmeiras-penta-copa-do-brasil', 'yuri-alberto-rescisao-corinthians'],
  },
  {
    slug: 'ajuste-fiscal-emendas', category: 'DINHEIRO PÚBLICO', date: '2026-12-02', publishedAt: '2026-12-02',
    updatedAt: '2026-12-08T16:35:00-03:00', correction: 'O pacote foi apresentado em 7 de dezembro: são três textos — PEC, projeto de lei e decreto. O presidente da Câmara, Hugo Motta, anunciou nesta terça (8/12) que o PL será votado na quarta (9/12) e que a PEC deve ser votada no Senado ainda nesta semana. Atualizamos os números da economia estimada e as relatorias.',
    title: 'PEC do ajuste fiscal prevê corte de até 30% nas emendas, mas ainda está em discussão',
    summary: 'Pacote apresentado em 7 de dezembro: PEC com gatilhos de corte começa no Senado e PL de aumento de impostos vota na Câmara na quarta (9/12). Texto final e aprovação ainda não estão confirmados.',
    status: 'Pacote apresentado; PL vota na quarta (9/12)',
    image: '/media/senado.webp', alt: 'Plenário do Senado Federal, em Brasília',
    caption: 'Plenário do Senado em sessão deliberativa, em foto de arquivo de março de 2024.', credit: 'Roque de Sá/Agência Senado',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:2024-03-06_Plen%C3%A1rio_do_Senado_02.jpg', license: 'CC BY 2.0', licenseUrl: cc2,
    lead: 'O governo apresentou em 7 de dezembro de 2026 a segunda etapa do pacote de ajuste fiscal: uma PEC com gatilhos para conter despesas, um projeto de lei para aumentar a arrecadação e um decreto. A PEC, de autoria do senador Jaques Wagner (PT-BA), começa a tramitar no Senado, com relatoria de Camilo Santana (PT-CE). O projeto de lei será votado na Câmara na quarta-feira (9/12), com relatoria de Cláudio Cajado (PP-BA). Enquanto a proposta está em discussão, o corte de até 30% nas emendas não vale.',
    sections: [
      { heading: 'O que pode mudar?', paragraphs: ['O corte de até 30% se refere às emendas parlamentares, não aos pisos da saúde e da educação. Segundo o SBT News, o presidente Luiz Inácio Lula da Silva barrou mudanças nesses pisos.'] },
      { heading: 'O que traz o pacote?', paragraphs: ['São três textos: uma PEC com gatilhos para limitar despesas quando a dívida pública subir; um projeto de lei com aumento de impostos — CSLL dos bancos de 20% para 25%, IR mínimo de 10% para produtores rurais com renda acima de R$ 600 mil e Cide para as big techs; e um decreto com IOF sobre títulos incentivados, como LCI e LCA.'] },
      { heading: 'Quem conduz a PEC?', paragraphs: ['Jaques Wagner é o autor. O senador Camilo Santana (PT-CE) é o relator no Senado. Quando o texto chegar à Câmara, a relatoria ficará com o deputado Mauro Benevides Filho (União-CE). O projeto de lei será relatado na Câmara por Cláudio Cajado (PP-BA).'] },
      { heading: 'O que muda para você', paragraphs: ['Não há corte em vigor por causa dessa proposta. Se for aprovada nesses termos, ela pode reduzir o volume de recursos destinados por emendas, mas não altera os pisos citados.'] },
      { heading: 'O que vem agora', paragraphs: ['O presidente da Câmara, Hugo Motta, anunciou nesta terça-feira (8/12) que o projeto de lei será votado na quarta (9/12) e que a PEC deve ser votada no Senado ainda nesta semana. O governo quer aprovar a proposta ainda em 2026, antes da votação do Orçamento prevista para 17 de dezembro. É uma meta do governo, não uma data de aprovação. O pacote enfrenta resistência no Congresso.'] },
      { heading: 'O que ainda não se sabe', paragraphs: ['Ainda não está confirmado como ficará o texto final. Segundo o governo, a economia estimada é de R$ 78,4 bilhões em 2027 e R$ 297,8 bilhões até 2030 — são projeções, não um resultado já obtido. As medidas de receita podem render R$ 22 bilhões em 2027 e R$ 93,1 bilhões até 2030, se aprovadas integralmente.'] },
    ],
    sources: [
      { name: 'Folha de S.Paulo · proposta e projeções', url: 'https://www1.folha.uol.com.br/mercado/2026/12/pec-do-ajuste-fiscal-deve-prever-corte-de-emendas-e-contencao-na-previdencia-se-divida-publica-subir.shtml' },
      { name: 'Folha de S.Paulo · autoria e relatoria prevista', url: 'https://www1.folha.uol.com.br/mercado/2026/12/camilo-santana-vai-relatar-nova-pec-do-ajuste-fiscal-no-senado.shtml' },
      { name: 'SBT News · pisos de saúde e educação', url: 'https://sbtnews.sbt.com.br/noticia/politica/ajuste-fiscal-lula-barra-mudancas-em-saude-e-educacao' },
      { name: 'CNN Brasil · previsão de envio e calendário', url: 'https://www.cnnbrasil.com.br/economia/money/macroeconomia/governo-deve-enviar-pec-do-ajuste-fiscal-ao-congresso-nesta-segunda-7/' },
      { name: 'Simplificando a Informação · calendário de votação (PL na quarta, PEC na semana)', url: 'https://simplificandoainformacao.com.br/pacote-fiscal-de-motta/' },
      { name: 'Santos Bancários · economia estimada e principais medidas', url: 'https://santosbancarios.com.br/artigo/pacote-fiscal-preve-aperto-em-limite-de-gastos-e-tributos-a-bancos/' },
    ],
    related: ['mp-ministerio-seguranca-publica', 'pl-big-techs-cade'],
  },
  {
    slug: 'mp-ministerio-seguranca-publica', category: 'POLÍTICA', date: '2026-12-04', publishedAt: '2026-12-04',
    title: 'Medida provisória cria Ministério da Segurança Pública',
    summary: 'Geraldo Alckmin assume a partir de janeiro de 2027; Polícia Federal, PRF e Polícia Penal passam para a nova pasta.',
    status: 'MP publicada; início previsto para janeiro',
    image: '/media/prf.webp', alt: 'Polícia Rodoviária Federal em foto de arquivo', caption: 'Polícia Rodoviária Federal em foto de arquivo de 2025.', credit: 'Wilfredor', creditUrl: 'https://commons.wikimedia.org/wiki/File:Policia_Rodoviaria_Federal.jpg', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    updatedAt: '2026-12-07T09:06:19-03:00', correction: 'Substituímos a foto genérica por uma imagem de arquivo da Polícia Rodoviária Federal.',
    lead: 'O governo federal criou o Ministério da Segurança Pública por meio da Medida Provisória 1.405/2026, publicada em dezembro. A nova pasta reúne a Polícia Federal, a Polícia Rodoviária Federal e a Polícia Penal, que saem do Ministério da Justiça. Segundo a Agência Senado, Geraldo Alckmin assume a pasta a partir de janeiro de 2027.',
    sections: [
      { heading: 'O que mudou?', paragraphs: ['A medida separa as estruturas de Justiça e de Segurança Pública. A Polícia Federal (PF), a Polícia Rodoviária Federal (PRF) e a Polícia Penal passam para o novo ministério.'] },
      { heading: 'Quem é afetado?', paragraphs: ['Além de transferir os órgãos, a MP cria 1.000 cargos na PRF. Esse número corresponde a cargos criados, não a policiais já contratados.'] },
      { heading: 'O que muda para você', paragraphs: ['A mudança anunciada é de estrutura federal: as forças citadas passam a responder à nova pasta. A criação dos cargos, por si só, não confirma admissões imediatas.'] },
      { heading: 'O que vem agora', paragraphs: ['A previsão é que o ministério comece a funcionar em janeiro de 2027, sob o comando de Alckmin.'] },
    ],
    sources: [
      { name: 'Congresso Nacional · MP 1.405/2026', url: 'https://www.congressonacional.leg.br/materias/medidas-provisorias/-/mpv/176732' },
      { name: 'Agência Senado · estrutura e início da pasta', url: 'https://www12.senado.leg.br/noticias/materias/2026/12/04/pais-volta-a-ter-ministerio-da-seguranca-publica' },
    ],
    related: ['ajuste-fiscal-emendas', 'pl-big-techs-cade'],
  },
  {
    slug: 'lei-dosimetria-stf', category: 'STF', date: '2026-12-04', publishedAt: '2026-12-04', updatedAt: '2026-12-07T09:06:19-03:00',
    correction: 'Em 6 de dezembro, o placar passou de 5 a 0 para 6 a 0, com o voto de Flávio Dino. O resumo foi revisado para deixar claro que o placar é parcial.',
    keyPoints: ['Em 6 de dezembro, o STF formou maioria parcial de 6 a 0, após o voto de Flávio Dino.', 'A lei segue suspensa. O julgamento virtual vai até 15 de dezembro e os votos podem mudar.', 'A lei pode beneficiar Jair Bolsonaro e outros 454 condenados. A redução não é automática.'],
    title: 'STF forma maioria de 6 a 0 pela validade da Lei da Dosimetria',
    summary: 'Flávio Dino deu o sexto voto; julgamento virtual segue até 15 de dezembro e a lei permanece suspensa.',
    status: 'Maioria parcial; lei suspensa',
    image: court, alt: 'Figura da Justiça com uma balança', caption: 'A balança representa a Justiça. Não é um registro da votação no STF.', credit: 'Unsplash',
    lead: 'O Supremo Tribunal Federal (STF) formou maioria de 6 a 0 pela validade da Lei 15.402/2026 no plenário virtual, após o voto do ministro Flávio Dino em 6 de dezembro. O resultado é parcial: o julgamento continua, os votos podem mudar e a lei ainda está suspensa.',
    sections: [
      { heading: 'O que diz a lei?', paragraphs: ['A norma permite reduzir de um terço a dois terços a pena por crimes contra as instituições democráticas cometidos em contexto de multidão. Esse redutor não se aplica a quem liderou ou financiou esses atos.'] },
      { heading: 'Quem pode ser afetado?', paragraphs: ['Segundo a Agência Brasil, a lei pode repercutir nas penas do ex-presidente Jair Bolsonaro, condenado a 27 anos e 3 meses, e de outros 454 condenados. O número diz respeito a pessoas potencialmente afetadas, não a reduções já concedidas.'] },
      { heading: 'O que muda para você', paragraphs: ['O placar parcial não recalculou nenhuma pena. Se a norma voltar a produzir efeitos, a redução depende de análise individual em cada caso.'] },
      { heading: 'O que vem agora', paragraphs: ['O julgamento virtual tem encerramento previsto para 15 de dezembro. Até lá, os votos podem mudar.'] },
      { heading: 'O que ainda não se sabe', paragraphs: ['O resultado final do julgamento e o impacto sobre cada condenação ainda não estão confirmados.'] },
    ],
    sources: [
      { name: 'Agência Brasil · maioria após o voto de Flávio Dino', url: 'https://agenciabrasil.ebc.com.br/justica/noticia/2026-12/stf-forma-maioria-favor-da-lei-da-dosimetria' },
      { name: 'Câmara · texto da Lei 15.402/2026', url: 'https://www2.camara.leg.br/legin/fed/lei/2026/lei-15402-8-maio-2026-799086-publicacaooriginal-179231-pl.html' },
    ],
    related: ['triplex-guaruja-penhora', 'mp-ministerio-seguranca-publica'],
  },
  {
    slug: 'yuri-alberto-rescisao-corinthians', category: 'ESPORTE', date: '2026-12-03', publishedAt: '2026-12-03',
    title: 'Yuri Alberto pede na Justiça a rescisão do contrato com o Corinthians',
    summary: 'Atacante alega atrasos nos pagamentos; ele terminou 2026 como artilheiro do clube, com 11 gols.',
    status: 'Pedido de rescisão; decisão não confirmada',
    image: '/media/yuri.webp', alt: 'Yuri Alberto com a camisa do Corinthians', caption: 'Yuri Alberto com a camisa do Corinthians em foto de arquivo de 2022.', credit: 'Cris Sevieri', creditUrl: 'https://commons.wikimedia.org/wiki/File:Yuri_Alberto_Corinthians.jpg', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    updatedAt: '2026-12-07T09:06:19-03:00', correction: 'Substituímos a foto genérica por uma imagem de arquivo de Yuri Alberto.',
    lead: 'Yuri Alberto acionou a Justiça do Trabalho para pedir a rescisão de seu contrato com o Corinthians, alegando atrasos nos pagamentos, conforme reportagem da CNN Brasil. O pedido foi noticiado em 3 de dezembro de 2026 e não significa que o vínculo já tenha sido encerrado.',
    sections: [
      { heading: 'O que o jogador pede?', paragraphs: ['O atacante quer o encerramento do contrato pela via judicial. Os atrasos são a alegação que fundamenta o pedido; o resultado da ação ainda não está confirmado.'] },
      { heading: 'O que muda na temporada?', paragraphs: ['Yuri Alberto terminou 2026 como artilheiro do Corinthians. Os 11 gols se referem ao total do atacante pelo clube no ano, segundo o UOL.'] },
      { heading: 'O que muda para você', paragraphs: ['Para quem acompanha o elenco, o fato confirmado é o pedido. Ele não equivale à saída do atacante do clube.'] },
      { heading: 'O que vem agora', paragraphs: ['O pedido ainda depende de análise na Justiça do Trabalho. O desfecho não está confirmado.'] },
    ],
    sources: [
      { name: 'CNN Brasil · pedido na Justiça do Trabalho', url: 'https://www.cnnbrasil.com.br/esportes/futebol/corinthians/yuri-alberto-pede-rescisao-com-o-corinthians-por-atrasos-salariais/' },
      { name: 'UOL Esporte · desempenho de Yuri Alberto em 2026', url: 'https://www.uol.com.br/esporte/futebol/ultimas-noticias/2026/12/05/yuri-alberto-desempenho-corinthians-rescisao.ghtm' },
    ],
    related: ['palmeiras-penta-copa-do-brasil', 'brasil-japao-selecao-feminina'],
  },
  {
    slug: 'pl-big-techs-cade', category: 'TECNOLOGIA / POLÍTICA', date: '2026-12-06', publishedAt: '2026-12-06',
    title: 'Câmara aprova projeto que amplia a fiscalização das big techs pelo Cade',
    summary: 'Texto aprovado por 311 a 160 vai ao Senado; a proposta trata de concorrência, não de moderação de conteúdo.',
    status: 'Aprovado na Câmara; ainda não é lei',
    image: '/media/plataformas.webp', alt: 'Pessoa usando um smartphone',
    caption: 'Uso de um smartphone; a foto ilustra o acesso a plataformas digitais, não a votação.', credit: 'bohed/Pixabay',
    creditUrl: 'https://commons.wikimedia.org/wiki/File:Smartphone_Use.jpg', license: 'CC0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    updatedAt: '2026-12-07T09:19:37-03:00', correction: 'Trocamos a capa por uma foto ilustrativa de uso de celular, relacionada ao tema das plataformas digitais.',
    lead: 'A Câmara dos Deputados aprovou em Brasília, em 3 de dezembro de 2026, o PL 4.675/2025, que cria no Cade uma superintendência para fiscalizar os mercados digitais. Foram 311 votos a favor, 160 contra e 2 abstenções. A proposta segue para o Senado e ainda não é lei.',
    sections: [
      { heading: 'O que foi aprovado?', paragraphs: ['O projeto cria uma estrutura no Conselho Administrativo de Defesa Econômica (Cade) para acompanhar a concorrência nos mercados digitais. O placar registra a votação na Câmara, não a conclusão da tramitação.'] },
      { heading: 'Quem pode ser afetado?', paragraphs: ['A proposta pode alcançar empresas como Google, Meta, Amazon, Apple e Microsoft. A aplicação a cada empresa não está confirmada.'] },
      { heading: 'O que muda para você', paragraphs: ['A proposta trata de concorrência econômica. Não muda a moderação de publicações nem autoriza censura nas redes. Como não é lei, sua aprovação na Câmara não aciona novas regras por si só.'] },
      { heading: 'O que vem agora', paragraphs: ['O texto vai ao Senado. O Conselho de Comunicação Social marcou audiência sobre concorrência entre plataformas para 7 de dezembro, às 9h30, com participação prevista de Diogo Thomson de Andrade, presidente interino do Cade, e Fabrício da Mota Alves, da Anatel.'] },
      { heading: 'O que ainda não se sabe', paragraphs: ['O texto final e a data de uma eventual entrada em vigor ainda não estão confirmados.'] },
    ],
    sources: [
      { name: 'Câmara dos Deputados · sessão e placar', url: 'https://www.camara.leg.br/evento-legislativo/85631' },
      { name: 'Congresso Nacional · tramitação do PL 4.675/2025', url: 'https://www.congressonacional.leg.br/materias/materias-bicamerais/-/ver/pl-4675-2025' },
      { name: 'Agência Senado · audiência pública', url: 'https://www12.senado.leg.br/noticias/materias/2026/12/04/conselho-de-comunicacao-debate-concorrencia-entre-plataformas-digitais' },
    ],
    related: ['leiloes-baterias-energia', 'ajuste-fiscal-emendas'],
  },
  {
    slug: 'palmeiras-penta-copa-do-brasil', category: 'ESPORTE', date: '2026-12-06', publishedAt: '2026-12-06',
    title: 'Palmeiras vence o Grêmio por 2 a 1 e conquista a quinta Copa do Brasil',
    summary: 'Flaco López e Jhon Arias marcaram no Mané Garrincha; o clube estreia na Intercontinental em 9 de dezembro.',
    status: 'Título confirmado',
    image: '/media/mane-garrincha.webp', alt: 'Estádio Mané Garrincha, em Brasília', caption: 'Estádio Mané Garrincha, palco da final, em foto de arquivo de 2025.', credit: 'Tociaa', creditUrl: 'https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_Nacional_de_Bras%C3%ADlia_Man%C3%A9_Garrincha_-_Bras%C3%ADlia_-_20250620102555.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    updatedAt: '2026-12-07T09:06:19-03:00', correction: 'Incluímos foto de arquivo do estádio da final e explicamos a relação do título com a Supercopa.',
    lead: 'O Palmeiras venceu o Grêmio por 2 a 1 em 6 de dezembro de 2026, no estádio Mané Garrincha, em Brasília, e conquistou o pentacampeonato da Copa do Brasil. Flaco López e Jhon Arias fizeram os gols do título, diante de 67.072 torcedores, segundo a cobertura da final.',
    sections: [
      { heading: 'Como foi o jogo?', paragraphs: ['Flaco López marcou de pênalti, confirmado após análise do VAR. Jhon Arias fez o outro gol do Palmeiras, e Wallace descontou para o Grêmio.'] },
      { heading: 'O que muda na temporada?', paragraphs: ['A Copa do Brasil foi o terceiro título do Palmeiras em 2026. O pentacampeonato corresponde à quinta conquista do clube na competição, não ao total de títulos do ano.'] },
      { heading: 'O que muda para você', paragraphs: ['Para quem acompanha o Palmeiras, o próximo jogo já é por outra competição. Em janeiro, o clube tem a Supercopa Rei contra o Flamengo.'] },
      { heading: 'O que vem agora', paragraphs: ['O Palmeiras tem estreia na Copa Intercontinental contra o Toluca em 9 de dezembro, às 14h, no horário de Brasília. Como campeão da Copa do Brasil, o Palmeiras enfrenta o Flamengo na Supercopa Rei de 2027, prevista para 24 de janeiro.'] },
    ],
    sources: [
      { name: 'Palmeiras · relato da final', url: 'https://palmeiras.com.br/noticias/palmeiras-vence-gremio-no-mane-garrincha-e-se-torna-pentacampeao-da-copa-do-brasil/' },
      { name: 'Palmeiras · calendário da Intercontinental', url: 'https://palmeiras.com.br/jogo/' },
      { name: 'CBF · Supercopa após o título da Copa do Brasil', url: 'https://www.cbf.com.br/futebol-brasileiro/noticias/supercopa-masculino/a/supercopa-rei-2027-esta-definida-flamengo-x-palmeiras' },
      { name: 'ge · previsão para a Supercopa de 2027', url: 'https://ge.globo.com/google/amp/futebol/times/palmeiras/noticia/2026/12/06/palmeiras-e-flamengo-se-enfrentam-na-supercopa-do-brasil-em-2027.ghtml' },
    ],
    related: ['brasil-japao-selecao-feminina', 'yuri-alberto-rescisao-corinthians'],
  },
  {
    slug: 'maioridade-penal-16-anos', category: 'POLÍTICA / CONGRESSO', date: '2026-12-07', publishedAt: '2026-12-07T09:06:19-03:00',
    title: 'Comissão aprova parecer que propõe reduzir a maioridade penal para 16 anos',
    summary: 'Texto-base passou por 22 votos a 7 na comissão especial; faltam o plenário da Câmara e o Senado.',
    status: 'Aprovada em comissão; ainda não é lei',
    image: '/media/maioridade-penal-ilustracao.webp', alt: 'Ilustração de pessoa de costas com as mãos algemadas',
    caption: 'Ilustração conceitual gerada com IA; não registra uma prisão real.', credit: 'Info Central',
    updatedAt: '2026-12-08T19:03:57-03:00', correction: 'Incluímos o resultado da votação na comissão e os próximos passos da PEC, e trocamos a imagem de capa por uma ilustração.',
    lead: 'A comissão especial da Câmara dos Deputados aprovou na terça-feira (8) o texto-base do parecer que propõe reduzir de 18 para 16 anos a maioridade penal, por 22 votos a 7. O colegiado concluiu a análise após votar trechos do texto separadamente, segundo o registro oficial da Câmara. A regra em vigor não mudou.',
    sections: [
      { heading: 'O que a proposta prevê?', paragraphs: ['O parecer do deputado Mendonça Filho (PL-PE) reúne as PECs 32/2015, 8/2026 e 9/2026. O texto propõe reduzir a maioridade penal para todos os tipos de crime, não apenas os hediondos, e prevê unidades separadas dos adultos e condições diferenciadas de cumprimento de pena para jovens de 16 e 17 anos.'] },
      { heading: 'O que muda agora?', paragraphs: ['Nada muda imediatamente. A aprovação na comissão não equivale à aprovação final da PEC. A maioridade penal continua aos 18 anos.'] },
      { heading: 'O que vem agora?', paragraphs: ['Para avançar, a PEC precisa de pelo menos 308 votos favoráveis em cada um dos dois turnos no plenário da Câmara. Em seguida, o Senado precisa aprovar o texto em dois turnos. Não havia data confirmada para a votação no plenário da Câmara no momento desta atualização.'] },
    ],
    sources: [
      { name: 'Câmara dos Deputados · tramitação e resultado da votação', url: 'https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=1228863' },
      { name: 'Agência Câmara · o que propõe o parecer', url: 'https://www.camara.leg.br/noticias/1325227-relator-propoe-reduzir-maioridade-penal-de-18-para-16-anos-para-todos-os-crimes-votacao-sera-no-dia-8/' },
    ],
    related: ['mp-ministerio-seguranca-publica', 'pl-big-techs-cade'],
  },
]

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}

export function articlePath(slug: string) {
  return `/noticias/${slug}`
}

export function articleImage(article: Article, width = 1400) {
  if (article.image.startsWith('/')) return article.image
  return `https://images.unsplash.com/${article.image}?auto=format&fit=crop&w=${width}&q=82`
}

export function readingMinutes(article: Article) {
  const words = [article.lead, ...article.sections.flatMap(({ paragraphs }) => paragraphs)]
    .join(' ').trim().split(/\s+/).length
  return Math.max(1, Math.ceil(words / 180))
}
