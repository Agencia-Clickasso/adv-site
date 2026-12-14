import type { Pergunta } from "./types"

export const perguntasPrevencao: Pergunta[] = [
  {
    slug: "o-que-e-consultoria-fiscal-preventiva",
    question: "O que é consultoria fiscal preventiva?",
    navLabel: "O que é consultoria fiscal preventiva?",
    theme: "prevencao",
    updatedAt: "2026-12-14",
    keywords: [
      "consultoria fiscal preventiva",
      "consultoria tributária preventiva",
      "planejamento fiscal preventivo",
    ],
    answer:
      "É a análise da operação e da rotina fiscal antes de o problema virar autuação: revisão de obrigações, contratos, regime e documentos, com recomendações práticas. Serve para reduzir risco e dar previsibilidade, não para substituir a contabilidade.",
    intro:
      "A consultoria preventiva olha para o que a empresa já faz e para o que está decidindo. O foco não é o processo, e sim evitar que ele exista.",
    sections: [
      {
        title: "O que entra na consultoria",
        paragraphs: [
          "O escopo varia conforme o porte e o momento, mas a lógica é sempre a mesma: encontrar inconsistências e decisões frágeis antes que elas se tornem cobrança.",
        ],
        bullets: [
          "Revisão de regime e de enquadramento",
          "Conferência de obrigações acessórias",
          "Análise de contratos e de operações",
          "Verificação de créditos e de rotinas",
          "Recomendações com prioridade e prazo",
        ],
      },
      {
        title: "Quando procurar",
        paragraphs: [
          "Antes de mudar de regime, contratar, expandir ou assinar contrato relevante. Também quando a empresa cresceu rápido e a rotina fiscal não acompanhou.",
        ],
      },
      {
        title: "O que a empresa recebe",
        paragraphs: [
          "Um diagnóstico objetivo, com riscos identificados, impacto estimado e plano de ação. A entrega é jurídica, mas escrita para ser usada pela gestão.",
        ],
      },
    ],
    table: {
      head: ["Momento", "O que a consultoria faz"],
      rows: [
        ["Antes de mudar de regime", "Simula cenários e aponta riscos da escolha"],
        ["Antes de contrato relevante", "Lê o impacto fiscal e as cláusulas de risco"],
        ["Rotina acumulada", "Identifica inconsistências e prioriza correções"],
        ["Após autuação", "Ajuda a corrigir a origem do problema"],
      ],
    },
    steps: [
      {
        title: "Faça o diagnóstico",
        description:
          "A empresa apresenta regime, faturamento, contratos e pendências para a análise.",
      },
      {
        title: "Receba o plano de ajustes",
        description:
          "O relatório aponta o que corrigir primeiro, o esforço e o impacto de cada ajuste.",
      },
      {
        title: "Acompanhe a execução",
        description:
          "A prevenção só funciona se as recomendações entrarem na rotina, com revisão periódica.",
      },
    ],
    faqs: [
      {
        question: "É a mesma coisa que auditoria fiscal?",
        answer:
          "São próximas: a auditoria costuma ter foco contábil e de conformidade; a consultoria preventiva tem foco jurídico e de decisão.",
      },
      {
        question: "Empresa sem problema precisa disso?",
        answer:
          "Empresa sem problema é justamente a que mais ganha com prevenção: o custo de revisar é menor do que o de responder a uma autuação.",
      },
      {
        question: "Com que frequência fazer?",
        answer:
          "Depende do porte e do risco. Operações estáveis podem revisar anualmente; operações em mudança, com mais frequência.",
      },
    ],
    related: [
      {
        label: "Como evitar autuações fiscais na empresa",
        href: "/perguntas/como-evitar-autuacoes-fiscais-na-empresa",
      },
      {
        label: "Consultoria fiscal para empresas: quando contratar",
        href: "/blog/consultoria-fiscal-para-empresas-quando-contratar-e-quais-problemas-evita",
      },
      {
        label: "Direito Tributário para empresas e profissionais",
        href: "/areas/direito-tributario",
      },
    ],
  },
  {
    slug: "como-evitar-autuacoes-fiscais-na-empresa",
    question: "Como evitar autuações fiscais na empresa?",
    navLabel: "Como evitar autuações fiscais?",
    theme: "prevencao",
    updatedAt: "2026-12-14",
    keywords: ["evitar autuação fiscal", "prevenção autuação", "risco fiscal empresa"],
    answer:
      "Com rotina, não com improviso: obrigações acessórias em dia, conferência cruzada entre o que é declarado e o que é escriturado, contratos revisados e decisões fiscais documentadas. A maior parte das autuações nasce de desencontro de informação.",
    intro:
      "Autuação raramente é surpresa total. Quase sempre há um sinal antes: declaração divergente, obrigação atrasada, contrato mal estruturado.",
    sections: [
      {
        title: "Rotinas que reduzem risco",
        paragraphs: [
          "O básico bem feito evita a maior parte dos problemas. A revisão periódica identifica o que a rotina do mês não percebe.",
        ],
        bullets: [
          "Conferir declarações contra a escrituração",
          "Controlar prazos de obrigações acessórias",
          "Revisar contratos com efeito tributário",
          "Documentar decisões e premissas",
          "Acompanhar intimações e notificações",
        ],
      },
      {
        title: "Sinais de alerta",
        paragraphs: [
          "Divergências pequenas e recorrentes costumam ser o começo de um problema maior. Quando o fisco cruza dados, elas aparecem.",
        ],
        bullets: [
          "Declarações entregues com retificação frequente",
          "Diferença entre faturamento declarado e escriturado",
          "Retenções não compensadas",
          "Obrigações entregues no limite do prazo",
        ],
      },
      {
        title: "O papel da revisão independente",
        paragraphs: [
          "Quem executa a rotina nem sempre enxerga o erro. Uma leitura externa, jurídica e contábil, encontra o que o processo interno normalizou.",
        ],
      },
    ],
    table: {
      head: ["Risco", "Rotina que reduz"],
      rows: [
        ["Divergência de declaração", "Conferência cruzada periódica"],
        ["Obrigação atrasada", "Calendário fiscal e responsável definido"],
        ["Contrato mal estruturado", "Leitura de impacto antes da assinatura"],
        ["Decisão sem registro", "Documentação de premissas e justificativa"],
      ],
    },
    steps: [
      {
        title: "Mapeie as obrigações",
        description: "Liste o que a empresa entrega, em qual prazo e quem responde por cada item.",
      },
      {
        title: "Cruze os dados",
        description:
          "Compare declarações, escrituração e guias. As divergências são o primeiro alvo.",
      },
      {
        title: "Revise decisões",
        description:
          "Contratos, regime e operações novas passam pela leitura de impacto antes de virar rotina.",
      },
    ],
    faqs: [
      {
        question: "Ter um bom contador resolve?",
        answer:
          "Ajuda muito, mas não cobre tudo. A leitura jurídica de contratos, riscos e decisões complementa a apuração contábil.",
      },
      {
        question: "Pequena empresa também é autuada?",
        answer:
          "Sim. O volume pode ser menor, mas os efeitos de uma autuação são proporcionalmente maiores para quem tem caixa apertado.",
      },
      {
        question: "Compliance tributário é caro?",
        answer:
          "Depende do escopo. Começa com rotina e documentação; o custo cresce conforme a complexidade da operação.",
      },
    ],
    related: [
      {
        label: "O que é compliance tributário?",
        href: "/perguntas/o-que-e-compliance-tributario",
      },
      {
        label: "Compliance tributário: como evitar autuações",
        href: "/blog/compliance-tributario-como-evitar-autuacoes",
      },
      {
        label: "O que é consultoria fiscal preventiva?",
        href: "/perguntas/o-que-e-consultoria-fiscal-preventiva",
      },
    ],
  },
  {
    slug: "quais-documentos-separar-antes-de-uma-consultoria-tributaria",
    question: "Quais documentos separar antes de uma consultoria tributária?",
    navLabel: "Quais documentos separar antes da consultoria?",
    theme: "prevencao",
    updatedAt: "2026-12-14",
    keywords: [
      "documentos consultoria tributária",
      "documentos análise fiscal",
      "o que levar advogado tributário",
    ],
    answer:
      "Regime e histórico de faturamento, guias de recolhimento, declarações (DCTF, EFD, DEFIS/DASN), balancetes ou demonstrativos, contratos relevantes e qualquer notificação, auto de infração ou cobrança recebida. Quanto mais completo o histórico, mais precisa a análise.",
    intro:
      "Documento organizado encurta o diagnóstico e reduz o custo do trabalho. A lista abaixo é um ponto de partida; o escopo define o que é essencial.",
    sections: [
      {
        title: "Lista básica",
        paragraphs: [
          "Para uma consultoria preventiva, o histórico dos últimos anos é o que permite comparar cenários e identificar inconsistências.",
        ],
        bullets: [
          "Contrato social e alterações",
          "Regime tributário atual e histórico",
          "Faturamento mensal e demonstrativos",
          "Guias de recolhimento",
          "Declarações e obrigações acessórias",
          "Contratos relevantes com clientes e fornecedores",
        ],
      },
      {
        title: "Se o caso é cobrança ou autuação",
        paragraphs: [
          "Nesse cenário, o documento que originou a cobrança é o mais importante. Ele define prazo, fundamento e estratégia.",
        ],
        bullets: [
          "Intimação, auto de infração ou citação",
          "Comprovantes de pagamento e parcelamento",
          "Documentos que sustentam a operação no período",
          "Correspondências anteriores com o órgão",
        ],
      },
      {
        title: "Como enviar",
        paragraphs: [
          "Organize por ano e por assunto, com uma breve explicação do caso. Dados sensíveis devem ser tratados com sigilo profissional e canal acordado com o escritório.",
        ],
      },
    ],
    table: {
      head: ["Documento", "Para que serve"],
      rows: [
        ["Contrato social", "Estrutura e responsabilidade dos sócios"],
        ["Guias e declarações", "Conferência do que foi apurado e pago"],
        ["Demonstrativos", "Leitura de margem, folha e caixa"],
        ["Contratos", "Avaliação de reflexo tributário"],
        ["Notificações", "Prazos, fundamentos e estratégia de defesa"],
      ],
    },
    steps: [
      {
        title: "Organize por ano",
        description:
          "Separe guias, declarações e demonstrativos em pastas anuais. Isso acelera o cruzamento.",
      },
      {
        title: "Destaque o problema",
        description:
          "Se houver cobrança ou prazo, coloque o documento na frente. O resto é contexto.",
      },
      {
        title: "Envie com contexto",
        description:
          "Explique o que aconteceu e o que a empresa precisa decidir. Documento sem contexto atrasa a análise.",
      },
    ],
    faqs: [
      {
        question: "Preciso enviar tudo de uma vez?",
        answer:
          "Não. O escopo define o essencial. Mas o histórico dos anos envolvidos é o que permite uma análise confiável.",
      },
      {
        question: "E os dados sensíveis?",
        answer:
          "O sigilo profissional protege as informações. O envio deve seguir o canal combinado com o escritório.",
      },
      {
        question: "Posso mandar só o problema?",
        answer:
          "É possível, mas a análise fica limitada. O histórico mostra se o problema é pontual ou recorrente.",
      },
    ],
    related: [
      {
        label: "Quais documentos separar antes de uma consultoria tributária (artigo)",
        href: "/blog/quais-documentos-separar-antes-de-uma-consultoria-tributaria",
      },
      {
        label: "O que é consultoria fiscal preventiva?",
        href: "/perguntas/o-que-e-consultoria-fiscal-preventiva",
      },
      {
        label: "Direito Tributário para empresas e profissionais",
        href: "/areas/direito-tributario",
      },
    ],
  },
  {
    slug: "o-que-e-compliance-tributario",
    question: "O que é compliance tributário?",
    navLabel: "O que é compliance tributário?",
    theme: "prevencao",
    updatedAt: "2026-12-14",
    keywords: ["compliance tributário", "conformidade fiscal", "compliance fiscal empresa"],
    answer:
      "É o conjunto de rotinas e controles que mantém a empresa em conformidade com as obrigações fiscais e reduz o risco de autuação. Vai além de pagar guias: inclui conferência de declarações, contratos, procurações e respostas a intimações.",
    intro:
      "Compliance tributário não é um selo: é a forma como a empresa organiza a rotina para não depender de sorte. Quanto menor a estrutura, mais simples pode ser o desenho.",
    sections: [
      {
        title: "Pilares",
        paragraphs: [
          "A conformidade tributária combina governança, dados, prazos e documentação. Falhar em um desses pilares compromete os demais.",
        ],
        bullets: [
          "Governança: quem decide e quem responde por cada entrega",
          "Dados: consistência entre declarações e escrituração",
          "Prazos: calendário fiscal com responsáveis definidos",
          "Documentação: registro das decisões e das premissas",
        ],
      },
      {
        title: "Como começar",
        paragraphs: [
          "O primeiro passo é um diagnóstico simples: listar obrigações, prazos e pendências. A partir dele, a empresa define o que corrigir e o que monitorar.",
        ],
      },
      {
        title: "Integração com a estratégia",
        paragraphs: [
          "Compliance não é só defesa: decisões de contrato, expansão e regime também precisam passar pela leitura de conformidade. Caso contrário, a empresa cria risco novo enquanto corrige o antigo.",
        ],
      },
    ],
    table: {
      head: ["Pilar", "Na prática"],
      rows: [
        ["Governança", "Responsável definido por obrigação"],
        ["Dados", "Conferência cruzada periódica"],
        ["Prazos", "Calendário fiscal com alertas"],
        ["Documentação", "Arquivo de decisões e premissas"],
      ],
    },
    steps: [
      {
        title: "Faça o diagnóstico",
        description:
          "Liste obrigações, prazos, pendências e responsáveis. O mapa mostra onde o risco está.",
      },
      {
        title: "Implemente controles",
        description:
          "Defina rotinas de conferência e registro. Controle simples bem executado vale mais que processo complexo.",
      },
      {
        title: "Revise periodicamente",
        description:
          "A operação muda. O compliance precisa acompanhar mudanças de regime, contratos e estrutura.",
      },
    ],
    faqs: [
      {
        question: "É só para empresa grande?",
        answer:
          "Não. O desenho muda conforme o porte, mas qualquer empresa que emite nota, apura tributo e cumpre obrigações pode organizar a conformidade.",
      },
      {
        question: "Precisa de software?",
        answer:
          "Sistemas ajudam no controle, mas não substituem a análise. O primeiro passo é definir o processo e os responsáveis.",
      },
      {
        question: "Quem lidera o compliance?",
        answer:
          "Depende da estrutura. Em empresas menores, a liderança costuma ficar com a gestão, apoiada por contabilidade e assessoria jurídica.",
      },
    ],
    related: [
      {
        label: "Como evitar autuações fiscais na empresa",
        href: "/perguntas/como-evitar-autuacoes-fiscais-na-empresa",
      },
      {
        label: "Compliance tributário: como evitar autuações",
        href: "/blog/compliance-tributario-como-evitar-autuacoes",
      },
      {
        label: "O que é consultoria fiscal preventiva?",
        href: "/perguntas/o-que-e-consultoria-fiscal-preventiva",
      },
    ],
  },
]
