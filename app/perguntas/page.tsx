import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react"
import JsonLd from "@/components/seo/json-ld"
import TrackedLink from "@/components/tracked-link"
import { Button } from "@/components/ui/button"
import { blogSerif } from "@/lib/blog-design"
import { getPerguntasByTheme, PERGUNTA_THEMES, PERGUNTAS } from "@/lib/perguntas"
import { buildBreadcrumbSchema, createPageMetadata, SEO } from "@/lib/seo"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

const PATH = "/perguntas"

export const metadata: Metadata = createPageMetadata({
  title: "Perguntas sobre Direito Tributário para empresas",
  description:
    "Respostas diretas sobre cobrança tributária, planejamento, regime, execução fiscal, créditos e contratação de advogada tributarista em São Paulo, no ABC e na Grande São Paulo.",
  path: PATH,
  keywords: [
    "perguntas direito tributário",
    "dúvidas direito tributário empresa",
    "advogada tributarista dúvidas",
    "cobrança tributária empresa",
  ],
})

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Perguntas sobre Direito Tributário para empresas",
  numberOfItems: PERGUNTAS.length,
  itemListElement: PERGUNTAS.map((pergunta, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: pergunta.question,
    url: `${SEO.siteUrl}/perguntas/${pergunta.slug}`,
  })),
}

export default function PerguntasPage() {
  const whatsappUrl = buildWhatsAppUrl(
    "Olá, vim pelo site e tenho uma dúvida sobre Direito Tributário."
  )

  return (
    <main className="relative min-h-screen overflow-x-clip bg-custom-bg-primary text-custom-text-secondary">
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <div className="home-grid-pattern absolute inset-0" />
        <div className="home-orb absolute left-[-8rem] top-20 h-[22rem] w-[22rem]" />
        <div className="home-orb absolute right-[-8rem] top-[30rem] h-[18rem] w-[18rem]" />
      </div>

      <div className="relative pt-24 sm:pt-28">
        <nav
          aria-label="Você está aqui"
          className="container mx-auto px-4 pb-4 text-xs text-custom-text-primary/70 sm:px-6 lg:px-8"
        >
          <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="transition hover:text-custom-text-secondary">
                Início
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li aria-current="page" className="text-custom-text-primary">
              Perguntas frequentes
            </li>
          </ol>
        </nav>

        <section className="pb-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl space-y-6 rounded-[2rem] border border-custom-text-primary/14 bg-gradient-to-br from-white/8 via-white/3 to-transparent p-6 shadow-[0_28px_100px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-10">
              <div className="section-kicker max-w-full">Perguntas de quem decide</div>
              <h1
                className={`${blogSerif.className} max-w-4xl text-[2.7rem] leading-[0.97] tracking-[-0.03em] text-custom-text-secondary sm:text-5xl lg:text-6xl`}
              >
                Perguntas sobre Direito Tributário para empresas
              </h1>
              <p className="max-w-3xl text-base leading-8 text-custom-text-primary/84 sm:text-lg">
                Respostas diretas para dúvidas que aparecem antes da decisão: cobrança, autuação,
                execução fiscal, regime tributário, créditos e contratação de advogada tributarista.
                Cada pergunta tem resposta objetiva, tabela e caminho em três passos.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-full bg-custom-text-primary px-6 text-custom-bg-primary hover:bg-custom-text-secondary sm:w-auto sm:px-8"
                >
                  <TrackedLink
                    href="/#contact"
                    ctaLabel="Solicitar atendimento"
                    ctaLocation="perguntas_hub_primary_cta"
                    trafficContext="lead_capture"
                  >
                    Solicitar atendimento
                    <ArrowRight className="h-4 w-4" />
                  </TrackedLink>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full rounded-full border-custom-text-primary/30 bg-transparent px-6 text-custom-text-primary hover:bg-custom-text-primary hover:text-custom-bg-primary sm:w-auto sm:px-8"
                >
                  <TrackedLink
                    href={whatsappUrl}
                    ctaLabel="Falar no WhatsApp"
                    ctaLocation="perguntas_hub_whatsapp_cta"
                    trafficContext="lead_capture"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Falar no WhatsApp
                  </TrackedLink>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {PERGUNTA_THEMES.map((theme) => {
          const perguntas = getPerguntasByTheme(theme.id)

          if (perguntas.length === 0) return null

          return (
            <section key={theme.id} className="py-6">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-6xl">
                  <div className="rounded-[1.8rem] border border-custom-text-primary/12 bg-black/12 p-6 sm:p-8">
                    <h2
                      className={`${blogSerif.className} text-3xl leading-tight text-custom-text-secondary sm:text-4xl`}
                    >
                      {theme.label}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-7 text-custom-text-primary/72">
                      {theme.description}
                    </p>
                    <ul className="mt-6 grid gap-3 md:grid-cols-2">
                      {perguntas.map((pergunta) => (
                        <li key={pergunta.slug}>
                          <Link
                            href={`/perguntas/${pergunta.slug}`}
                            className="group flex items-start gap-3 rounded-[1.2rem] border border-custom-text-primary/12 bg-white/5 p-4 transition hover:border-custom-text-primary/35 hover:bg-white/10"
                          >
                            <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-custom-text-primary" />
                            <span>
                              <span className="block text-sm font-medium leading-6 text-custom-text-secondary">
                                {pergunta.question}
                              </span>
                              <span className="mt-1 block text-xs leading-6 text-custom-text-primary/60">
                                {pergunta.answer}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )
        })}

        <section className="py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl rounded-[1.6rem] border border-custom-text-primary/12 bg-black/12 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-custom-text-primary/70">
                Conteúdo relacionado
              </p>
              <ul className="mt-5 grid gap-3 md:grid-cols-2">
                {[
                  {
                    label: "Direito Tributário para empresas e profissionais",
                    href: "/areas/direito-tributario",
                  },
                  {
                    label: "Teses e oportunidades tributárias analisadas pelo escritório",
                    href: "/teses-e-oportunidades-tributarias",
                  },
                  {
                    label: "Advogada tributarista em São Bernardo do Campo e no ABC",
                    href: "/advogada-tributarista-sao-bernardo-do-campo",
                  },
                  { label: "Blog jurídico", href: "/blog" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-start gap-2 text-sm leading-7 text-custom-text-primary transition hover:text-custom-text-secondary"
                    >
                      <ChevronRight className="mt-1 h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <JsonLd data={buildBreadcrumbSchema([{ name: "Perguntas frequentes", path: PATH }])} />
      <JsonLd data={itemListSchema} />
    </main>
  )
}
