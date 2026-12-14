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
  {
    slug: "da-para-parcelar-divida-fiscal-da-empresa",
    question: "Dá para parcelar dívida fiscal da empresa?",
    navLabel: "Dá para parcelar dívida fiscal?",
    theme: "cobranca",
    updatedAt: "2026-12-14",
    keywords: ["parcelar dívida fiscal empresa", "parcelamento tributário", "transação tributária"],
    answer:
      "Sim, na maioria dos casos, por parcelamento ordinário ou por programas de transação tributária. O ponto é escolher antes de aderir: o parcelamento exige requisitos, pode afetar certidões e nem sempre é a melhor saída para o caixa.",
    intro:
      "Parcelar organiza o pagamento, mas não é sinônimo de desconto. A decisão precisa considerar o fluxo de caixa, as garantias exigidas e o efeito da adesão sobre a operação.",
    sections: [
      {
        title: "Quando o parcelamento faz sentido",
        paragraphs: [
          "Quando a dívida é legítima, a empresa tem capacidade de pagar as parcelas e precisa regularizar a situação para manter certidões e contratos.",
        ],
        bullets: [
          "Dívida reconhecida e sem discussão viável",
          "Necessidade de certidão para contrato ou licitação",
          "Fluxo de caixa compatível com as parcelas",
          "Programa com condições melhores do que a cobrança isolada",
        ],
      },
      {
        title: "O que avaliar antes de aderir",
        paragraphs: [
          "A adesão costuma exigir renúncia a discussões e cumprimento rigoroso das parcelas. Atraso pode levar à exclusão e ao retorno da cobrança com acréscimos.",
        ],
        bullets: [
          "Capacidade real de pagamento ao longo do contrato",
          "Impacto em certidões e na relação com clientes",
          "Necessidade de garantia ou de entrada",
          "Alternativas: defesa, compensação ou transação específica",
        ],
      },
      {
        title: "Transação é diferente de parcelamento",
        paragraphs: [
          "A transação tributária permite negociar condições com descontos e prazos conforme o edital e o perfil do débito. Nem toda dívida é elegível, e a análise deve comparar cenários.",
        ],
      },
    ],
    table: {
      head: ["Tipo", "Quando considerar"],
      rows: [
        ["Parcelamento ordinário", "Dívida líquida e caixa compatível"],
        ["Transação tributária", "Dívida elegível em edital com condições melhores"],
        ["Defesa com suspensão", "Cobrança discutível em fase administrativa ou judicial"],
        ["Compensação", "Existência de crédito próprio e requisitos atendidos"],
      ],
    },
    steps: [
      {
        title: "Levante os débitos",
        description:
          "Liste valores, esferas, fases e prazos. O mapa completo evita parcelar o que poderia ser discutido.",
      },
      {
        title: "Simule o fluxo de caixa",
        description:
          "Compare parcelas com a geração de caixa real. Parcela apertada costuma terminar em exclusão.",
      },
      {
        title: "Confirme as regras do programa",
        description:
          "Verifique requisitos, garantias, certidões e consequências do inadimplemento antes de aderir.",
      },
    ],
    faqs: [
      {
        question: "Parcelar evita a execução fiscal?",
        answer:
          "A adesão e o cumprimento regular podem suspender a cobrança, conforme a regra aplicável. Atraso nas parcelas pode levar à exclusão e ao retorno da execução.",
      },
      {
        question: "Posso parcelar dívida que já está em execução?",
        answer:
          "Sim, em muitos casos, com regras próprias. O juízo e a fazenda precisam ser observados, e a adesão pode alterar o andamento do processo.",
      },
      {
        question: "Parcelamento perdoa juros e multa?",
        answer:
          "Depende do programa. Parcelamentos ordinários costumam manter acréscimos; transações podem prever descontos conforme o edital.",
      },
    ],
    related: [
      {
        label: "Parcelamento de dívida fiscal para empresas: quando vale a pena",
        href: "/blog/parcelamento-de-divida-fiscal-para-empresas-quando-vale-a-pena",
      },
      {
        label: "Como suspender uma execução fiscal?",
        href: "/perguntas/como-suspender-execucao-fiscal",
      },
      {
        label: "O que acontece se a empresa não pagar uma execução fiscal?",
        href: "/perguntas/o-que-acontece-se-a-empresa-nao-pagar-execucao-fiscal",
      },
    ],
  },
  {
    slug: "o-que-acontece-se-a-empresa-nao-pagar-execucao-fiscal",
    question: "O que acontece se a empresa não pagar uma execução fiscal?",
    navLabel: "E se a empresa não pagar a execução fiscal?",
    theme: "cobranca",
    updatedAt: "2026-12-14",
    keywords: [
      "não pagar execução fiscal",
      "consequências execução fiscal",
      "penhora execução fiscal empresa",
    ],
    answer:
      "A execução não para sozinha. Sem pagamento, garantia ou defesa, o processo avança para penhora e bloqueio de valores, inclusive por sistemas eletrônicos, além de outras restrições. O custo tende a crescer com multas, juros e honorários.",
    intro:
      "Ignorar a citação é a decisão mais cara. O processo segue por impulso oficial, e cada etapa reduz o espaço de negociação da empresa.",
    sections: [
      {
        title: "A escalada típica",
        paragraphs: [
          "A execução fiscal tem fases definidas em lei. O que muda de um caso para outro é a velocidade e a forma de cada medida.",
        ],
        bullets: [
          "Citação para pagar ou indicar bens em prazo legal",
          "Penhora de bens e bloqueio de valores por sistemas eletrônicos",
          "Avaliação e possível alienação dos bens",
          "Restrições cadastrais e impactos em certidões e contratos",
          "Discussão de responsabilidade de sócios em hipóteses específicas",
        ],
      },
      {
        title: "Impacto na operação",
        paragraphs: [
          "Além do valor da dívida, a execução pode afetar conta bancária, crédito, participação em licitações e a relação com clientes que exigem certidão negativa. O custo indireto muitas vezes supera o tributo original.",
        ],
      },
      {
        title: "O que ainda pode ser feito",
        paragraphs: [
          "Mesmo depois da penhora, há caminhos: discutir vícios, apresentar embargos, negociar parcelamento ou transação e revisar a avaliação. Quanto antes a empresa se posicionar, maiores as alternativas.",
        ],
      },
    ],
    table: {
      caption: "Etapa e impacto",
      head: ["Etapa", "Impacto para a empresa"],
      rows: [
        ["Citação", "Prazo para pagar, indicar bens ou se defender"],
        ["Penhora e bloqueio", "Valores e bens podem ficar indisponíveis"],
        ["Alienação", "Bens podem ser levados a leilão para pagar a dívida"],
        ["Restrições", "Certidões, crédito e contratos podem ser afetados"],
      ],
    },
    steps: [
      {
        title: "Não ignore a citação",
        description:
          "Anote o prazo e procure orientação. A ausência de resposta acelera as medidas de cobrança.",
      },
      {
        title: "Mapeie bens e valores",
        description:
          "Saiba o que pode ser alcançado e o que tem proteção legal. Isso orienta a estratégia de garantia ou defesa.",
      },
      {
        title: "Defina a estratégia",
        description:
          "Pagar, garantir, parcelar ou discutir são caminhos distintos. A escolha depende dos autos e do caixa.",
      },
    ],
    faqs: [
      {
        question: "A conta bancária pode ser bloqueada?",
        answer:
          "Sim. O bloqueio de valores por sistemas eletrônicos é uma medida comum na execução fiscal, dentro dos limites e das regras processuais.",
      },
      {
        question: "Dá para reverter uma penhora?",
        answer:
          "Depende do vício apontado, da garantia e das regras do processo. Avaliação, ordem da penhora e impenhorabilidade podem ser discutidas conforme o caso.",
      },
      {
        question: "A empresa fecha automaticamente?",
        answer:
          "Não. A execução fiscal não gera fechamento automático, mas as restrições e a indisponibilidade de bens podem comprometer a operação.",
      },
    ],
    related: [
      {
        label: "Empresa pode ter bens penhorados por dívida tributária?",
        href: "/perguntas/empresa-pode-ter-bens-penhorados-por-divida-tributaria",
      },
      {
        label: "Defesa em execução fiscal: estratégias para empresas",
        href: "/blog/defesa-em-execucao-fiscal-estrategias-para-empresas",
      },
      {
        label: "Como suspender uma execução fiscal?",
        href: "/perguntas/como-suspender-execucao-fiscal",
      },
    ],
  },
  {
    slug: "empresa-pode-ter-bens-penhorados-por-divida-tributaria",
    question: "Empresa pode ter bens penhorados por dívida tributária?",
    navLabel: "Bens podem ser penhorados por dívida tributária?",
    theme: "cobranca",
    updatedAt: "2026-12-14",
    keywords: [
      "penhora dívida tributária",
      "bens penhorados empresa",
      "bloqueio de bens execução fiscal",
    ],
    answer:
      "Sim. Em execução fiscal, a penhora pode recair sobre valores em conta, imóveis, veículos, equipamentos e faturamento, conforme o caso. Alguns bens têm proteção legal, e a ordem e a forma da penhora podem ser discutidas — por isso a leitura dos autos vem antes de qualquer medida.",
    intro:
      "A penhora é o instrumento que garante a execução. Saber o que pode ser alcançado e o que pode ser questionado evita tanto o pânico quanto a passividade.",
    sections: [
      {
        title: "O que pode ser alcançado",
        paragraphs: [
          "A regra é ampla: o patrimônio da empresa pode responder pela dívida. Na prática, a penhora costuma começar pelo que é mais fácil de localizar e converter em pagamento.",
        ],
        bullets: [
          "Valores em contas bancárias e aplicações",
          "Imóveis e terrenos",
          "Veículos e equipamentos",
          "Participações societárias em hipóteses específicas",
          "Faturamento, quando admitido pelo juízo",
        ],
      },
      {
        title: "O que pode ser discutido",
        paragraphs: [
          "Nem toda penhora é válida. É possível apontar excesso, ordem incorreta, avaliação equivocada ou proteção legal de determinados bens.",
        ],
        bullets: [
          "Impenhorabilidade de bens essenciais à atividade",
          "Excesso de penhora em relação ao valor da dívida",
          "Ordem legal e substituição por outra garantia",
          "Avaliação do bem e forma de alienação",
        ],
      },
      {
        title: "Bem de família e empresa",
        paragraphs: [
          "A proteção do bem de família é voltada à pessoa física e não se estende automaticamente à pessoa jurídica. Cada caso precisa ser analisado com o documento societário e a titularidade do bem.",
        ],
      },
    ],
    table: {
      head: ["Bem", "Observação"],
      rows: [
        ["Conta bancária", "Bloqueio por sistemas eletrônicos é comum"],
        ["Imóvel", "Pode ser penhorado, com discussão sobre avaliação e proteção"],
        ["Veículo", "Penhora e remoção conforme o processo"],
        ["Equipamentos", "Essenciais à atividade podem ter tratamento específico"],
        ["Faturamento", "Admitido em hipóteses e com controle do juízo"],
      ],
    },
    steps: [
      {
        title: "Leia a decisão de penhora",
        description:
          "Verifique quais bens foram atingidos e se houve avaliação. O documento aponta o caminho de defesa.",
      },
      {
        title: "Confira garantias e riscos",
        description:
          "Veja se a dívida está garantida, se há excesso e qual o impacto de substituir a penhora.",
      },
      {
        title: "Discuta o que for cabível",
        description:
          "A resposta processual depende do vício e do prazo. Agir cedo amplia as opções.",
      },
    ],
    faqs: [
      {
        question: "Todo bem da empresa pode ser penhorado?",
        answer:
          "Não. Há bens com proteção legal e limites processuais. A análise do caso concreto define o que pode ser alcançado e o que pode ser contestado.",
      },
      {
        question: "Posso indicar outro bem à penhora?",
        answer:
          "Em algumas situações, a substituição é admitida quando atende aos requisitos legais e não prejudica a execução.",
      },
      {
        question: "Bem de família protege a empresa?",
        answer:
          "A proteção é voltada à pessoa física e não se aplica automaticamente à pessoa jurídica. É preciso verificar a titularidade e o caso concreto.",
      },
    ],
    related: [
      {
        label: "O que acontece se a empresa não pagar uma execução fiscal?",
        href: "/perguntas/o-que-acontece-se-a-empresa-nao-pagar-execucao-fiscal",
      },
      {
        label: "Como suspender uma execução fiscal?",
        href: "/perguntas/como-suspender-execucao-fiscal",
      },
      {
        label: "Defesa em execução fiscal: estratégias para empresas",
        href: "/blog/defesa-em-execucao-fiscal-estrategias-para-empresas",
      },
    ],
  },
]
