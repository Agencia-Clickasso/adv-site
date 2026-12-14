export type PerguntaTheme =
  "contratar" | "cobranca" | "planejamento" | "creditos" | "prevencao" | "local"

export type PerguntaSection = {
  title: string
  paragraphs: string[]
  bullets?: string[]
}

export type PerguntaTable = {
  caption?: string
  head: string[]
  rows: string[][]
}

export type PerguntaStep = {
  title: string
  description: string
}

export type PerguntaFaq = {
  question: string
  answer: string
}

export type PerguntaLink = {
  label: string
  href: string
}

export type Pergunta = {
  slug: string
  question: string
  navLabel: string
  theme: PerguntaTheme
  updatedAt: string
  keywords: string[]
  answer: string
  intro: string
  sections: PerguntaSection[]
  table?: PerguntaTable
  steps?: PerguntaStep[]
  faqs: PerguntaFaq[]
  related: PerguntaLink[]
}

export type PerguntaThemeDefinition = {
  id: PerguntaTheme
  label: string
  description: string
}
