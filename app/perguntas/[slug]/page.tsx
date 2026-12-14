import type { Metadata } from "next"
import { notFound } from "next/navigation"
import JsonLd from "@/components/seo/json-ld"
import PerguntaPage from "@/components/perguntas/pergunta-page"
import { PERGUNTAS, getPergunta } from "@/lib/perguntas"
import { buildBreadcrumbSchema, buildFaqSchema, createPageMetadata } from "@/lib/seo"

interface PerguntaRouteProps {
  params: Promise<{
    slug: string
  }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return PERGUNTAS.map((pergunta) => ({ slug: pergunta.slug }))
}

export async function generateMetadata({ params }: PerguntaRouteProps): Promise<Metadata> {
  const { slug } = await params
  const pergunta = getPergunta(slug)

  if (!pergunta) {
    return { title: "Pergunta não encontrada" }
  }

  return createPageMetadata({
    title: pergunta.question,
    description: pergunta.answer,
    path: `/perguntas/${pergunta.slug}`,
    keywords: pergunta.keywords,
  })
}

export default async function PerguntaRoute({ params }: PerguntaRouteProps) {
  const { slug } = await params
  const pergunta = getPergunta(slug)

  if (!pergunta) {
    notFound()
  }

  const faqs = [{ question: pergunta.question, answer: pergunta.answer }, ...pergunta.faqs]

  return (
    <>
      <JsonLd data={buildFaqSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Início", path: "/" },
          { name: "Perguntas frequentes", path: "/perguntas" },
          { name: pergunta.navLabel, path: `/perguntas/${pergunta.slug}` },
        ])}
      />
      <PerguntaPage pergunta={pergunta} />
    </>
  )
}
