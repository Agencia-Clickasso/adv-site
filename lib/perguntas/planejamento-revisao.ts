import type { Pergunta } from "./types"

export const perguntasPlanejamentoRevisao: Pergunta[] = [
  {
    slug: "quando-revisar-o-regime-tributario-da-empresa",
    question: "Quando revisar o regime tributário da empresa?",
    navLabel: "Quando revisar o regime tributário?",
    theme: "planejamento",
    updatedAt: "2026-12-14",
    keywords: [
      "quando revisar regime tributário",
      "revisão de regime",
      "mudança de regime tributário",
    ],
    answer:
      "No mínimo uma vez por ano, antes do prazo de opção, e sempre que houver mudança relevante: crescimento de faturamento, nova atividade, contratação de folha, exportação ou crédito novo. Revisar depois do prazo custa caro.",
    intro:
      "O regime não é uma decisão de abertura de empresa. Ele deveria acompanhar a operação — e a operação muda sem pedir licença.",
    sections: [
      {
        title: "Gatilhos de revisão",
        paragraphs: [
          "Alguns sinais indicam que a conta do regime atual pode ter deixado de fazer sentido. Não é preciso esperar o fechamento do ano para começar a análise.",
        ],
        bullets: [
          "Faturamento cresceu ou mudou de faixa",
          "Mudança na atividade ou na composição da receita",
          "Aumento ou redução relevante da folha",
          "Início de exportação ou de operação interestadual",
          "Créditos novos ou passivo acumulado",
        ],
      },
      {
        title: "Como fazer a conta",
        paragraphs: [
          "A revisão começa com os números do próprio negócio e termina em simulação comparativa. Estimativas de mercado não substituem o histórico da empresa.",
        ],
      },
      {
        title: "Prazos importam",
        paragraphs: [
          "Cada regime tem regra e data próprias para opção e mudança. A decisão técnica precisa caber na janela legal; caso contrário, vale para o ano seguinte.",
        ],
      },
    ],
    table: {
      caption: "Gatilho e por que revisar",
      head: ["Gatilho", "Por que revisar"],
      rows: [
        ["Crescimento de faturamento", "Faixa e anexo podem ter mudado"],
        ["Alteração de atividade", "A presunção e o anexo dependem do que a empresa faz"],
        ["Aumento de folha", "O peso da folha muda a comparação entre regimes"],
        ["Créditos disponíveis", "O regime que aproveita créditos pode ser outro"],
      ],
    },
    steps: [
      {
        title: "Marque a janela anual",
        description:
          "Coloque a revisão no calendário antes do prazo de opção. Decisão sem data vira improviso.",
      },
      {
        title: "Levante os dados do ano",
        description:
          "Faturamento, margem, folha e créditos. A simulação precisa refletir a operação real.",
      },
      {
        title: "Decida e documente",
        description:
          "Registre a comparação e a justificativa. Isso protege a escolha em eventual questionamento.",
      },
    ],
    faqs: [
      {
        question: "Dá para mudar de regime fora do prazo?",
        answer:
          "Regra geral, a mudança produz efeitos a partir do ano seguinte, respeitando a janela legal de cada regime. Casos específicos precisam ser verificados.",
      },
      {
        question: "Preciso esperar o fim do ano?",
        answer:
          "A análise pode começar antes. O que não pode é perder o prazo formal de opção ou de alteração.",
      },
      {
        question: "Quem faz a simulação?",
        answer:
          "A contabilidade fornece os números e a advogada tributarista avalia os reflexos jurídicos e os riscos de cada cenário.",
      },
    ],
    related: [
      {
        label: "Simples Nacional, Lucro Presumido ou Lucro Real: qual escolher?",
        href: "/perguntas/simples-nacional-lucro-presumido-ou-lucro-real-qual-escolher",
      },
      {
        label: "Simples, presumido e real: como avaliar o regime",
        href: "/blog/simples-nacional-lucro-presumido-e-lucro-real-como-avaliar-o-regime-tributario",
      },
      {
        label: "Como reduzir impostos da empresa sem risco fiscal",
        href: "/perguntas/como-reduzir-impostos-da-empresa-sem-risco-fiscal",
      },
    ],
  },
  {
    slug: "o-que-e-leitura-de-impacto-tributario",
    question: "O que é leitura de impacto tributário de uma decisão?",
    navLabel: "O que é leitura de impacto tributário?",
    theme: "planejamento",
    updatedAt: "2026-12-14",
    keywords: [
      "leitura de impacto tributário",
      "impacto fiscal decisão empresa",
      "análise tributária contrato",
    ],
    answer:
      "É a análise feita antes de uma decisão empresarial — contrato, expansão, contratação, investimento ou mudança de operação — para estimar os efeitos fiscais e evitar que o custo apareça depois. O objetivo é decidir com a conta inteira na mesa.",
    intro:
      "A maior parte do custo tributário não nasce no imposto em si, mas na decisão tomada sem considerar o efeito fiscal. A leitura de impacto antecipa essa conta.",
    sections: [
      {
        title: "Onde a leitura entra",
        paragraphs: [
          "Qualquer decisão que mude receita, despesa, contrato ou estrutura tem reflexo tributário. A leitura antecipada compara cenários antes da assinatura.",
        ],
        bullets: [
          "Contratos com clientes, fornecedores e parceiros",
          "Expansão, nova filial ou novo produto",
          "Contratação, terceirização e folha",
          "Compra e venda de participação ou de imóvel",
          "Sucessão e reorganização societária",
        ],
      },
      {
        title: "O que a análise entrega",
        paragraphs: [
          "O resultado é um documento objetivo: cenários, riscos, custos estimados e recomendações. Não é parecer acadêmico — é insumo para decidir.",
        ],
      },
      {
        title: "Por que fazer antes",
        paragraphs: [
          "Depois de assinado, o contrato limita as alternativas. Antes, ainda é possível ajustar cláusulas, escolher o formato da operação ou negociar o impacto.",
        ],
      },
    ],
    table: {
      head: ["Decisão", "Impacto típico"],
      rows: [
        ["Contrato de prestação", "Tributação da receita e retenções"],
        ["Expansão ou filial", "Novas obrigações e regime por estabelecimento"],
        ["Contratação", "Folha, encargos e contribuições"],
        ["Compra de imóvel ou empresa", "ITBI, ganho de capital e sucessão"],
      ],
    },
    steps: [
      {
        title: "Antecipe a decisão",
        description:
          "Traga o rascunho do contrato ou o cenário em estudo antes de assinar ou executar.",
      },
      {
        title: "Quantifique os cenários",
        description:
          "Compare o custo tributário das alternativas com os números reais da operação.",
      },
      {
        title: "Documente e decida",
        description:
          "Registre as premissas e a escolha. O documento também serve de defesa se a decisão for questionada.",
      },
    ],
    faqs: [
      {
        question: "É diferente de planejamento tributário?",
        answer:
          "É uma parte do planejamento, com foco em uma decisão específica e no seu efeito fiscal imediato.",
      },
      {
        question: "Preciso fazer antes de assinar qualquer contrato?",
        answer:
          "Contratos relevantes, com valores altos ou efeitos fiscais próprios, merecem a leitura. Contratos simples podem seguir o padrão da empresa.",
      },
      {
        question: "Serve para pessoa física?",
        answer:
          "Sim. Compra de imóvel, venda de participação, herança e doação também têm impacto tributário que pode ser antecipado.",
      },
    ],
    related: [
      {
        label: "Contratos empresariais: cláusulas essenciais",
        href: "/blog/contratos-empresariais-clausulas-essenciais",
      },
      {
        label: "Como reduzir impostos da empresa sem risco fiscal",
        href: "/perguntas/como-reduzir-impostos-da-empresa-sem-risco-fiscal",
      },
      {
        label: "Direito Tributário para empresas e profissionais",
        href: "/areas/direito-tributario",
      },
    ],
  },
]
