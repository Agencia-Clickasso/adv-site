import type { Pergunta } from "./types"

export const perguntasCobranca: Pergunta[] = [
  {
    slug: "o-que-fazer-ao-receber-cobranca-tributaria-na-empresa",
    question: "O que fazer ao receber uma cobrança tributária na empresa?",
    navLabel: "Recebi uma cobrança tributária: o que fazer?",
    theme: "cobranca",
    updatedAt: "2026-12-14",
    keywords: [
      "cobrança tributária empresa",
      "recebi cobrança de imposto",
      "o que fazer com dívida ativa",
    ],
    answer:
      "Não ignore e não pague no impulso. Primeiro identifique quem cobra, o que está sendo cobrado, a fase da cobrança e o prazo de resposta. Depois reúna os documentos e avalie se cabe defesa, regularização ou parcelamento.",
    intro:
      "A mesma empresa pode receber uma cobrança amigável, um auto de infração, uma inscrição em dívida ativa ou uma citação de execução fiscal. Cada fase tem prazo e resposta próprios — tratar tudo como igual é o erro mais comum.",
    sections: [
      {
        title: "Os primeiros passos",
        paragraphs: [
          "Antes de responder ou pagar, é preciso entender o documento. A origem (União, estado ou município), o tributo e o período mudam completamente o caminho.",
        ],
        bullets: [
          "Confira a data da intimação e o prazo para resposta",
          "Identifique o órgão e o tipo de cobrança",
          "Separe guias, declarações e contratos do período cobrado",
          "Não deixe o prazo passar enquanto decide",
        ],
      },
      {
        title: "O que a fase muda",
        paragraphs: [
          "Na cobrança administrativa, o diálogo e a impugnação ainda podem resolver antes do litígio. Na dívida ativa, as opções giram em torno de pagamento, parcelamento e defesa. Na execução fiscal, entram garantia, embargos e demais medidas processuais.",
        ],
      },
      {
        title: "Pagar resolve tudo?",
        paragraphs: [
          "Pagar encerra a cobrança, mas nem sempre é a melhor decisão: pode haver cobrança indevida, erro de base de cálculo ou crédito que não foi aproveitado. A análise técnica evita pagar o que não é devido e evita gastar com o que já era líquido.",
        ],
      },
    ],
    table: {
      caption: "Fase da cobrança e o que costuma caber",
      head: ["Fase", "O que costuma ser avaliado"],
      rows: [
        ["Cobrança administrativa", "Conferência do débito, regularização e resposta"],
        ["Auto de infração", "Impugnação no prazo, provas e tese de defesa"],
        ["Inscrição em dívida ativa", "Parcelamento, transação e revisão do débito"],
        ["Execução fiscal", "Garantia, embargos e exceção de pré-executividade quando cabível"],
      ],
    },
    steps: [
      {
        title: "Identifique o documento",
        description:
          "Guarde a intimação e anote o prazo. Tudo começa por saber quem cobra e em que fase está a cobrança.",
      },
      {
        title: "Reúna o histórico",
        description:
          "Guias, declarações, escrituração e correspondências anteriores. O histórico mostra se o débito tem fundamento.",
      },
      {
        title: "Escolha a via com apoio técnico",
        description:
          "Defesa, pagamento, compensação ou parcelamento devem ser escolhidos com base no caso, não no medo do prazo.",
      },
    ],
    faqs: [
      {
        question: "Posso esperar para ver se a cobrança cresce?",
        answer:
          "Não é recomendável. Cobrança ignorada tende a virar dívida inscrita e, depois, execução fiscal, com custos e restrições maiores.",
      },
      {
        question: "Pagar a cobrança resolve qualquer problema?",
        answer:
          "Encerra aquela cobrança, mas não corrige a origem do erro. Se houver cobrança indevida ou erro recorrente, pagar pode significar prejuízo repetido.",
      },
      {
        question: "O escritório atende empresa de outra cidade ou estado?",
        answer:
          "Sim. A atuação abrange empresas de outras regiões, com reuniões online e acompanhamento do processo no foro competente.",
      },
    ],
    related: [
      {
        label: "O que fazer ao receber cobrança tributária (artigo completo)",
        href: "/blog/o-que-fazer-ao-receber-cobranca-tributaria-na-empresa",
      },
      {
        label: "Empresa recebeu auto de infração: o que fazer primeiro?",
        href: "/perguntas/empresa-recebeu-auto-de-infracao-fiscal-o-que-fazer",
      },
      {
        label: "Como suspender uma execução fiscal?",
        href: "/perguntas/como-suspender-execucao-fiscal",
      },
    ],
  },
  {
    slug: "como-suspender-execucao-fiscal",
    question: "Como suspender uma execução fiscal?",
    navLabel: "Como suspender uma execução fiscal?",
    theme: "cobranca",
    updatedAt: "2026-12-14",
    keywords: ["suspender execução fiscal", "como parar execução fiscal", "defesa execução fiscal"],
    answer:
      "A suspensão depende da fase e de uma hipótese legal: garantia do juízo com embargos ou impugnação, parcelamento, exceção de pré-executividade quando cabível ou decisão judicial. Não existe um pedido genérico que suspenda tudo — o caminho é definido pelo caso e pelo que já existe nos autos.",
    intro:
      "Execução fiscal não se resolve com uma petição padrão. Antes de pedir suspensão, é preciso saber em que pé está o processo, se há garantia e quais vícios podem ser discutidos.",
    sections: [
      {
        title: "Caminhos usuais",
        paragraphs: [
          "Cada hipótese tem requisito próprio. O advogado avalia qual delas é possível no caso concreto e qual oferece o melhor resultado com o menor custo.",
        ],
        bullets: [
          "Garantia do juízo e oposição de embargos à execução",
          "Parcelamento do débito, com suspensão enquanto cumprido",
          "Exceção de pré-executividade para vícios que dispensam garantia",
          "Medidas judiciais específicas quando houver fundamento",
        ],
      },
      {
        title: "O que olhar antes de qualquer pedido",
        paragraphs: [
          "A análise começa pelos autos: data da citação, valor, garantia, bens indicados, prescrição e documentos da origem do crédito. Sem esse mapa, qualquer pedido é aposta.",
        ],
      },
      {
        title: "Suspender não é cancelar",
        paragraphs: [
          "A suspensão interrompe os atos de cobrança enquanto o processo discute o débito. O cancelamento exige decisão que reconheça a inexistência ou a extinção do crédito. Confundir os dois leva a expectativa errada.",
        ],
      },
    ],
    table: {
      caption: "Situação e caminho possível",
      head: ["Situação", "Caminho possível"],
      rows: [
        ["Execução recente, sem garantia", "Avaliar pré-executividade e garantia para embargos"],
        ["Execução com bens penhorados", "Embargos e discussão de avaliação e ordem da penhora"],
        ["Dívida com parcelamento possível", "Verificar programa e cumprimento das condições"],
        [
          "Cobrança sem requisitos legais",
          "Apontar vício e pedir extinção ou suspensão conforme o caso",
        ],
      ],
    },
    steps: [
      {
        title: "Leia os autos",
        description:
          "Identifique citação, fase, garantia, bens e prazos. Esses dados definem o que é possível pedir.",
      },
      {
        title: "Avalie garantia e vícios",
        description:
          "Verifique o que pode ser penhorado, o que já está garantido e quais teses cabem sem necessidade de produção de prova.",
      },
      {
        title: "Escolha a via e cumpra o prazo",
        description:
          "Embargos, impugnação, parcelamento ou pré-executividade têm prazos e requisitos próprios. Perder o prazo reduz alternativas.",
      },
    ],
    faqs: [
      {
        question: "Suspender a execução significa que a dívida foi cancelada?",
        answer:
          "Não. A suspensão paralisa os atos de cobrança enquanto a discussão corre. O cancelamento depende de decisão que reconheça a extinção do crédito.",
      },
      {
        question: "Preciso pagar ou dar garantia para suspender?",
        answer:
          "Em regra, os embargos exigem garantia do juízo, que pode ser depósito, penhora ou outra forma aceita. Há hipóteses específicas que dispensam garantia.",
      },
      {
        question: "Quanto tempo leva?",
        answer:
          "Depende do juízo, da complexidade e das medidas cabíveis. O prazo é definido pelo andamento processual, não por uma estimativa fixa.",
      },
    ],
    related: [
      {
        label: "Como suspender execução fiscal para empresa (artigo)",
        href: "/blog/como-suspender-execucao-fiscal-para-empresa",
      },
      {
        label: "Defesa em execução fiscal: estratégias para empresas",
        href: "/blog/defesa-em-execucao-fiscal-estrategias-para-empresas",
      },
      {
        label: "O que acontece se a empresa não pagar uma execução fiscal?",
        href: "/perguntas/o-que-acontece-se-a-empresa-nao-pagar-execucao-fiscal",
      },
    ],
  },
  {
    slug: "empresa-recebeu-auto-de-infracao-fiscal-o-que-fazer",
    question: "Empresa recebeu auto de infração fiscal: o que fazer primeiro?",
    navLabel: "Recebi um auto de infração fiscal: e agora?",
    theme: "cobranca",
    updatedAt: "2026-12-14",
    keywords: [
      "auto de infração fiscal",
      "impugnação auto de infração",
      "prazo defesa auto de infração",
    ],
    answer:
      "Primeiro, confira a data da ciência e o prazo de impugnação administrativa (em regra 30 dias no processo federal, com regras próprias em estados e municípios). Depois, reúna a documentação que sustenta a operação e responda dentro do prazo: o auto não impugnado tende a virar dívida inscrita.",
    intro:
      "O auto de infração é o documento que formaliza a cobrança e abre a discussão administrativa. Ignorar não faz o problema desaparecer — apenas transfere a decisão para a fase seguinte, com menos margem.",
    sections: [
      {
        title: "O que conferir no auto",
        paragraphs: [
          "Antes de escrever qualquer defesa, leia o documento inteiro. A maior parte das defesas começa por inconsistências entre o que foi autuado e o que a empresa efetivamente fez.",
        ],
        bullets: [
          "Autoridade autuante e data da ciência",
          "Tributo, período e valor cobrado",
          "Fundamento legal e descrição da infração",
          "Multa aplicada e critério de cálculo",
          "Prazo e órgão para impugnação",
        ],
      },
      {
        title: "Defesa administrativa ou judicial",
        paragraphs: [
          "A via administrativa é a primeira oportunidade e, em muitos casos, a mais rápida. A via judicial entra quando a discussão exige medida que a administração não pode conceder ou quando o caso já está em execução.",
        ],
      },
      {
        title: "Por que não deixar para depois",
        paragraphs: [
          "O prazo de impugnação é curto. Perdido, o débito segue para inscrição em dívida ativa e execução, quando a discussão fica mais cara e as alternativas diminuem.",
        ],
      },
    ],
    table: {
      caption: "Etapas e atenção",
      head: ["Etapa", "Atenção"],
      rows: [
        ["Ciência do auto", "Marco inicial do prazo de impugnação"],
        ["Impugnação administrativa", "Prazo próprio de cada esfera e ente"],
        ["Julgamento e recurso", "Possibilidade de recurso dentro da mesma esfera"],
        ["Cobrança ou execução", "Alternativas passam a incluir garantia e medidas judiciais"],
      ],
    },
    steps: [
      {
        title: "Leia o auto e anote o prazo",
        description:
          "Identifique o tributo, o período, o fundamento e a data da ciência. O prazo começa nela.",
      },
      {
        title: "Separe as provas",
        description:
          "Notas, contratos, declarações, guias e documentos da operação que contradizem ou explicam a autuação.",
      },
      {
        title: "Defina a estratégia",
        description:
          "Impugnar, corrigir parcialmente ou negociar são caminhos diferentes. A escolha depende do mérito e do impacto no caixa.",
      },
    ],
    faqs: [
      {
        question: "Posso apenas pagar com desconto?",
        answer:
          "Em alguns programas e esferas há redução de multa e juros para pagamento antecipado, mas isso deve ser comparado com a chance de defesa. Não é decisão automática.",
      },
      {
        question: "Impugnar atrasa o pagamento?",
        answer:
          "A impugnação suspende a exigibilidade enquanto é analisada, dentro das regras aplicáveis. O objetivo não é atrasar, e sim discutir o que é devido.",
      },
      {
        question: "Preciso de advogado para impugnar?",
        answer:
          "Nem sempre é obrigatório, mas em autuações com valor relevante ou tese complexa a defesa técnica evita perda de prazo e de argumentos.",
      },
    ],
    related: [
      {
        label: "O que fazer ao receber uma cobrança tributária na empresa?",
        href: "/perguntas/o-que-fazer-ao-receber-cobranca-tributaria-na-empresa",
      },
      {
        label: "Compliance tributário: como evitar autuações",
        href: "/blog/compliance-tributario-como-evitar-autuacoes",
      },
      {
        label: "Consultoria fiscal para empresas: quando contratar",
        href: "/blog/consultoria-fiscal-para-empresas-quando-contratar-e-quais-problemas-evita",
      },
    ],
  },
]
