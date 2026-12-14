import type { Pergunta } from "./types"

export const perguntasCreditos: Pergunta[] = [
  {
    slug: "como-recuperar-tributos-pagos-a-mais",
    question: "Como recuperar tributos pagos a mais pela empresa?",
    navLabel: "Como recuperar tributos pagos a mais?",
    theme: "creditos",
    updatedAt: "2026-12-14",
    keywords: [
      "recuperar tributos pagos a mais",
      "restituição de tributos",
      "crédito tributário empresa",
    ],
    answer:
      "O ponto de partida é revisar guias, declarações e obrigações dos últimos cinco anos para identificar pagamento indevido ou crédito não aproveitado. Confirmado o crédito, a recuperação pode ser administrativa (restituição ou compensação) ou judicial, conforme o caso.",
    intro:
      "A empresa costuma conviver com créditos sem saber: pagamento em duplicidade, base de cálculo errada, retenção não compensada. O trabalho é separar o que é crédito real do que é expectativa.",
    sections: [
      {
        title: "Onde os créditos costumam aparecer",
        paragraphs: [
          "A origem mais comum é erro de apuração ou obrigação cumprida duas vezes. Também há créditos ligados a regimes específicos e a decisões judiciais aplicáveis à operação.",
        ],
        bullets: [
          "Pagamento em duplicidade ou a maior",
          "Alíquota ou base de cálculo incorreta",
          "Retenções não aproveitadas",
          "Créditos de insumo e regimes específicos",
          "Valores discutidos judicialmente com decisão favorável",
        ],
      },
      {
        title: "O que separar antes de pedir",
        paragraphs: [
          "Guizas, declarações e a memória de cálculo são a base. Sem rastrear a origem do crédito, o pedido tende a ser negado ou travado.",
        ],
        bullets: [
          "Guias de recolhimento do período",
          "Declarações entregues (DCTF, EFD, DAS, entre outras)",
          "Escrituração e documentos de suporte",
          "Comprovantes de retenção e contratos",
        ],
      },
      {
        title: "Administrativo ou judicial",
        paragraphs: [
          "Quando a administração reconhece o crédito, o caminho é mais rápido. Quando há recusa ou discussão sobre a origem, a via judicial pode ser necessária. A escolha depende do documento e do histórico.",
        ],
      },
    ],
    table: {
      caption: "Origem do crédito e caminho usual",
      head: ["Origem", "Caminho usual"],
      rows: [
        ["Pagamento em duplicidade", "Restituição ou compensação administrativa"],
        ["Base de cálculo incorreta", "Pedido com documentação e, se necessário, ação judicial"],
        ["Crédito em discussão", "Depende do trânsito e da decisão aplicável"],
        ["Retenção não compensada", "Compensação com tributo da mesma espécie"],
      ],
    },
    steps: [
      {
        title: "Levante o histórico dos últimos cinco anos",
        description:
          "Reúna guias, declarações e escrituração. O prazo para pedir restituição, em regra, segue o Código Tributário Nacional.",
      },
      {
        title: "Confirme o crédito",
        description:
          "Separe o que é pagamento indevido comprovado do que é tese em discussão. Os dois têm caminhos diferentes.",
      },
      {
        title: "Escolha a via e documente",
        description:
          "Restituição, compensação ou ação judicial exigem documentação própria e controle posterior do resultado.",
      },
    ],
    faqs: [
      {
        question: "Qual o prazo para pedir restituição?",
        answer:
          "Em regra, cinco anos contados do pagamento indevido, conforme o Código Tributário Nacional. A contagem pode variar conforme a situação, por isso o caso concreto precisa ser verificado.",
      },
      {
        question: "Dá para compensar direto?",
        answer:
          "Quando o crédito é líquido e certo e atende aos requisitos legais, a compensação é feita por declaração própria. Crédito em discussão exige cautela.",
      },
      {
        question: "Precisa de ação judicial?",
        answer:
          "Nem sempre. Muitos créditos são recuperados na esfera administrativa. A ação entra quando a administração nega ou quando a origem do crédito depende de decisão judicial.",
      },
    ],
    related: [
      {
        label: "Recuperação de créditos tributários: quem pode recuperar",
        href: "/blog/recuperacao-de-creditos-tributarios-quem-pode-recuperar-e-cuidados",
      },
      {
        label: "Compensação tributária: quando a empresa pode usar?",
        href: "/perguntas/compensacao-tributaria-quando-a-empresa-pode-usar",
      },
      {
        label: "Teses e oportunidades tributárias analisadas pelo escritório",
        href: "/teses-e-oportunidades-tributarias",
      },
    ],
  },
  {
    slug: "o-que-e-recuperacao-de-credito-tributario",
    question: "O que é recuperação de crédito tributário?",
    navLabel: "O que é recuperação de crédito tributário?",
    theme: "creditos",
    updatedAt: "2026-12-14",
    keywords: [
      "recuperação de crédito tributário",
      "recuperar imposto pago",
      "créditos tributários",
    ],
    answer:
      "É o trabalho de identificar valores pagos indevidamente ou créditos não aproveitados e devolvê-los ao caixa da empresa por restituição, compensação ou medida judicial. Envolve análise documental e, muitas vezes, defesa do próprio crédito.",
    intro:
      "Recuperar crédito não é encontrar dinheiro escondido: é provar, com documento, que a empresa pagou mais do que devia ou deixou de aproveitar algo a que tinha direito.",
    sections: [
      {
        title: "Como o crédito aparece",
        paragraphs: [
          "O crédito nasce de uma diferença entre o que era devido e o que foi pago, ou de um benefício não utilizado. A origem mais comum está na apuração.",
        ],
        bullets: [
          "Erro de apuração ou de alíquota",
          "Pagamento em duplicidade",
          "Crédito de insumo não aproveitado",
          "Retenção não compensada",
          "Decisão judicial aplicável à operação",
        ],
      },
      {
        title: "Por que empresas perdem o prazo",
        paragraphs: [
          "A rotina fiscal não costuma revisitar anos anteriores. Quando o crédito é descoberto, parte do período já saiu da janela legal — por isso a revisão periódica importa.",
        ],
      },
      {
        title: "O que o trabalho entrega",
        paragraphs: [
          "O resultado esperado é um mapa de créditos com origem, valor, documentação e caminho de recuperação. Só depois disso a empresa decide o que vale a pena buscar.",
        ],
      },
    ],
    table: {
      head: ["Origem", "Exemplo"],
      rows: [
        ["Erro de apuração", "Alíquota ou base incorreta em determinado período"],
        ["Duplicidade", "Guia paga duas vezes para o mesmo fato"],
        ["Crédito não usado", "Insumo ou retenção sem aproveitamento"],
        ["Decisão judicial", "Tese reconhecida aplicável ao histórico da empresa"],
      ],
    },
    steps: [
      {
        title: "Faça o diagnóstico",
        description:
          "Reúna o histórico fiscal e cruze guias com declarações. O crédito precisa aparecer no documento.",
      },
      {
        title: "Valide o crédito",
        description:
          "Confirme a origem, o prazo e os requisitos. Nem toda diferença é crédito recuperável.",
      },
      {
        title: "Recupere e controle",
        description:
          "Restituição, compensação ou ação exigem acompanhamento até o valor entrar no caixa.",
      },
    ],
    faqs: [
      {
        question: "Toda empresa tem crédito tributário?",
        answer:
          "Não. Depende do histórico. Empresas com apuração revisada e operação estável podem não ter crédito relevante.",
      },
      {
        question: "O dinheiro volta na hora?",
        answer:
          "Não. Cada via tem prazo e procedimento próprios, e parte dos pedidos passa por análise da administração ou do Judiciário.",
      },
      {
        question: "O crédito recuperado conta como receita?",
        answer:
          "O tratamento contábil e tributário depende da origem do valor. A contabilidade precisa ser envolvida na classificação.",
      },
    ],
    related: [
      {
        label: "Como recuperar tributos pagos a mais",
        href: "/perguntas/como-recuperar-tributos-pagos-a-mais",
      },
      {
        label: "Recuperação de créditos tributários: quem pode recuperar e cuidados",
        href: "/blog/recuperacao-de-creditos-tributarios-quem-pode-recuperar-e-cuidados",
      },
      {
        label: "Teses e oportunidades tributárias analisadas pelo escritório",
        href: "/teses-e-oportunidades-tributarias",
      },
    ],
  },
  {
    slug: "compensacao-tributaria-quando-a-empresa-pode-usar",
    question: "Compensação tributária: quando a empresa pode usar?",
    navLabel: "Quando a empresa pode compensar tributos?",
    theme: "creditos",
    updatedAt: "2026-12-14",
    keywords: ["compensação tributária", "compensar crédito tributário", "per dcomp"],
    answer:
      "A compensação é permitida quando a empresa tem crédito líquido e certo contra a Fazenda, decorrente de pagamento indevido ou a maior, e tributos vencidos ou vincendos da mesma espécie. Precisa ser declarada e está sujeita a regras e limites.",
    intro:
      "Compensar é uma forma de recuperar caixa sem esperar restituição, mas exige crédito comprovado e declaração correta. Compensação indevida costuma gerar cobrança e multa.",
    sections: [
      {
        title: "Requisitos",
        paragraphs: [
          "O Código Tributário Nacional autoriza a compensação com créditos próprios e nas condições definidas em lei. A operação precisa ser declarada e controlada pela empresa.",
        ],
        bullets: [
          "Crédito próprio, líquido e certo",
          "Mesma espécie de tributo",
          "Declaração em sistema próprio",
          "Controle do saldo após a compensação",
        ],
      },
      {
        title: "Riscos de compensar errado",
        paragraphs: [
          "Crédito em discussão, de terceiro ou de espécie diferente não pode ser compensado livremente. O erro costuma virar cobrança com multa e pode afetar certidões.",
        ],
      },
      {
        title: "Homologação e acompanhamento",
        paragraphs: [
          "A declaração de compensação passa por análise. Mesmo quando há presunção de homologação após prazo legal, o acompanhamento é necessário para responder a eventuais intimações.",
        ],
      },
    ],
    table: {
      caption: "Situação e possibilidade",
      head: ["Situação", "Pode compensar?"],
      rows: [
        ["Pagamento indevido comprovado", "Sim, com declaração e requisitos"],
        ["Crédito de terceiro", "Em regra, não"],
        ["Tributo de espécie diferente", "Somente nas hipóteses legais"],
        ["Crédito em discussão", "Requer cautela e análise específica"],
      ],
    },
    steps: [
      {
        title: "Confirme o crédito",
        description:
          "Tenha documentação que comprove a origem e o valor. Crédito sem prova não sustenta compensação.",
      },
      {
        title: "Verifique a regra aplicável",
        description: "Confira a espécie do tributo, o sistema de declaração e os limites vigentes.",
      },
      {
        title: "Declare e controle",
        description: "Guarde a declaração e acompanhe o saldo. A compensação não termina no envio.",
      },
    ],
    faqs: [
      {
        question: "Posso compensar sem declarar?",
        answer:
          "Não. A compensação exige declaração em sistema próprio, com os créditos e débitos informados.",
      },
      {
        question: "E se o crédito estiver em discussão?",
        answer:
          "A compensação de crédito ainda não reconhecido é arriscada e depende da situação específica. O caso precisa ser analisado antes.",
      },
      {
        question: "Existe homologação tácita?",
        answer:
          "Existe prazo legal após o qual a declaração pode ser considerada homologada, mas isso não elimina a necessidade de manter documentação e controle.",
      },
    ],
    related: [
      {
        label: "Como recuperar tributos pagos a mais",
        href: "/perguntas/como-recuperar-tributos-pagos-a-mais",
      },
      {
        label: "Recuperação de créditos tributários: quem pode recuperar e cuidados",
        href: "/blog/recuperacao-de-creditos-tributarios-quem-pode-recuperar-e-cuidados",
      },
      {
        label: "Teses tributárias: o que são e a empresa pode usar?",
        href: "/perguntas/teses-tributarias-o-que-sao-e-a-empresa-pode-usar",
      },
    ],
  },
  {
    slug: "teses-tributarias-o-que-sao-e-a-empresa-pode-usar",
    question: "Teses tributárias: o que são e a empresa pode usar?",
    navLabel: "Teses tributárias: a empresa pode usar?",
    theme: "creditos",
    updatedAt: "2026-12-14",
    keywords: ["teses tributárias", "tese tributária empresa", "oportunidades tributárias"],
    answer:
      "Teses são interpretações jurídicas sobre a cobrança de tributos, muitas vezes consolidadas em decisões judiciais. A empresa pode utilizá-las quando a sua situação se encaixa nos fatos e no entendimento aplicável — com análise de risco, não por moda.",
    intro:
      "Tese não é receita pronta. A mesma decisão que favorece uma empresa pode não se aplicar a outra, dependendo do regime, do período e dos documentos.",
    sections: [
      {
        title: "Como avaliar uma tese",
        paragraphs: [
          "O primeiro filtro é factual: a operação da empresa corresponde ao que foi discutido? O segundo é jurídico: o entendimento está consolidado e é aplicável ao período?",
        ],
        bullets: [
          "Aderência entre os fatos da empresa e a tese",
          "Situação atual da jurisprudência e modulação de efeitos",
          "Impacto no caixa e no passivo",
          "Risco de autuação durante a discussão",
          "Documentação necessária para sustentar a posição",
        ],
      },
      {
        title: "Onde ver as teses analisadas",
        paragraphs: [
          "O escritório mantém uma página com teses e oportunidades tributárias estudadas, com leitura de aplicabilidade. A lista serve como ponto de partida — não como recomendação automática.",
        ],
      },
      {
        title: "Usar tese sem discutir",
        paragraphs: [
          "Em alguns casos, a empresa adota a tese na apuração e se prepara para eventual questionamento. Em outros, o caminho é buscar decisão antes. A escolha depende do risco que a operação suporta.",
        ],
      },
    ],
    table: {
      head: ["Tipo de tese", "Exemplo de frente"],
      rows: [
        ["Base de cálculo", "Exclusão de valores indevidos da base"],
        ["Crédito", "Aproveitamento não permitido pela apuração padrão"],
        ["Alíquota", "Discussão sobre incidência e regime"],
        ["Obrigação acessória", "Questionamento de exigência formal"],
      ],
    },
    steps: [
      {
        title: "Mapeie os fatos",
        description:
          "Identifique regime, período, documentos e operação. A tese só serve se os fatos coincidirem.",
      },
      {
        title: "Cheque o entendimento atual",
        description:
          "Verifique jurisprudência, modulação e aplicabilidade. Tese superada não é oportunidade.",
      },
      {
        title: "Decida com documentação",
        description: "Registre a análise e o caminho escolhido, com controle do risco assumido.",
      },
    ],
    faqs: [
      {
        question: "Tese vencedora vale para todas as empresas?",
        answer:
          "Não. Depende dos fatos, do período e da forma de aplicação. A mesma decisão pode não alcançar operações diferentes.",
      },
      {
        question: "Preciso entrar na justiça para usar uma tese?",
        answer:
          "Depende do caso. Algumas teses são aplicadas na apuração com risco assumido; outras pedem medida judicial para segurança.",
      },
      {
        question: "Posso usar tese sem advogado?",
        answer:
          "A avaliação de aplicabilidade e risco é técnica. Aplicar sem análise pode gerar autuação e perda de crédito.",
      },
    ],
    related: [
      {
        label: "Teses e oportunidades tributárias analisadas pelo escritório",
        href: "/teses-e-oportunidades-tributarias",
      },
      {
        label: "Como recuperar tributos pagos a mais",
        href: "/perguntas/como-recuperar-tributos-pagos-a-mais",
      },
      {
        label: "Recuperação de créditos tributários: quem pode recuperar e cuidados",
        href: "/blog/recuperacao-de-creditos-tributarios-quem-pode-recuperar-e-cuidados",
      },
    ],
  },
]
