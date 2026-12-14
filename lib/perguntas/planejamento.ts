import type { Pergunta } from "./types"

export const perguntasPlanejamento: Pergunta[] = [
  {
    slug: "planejamento-tributario-e-legal",
    question: "Planejamento tributário é legal?",
    navLabel: "Planejamento tributário é legal?",
    theme: "planejamento",
    updatedAt: "2026-12-14",
    keywords: ["planejamento tributário é legal", "elisão fiscal", "planejamento fiscal empresa"],
    answer:
      "Sim, quando feito dentro da lei. O ordenamento permite organizar a operação para pagar o tributo devido de forma menos onerosa — a chamada elisão fiscal. O que não se admite é simular operações ou esconder fatos para não pagar, prática de sonegação que pode ser desconsiderada.",
    intro:
      "A confusão entre planejamento e sonegação é frequente. A diferença está no fato e na documentação: planejamento parte da operação real; sonegação esconde a operação.",
    sections: [
      {
        title: "O que é permitido",
        paragraphs: [
          "Escolher o regime tributário, aproveitar créditos, organizar contratos e rever a estrutura societária são decisões legítimas quando refletem a realidade do negócio e têm propósito econômico.",
        ],
        bullets: [
          "Escolha de regime com base em simulação real",
          "Aproveitamento de créditos a que a empresa tem direito",
          "Estruturação societária com propósito de negócio",
          "Revisão de contratos e da forma de prestação do serviço",
          "Uso de benefícios e incentivos previstos em lei",
        ],
      },
      {
        title: "O que caracteriza abuso",
        paragraphs: [
          "O Código Tributário Nacional autoriza a desconsideração de atos que dissimulem fato gerador ou que não tenham propósito negocial. Na prática, o risco aparece quando a única finalidade é eliminar o tributo sem mudança real na operação.",
        ],
        bullets: [
          "Simulação de contratos ou de operações",
          "Documentos que não correspondem à realidade",
          "Omissão de receita ou de obrigação",
          "Estrutura sem qualquer justificativa de negócio",
        ],
      },
      {
        title: "Como documentar a decisão",
        paragraphs: [
          "Planejamento defensável é planejamento documentado: estudo dos cenários, premissas, comparativo de regimes e justificativa de negócio. Se o fisco questionar, a empresa consegue explicar o que fez e por quê.",
        ],
      },
    ],
    table: {
      head: ["Prática", "Situação"],
      rows: [
        ["Revisão de regime com simulação", "Permitida e recomendada"],
        ["Elisão com propósito de negócio", "Permitida dentro dos limites da lei"],
        ["Simulação de operação", "Abusiva, sujeita a autuação"],
        ["Omissão de receita", "Ilegal, com multas e outras consequências"],
      ],
    },
    steps: [
      {
        title: "Mapeie a operação real",
        description:
          "Entenda faturamento, margem, folha, contratos e o que a empresa efetivamente faz antes de mudar qualquer coisa.",
      },
      {
        title: "Simule e compare cenários",
        description:
          "Quantifique o impacto de cada alternativa. Planejamento sem número é discurso, não decisão.",
      },
      {
        title: "Documente a escolha",
        description:
          "Guarde o estudo, as premissas e a justificativa de negócio. Isso é o que sustenta a posição em eventual fiscalização.",
      },
    ],
    faqs: [
      {
        question: "Planejamento tributário sempre reduz imposto?",
        answer:
          "Não. O objetivo é pagar corretamente e com previsibilidade. Em alguns casos, a melhor decisão mantém a carga atual e reduz risco.",
      },
      {
        question: "Preciso de advogado para fazer planejamento?",
        answer:
          "Para decisões com impacto relevante, a leitura jurídica evita estruturas agressivas e documentos frágeis. A contabilidade entra junto para apurar os números.",
      },
      {
        question: "A Receita pode questionar um planejamento?",
        answer:
          "Sim, e em casos de simulação ou abuso pode desconsiderar a estrutura. Por isso o plano precisa refletir a operação e ser documentado.",
      },
    ],
    related: [
      {
        label: "Como reduzir impostos da empresa sem risco fiscal",
        href: "/perguntas/como-reduzir-impostos-da-empresa-sem-risco-fiscal",
      },
      {
        label: "Planejamento tributário para empresas: quando revisar",
        href: "/blog/planejamento-tributario-para-empresas-como-reduzir-riscos",
      },
      {
        label: "Direito Tributário para empresas e profissionais",
        href: "/areas/direito-tributario",
      },
    ],
  },
  {
    slug: "como-reduzir-impostos-da-empresa-sem-risco-fiscal",
    question: "Como reduzir impostos da empresa sem risco fiscal?",
    navLabel: "Como reduzir impostos sem risco fiscal?",
    theme: "planejamento",
    updatedAt: "2026-12-14",
    keywords: [
      "reduzir impostos empresa",
      "redução de carga tributária",
      "economia de tributos legal",
    ],
    answer:
      "O caminho seguro é revisar o que já existe: regime tributário, aproveitamento de créditos, contratos e a forma como a operação está organizada. Não existe atalho mágico — qualquer redução precisa estar documentada e sustentável se questionada.",
    intro:
      "Reduzir imposto de forma sustentável não é escolher o regime mais barato no papel do ano passado. É rever a operação com números reais e com a documentação que sustenta cada decisão.",
    sections: [
      {
        title: "Frentes que costumam ser revisadas",
        paragraphs: [
          "Cada empresa tem um conjunto próprio de oportunidades. Estas são as frentes mais comuns em revisões de carga tributária.",
        ],
        bullets: [
          "Regime e enquadramento tributário",
          "Créditos não aproveitados ou pagos a maior",
          "Estrutura societária e de contratação",
          "Contratos com clientes e fornecedores",
          "Rotina fiscal e obrigações acessórias",
        ],
      },
      {
        title: "O que não é redução de risco",
        paragraphs: [
          "Deixar de declarar, trocar notas ou criar estrutura sem propósito de negócio não é planejamento: é problema adiado. O custo de uma autuação tende a superar qualquer economia imediata.",
        ],
      },
      {
        title: "Como medir se valeu a pena",
        paragraphs: [
          "A comparação precisa considerar o custo de implementação, o risco de questionamento e o tempo de retorno. A economia projetada deve caber no caixa e na operação da empresa.",
        ],
      },
    ],
    table: {
      head: ["Frente", "O que se ganha", "O que exige"],
      rows: [
        ["Regime tributário", "Carga adequada ao negócio", "Simulação com números reais"],
        ["Créditos", "Caixa de volta ou compensação", "Documentação e prazos"],
        ["Estrutura societária", "Organização e previsibilidade", "Propósito de negócio claro"],
        ["Contratos", "Menos risco de autuação", "Revisão jurídica e fiscal"],
      ],
    },
    steps: [
      {
        title: "Faça um diagnóstico",
        description:
          "Reúna os últimos anos de apuração, regime e pendências. Sem histórico, a revisão vira suposição.",
      },
      {
        title: "Simule alternativas",
        description:
          "Compare cenários e quantifique o impacto de cada frente antes de implementar qualquer mudança.",
      },
      {
        title: "Implemente com documentação",
        description:
          "Registre as premissas e a justificativa de negócio. A solidez aparece exatamente quando o fisco pergunta.",
      },
    ],
    faqs: [
      {
        question: "Dá para reduzir imposto sem mudar de regime?",
        answer:
          "Às vezes, sim: aproveitamento de créditos, revisão de contratos e correção de base de cálculo podem reduzir a carga sem trocar o regime.",
      },
      {
        question: "Toda empresa consegue pagar menos?",
        answer:
          "Não necessariamente. Em alguns casos, a operação já está adequada e o ganho maior está em reduzir risco e manter previsibilidade.",
      },
      {
        question: "Qual o risco de mudar a estrutura errada?",
        answer:
          "Autuação, glosa de créditos e discussão sobre simulação. Estruturas agressivas costumam custar mais do que a economia que prometem.",
      },
    ],
    related: [
      {
        label: "Planejamento tributário é legal?",
        href: "/perguntas/planejamento-tributario-e-legal",
      },
      {
        label: "Simples Nacional, Lucro Presumido ou Lucro Real: qual escolher?",
        href: "/perguntas/simples-nacional-lucro-presumido-ou-lucro-real-qual-escolher",
      },
      {
        label: "Planejamento tributário para empresas: quando revisar e como reduzir riscos",
        href: "/blog/planejamento-tributario-para-empresas-como-reduzir-riscos",
      },
    ],
  },
  {
    slug: "simples-nacional-lucro-presumido-ou-lucro-real-qual-escolher",
    question: "Simples Nacional, Lucro Presumido ou Lucro Real: qual escolher?",
    navLabel: "Simples, Presumido ou Real: qual escolher?",
    theme: "planejamento",
    updatedAt: "2026-12-14",
    keywords: [
      "simples nacional lucro presumido lucro real",
      "qual regime tributário escolher",
      "melhor regime tributário empresa",
    ],
    answer:
      "A escolha depende do faturamento, da margem, da folha, da atividade e dos créditos disponíveis. O caminho é simular os cenários com os números reais da empresa, e não escolher por reputação ou pelo que o concorrente usa.",
    intro:
      "Cada regime tem uma lógica diferente de tributação. O que decide é a combinação entre receita, custos, folha e o tipo de operação — não uma regra geral.",
    sections: [
      {
        title: "O que cada regime considera",
        paragraphs: [
          "A diferença central está na base de cálculo e na possibilidade de aproveitar créditos. Por isso, empresas com margens e despesas diferentes chegam a conclusões opostas mesmo com faturamento parecido.",
        ],
        bullets: [
          "Simples Nacional: regime simplificado com alíquotas por faixa e anexo",
          "Lucro Presumido: base estimada por atividade, com menor exigência de escrituração",
          "Lucro Real: base no lucro efetivo, com apuração detalhada e créditos amplos",
        ],
      },
      {
        title: "Quando cada um tende a ser avaliado",
        paragraphs: [
          "Não há resposta universal. O que existe são cenários em que cada regime costuma ser mais competitivo — sempre confirmados com simulação.",
        ],
        bullets: [
          "Simples: operações menores, com folha e anexos favoráveis",
          "Presumido: margem superior à presunção e atividade compatível",
          "Real: margens baixas, prejuízos ou cadeia com muitos créditos",
        ],
      },
      {
        title: "O erro de decidir por memória",
        paragraphs: [
          "Regime escolhido há anos e nunca revisado é uma das principais causas de carga desnecessária. Mudanças de faturamento, folha e atividade alteram a conta.",
        ],
      },
    ],
    table: {
      head: ["Regime", "Como funciona", "Atenção"],
      rows: [
        [
          "Simples Nacional",
          "Alíquota por faixa e anexo, com simplificação",
          "Limite de receita e segregação de atividades",
        ],
        [
          "Lucro Presumido",
          "Base estimada conforme a atividade",
          "Margem real pode tornar a conta desfavorável",
        ],
        ["Lucro Real", "Base no lucro efetivo", "Exige escrituração detalhada e controle"],
      ],
    },
    steps: [
      {
        title: "Levante os números reais",
        description:
          "Faturamento, margem, folha, despesas, créditos e atividade. A simulação fiel começa aqui.",
      },
      {
        title: "Simule os três cenários",
        description:
          "Compare carga total, obrigações e fluxo de caixa. O regime mais barato no papel pode ser o mais caro na rotina.",
      },
      {
        title: "Decida dentro do prazo",
        description:
          "Respeite as datas de opção e de mudança. Decisão correta feita fora do prazo perde efeito.",
      },
    ],
    faqs: [
      {
        question: "O Simples é sempre mais barato?",
        answer:
          "Não. Depende do anexo, da folha e da atividade. Em certos casos, presumido ou real geram carga menor e mais previsibilidade.",
      },
      {
        question: "Posso mudar de regime todo ano?",
        answer:
          "A troca depende das regras e dos prazos de cada regime. O planejamento é anual, com simulação antes da opção.",
      },
      {
        question: "Lucro Real exige contabilidade completa?",
        answer:
          "Sim, exige apuração detalhada do lucro e controles maiores. Esse custo precisa entrar na comparação.",
      },
    ],
    related: [
      {
        label: "Quando revisar o regime tributário da empresa?",
        href: "/perguntas/quando-revisar-o-regime-tributario-da-empresa",
      },
      {
        label: "Simples, presumido e real: como avaliar o regime",
        href: "/blog/simples-nacional-lucro-presumido-e-lucro-real-como-avaliar-o-regime-tributario",
      },
      {
        label: "Planejamento tributário é legal?",
        href: "/perguntas/planejamento-tributario-e-legal",
      },
    ],
  },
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
