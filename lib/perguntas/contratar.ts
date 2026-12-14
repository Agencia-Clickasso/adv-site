import type { Pergunta } from "./types"

export const perguntasContratar: Pergunta[] = [
  {
    slug: "vale-a-pena-contratar-advogada-tributarista-para-empresa",
    question: "Vale a pena contratar uma advogada tributarista para minha empresa?",
    navLabel: "Vale a pena contratar uma advogada tributarista?",
    theme: "contratar",
    updatedAt: "2026-12-14",
    keywords: [
      "vale a pena contratar advogada tributarista",
      "advogada tributarista para empresa",
      "quando procurar advogado tributário",
    ],
    answer:
      "Vale quando existe uma decisão com impacto fiscal, uma cobrança ou um risco que a empresa não consegue resolver com a rotina contábil. Para operações estáveis e sem litígio, um diagnóstico pontual costuma bastar — não é necessário contrato permanente.",
    intro:
      "A contratação faz sentido quando o problema tributário já afeta caixa, contrato ou patrimônio, ou quando a decisão ainda está aberta e dá tempo de escolher o caminho com segurança. O primeiro passo é entender o momento da empresa.",
    sections: [
      {
        title: "Quando a contratação costuma fazer diferença",
        paragraphs: [
          "Há situações em que o acompanhamento jurídico tributário deixa de ser opcional: a cobrança chegou, o prazo está correndo ou a decisão envolve valor relevante. Nesses casos, agir sem leitura técnica costuma encarecer o problema.",
        ],
        bullets: [
          "Cobrança, auto de infração ou execução fiscal recebidos",
          "Dúvida sobre regime, enquadramento ou aumento de carga",
          "Possibilidade de recuperar tributo pago a mais",
          "Contrato, expansão ou contratação com reflexo tributário",
          "Sucessão, inventário ou reorganização societária",
        ],
      },
      {
        title: "O que a advogada faz que a rotina não cobre",
        paragraphs: [
          "A apuração mensal e as obrigações acessórias continuam com a contabilidade. A advogada tributarista entra na leitura jurídica do caso: identifica a via cabível, calcula risco, organiza a defesa e sustenta o posicionamento da empresa quando ele for questionado.",
        ],
      },
      {
        title: "Quando um diagnóstico pontual resolve",
        paragraphs: [
          "Nem toda empresa precisa de acompanhamento contínuo. Uma revisão feita no momento certo — antes da opção pelo regime, de um contrato grande ou de uma resposta a intimação — pode evitar custo sem criar uma estrutura permanente.",
        ],
      },
    ],
    table: {
      caption: "Situação da empresa e primeiro passo recomendado",
      head: ["Situação", "Primeiro passo"],
      rows: [
        ["Cobrança ou autuação recebida", "Conferir prazo e documentos antes de responder"],
        ["Regime tributário em dúvida", "Simular cenários com os números reais da operação"],
        [
          "Suspeita de tributo pago a mais",
          "Levantar guias, declarações e obrigações dos últimos anos",
        ],
        ["Contrato ou expansão em decisão", "Fazer a leitura de impacto antes de assinar"],
      ],
    },
    steps: [
      {
        title: "Descreva a dor ou a decisão",
        description:
          "Informe o que aconteceu, quem cobra, qual o prazo e qual decisão está em jogo. Isso define se o caso é urgente ou preventivo.",
      },
      {
        title: "Reúna o histórico básico",
        description:
          "Regime, faturamento, guias, declarações e documentos do caso. Quanto mais completo o histórico, mais precisa a análise.",
      },
      {
        title: "Peça um diagnóstico com escopo",
        description:
          "O escritório indica o caminho cabível, o que será feito e a proposta de honorários antes de qualquer contratação.",
      },
    ],
    faqs: [
      {
        question: "Empresa pequena também precisa de advogada tributarista?",
        answer:
          "Sim, quando há cobrança, autuação, dúvida de regime ou decisão com impacto fiscal. O porte muda o escopo do trabalho, não a necessidade de responder corretamente.",
      },
      {
        question: "Preciso contratar antes de receber uma cobrança?",
        answer:
          "Não é obrigatório, mas a prevenção costuma ser mais barata do que a defesa. Rever regime e rotina antes do problema reduz a chance de autuação.",
      },
      {
        question: "A advogada tributarista substitui o contador?",
        answer:
          "Não. A contabilidade continua responsável pela apuração e pelas obrigações. A atuação jurídica complementa esse trabalho com análise de risco, defesa e planejamento.",
      },
    ],
    related: [
      {
        label: "Advogada tributarista ou contador: qual a diferença?",
        href: "/perguntas/advogada-tributarista-ou-contador-qual-a-diferenca",
      },
      {
        label: "Direito Tributário para empresas e profissionais",
        href: "/areas/direito-tributario",
      },
      {
        label: "Planejamento tributário para empresas: quando revisar",
        href: "/blog/planejamento-tributario-para-empresas-como-reduzir-riscos",
      },
    ],
  },
  {
    slug: "advogada-tributarista-ou-contador-qual-a-diferenca",
    question: "Advogada tributarista ou contador: qual a diferença para a empresa?",
    navLabel: "Advogada tributarista ou contador?",
    theme: "contratar",
    updatedAt: "2026-12-14",
    keywords: [
      "advogada tributarista ou contador",
      "diferença advogado tributarista e contador",
      "quando contratar advogado tributário",
    ],
    answer:
      "O contador apura tributos, mantém a escrita e cumpre as obrigações acessórias. A advogada tributarista atua na leitura jurídica do risco: defesa em autuações e execuções, planejamento com segurança jurídica e decisões com impacto fiscal. Na prática, os dois trabalham juntos.",
    intro:
      "A confusão é comum porque as duas profissões lidam com tributos, mas o campo de atuação é diferente. Entender essa divisão evita contratar o profissional errado para o problema certo.",
    sections: [
      {
        title: "O que cada um faz",
        paragraphs: [
          "O contador organiza a apuração, as guias e a escrituração. A advogada tributarista analisa a legalidade da cobrança, sustenta posições perante a administração e o Judiciário e orienta decisões antes que elas virem passivo.",
        ],
        bullets: [
          "Contador: apuração, escrituração, obrigações acessórias e rotina fiscal",
          "Advogada tributarista: defesa administrativa e judicial, planejamento e leitura de risco",
          "Os dois: revisão de regime, contratos e decisões que dependem de leitura contábil e jurídica",
        ],
      },
      {
        title: "Quando chamar cada um",
        paragraphs: [
          "Se a dúvida é sobre como declarar ou recolher, a contabilidade resolve. Se a dúvida é sobre o que é devido, o que pode ser questionado ou como se defender, entra a atuação jurídica. Casos complexos pedem os dois desde o início.",
        ],
      },
      {
        title: "Por que a integração importa",
        paragraphs: [
          "Boa parte dos casos tributários depende de cruzar números com documentos e com a legislação aplicável. Quando contador e advogada trabalham com o mesmo histórico, a resposta fica mais precisa e o risco de retrabalho cai.",
        ],
      },
    ],
    table: {
      head: ["Frente", "Contador", "Advogada tributarista"],
      rows: [
        ["Apuração e guias", "Responsável pela rotina", "Apoia na leitura de risco"],
        ["Obrigações acessórias", "Executa e organiza", "Analisa impacto de inconsistências"],
        [
          "Auto de infração e execução fiscal",
          "Fornece base documental",
          "Conduz a defesa e a estratégia",
        ],
        [
          "Planejamento e contratos",
          "Entrega números e cenários",
          "Avalia legalidade e sustentação",
        ],
      ],
    },
    steps: [
      {
        title: "Reúna o material dos dois lados",
        description:
          "Guias, declarações, balancetes e contratos. O contador fornece a base numérica; a advogada avalia o risco jurídico.",
      },
      {
        title: "Defina quem lidera o tema",
        description:
          "Dúvida contábil fica com a contabilidade. Cobrança, defesa, planejamento e contrato entram na alçada jurídica.",
      },
      {
        title: "Alinhe a comunicação",
        description:
          "Em casos maiores, uma reunião conjunta evita pareceres contraditórios e retrabalho.",
      },
    ],
    faqs: [
      {
        question: "Preciso trocar de contador para contratar a advogada?",
        answer:
          "Não. A atuação é complementar. O escritório trabalha com os documentos e as informações produzidas pela contabilidade.",
      },
      {
        question: "Os dois podem opinar no mesmo caso?",
        answer:
          "Sim, e muitas vezes devem. A apuração e a estratégia jurídica se completam, desde que cada um saiba o limite da própria atuação.",
      },
      {
        question: "Quando o caso é só contábil?",
        answer:
          "Quando a dúvida é de apuração, escrituração ou cumprimento de obrigação acessória sem questionamento de legalidade. Nesse caso, a contabilidade é o caminho principal.",
      },
    ],
    related: [
      {
        label: "Vale a pena contratar uma advogada tributarista?",
        href: "/perguntas/vale-a-pena-contratar-advogada-tributarista-para-empresa",
      },
      {
        label: "Quais documentos separar antes de uma consultoria tributária",
        href: "/blog/quais-documentos-separar-antes-de-uma-consultoria-tributaria",
      },
      {
        label: "Direito Tributário para empresas e profissionais",
        href: "/areas/direito-tributario",
      },
    ],
  },
  {
    slug: "quanto-custa-consultoria-com-advogada-tributarista",
    question: "Quanto custa uma consultoria com advogada tributarista?",
    navLabel: "Quanto custa uma consultoria tributarista?",
    theme: "contratar",
    updatedAt: "2026-12-14",
    keywords: [
      "quanto custa advogada tributarista",
      "honorários advogado tributário",
      "preço consultoria tributária",
    ],
    answer:
      "Não existe preço único: o valor depende do escopo, da urgência, do volume de documentos e da fase do caso. O caminho usual é um diagnóstico inicial que define o trabalho e uma proposta com escopo, prazo e honorários antes de qualquer contratação.",
    intro:
      "Honorários variam tanto quanto os casos. Em vez de procurar uma tabela fixa, faz mais sentido entender o que compõe o valor e o que deve estar escrito na proposta.",
    sections: [
      {
        title: "O que muda o valor",
        paragraphs: [
          "Um parecer pontual, uma defesa administrativa e um acompanhamento mensal são trabalhos diferentes. A complexidade jurídica e o volume de documentos pesam mais do que o tempo de reunião.",
        ],
        bullets: [
          "Tipo de trabalho: diagnóstico, parecer, defesa, recurso ou acompanhamento",
          "Fase do caso: consulta preventiva, autuação, dívida ativa ou execução",
          "Documentação disponível e organização da empresa",
          "Prazos curtos e medidas urgentes",
          "Recorrência: trabalho pontual ou acompanhamento periódico",
        ],
      },
      {
        title: "Como uma proposta bem feita se parece",
        paragraphs: [
          "A proposta deve dizer o que entra, o que não entra, o prazo estimado e a forma de pagamento. Também deve deixar claro que resultado não é garantido: a obrigação do profissional é técnica e diligente, não um resultado específico.",
        ],
      },
      {
        title: "Por que o primeiro contato não é a proposta",
        paragraphs: [
          "Sem entender a operação, o histórico e o prazo, qualquer valor seria chute. O primeiro contato serve para enquadrar o caso; a proposta vem depois do diagnóstico.",
        ],
      },
    ],
    table: {
      head: ["Tipo de trabalho", "O que costuma influenciar o valor"],
      rows: [
        ["Diagnóstico inicial", "Volume de documentos e clareza do problema"],
        ["Parecer ou consultoria pontual", "Complexidade da questão e urgência"],
        ["Defesa administrativa", "Fase, valor envolvido e provas disponíveis"],
        ["Acompanhamento periódico", "Escopo mensal, rotina e número de frentes"],
      ],
    },
    steps: [
      {
        title: "Explique o caso em uma mensagem",
        description:
          "Informe o tipo de problema, o órgão que cobra (se houver), o prazo e o que a empresa precisa decidir.",
      },
      {
        title: "Receba o escopo por escrito",
        description:
          "A proposta deve listar entregas, limites, prazos e honorários. Se algo não estiver claro, pergunte antes de assinar.",
      },
      {
        title: "Acompanhe por marcos",
        description:
          "Defina pontos de checagem ao longo do trabalho para saber o que foi feito e o que está pendente.",
      },
    ],
    faqs: [
      {
        question: "A primeira conversa é gratuita?",
        answer:
          "O primeiro contato serve para entender o caso e verificar se faz sentido avançar. Escopo e valores são definidos em proposta, conforme a análise inicial.",
      },
      {
        question: "Dá para parcelar os honorários?",
        answer:
          "As condições de pagamento são definidas na proposta e no contrato, considerando o tipo de trabalho e o prazo do caso.",
      },
      {
        question: "O valor muda se o caso crescer?",
        answer:
          "Pode mudar. Se o escopo inicial for alterado por fato novo, a revisão deve ser combinada antes de continuar, com transparência dos dois lados.",
      },
    ],
    related: [
      {
        label: "Vale a pena contratar uma advogada tributarista?",
        href: "/perguntas/vale-a-pena-contratar-advogada-tributarista-para-empresa",
      },
      {
        label: "Como escolher uma advogada tributarista em São Bernardo do Campo",
        href: "/perguntas/como-escolher-advogada-tributarista-em-sao-bernardo-do-campo",
      },
      {
        label: "Quais documentos separar antes de uma consultoria tributária",
        href: "/blog/quais-documentos-separar-antes-de-uma-consultoria-tributaria",
      },
    ],
  },
  {
    slug: "advogada-tributarista-atende-pequenas-empresas",
    question: "Advogada tributarista atende pequenas empresas e MEI?",
    navLabel: "Atende pequenas empresas e MEI?",
    theme: "contratar",
    updatedAt: "2026-12-14",
    keywords: [
      "advogada tributarista pequena empresa",
      "advogado tributário mei",
      "consultoria tributária pequeno negócio",
    ],
    answer:
      "Sim. Empresas de pequeno porte, prestadores de serviço e profissionais autônomos costumam procurar o escritório para revisar regime, responder a cobranças e organizar a rotina fiscal. O tamanho da empresa muda o escopo, não a necessidade de decidir corretamente.",
    intro:
      "Pequena empresa tem as mesmas obrigações básicas de uma grande, com menos estrutura para acompanhar mudanças. Por isso, decisões simples — como o regime ou a mistura entre pessoa física e jurídica — pesam mais no caixa.",
    sections: [
      {
        title: "Problemas comuns em pequenas empresas",
        paragraphs: [
          "Na maior parte dos casos, o risco não vem de uma grande operação, mas de decisões acumuladas sem revisão. Quando a cobrança chega, o histórico já está formado.",
        ],
        bullets: [
          "Regime tributário inadequado ao faturamento e à margem",
          "Mistura entre despesas pessoais e da empresa",
          "Obrigações acessórias atrasadas ou entregues com erro",
          "Cobrança municipal ou estadual sem resposta",
          "Contrato com cliente grande sem leitura tributária",
        ],
      },
      {
        title: "Por que resolver cedo custa menos",
        paragraphs: [
          "Autuação e execução fiscal raramente nascem do nada: começam com inconsistências pequenas que ninguém conferiu. A revisão preventiva interrompe essa trajetória antes de virar dívida inscrita.",
        ],
      },
      {
        title: "MEI precisa de advogada tributarista?",
        paragraphs: [
          "A maioria dos MEIs não precisa de acompanhamento contínuo. Mas, quando há cobrança, desenquadramento, notificação ou dúvida sobre atividade permitida, a análise jurídica evita decisões que podem custar mais do que o próprio negócio.",
        ],
      },
    ],
    table: {
      caption: "Prioridade por porte, sem regra rígida",
      head: ["Porte", "O que costuma ser prioridade"],
      rows: [
        ["MEI", "Atividade permitida, desenquadramento e cobranças recebidas"],
        ["Simples Nacional", "Regime, anexo, folha e obrigações acessórias"],
        ["Presumido ou Real", "Créditos, margem, contratos e revisão anual do regime"],
      ],
    },
    steps: [
      {
        title: "Levante regime e faturamento",
        description:
          "Tenha à mão o regime atual, o faturamento dos últimos meses e o número de empregados.",
      },
      {
        title: "Liste pendências e notificações",
        description:
          "Separe cobranças, intimações e obrigações em atraso. Isso mostra a urgência real do caso.",
      },
      {
        title: "Defina um plano proporcional",
        description:
          "Nem toda empresa precisa de trabalho extenso. O plano deve caber no porte e no risco do negócio.",
      },
    ],
    faqs: [
      {
        question: "MEI sem funcionário precisa desse acompanhamento?",
        answer:
          "Não de forma contínua. A procura costuma acontecer em momentos pontuais: desenquadramento, cobrança, notificação ou dúvida sobre o que a atividade permite.",
      },
      {
        question: "Atende profissionais da saúde e prestadores de serviço?",
        answer:
          "Sim. Médicos, clínicas, dentistas e outros prestadores têm dúvidas frequentes sobre regime, folha, equiparação e contratação.",
      },
      {
        question: "E se a empresa não tem contador?",
        answer:
          "A contabilidade é obrigatória para a maioria das empresas. O escritório pode orientar a organização documental, mas não substitui a função contábil.",
      },
    ],
    related: [
      {
        label: "Simples Nacional, Lucro Presumido ou Lucro Real: qual escolher?",
        href: "/perguntas/simples-nacional-lucro-presumido-ou-lucro-real-qual-escolher",
      },
      {
        label: "Advogada tributarista ou contador: qual a diferença?",
        href: "/perguntas/advogada-tributarista-ou-contador-qual-a-diferenca",
      },
      {
        label: "Simples, presumido e real: como avaliar o regime",
        href: "/blog/simples-nacional-lucro-presumido-e-lucro-real-como-avaliar-o-regime-tributario",
      },
    ],
  },
  {
    slug: "como-escolher-advogada-tributarista-em-sao-bernardo-do-campo",
    question: "Como escolher uma advogada tributarista em São Bernardo do Campo?",
    navLabel: "Como escolher uma advogada tributarista?",
    theme: "contratar",
    updatedAt: "2026-12-14",
    keywords: [
      "como escolher advogada tributarista",
      "advogada tributarista são bernardo do campo",
      "melhor advogado tributário abc",
    ],
    answer:
      "Olhe para três coisas: atuação real em Direito Tributário, capacidade de explicar o caso em linguagem de negócio e um processo claro de diagnóstico, escopo e proposta. Base local ajuda no atendimento presencial, mas o critério principal é técnico.",
    intro:
      "Escolher por proximidade ou por preço é o caminho mais curto para um trabalho desalinhado. A pergunta certa é se a profissional consegue entender a operação e sustentar a posição da empresa quando ela for questionada.",
    sections: [
      {
        title: "Sinais de uma boa contratação",
        paragraphs: [
          "A conversa inicial já mostra muito. Uma advogada experiente faz perguntas sobre a operação, pede documentos e explica os caminhos possíveis antes de falar em honorários.",
        ],
        bullets: [
          "Atuação demonstrável em Direito Tributário, não apenas menção no site",
          "Perguntas sobre operação, regime, histórico e prazos",
          "Explicação de riscos e alternativas, sem promessa de resultado",
          "Proposta escrita com escopo, prazo e honorários",
          "Credenciais verificáveis, como inscrição na OAB",
        ],
      },
      {
        title: "Perguntas para fazer na primeira conversa",
        paragraphs: [
          "Vale perguntar como o caso seria conduzido, quais documentos seriam necessários, quem acompanha o dia a dia e o que acontece se o prazo apertar. As respostas mostram o nível de organização do escritório.",
        ],
      },
      {
        title: "O peso da base local",
        paragraphs: [
          "Estar em São Bernardo do Campo facilita reuniões presenciais e conhecimento da região, mas não substitui a especialização. Muitos casos são conduzidos integralmente à distância, com reuniões online e documentos digitais.",
        ],
      },
    ],
    table: {
      head: ["Sinal", "Por que importa"],
      rows: [
        ["Especialização real", "Casos tributários exigem leitura técnica e atualização constante"],
        ["Processo de diagnóstico", "Mostra que a proposta será baseada no caso, não em pacote"],
        ["Comunicação clara", "Você precisa entender o que está sendo feito e por quê"],
        ["Proposta por escrito", "Evita surpresa de escopo e de honorários"],
      ],
    },
    steps: [
      {
        title: "Marque uma conversa inicial",
        description:
          "Leve o contexto do caso: o que aconteceu, prazos e documentos disponíveis. Observe as perguntas feitas.",
      },
      {
        title: "Peça a proposta por escrito",
        description:
          "Confira escopo, entregas, prazos e honorários. Desconfie de promessa de resultado.",
      },
      {
        title: "Confira a credencial",
        description:
          "A inscrição na OAB pode ser consultada publicamente. Também vale olhar a atuação e o conteúdo público da profissional.",
      },
    ],
    faqs: [
      {
        question: "A advogada precisa ser da mesma cidade da empresa?",
        answer:
          "Não. A atuação pode ser nacional e o processo corre no foro competente do caso. A proximidade ajuda no atendimento, mas não é requisito.",
      },
      {
        question: "Como conferir se a advogada é regular?",
        answer:
          "A inscrição na OAB pode ser consultada no site da Ordem. É um cuidado básico antes de contratar qualquer profissional.",
      },
      {
        question: "Atendimento online funciona para caso tributário?",
        answer:
          "Sim. Reuniões por vídeo e troca de documentos digital funcionam bem na maior parte dos casos; o presencial fica para quando agrega.",
      },
    ],
    related: [
      {
        label: "Advogada tributarista em São Bernardo do Campo atende online?",
        href: "/perguntas/advogada-tributarista-em-sao-bernardo-do-campo-atende-online",
      },
      {
        label: "Advogada tributarista em São Bernardo do Campo e no ABC",
        href: "/advogada-tributarista-sao-bernardo-do-campo",
      },
      {
        label: "Direito Tributário para empresas e profissionais",
        href: "/areas/direito-tributario",
      },
    ],
  },
]
