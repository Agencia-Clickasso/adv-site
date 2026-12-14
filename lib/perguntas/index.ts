import { perguntasCobranca } from "./cobranca"
import { perguntasCobrancaExecucao } from "./cobranca-execucao"
import { perguntasContratar } from "./contratar"
import { perguntasContratarEscolha } from "./contratar-escolha"
import { perguntasCreditos } from "./creditos"
import { perguntasLocal } from "./local"
import { perguntasPlanejamento } from "./planejamento"
import { perguntasPlanejamentoRevisao } from "./planejamento-revisao"
import { perguntasPrevencao } from "./prevencao"
import type { Pergunta, PerguntaTheme, PerguntaThemeDefinition } from "./types"

export type {
  Pergunta,
  PerguntaFaq,
  PerguntaLink,
  PerguntaSection,
  PerguntaStep,
  PerguntaTable,
  PerguntaTheme,
  PerguntaThemeDefinition,
} from "./types"

export const PERGUNTA_THEMES: PerguntaThemeDefinition[] = [
  {
    id: "contratar",
    label: "Contratar uma advogada tributarista",
    description:
      "Quando faz sentido procurar ajuda, o que diferencia a atuação jurídica da contábil e como avaliar escopo e honorários.",
  },
  {
    id: "cobranca",
    label: "Cobrança, autuação e execução fiscal",
    description:
      "O que fazer quando a cobrança chega, prazos, defesa, suspensão, parcelamento e penhora.",
  },
  {
    id: "planejamento",
    label: "Planejamento e regime tributário",
    description:
      "Limites legais do planejamento, comparação de regimes e leitura de impacto antes de decidir.",
  },
  {
    id: "creditos",
    label: "Créditos e teses tributárias",
    description:
      "Como identificar valores pagos a mais, compensar créditos e avaliar teses aplicáveis à operação.",
  },
  {
    id: "prevencao",
    label: "Consultoria e compliance",
    description:
      "Rotinas que reduzem autuação, documentos para a primeira análise e o que é conformidade tributária.",
  },
  {
    id: "local",
    label: "Atendimento local e online",
    description:
      "Onde o escritório atende, como funciona à distância e o que define o foro do caso.",
  },
]

export const PERGUNTAS: Pergunta[] = [
  ...perguntasContratar,
  ...perguntasContratarEscolha,
  ...perguntasCobranca,
  ...perguntasCobrancaExecucao,
  ...perguntasPlanejamento,
  ...perguntasPlanejamentoRevisao,
  ...perguntasCreditos,
  ...perguntasPrevencao,
  ...perguntasLocal,
]

export function getPergunta(slug: string): Pergunta | undefined {
  return PERGUNTAS.find((pergunta) => pergunta.slug === slug)
}

export function getPerguntaSlugs(): string[] {
  return PERGUNTAS.map((pergunta) => pergunta.slug)
}

export function getPerguntasByTheme(theme: PerguntaTheme): Pergunta[] {
  return PERGUNTAS.filter((pergunta) => pergunta.theme === theme)
}

export function getTheme(theme: PerguntaTheme) {
  return PERGUNTA_THEMES.find((item) => item.id === theme)
}
