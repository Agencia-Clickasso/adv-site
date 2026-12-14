import Link from "next/link"
import { ArrowRight, CheckCircle2, ChevronRight, MessageCircle } from "lucide-react"
import TrackedLink from "@/components/tracked-link"
import { Button } from "@/components/ui/button"
import { blogSerif } from "@/lib/blog-design"
import { getTheme, type Pergunta } from "@/lib/perguntas"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

type PerguntaPageProps = {
  pergunta: Pergunta
}

const sectionTitleClass = `${blogSerif.className} text-3xl leading-tight text-slate-950 sm:text-4xl`

export default function PerguntaPage({ pergunta }: PerguntaPageProps) {
  const theme = getTheme(pergunta.theme)
  const whatsappUrl = buildWhatsAppUrl(
    `Olá, vim pelo site e quero entender melhor: ${pergunta.question}`
  )

  return (
    <main className="relative min-h-screen overflow-x-clip bg-custom-bg-primary text-custom-text-secondary">
      <div className="pointer-events-none absolute inset-0 opacity-65">
        <div className="home-grid-pattern absolute inset-0" />
        <div className="home-orb absolute left-[-8rem] top-20 h-[22rem] w-[22rem]" />
        <div className="home-orb absolute right-[-8rem] top-[28rem] h-[18rem] w-[18rem]" />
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
            <li>
              <Link href="/perguntas" className="transition hover:text-custom-text-secondary">
                Perguntas
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li aria-current="page" className="text-custom-text-primary">
              {theme?.label ?? "Direito Tributário"}
            </li>
          </ol>
        </nav>

        <section className="pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl space-y-6 rounded-[2rem] border border-custom-text-primary/14 bg-gradient-to-br from-white/8 via-white/3 to-transparent p-6 shadow-[0_28px_100px_rgba(0,0,0,0.24)] backdrop-blur-sm sm:p-10">
              <div className="section-kicker max-w-full">
                {theme?.label ?? "Direito Tributário"}
              </div>
              <h1
                className={`${blogSerif.className} max-w-4xl text-[2.6rem] leading-[0.98] tracking-[-0.03em] text-custom-text-secondary sm:text-5xl lg:text-6xl`}
              >
                {pergunta.question}
              </h1>
              <p className="max-w-3xl text-base leading-8 text-custom-text-primary/84 sm:text-lg">
                {pergunta.intro}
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
                    ctaLocation="pergunta_primary_cta"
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
                    ctaLocation="pergunta_whatsapp_cta"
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

        <section className="pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl rounded-[1.6rem] border border-custom-text-primary/20 bg-black/20 p-6 sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-custom-text-primary/70">
                Resposta direta
              </p>
              <p className="mt-4 max-w-4xl text-lg leading-8 text-custom-text-secondary">
                {pergunta.answer}
              </p>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="home-paper space-y-10 rounded-[2rem] p-7 text-slate-900 sm:p-10">
                {pergunta.sections.map((section) => (
                  <div key={section.title} className="space-y-4">
                    <h2 className={sectionTitleClass}>{section.title}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="text-base leading-8 text-slate-700">
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="space-y-2 text-base leading-8 text-slate-700">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3">
                            <CheckCircle2 className="mt-1.5 h-4 w-4 shrink-0 text-[#8a6847]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}

                {pergunta.table ? (
                  <div className="space-y-3">
                    {pergunta.table.caption ? (
                      <p className="text-sm font-medium text-[#7f5b39]">{pergunta.table.caption}</p>
                    ) : null}
                    <div className="overflow-x-auto rounded-[1.2rem] border border-[#dcc3a4]">
                      <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                        <thead className="bg-[#efe2cf] text-[#5c4126]">
                          <tr>
                            {pergunta.table.head.map((cell) => (
                              <th key={cell} scope="col" className="px-4 py-3 font-semibold">
                                {cell}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {pergunta.table.rows.map((row) => (
                            <tr key={row.join("|")} className="border-t border-[#e4d3bb]">
                              {row.map((cell) => (
                                <td key={cell} className="px-4 py-3 align-top text-slate-700">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : null}

                {pergunta.steps && pergunta.steps.length > 0 ? (
                  <div className="space-y-4">
                    <h2 className={sectionTitleClass}>O caminho em 3 passos</h2>
                    <ol className="space-y-4">
                      {pergunta.steps.map((step, index) => (
                        <li key={step.title} className="flex gap-4">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#7f5b39] text-sm font-semibold text-white">
                            {index + 1}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-900">{step.title}</p>
                            <p className="mt-1 text-base leading-8 text-slate-700">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        {pergunta.faqs.length > 0 ? (
          <section className="py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-5xl">
                <div className="home-panel rounded-[2rem] p-7 sm:p-10">
                  <h2
                    className={`${blogSerif.className} text-3xl leading-tight text-custom-text-secondary sm:text-4xl`}
                  >
                    Perguntas relacionadas
                  </h2>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {pergunta.faqs.map((item) => (
                      <article
                        key={item.question}
                        className="rounded-[1.4rem] border border-custom-text-primary/12 bg-black/10 p-5"
                      >
                        <h3
                          className={`${blogSerif.className} text-2xl leading-tight text-custom-text-secondary`}
                        >
                          {item.question}
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-custom-text-primary/78">
                          {item.answer}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        <section className="py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <div className="rounded-[1.9rem] border border-custom-text-primary/12 bg-black/12 px-6 py-8 text-center">
                <h2
                  className={`${blogSerif.className} text-3xl leading-tight text-custom-text-secondary sm:text-4xl`}
                >
                  Precisa avaliar o seu caso?
                </h2>
                <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-custom-text-primary/78">
                  O atendimento começa pelo diagnóstico da operação e do histórico fiscal. A partir
                  dele, o escritório indica o caminho cabível — sem promessa de resultado.
                </p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="rounded-full bg-custom-text-primary px-8 text-custom-bg-primary hover:bg-custom-text-secondary"
                  >
                    <TrackedLink
                      href="/#contact"
                      ctaLabel="Solicitar atendimento"
                      ctaLocation="pergunta_final_cta"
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
                    className="rounded-full border-custom-text-primary/30 bg-transparent px-8 text-custom-text-primary hover:bg-custom-text-primary hover:text-custom-bg-primary"
                  >
                    <TrackedLink
                      href={whatsappUrl}
                      ctaLabel="Falar no WhatsApp"
                      ctaLocation="pergunta_final_whatsapp"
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
          </div>
        </section>

        {pergunta.related.length > 0 ? (
          <section className="py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mx-auto max-w-5xl">
                <div className="rounded-[1.6rem] border border-custom-text-primary/12 bg-black/12 p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-[0.24em] text-custom-text-primary/70">
                    Continue lendo
                  </p>
                  <ul className="mt-5 grid gap-3 md:grid-cols-2">
                    {pergunta.related.map((item) => (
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
            </div>
          </section>
        ) : null}

        <section className="pb-14 pt-2">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl space-y-2 text-xs leading-6 text-custom-text-primary/55">
              <p>
                Conteúdo informativo sobre Direito Tributário. Não substitui a análise do caso
                concreto, que depende de documentos, prazos e histórico da empresa.
              </p>
              <p>
                Atualizado em{" "}
                {new Date(`${pergunta.updatedAt}T12:00:00`).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
                .
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
