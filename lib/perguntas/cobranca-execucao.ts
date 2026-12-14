import type { Pergunta } from "./types"

export const perguntasCobrancaExecucao: Pergunta[] = [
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
